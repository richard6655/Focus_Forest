var Md=Object.defineProperty;var Sd=(n,t)=>{for(var e in t)Md(n,e,{get:t[e],enumerable:!0})};var Uc="170";var Ed=0,a0=1,Td=2;var ru=1,Ad=2,fi=3,Ui=0,cn=1,Ue=2,Ni=0,Us=1,Sr=2,o0=3,l0=4,Cd=5,ss=100,Rd=101,Ld=102,Pd=103,Id=104,Dd=200,Nd=201,Fd=202,Ud=203,wl=204,bl=205,kd=206,zd=207,Od=208,Bd=209,Vd=210,Wd=211,Gd=212,Hd=213,qd=214,Ml=0,Sl=1,El=2,Bs=3,Tl=4,Al=5,Cl=6,Rl=7,au=0,Xd=1,Yd=2,Fi=0,$d=1,Kd=2,Zd=3,Jd=4,jd=5,Qd=6,tp=7;var ou=300,Vs=301,Ws=302,Ll=303,Pl=304,$a=306,Il=1e3,os=1001,Dl=1002,Be=1003,ep=1004;var aa=1005;var ln=1006,qo=1007;var ls=1008;var gi=1009,lu=1010,cu=1011,Er=1012,kc=1013,Fn=1014,Hn=1015,ds=1016,zc=1017,Oc=1018,Gs=1020,hu=35902,uu=1021,fu=1022,Tn=1023,du=1024,pu=1025,ks=1026,Hs=1027,mu=1028,Bc=1029,gu=1030,Vc=1031;var Wc=1033,Ca=33776,Ra=33777,La=33778,Pa=33779,Nl=35840,Fl=35841,Ul=35842,kl=35843,zl=36196,Ol=37492,Bl=37496,Vl=37808,Wl=37809,Gl=37810,Hl=37811,ql=37812,Xl=37813,Yl=37814,$l=37815,Kl=37816,Zl=37817,Jl=37818,jl=37819,Ql=37820,tc=37821,Ia=36492,ec=36494,nc=36495,vu=36283,ic=36284,sc=36285,rc=36286;var Da=2300,ac=2301,Xo=2302,c0=2400,h0=2401,u0=2402;var np=3200,ip=3201;var sp=0,rp=1,Ii="",Nn="srgb",Bi="srgb-linear",Ka="linear",Ae="srgb";var ws=7680;var f0=519,ap=512,op=513,lp=514,xu=515,cp=516,hp=517,up=518,fp=519,d0=35044,Vi=35048;var p0="300 es",pi=2e3,Na=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,oc=180/Math.PI;function Rr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function xn(n,t,e){return Math.max(t,Math.min(e,n))}function dp(n,t){return(n%t+t)%t}function $o(n,t,e){return(1-e)*n+e*t}function gr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],R=s[2],M=s[5],E=s[8];return r[0]=a*v+o*x+l*R,r[3]=a*m+o*_+l*M,r[6]=a*p+o*y+l*E,r[1]=c*v+h*x+u*R,r[4]=c*m+h*_+u*M,r[7]=c*p+h*y+u*E,r[2]=f*v+d*x+g*R,r[5]=f*m+d*_+g*M,r[8]=f*p+d*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ko=new ie;function yu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pp(){let n=Fa("canvas");return n.style.display="block",n}var m0={};function wr(n){n in m0||(m0[n]=!0,console.warn(n))}function mp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function gp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ge={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ae&&(n.r=mi(n.r),n.g=mi(n.g),n.b=mi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ae&&(n.r=zs(n.r),n.g=zs(n.g),n.b=zs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Ka:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var g0=[.64,.33,.3,.6,.15,.06],v0=[.2126,.7152,.0722],x0=[.3127,.329],y0=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_0=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[Bi]:{primaries:g0,whitePoint:x0,transfer:Ka,toXYZ:y0,fromXYZ:_0,luminanceCoefficients:v0,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:g0,whitePoint:x0,transfer:Ae,toXYZ:y0,fromXYZ:_0,luminanceCoefficients:v0,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});var bs,lc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=Fa("canvas")),bs.width=t.width,bs.height=t.height;let i=bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xp=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zo(s[a].image)):r.push(Zo(s[a]))}else r=Zo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yp=0,An=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=os,s=os,r=ln,a=ls,o=Tn,l=gi,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Rr(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Il:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Il:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ou;An.DEFAULT_ANISOTROPY=1;var qe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,R=(p+1)/2,M=(h+f)/4,E=(u+v)/4,A=(g+m)/4;return _>y&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=E/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=A/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=E/r,s=A/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends ki{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new An(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ka=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),M=Math.atan2(R,p*x);m=Math.sin(m*M)/R,o=Math.sin(o*M)/R}let y=o*x;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(w0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(w0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new D,w0=new ti,cs=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),la.subVectors(this.max,vr),Ms.subVectors(t.a,vr),Ss.subVectors(t.b,vr),Es.subVectors(t.c,vr),Ti.subVectors(Ss,Ms),Ai.subVectors(Es,Ss),Ji.subVectors(Ms,Es);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Ji.z,Ji.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Ji.z,0,-Ji.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Ji.y,Ji.x,0];return!jo(e,Ms,Ss,Es,la)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,Ms,Ss,Es,la))?!1:(ca.crossVectors(Ti,Ai),e=[ca.x,ca.y,ca.z],jo(e,Ms,Ss,Es,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new D,new D,new D,new D,new D,new D,new D,new D],Vn=new D,oa=new cs,Ms=new D,Ss=new D,Es=new D,Ti=new D,Ai=new D,Ji=new D,vr=new D,la=new D,ca=new D,ji=new D;function jo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ji.fromArray(n,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=i.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _p=new cs,xr=new D,Qo=new D,Tr=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Qo)),this.expandByPoint(xr.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new D,tl=new D,ha=new D,Ci=new D,el=new D,ua=new D,nl=new D,uc=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){tl.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=Ci.dot(this.direction),l=-Ci.dot(ha),c=Ci.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tl).addScaledVector(ha,f),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){el.subVectors(e,t),ua.subVectors(i,t),nl.crossVectors(el,ua);let a=this.direction.dot(nl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);let l=o*this.direction.dot(ua.crossVectors(Ci,ua));if(l<0)return null;let c=o*this.direction.dot(el.cross(Ci));if(c<0||l+c>a)return null;let h=-o*Ci.dot(nl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,bp)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ri.crossVectors(i,Sn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ri.crossVectors(i,Sn)),Ri.normalize(),fa.crossVectors(Sn,Ri),s[0]=Ri.x,s[4]=fa.x,s[8]=Sn.x,s[1]=Ri.y,s[5]=fa.y,s[9]=Sn.y,s[2]=Ri.z,s[6]=fa.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],x=i[3],_=i[7],y=i[11],R=i[15],M=s[0],E=s[4],A=s[8],S=s[12],w=s[1],L=s[5],P=s[9],k=s[13],z=s[2],F=s[6],N=s[10],Y=s[14],W=s[3],tt=s[7],at=s[11],ot=s[15];return r[0]=a*M+o*w+l*z+c*W,r[4]=a*E+o*L+l*F+c*tt,r[8]=a*A+o*P+l*N+c*at,r[12]=a*S+o*k+l*Y+c*ot,r[1]=h*M+u*w+f*z+d*W,r[5]=h*E+u*L+f*F+d*tt,r[9]=h*A+u*P+f*N+d*at,r[13]=h*S+u*k+f*Y+d*ot,r[2]=g*M+v*w+m*z+p*W,r[6]=g*E+v*L+m*F+p*tt,r[10]=g*A+v*P+m*N+p*at,r[14]=g*S+v*k+m*Y+p*ot,r[3]=x*M+_*w+y*z+R*W,r[7]=x*E+_*L+y*F+R*tt,r[11]=x*A+_*P+y*N+R*at,r[15]=x*S+_*k+y*Y+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,_=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,R=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,M=e*x+i*_+s*y+r*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=x*E,t[1]=(v*f*r-u*m*r-v*s*d+i*m*d+u*s*p-i*f*p)*E,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*E,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*E,t[4]=_*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*r-h*v*r-g*i*d+e*v*d+h*i*p-e*u*p)*E,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*E,t[12]=R*E,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*m+e*u*m)*E,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=l*c,_=l*h,y=l*u,R=i.x,M=i.y,E=i.z;return s[0]=(1-(v+p))*R,s[1]=(d+y)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+p))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(g+_)*E,s[9]=(m-x)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,h=1/a,u=1/o;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=pi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(o===pi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Na)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=pi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,d=(i+s)*h,g,v;if(o===pi)g=(a+r)*u,v=-2*u;else if(o===Na)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ts=new D,Wn=new ve,wp=new D(0,0,0),bp=new D(1,1,1),Ri=new D,fa=new D,Sn=new D,b0=new ve,M0=new ti,vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return b0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(b0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return M0.setFromEuler(this),this.setFromQuaternion(M0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mp=0,S0=new D,As=new ti,ci=new ve,da=new D,yr=new D,Sp=new D,Ep=new ti,E0=new D(1,0,0),T0=new D(0,1,0),A0=new D(0,0,1),C0={type:"added"},Tp={type:"removed"},Cs={type:"childadded",child:null},il={type:"childremoved",child:null},qn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new vi,i=new ti,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ie}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(E0,t)}rotateY(t){return this.rotateOnAxis(T0,t)}rotateZ(t){return this.rotateOnAxis(A0,t)}translateOnAxis(t,e){return S0.copy(t).applyQuaternion(this.quaternion),this.position.add(S0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(E0,t)}translateY(t){return this.translateOnAxis(T0,t)}translateZ(t){return this.translateOnAxis(A0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(yr,da,this.up):ci.lookAt(da,yr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ci),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(C0),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(C0),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};qn.DEFAULT_UP=new D(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new D,hi=new D,sl=new D,ui=new D,Rs=new D,Ls=new D,R0=new D,rl=new D,al=new D,ol=new D,ll=new qe,cl=new qe,hl=new qe,rs=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),hi.subVectors(i,e),sl.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(hi),l=Gn.dot(sl),c=hi.dot(hi),h=hi.dot(sl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,i),hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ll,r.x),a.addScaledVector(cl,r.y),a.addScaledVector(hl,r.z),a}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),hi.subVectors(t,e),Gn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Gn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,i),Ls.subVectors(r,i),rl.subVectors(t,i);let l=Rs.dot(rl),c=Ls.dot(rl);if(l<=0&&c<=0)return e.copy(i);al.subVectors(t,s);let h=Rs.dot(al),u=Ls.dot(al);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Rs,a);ol.subVectors(t,r);let d=Rs.dot(ol),g=Ls.dot(ol);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ls,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return R0.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(R0,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(Rs,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},pa={h:0,s:0,l:0};function ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=dp(t,1),e=xn(e,0,1),i=xn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ul(a,r,t+1/3),this.g=ul(a,r,t),this.b=ul(a,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=_u[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return ge.fromWorkingColorSpace(on.copy(this),t),Math.round(xn(on.r*255,0,255))*65536+Math.round(xn(on.g*255,0,255))*256+Math.round(xn(on.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Nn){ge.fromWorkingColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(pa);let i=$o(Li.h,pa.h,e),s=$o(Li.s,pa.s,e),r=$o(Li.l,pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new $t;$t.NAMES=_u;var Ap=0,qs=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Rr(),this.name="",this.blending=Us,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=bl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wl&&(i.blendSrc=this.blendSrc),this.blendDst!==bl&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==f0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oa=class extends qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new D,ma=new fe,Ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=d0,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==d0&&(t.usage=this.usage),t}};var Ba=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Va=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cp=0,Dn=new ve,fl=new qn,Ps=new D,En=new cs,_r=new cs,en=new D,Xe=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?Va:Ba)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(En.min,_r.min),En.expandByPoint(en),en.addVectors(En.max,_r.max),En.expandByPoint(en)):(En.expandByPoint(_r.min),En.expandByPoint(_r.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),en.add(Ps)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new D,l[A]=new D;let c=new D,h=new D,u=new D,f=new fe,d=new fe,g=new fe,v=new D,m=new D;function p(A,S,w){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[A].add(v),o[S].add(v),o[w].add(v),l[A].add(m),l[S].add(m),l[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,S=x.length;A<S;++A){let w=x[A],L=w.start,P=w.count;for(let k=L,z=L+P;k<z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new D,y=new D,R=new D,M=new D;function E(A){R.fromBufferAttribute(s,A),M.copy(R);let S=o[A];_.copy(S),_.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(M,S);let L=y.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,L)}for(let A=0,S=x.length;A<S;++A){let w=x[A],L=w.start,P=w.count;for(let k=L,z=L+P;k<z;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},L0=new ve,Qi=new uc,ga=new Tr,P0=new D,va=new D,xa=new D,ya=new D,dl=new D,_a=new D,I0=new D,wa=new D,he=class extends qn{constructor(t=new Xe,e=new Oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(dl.fromBufferAttribute(u,t),a?_a.addScaledVector(dl,h):_a.addScaledVector(dl.sub(e),h))}e.add(_a)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(ga.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ga,P0)===null||Qi.origin.distanceToSquared(P0)>(t.far-t.near)**2))&&(L0.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(L0),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,R=_;y<R;y+=3){let M=o.getX(y),E=o.getX(y+1),A=o.getX(y+2);s=ba(this,p,t,i,c,h,u,M,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=ba(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,R=_;y<R;y+=3){let M=y,E=y+1,A=y+2;s=ba(this,p,t,i,c,h,u,M,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=ba(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rp(n,t,e,i,s,r,a,o){let l;if(t.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;wa.copy(o),wa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:n}}function ba(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,va),n.getVertexPosition(l,xa),n.getVertexPosition(c,ya);let h=Rp(n,t,e,i,va,xa,ya,I0);if(h){let u=new D;rs.getBarycoord(I0,va,xa,ya,u),s&&(h.uv=rs.getInterpolatedAttribute(s,o,l,c,u,new fe)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,l,c,u,new fe)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};rs.getNormal(va,xa,ya,f.normal),h.face=f,h.barycoord=u}return h}var Ar=class n extends Xe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(v,m,p,x,_,y,R,M,E,A,S){let w=y/E,L=R/A,P=y/2,k=R/2,z=M/2,F=E+1,N=A+1,Y=0,W=0,tt=new D;for(let at=0;at<N;at++){let ot=at*L-k;for(let Dt=0;Dt<F;Dt++){let It=Dt*w-P;tt[v]=It*x,tt[m]=ot*_,tt[p]=z,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[p]=M>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Dt/E),u.push(1-at/A),Y+=1}}for(let at=0;at<A;at++)for(let ot=0;ot<E;ot++){let Dt=f+ot+F*at,It=f+ot+F*(at+1),X=f+(ot+1)+F*(at+1),it=f+(ot+1)+F*at;l.push(Dt,It,it),l.push(It,X,it),W+=6}o.addGroup(d,W,S),d+=W,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=Xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Lp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Pp={clone:Xs,merge:hn},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ys=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new D,D0=new fe,N0=new fe,sn=class extends Ys{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,D0,N0),e.subVectors(N0,D0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ds=1,fc=class extends qn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Is,Ds,t,e);s.layers=this.layers,this.add(s);let r=new sn(Is,Ds,t,e);r.layers=this.layers,this.add(r);let a=new sn(Is,Ds,t,e);a.layers=this.layers,this.add(a);let o=new sn(Is,Ds,t,e);o.layers=this.layers,this.add(o);let l=new sn(Is,Ds,t,e);l.layers=this.layers,this.add(l);let c=new sn(Is,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wa=class extends An{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Vs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dc=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ni});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=ln),new fc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},pl=new D,Np=new D,Fp=new ie,di=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pl.subVectors(i,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Tr,Ma=new D,Ga=class{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,m-d,y-p).normalize(),i[1].setComponents(l+r,f+c,m+d,y+p).normalize(),i[2].setComponents(l+a,f+h,m+g,y+x).normalize(),i[3].setComponents(l-a,f-h,m-g,y-x).normalize(),i[4].setComponents(l-o,f-u,m-v,y-_).normalize(),e===pi)i[5].setComponents(l+o,f+u,m+v,y+_).normalize();else if(e===Na)i[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Up(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hs=class n extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,y=x+c*(p+1),R=x+1+c*(p+1),M=x+1+c*p;d.push(_,y,M),d.push(y,R,M)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,tv=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,av=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,cv=`#define TOON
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
}`,hv=`uniform float size;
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:kp,alphahash_pars_fragment:zp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:Vp,alphatest_pars_fragment:Wp,aomap_fragment:Gp,aomap_pars_fragment:Hp,batching_pars_vertex:qp,batching_vertex:Xp,begin_vertex:Yp,beginnormal_vertex:$p,bsdfs:Kp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,cube_uv_reflection_fragment:om,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:vm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:ym,fog_vertex:_m,fog_pars_vertex:wm,fog_fragment:bm,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:Em,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Am,lights_pars_begin:Cm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Dm,lights_physical_fragment:Nm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Um,lights_fragment_maps:km,lights_fragment_end:zm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Wm,map_fragment:Gm,map_pars_fragment:Hm,map_particle_fragment:qm,map_particle_pars_fragment:Xm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:$m,morphinstance_vertex:Km,morphcolor_vertex:Zm,morphnormal_vertex:Jm,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:tg,normal_fragment_maps:eg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:fg,project_vertex:dg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:yg,shadowmap_vertex:_g,shadowmask_pars_fragment:wg,skinbase_vertex:bg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:Eg,specularmap_fragment:Tg,specularmap_pars_fragment:Ag,tonemapping_fragment:Cg,tonemapping_pars_fragment:Rg,transmission_fragment:Lg,transmission_pars_fragment:Pg,uv_pars_fragment:Ig,uv_pars_vertex:Dg,uv_vertex:Ng,worldpos_vertex:Fg,background_vert:Ug,background_frag:kg,backgroundCube_vert:zg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:Vg,depth_vert:Wg,depth_frag:Gg,distanceRGBA_vert:Hg,distanceRGBA_frag:qg,equirect_vert:Xg,equirect_frag:Yg,linedashed_vert:$g,linedashed_frag:Kg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:jg,meshlambert_frag:Qg,meshmatcap_vert:tv,meshmatcap_frag:ev,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:av,meshphysical_frag:ov,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:hv,points_frag:uv,shadow_vert:fv,shadow_frag:dv,sprite_vert:pv,sprite_frag:mv},pt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Qn={basic:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:hn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:hn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:hn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:hn([pt.points,pt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:hn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:hn([pt.common,pt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:hn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:hn([pt.sprite,pt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:hn([pt.common,pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:hn([pt.lights,pt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Qn.physical={uniforms:hn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Sa={r:0,b:0,g:0},es=new vi,gv=new ve;function vv(n,t,e,i,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=g(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===$a)?(h===void 0&&(h=new he(new Ar(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:Xs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),es.copy(_.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gv.makeRotationFromEuler(es)),h.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ae,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new he(new hs(2,2),new de({name:"BackgroundMaterial",uniforms:Xs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Sa,wu(n)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function xv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(w,L,P,k,z){let F=!1,N=u(k,P,L);r!==N&&(r=N,c(r.object)),F=d(w,k,P,z),F&&g(w,k,P,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(w,L,P,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,L,P){let k=P.wireframe===!0,z=i[w.id];z===void 0&&(z={},i[w.id]=z);let F=z[L.id];F===void 0&&(F={},z[L.id]=F);let N=F[k];return N===void 0&&(N=f(l()),F[k]=N),N}function f(w){let L=[],P=[],k=[];for(let z=0;z<e;z++)L[z]=0,P[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:k,object:w,attributes:{},index:null}}function d(w,L,P,k){let z=r.attributes,F=L.attributes,N=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let at=z[W],ot=F[W];if(ot===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor)),at===void 0||at.attribute!==ot||ot&&at.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function g(w,L,P,k){let z={},F=L.attributes,N=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let at=F[W];at===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(at=w.instanceColor));let ot={};ot.attribute=at,at&&at.data&&(ot.data=at.data),z[W]=ot,N++}r.attributes=z,r.attributesNum=N,r.index=k}function v(){let w=r.newAttributes;for(let L=0,P=w.length;L<P;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){let P=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;P[w]=1,k[w]===0&&(n.enableVertexAttribArray(w),k[w]=1),z[w]!==L&&(n.vertexAttribDivisor(w,L),z[w]=L)}function x(){let w=r.newAttributes,L=r.enabledAttributes;for(let P=0,k=L.length;P<k;P++)L[P]!==w[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function _(w,L,P,k,z,F,N){N===!0?n.vertexAttribIPointer(w,L,P,z,F):n.vertexAttribPointer(w,L,P,k,z,F)}function y(w,L,P,k){v();let z=k.attributes,F=P.getAttributes(),N=L.defaultAttributeValues;for(let Y in F){let W=F[Y];if(W.location>=0){let tt=z[Y];if(tt===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),tt!==void 0){let at=tt.normalized,ot=tt.itemSize,Dt=t.get(tt);if(Dt===void 0)continue;let It=Dt.buffer,X=Dt.type,it=Dt.bytesPerElement,ht=X===n.INT||X===n.UNSIGNED_INT||tt.gpuType===kc;if(tt.isInterleavedBufferAttribute){let K=tt.data,vt=K.stride,yt=tt.offset;if(K.isInstancedInterleavedBuffer){for(let Bt=0;Bt<W.locationSize;Bt++)p(W.location+Bt,K.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Bt=0;Bt<W.locationSize;Bt++)_(W.location+Bt,ot/W.locationSize,X,at,vt*it,(yt+ot/W.locationSize*Bt)*it,ht)}else{if(tt.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)p(W.location+K,tt.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let K=0;K<W.locationSize;K++)m(W.location+K);n.bindBuffer(n.ARRAY_BUFFER,It);for(let K=0;K<W.locationSize;K++)_(W.location+K,ot/W.locationSize,X,at,ot*it,ot/W.locationSize*K*it,ht)}}else if(N!==void 0){let at=N[Y];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(W.location,at);break;case 3:n.vertexAttrib3fv(W.location,at);break;case 4:n.vertexAttrib4fv(W.location,at);break;default:n.vertexAttrib1fv(W.location,at)}}}}x()}function R(){A();for(let w in i){let L=i[w];for(let P in L){let k=L[P];for(let z in k)h(k[z].object),delete k[z];delete L[P]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let L=i[w.id];for(let P in L){let k=L[P];for(let z in k)h(k[z].object),delete k[z];delete L[P]}delete i[w.id]}function E(w){for(let L in i){let P=i[L];if(P[w.id]===void 0)continue;let k=P[w.id];for(let z in k)h(k[z].object),delete k[z];delete P[w.id]}}function A(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function yv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _v(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Tn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let A=E===ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==gi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Hn&&!A)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:M}}function wv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new di,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,_=x*4,y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let R=0;R!==_;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function bv(n){let t=new WeakMap;function e(a,o){return o===Ll?a.mapping=Vs:o===Pl&&(a.mapping=Ws),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ll||o===Pl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new dc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var $s=class extends Ys{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fs=4,F0=[.125,.215,.35,.446,.526,.582],as=20,ml=new $s,U0=new $t,gl=null,vl=0,xl=0,yl=!1,is=(1+Math.sqrt(5))/2,Ns=1/is,k0=[new D(-is,Ns,0),new D(is,Ns,0),new D(-Ns,0,is),new D(Ns,0,is),new D(0,is,-Ns),new D(0,is,Ns),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ha=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,vl,xl),this._renderer.xr.enabled=yl,t.scissorTest=!1,Ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:ds,format:Tn,colorSpace:Bi,depthBuffer:!1},s=z0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=z0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(r)),this._blurMaterial=Sv(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,i,s){let o=new sn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(U0),h.toneMapping=Fi,h.autoClear=!1;let d=new Oa({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new he(new Ar,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(U0),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Ea(s,x*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Vs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=O0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ea(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=k0[(s-r-1)%k0.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new he(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*as-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let p=[],x=0;for(let E=0;E<as;++E){let A=E/v,S=Math.exp(-A*A/2);p.push(S),E===0?x+=S:E<m&&(x+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let y=this._sizeLods[s],R=3*y*(s>_-Fs?s-_+Fs:0),M=4*(this._cubeSize-y);Ea(e,R,M,3*y,2*y),l.setRenderTarget(e),l.render(u,ml)}};function Mv(n){let t=[],e=[],i=[],s=n,r=n-Fs+1+F0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Fs?l=F0[a-n+Fs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,A=M>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(S,v*g*M),_.set(f,m*g*M);let w=[M,M,M,M,M,M];y.set(w,p*g*M)}let R=new Xe;R.setAttribute("position",new Ie(x,v)),R.setAttribute("uv",new Ie(_,m)),R.setAttribute("faceIndex",new Ie(y,p)),t.push(R),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function z0(n,t,e){let i=new nn(n,t,e);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Sv(n,t,e){let i=new Float32Array(as),s=new D(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function O0(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function B0(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function Ev(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ll||l===Pl,h=l===Vs||l===Ws;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ha(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ha(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Tv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Av(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){let R=x[_+0],M=x[_+1],E=x[_+2];f.push(R,M,M,E,E,R)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let R=_+0,M=_+1,E=_+2;f.push(R,M,M,E,E,R)}}else return;let m=new(yu(f)?Va:Ba)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Cv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Lv(n,t,e){let i=new WeakMap,s=new qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let S=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*R*4*u),E=new ka(M,y,R,u);E.type=Hn,E.needsUpdate=!0;let A=_*4;for(let w=0;w<u;w++){let L=m[w],P=p[w],k=x[w],z=y*R*4*w;for(let F=0;F<L.count;F++){let N=F*A;d===!0&&(s.fromBufferAttribute(L,F),M[z+N+0]=s.x,M[z+N+1]=s.y,M[z+N+2]=s.z,M[z+N+3]=0),g===!0&&(s.fromBufferAttribute(P,F),M[z+N+4]=s.x,M[z+N+5]=s.y,M[z+N+6]=s.z,M[z+N+7]=0),v===!0&&(s.fromBufferAttribute(k,F),M[z+N+8]=s.x,M[z+N+9]=s.y,M[z+N+10]=s.z,M[z+N+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new fe(y,R)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Pv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var xi=class extends An{constructor(t,e,i,s,r,a,o,l,c,h=ks){if(h!==ks&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ks&&(i=Fn),i===void 0&&h===Hs&&(i=Gs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Be,this.minFilter=l!==void 0?l:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mu=new An,V0=new xi(1,1),Su=new ka,Eu=new hc,Tu=new Wa,W0=[],G0=[],H0=new Float32Array(16),q0=new Float32Array(9),X0=new Float32Array(4);function Js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=W0[s];if(r===void 0&&(r=new Float32Array(s),W0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Za(n,t){let e=G0[t];e===void 0&&(e=new Int32Array(t),G0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function Uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;X0.set(i),n.uniformMatrix2fv(this.addr,!1,X0),Ze(e,i)}}function kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;q0.set(i),n.uniformMatrix3fv(this.addr,!1,q0),Ze(e,i)}}function zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;H0.set(i),n.uniformMatrix4fv(this.addr,!1,H0),Ze(e,i)}}function Ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function Yv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(V0.compareFunction=xu,r=V0):r=Mu,e.setTexture2D(t||r,s)}function $v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Eu,s)}function Kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Tu,s)}function Zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Su,s)}function Jv(n){switch(n){case 5126:return Iv;case 35664:return Dv;case 35665:return Nv;case 35666:return Fv;case 35674:return Uv;case 35675:return kv;case 35676:return zv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return Gv;case 36294:return Hv;case 36295:return qv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}function jv(n,t){n.uniform1fv(this.addr,t)}function Qv(n,t){let e=Js(t,this.size,2);n.uniform2fv(this.addr,e)}function t1(n,t){let e=Js(t,this.size,3);n.uniform3fv(this.addr,e)}function e1(n,t){let e=Js(t,this.size,4);n.uniform4fv(this.addr,e)}function n1(n,t){let e=Js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function i1(n,t){let e=Js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function s1(n,t){let e=Js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function r1(n,t){n.uniform1iv(this.addr,t)}function a1(n,t){n.uniform2iv(this.addr,t)}function o1(n,t){n.uniform3iv(this.addr,t)}function l1(n,t){n.uniform4iv(this.addr,t)}function c1(n,t){n.uniform1uiv(this.addr,t)}function h1(n,t){n.uniform2uiv(this.addr,t)}function u1(n,t){n.uniform3uiv(this.addr,t)}function f1(n,t){n.uniform4uiv(this.addr,t)}function d1(n,t,e){let i=this.cache,s=t.length,r=Za(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mu,r[a])}function p1(n,t,e){let i=this.cache,s=t.length,r=Za(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Eu,r[a])}function m1(n,t,e){let i=this.cache,s=t.length,r=Za(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Tu,r[a])}function g1(n,t,e){let i=this.cache,s=t.length,r=Za(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Su,r[a])}function v1(n){switch(n){case 5126:return jv;case 35664:return Qv;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return a1;case 35668:case 35672:return o1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}var pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jv(e.type)}},mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v1(e.type)}},gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},_l=/(\w+)(\])?(\[|\.)?/g;function Y0(n,t){n.seq.push(t),n.map[t.id]=t}function x1(n,t,e){let i=n.name,s=i.length;for(_l.lastIndex=0;;){let r=_l.exec(i),a=_l.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Y0(e,c===void 0?new pc(o,n,t):new mc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new gc(o),Y0(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);x1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function $0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var y1=37297,_1=0;function w1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var K0=new ie;function b1(n){ge._getMatrix(K0,ge.workingColorSpace,n);let t=`mat3( ${K0.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Ka:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Z0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+w1(n.getShaderSource(t),a)}else return s}function M1(n,t){let e=b1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function S1(n,t){let e;switch(t){case $d:e="Linear";break;case Kd:e="Reinhard";break;case Zd:e="Cineon";break;case Jd:e="ACESFilmic";break;case Qd:e="AgX";break;case tp:e="Neutral";break;case jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new D;function E1(){ge.getLuminanceCoefficients(Ta);let n=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function A1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function C1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function br(n){return n!==""}function J0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function j0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(R1,P1)}var L1=new Map;function P1(n,t){let e=re[t];if(e===void 0){let i=L1.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}var I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(n){return n.replace(I1,D1)}function D1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ad?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function F1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Ws:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function U1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ws:t="ENVMAP_MODE_REFRACTION";break}return t}function k1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case au:t="ENVMAP_BLENDING_MULTIPLY";break;case Xd:t="ENVMAP_BLENDING_MIX";break;case Yd:t="ENVMAP_BLENDING_ADD";break}return t}function z1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function O1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N1(e),c=F1(e),h=U1(e),u=k1(e),f=z1(e),d=T1(e),g=A1(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?re.tonemapping_pars_fragment:"",e.toneMapping!==Fi?S1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,M1("linearToOutputTexel",e.outputColorSpace),E1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),a=vc(a),a=J0(a,e),a=j0(a,e),o=vc(o),o=J0(o,e),o=j0(o,e),a=Q0(a),o=Q0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===p0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===p0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,y=x+p+o,R=$0(s,s.VERTEX_SHADER,_),M=$0(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(L){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(R).trim(),z=s.getShaderInfoLog(M).trim(),F=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,M);else{let Y=Z0(s,R,"vertex"),W=Z0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+Y+`
`+W)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(k===""||z==="")&&(N=!1);N&&(L.diagnostics={runnable:F,programLog:P,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(R),s.deleteShader(M),A=new Os(s,v),S=C1(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,y1)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=M,this}var B1=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yc(t),e.set(t,i)),i}},yc=class{constructor(t){this.id=B1++,this.code=t,this.usedTimes=0}};function V1(n,t,e,i,s,r,a){let o=new za,l=new xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,L,P,k){let z=P.fog,F=k.geometry,N=S.isMeshStandardMaterial?P.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),W=Y&&Y.mapping===$a?Y.image.height:null,tt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let at=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=at!==void 0?at.length:0,Dt=0;F.morphAttributes.position!==void 0&&(Dt=1),F.morphAttributes.normal!==void 0&&(Dt=2),F.morphAttributes.color!==void 0&&(Dt=3);let It,X,it,ht;if(tt){let Se=Qn[tt];It=Se.vertexShader,X=Se.fragmentShader}else It=S.vertexShader,X=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),ht=l.getFragmentShaderID(S);let K=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),yt=k.isInstancedMesh===!0,Bt=k.isBatchedMesh===!0,Qt=!!S.map,gt=!!S.matcap,Gt=!!Y,I=!!S.aoMap,le=!!S.lightMap,dt=!!S.bumpMap,Mt=!!S.normalMap,ut=!!S.displacementMap,zt=!!S.emissiveMap,At=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,j=S.dispersion>0,Q=S.iridescence>0,J=S.sheen>0,Ct=S.transmission>0,ft=b&&!!S.anisotropyMap,_t=V&&!!S.clearcoatMap,ce=V&&!!S.clearcoatNormalMap,lt=V&&!!S.clearcoatRoughnessMap,Rt=Q&&!!S.iridescenceMap,Yt=Q&&!!S.iridescenceThicknessMap,Kt=J&&!!S.sheenColorMap,Lt=J&&!!S.sheenRoughnessMap,pe=!!S.specularMap,se=!!S.specularColorMap,Ce=!!S.specularIntensityMap,U=Ct&&!!S.transmissionMap,xt=Ct&&!!S.thicknessMap,Z=!!S.gradientMap,rt=!!S.alphaMap,St=S.alphaTest>0,wt=!!S.alphaHash,ee=!!S.extensions,Oe=Fi;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Oe=n.toneMapping);let rn={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:It,fragmentShader:X,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Bt,batchingColor:Bt&&k._colorsTexture!==null,instancing:yt,instancingColor:yt&&k.instanceColor!==null,instancingMorph:yt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Bi,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:gt,envMap:Gt,envMapMode:Gt&&Y.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:le,bumpMap:dt,normalMap:Mt,displacementMap:f&&ut,emissiveMap:zt,normalMapObjectSpace:Mt&&S.normalMapType===rp,normalMapTangentSpace:Mt&&S.normalMapType===sp,metalnessMap:At,roughnessMap:C,anisotropy:b,anisotropyMap:ft,clearcoat:V,clearcoatMap:_t,clearcoatNormalMap:ce,clearcoatRoughnessMap:lt,dispersion:j,iridescence:Q,iridescenceMap:Rt,iridescenceThicknessMap:Yt,sheen:J,sheenColorMap:Kt,sheenRoughnessMap:Lt,specularMap:pe,specularColorMap:se,specularIntensityMap:Ce,transmission:Ct,transmissionMap:U,thicknessMap:xt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:wt,combine:S.combine,mapUv:Qt&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:le&&v(S.lightMap.channel),bumpMapUv:dt&&v(S.bumpMap.channel),normalMapUv:Mt&&v(S.normalMap.channel),displacementMapUv:ut&&v(S.displacementMap.channel),emissiveMapUv:zt&&v(S.emissiveMap.channel),metalnessMapUv:At&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:ft&&v(S.anisotropyMap.channel),clearcoatMapUv:_t&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(S.sheenRoughnessMap.channel),specularMapUv:pe&&v(S.specularMap.channel),specularColorMapUv:se&&v(S.specularColorMap.channel),specularIntensityMapUv:Ce&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:xt&&v(S.thicknessMap.channel),alphaMapUv:rt&&v(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Mt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(Qt||rt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Dt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&ge.getTransfer(S.map.colorSpace)===Ae,decodeVideoTextureEmissive:zt&&S.emissiveMap.isVideoTexture===!0&&ge.getTransfer(S.emissiveMap.colorSpace)===Ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ue,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(x(w,S),_(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let w=g[S.type],L;if(w){let P=Qn[w];L=Pp.clone(P.uniforms)}else L=S.uniforms;return L}function R(S,w){let L;for(let P=0,k=h.length;P<k;P++){let z=h[P];if(z.cacheKey===w){L=z,++L.usedTimes;break}}return L===void 0&&(L=new O1(n,w,S,r),h.push(L)),L}function M(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:A}}function W1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function G1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function eu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||G1),i.length>1&&i.sort(f||eu),s.length>1&&s.sort(f||eu)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function H1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new nu,n.set(i,[a])):s>=r.length?(a=new nu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function q1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new $t};break;case"SpotLight":e={position:new D,direction:new D,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function X1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Y1=0;function $1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function K1(n){let t=new q1,e=X1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ve,a=new ve;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,R=0,M=0,E=0;c.sort($1);for(let S=0,w=c.length;S<w;S++){let L=c[S],P=L.color,k=L.intensity,z=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=P.r*k,u+=P.g*k,f+=P.b*k;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],k);E++}else if(L.isDirectionalLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,W=e.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=L.shadow.matrix,x++}i.directional[d]=N,d++}else if(L.isSpotLight){let N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(P).multiplyScalar(k),N.distance=z,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[v]=N;let Y=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,Y.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[v]=Y.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=F,y++}v++}else if(L.isRectAreaLight){let N=t.get(L);N.color.copy(P).multiplyScalar(k),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=N,m++}else if(L.isPointLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let Y=L.shadow,W=e.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=N,g++}else if(L.isHemisphereLight){let N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(k),N.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+R-M,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=E,i.version=Y1++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let _=c[p];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function iu(n){let t=new K1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Z1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new iu(n),t.set(s,[o])):r>=a.length?(o=new iu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _c=class extends qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j1=`uniform sampler2D shadow_pass;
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
}`;function Q1(n,t,e){let i=new Ga,s=new fe,r=new fe,a=new qe,o=new _c({depthPacking:ip}),l=new wc,c={},h=e.maxTextureSize,u={[Ui]:cn,[cn]:Ui,[Ue]:Ue},f=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:J1,fragmentShader:j1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Xe;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new he(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let p=this.type;this.render=function(M,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ni),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=p!==fi&&this.type===fi,z=p===fi&&this.type!==fi;for(let F=0,N=M.length;F<N;F++){let Y=M[F],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();if(s.multiply(tt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y)),W.map===null||k===!0||z===!0){let ot=this.type!==fi?{minFilter:Be,magFilter:Be}:{};W.map!==null&&W.map.dispose(),W.map=new nn(s.x,s.y,ot),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let at=W.getViewportCount();for(let ot=0;ot<at;ot++){let Dt=W.getViewport(ot);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),P.viewport(a),W.updateMatrices(Y,ot),i=W.getFrustum(),y(E,A,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===fi&&x(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,w,L)};function x(M,E){let A=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new nn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,A,d,v,null)}function _(M,E,A,S){let w=null,L=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)w=L;else if(w=A.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let P=w.uuid,k=E.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let F=z[k];F===void 0&&(F=w.clone(),z[k]=F,E.addEventListener("dispose",R)),w=F}if(w.visible=E.visible,w.wireframe=E.wireframe,S===fi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=n.properties.get(w);P.light=A}return w}function y(M,E,A,S,w){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===fi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let k=t.update(M),z=M.material;if(Array.isArray(z)){let F=k.groups;for(let N=0,Y=F.length;N<Y;N++){let W=F[N],tt=z[W.materialIndex];if(tt&&tt.visible){let at=_(M,tt,S,w);M.onBeforeShadow(n,M,E,A,k,at,W),n.renderBufferDirect(A,null,k,at,M,W),M.onAfterShadow(n,M,E,A,k,at,W)}}}else if(z.visible){let F=_(M,z,S,w);M.onBeforeShadow(n,M,E,A,k,F,null),n.renderBufferDirect(A,null,k,F,M,null),M.onAfterShadow(n,M,E,A,k,F,null)}}let P=M.children;for(let k=0,z=P.length;k<z;k++)y(P[k],E,A,S,w)}function R(M){M.target.removeEventListener("dispose",R);for(let A in c){let S=c[A],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var tx={[Ml]:Sl,[El]:Cl,[Tl]:Rl,[Bs]:Al,[Sl]:Ml,[Cl]:El,[Rl]:Tl,[Al]:Bs};function ex(n,t){function e(){let U=!1,xt=new qe,Z=null,rt=new qe(0,0,0,0);return{setMask:function(St){Z!==St&&!U&&(n.colorMask(St,St,St,St),Z=St)},setLocked:function(St){U=St},setClear:function(St,wt,ee,Oe,rn){rn===!0&&(St*=Oe,wt*=Oe,ee*=Oe),xt.set(St,wt,ee,Oe),rt.equals(xt)===!1&&(n.clearColor(St,wt,ee,Oe),rt.copy(xt))},reset:function(){U=!1,Z=null,rt.set(-1,0,0,0)}}}function i(){let U=!1,xt=!1,Z=null,rt=null,St=null;return{setReversed:function(wt){if(xt!==wt){let ee=t.get("EXT_clip_control");xt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let Oe=St;St=null,this.setClear(Oe)}xt=wt},getReversed:function(){return xt},setTest:function(wt){wt?K(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(wt){Z!==wt&&!U&&(n.depthMask(wt),Z=wt)},setFunc:function(wt){if(xt&&(wt=tx[wt]),rt!==wt){switch(wt){case Ml:n.depthFunc(n.NEVER);break;case Sl:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=wt}},setLocked:function(wt){U=wt},setClear:function(wt){St!==wt&&(xt&&(wt=1-wt),n.clearDepth(wt),St=wt)},reset:function(){U=!1,Z=null,rt=null,St=null,xt=!1}}}function s(){let U=!1,xt=null,Z=null,rt=null,St=null,wt=null,ee=null,Oe=null,rn=null;return{setTest:function(Se){U||(Se?K(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(Se){xt!==Se&&!U&&(n.stencilMask(Se),xt=Se)},setFunc:function(Se,On,ri){(Z!==Se||rt!==On||St!==ri)&&(n.stencilFunc(Se,On,ri),Z=Se,rt=On,St=ri)},setOp:function(Se,On,ri){(wt!==Se||ee!==On||Oe!==ri)&&(n.stencilOp(Se,On,ri),wt=Se,ee=On,Oe=ri)},setLocked:function(Se){U=Se},setClear:function(Se){rn!==Se&&(n.clearStencil(Se),rn=Se)},reset:function(){U=!1,xt=null,Z=null,rt=null,St=null,wt=null,ee=null,Oe=null,rn=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,R=null,M=null,E=new $t(0,0,0),A=0,S=!1,w=null,L=null,P=null,k=null,z=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=Y>=2);let tt=null,at={},ot=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),It=new qe().fromArray(ot),X=new qe().fromArray(Dt);function it(U,xt,Z,rt){let St=new Uint8Array(4),wt=n.createTexture();n.bindTexture(U,wt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<Z;ee++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(xt+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return wt}let ht={};ht[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(Bs),dt(!1),Mt(a0),K(n.CULL_FACE),I(Ni);function K(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function yt(U,xt){return u[U]!==xt?(n.bindFramebuffer(U,xt),u[U]=xt,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xt),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function Bt(U,xt){let Z=d,rt=!1;if(U){Z=f.get(xt),Z===void 0&&(Z=[],f.set(xt,Z));let St=U.textures;if(Z.length!==St.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,ee=St.length;wt<ee;wt++)Z[wt]=n.COLOR_ATTACHMENT0+wt;Z.length=St.length,rt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,rt=!0);rt&&n.drawBuffers(Z)}function Qt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let gt={[ss]:n.FUNC_ADD,[Rd]:n.FUNC_SUBTRACT,[Ld]:n.FUNC_REVERSE_SUBTRACT};gt[Pd]=n.MIN,gt[Id]=n.MAX;let Gt={[Dd]:n.ZERO,[Nd]:n.ONE,[Fd]:n.SRC_COLOR,[wl]:n.SRC_ALPHA,[Vd]:n.SRC_ALPHA_SATURATE,[Od]:n.DST_COLOR,[kd]:n.DST_ALPHA,[Ud]:n.ONE_MINUS_SRC_COLOR,[bl]:n.ONE_MINUS_SRC_ALPHA,[Bd]:n.ONE_MINUS_DST_COLOR,[zd]:n.ONE_MINUS_DST_ALPHA,[Wd]:n.CONSTANT_COLOR,[Gd]:n.ONE_MINUS_CONSTANT_COLOR,[Hd]:n.CONSTANT_ALPHA,[qd]:n.ONE_MINUS_CONSTANT_ALPHA};function I(U,xt,Z,rt,St,wt,ee,Oe,rn,Se){if(U===Ni){v===!0&&(vt(n.BLEND),v=!1);return}if(v===!1&&(K(n.BLEND),v=!0),U!==Cd){if(U!==m||Se!==S){if((p!==ss||y!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,y=ss),Se)switch(U){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sr:n.blendFunc(n.ONE,n.ONE);break;case o0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case l0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case o0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case l0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,_=null,R=null,M=null,E.set(0,0,0),A=0,m=U,S=Se}return}St=St||xt,wt=wt||Z,ee=ee||rt,(xt!==p||St!==y)&&(n.blendEquationSeparate(gt[xt],gt[St]),p=xt,y=St),(Z!==x||rt!==_||wt!==R||ee!==M)&&(n.blendFuncSeparate(Gt[Z],Gt[rt],Gt[wt],Gt[ee]),x=Z,_=rt,R=wt,M=ee),(Oe.equals(E)===!1||rn!==A)&&(n.blendColor(Oe.r,Oe.g,Oe.b,rn),E.copy(Oe),A=rn),m=U,S=!1}function le(U,xt){U.side===Ue?vt(n.CULL_FACE):K(n.CULL_FACE);let Z=U.side===cn;xt&&(Z=!Z),dt(Z),U.blending===Us&&U.transparent===!1?I(Ni):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let rt=U.stencilWrite;o.setTest(rt),rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(U){w!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),w=U)}function Mt(U){U!==Ed?(K(n.CULL_FACE),U!==L&&(U===a0?n.cullFace(n.BACK):U===Td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),L=U}function ut(U){U!==P&&(N&&n.lineWidth(U),P=U)}function zt(U,xt,Z){U?(K(n.POLYGON_OFFSET_FILL),(k!==xt||z!==Z)&&(n.polygonOffset(xt,Z),k=xt,z=Z)):vt(n.POLYGON_OFFSET_FILL)}function At(U){U?K(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function C(U){U===void 0&&(U=n.TEXTURE0+F-1),tt!==U&&(n.activeTexture(U),tt=U)}function b(U,xt,Z){Z===void 0&&(tt===null?Z=n.TEXTURE0+F-1:Z=tt);let rt=at[Z];rt===void 0&&(rt={type:void 0,texture:void 0},at[Z]=rt),(rt.type!==U||rt.texture!==xt)&&(tt!==Z&&(n.activeTexture(Z),tt=Z),n.bindTexture(U,xt||ht[U]),rt.type=U,rt.texture=xt)}function V(){let U=at[tt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(U){It.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),It.copy(U))}function Lt(U){X.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function pe(U,xt){let Z=c.get(xt);Z===void 0&&(Z=new WeakMap,c.set(xt,Z));let rt=Z.get(U);rt===void 0&&(rt=n.getUniformBlockIndex(xt,U.name),Z.set(U,rt))}function se(U,xt){let rt=c.get(xt).get(U);l.get(xt)!==rt&&(n.uniformBlockBinding(xt,rt,U.__bindingPointIndex),l.set(xt,rt))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,at={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,R=null,M=null,E=new $t(0,0,0),A=0,S=!1,w=null,L=null,P=null,k=null,z=null,It.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:vt,bindFramebuffer:yt,drawBuffers:Bt,useProgram:Qt,setBlending:I,setMaterial:le,setFlipSided:dt,setCullFace:Mt,setLineWidth:ut,setPolygonOffset:zt,setScissorTest:At,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:Rt,texImage3D:Yt,updateUBOMapping:pe,uniformBlockBinding:se,texStorage2D:ce,texStorage3D:lt,texSubImage2D:J,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:Kt,viewport:Lt,reset:Ce}}function su(n,t,e,i){let s=nx(i);switch(e){case uu:return n*t;case du:return n*t;case pu:return n*t*2;case mu:return n*t/s.components*s.byteLength;case Bc:return n*t/s.components*s.byteLength;case gu:return n*t*2/s.components*s.byteLength;case Vc:return n*t*2/s.components*s.byteLength;case fu:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case Wc:return n*t*4/s.components*s.byteLength;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case La:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Nl:case Ul:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ia:case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vu:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(n){switch(n){case gi:case lu:return{byteLength:1,components:1};case Er:case cu:case ds:return{byteLength:2,components:1};case zc:case Oc:return{byteLength:2,components:4};case Fn:case kc:case Hn:return{byteLength:4,components:1};case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ix(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Fa("canvas")}function v(C,b,V){let j=1,Q=At(C);if((Q.width>V||Q.height>V)&&(j=V/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(j*Q.width),Ct=Math.floor(j*Q.height);u===void 0&&(u=g(J,Ct));let ft=b?g(J,Ct):u;return ft.width=J,ft.height=Ct,ft.getContext("2d").drawImage(C,0,0,J,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+J+"x"+Ct+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,b,V,j,Q=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=b;if(b===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),b===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),b===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),b===n.RGBA){let Ct=Q?Ka:ge.getTransfer(j);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=Ct===Ae?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(C,b){let V;return C?b===null||b===Fn||b===Gs?V=n.DEPTH24_STENCIL8:b===Hn?V=n.DEPTH32F_STENCIL8:b===Er&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fn||b===Gs?V=n.DEPTH_COMPONENT24:b===Hn?V=n.DEPTH_COMPONENT32F:b===Er&&(V=n.DEPTH_COMPONENT16),V}function R(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function M(C){let b=C.target;b.removeEventListener("dispose",M),A(b),b.isVideoTexture&&h.delete(b)}function E(C){let b=C.target;b.removeEventListener("dispose",E),w(b)}function A(C){let b=i.get(C);if(b.__webglInit===void 0)return;let V=C.source,j=f.get(V);if(j){let Q=j[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(C),Object.keys(j).length===0&&f.delete(V)}i.remove(C)}function S(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let V=C.source,j=f.get(V);delete j[b.__cacheKey],a.memory.textures--}function w(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Q=0;Q<b.__webglFramebuffer[j].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[j][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=C.textures;for(let j=0,Q=V.length;j<Q;j++){let J=i.get(V[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(V[j])}i.remove(C)}let L=0;function P(){L=0}function k(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function F(C,b){let V=i.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,C,b);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function N(C,b){let V=i.get(C);if(C.version>0&&V.__version!==C.version){X(V,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function Y(C,b){let V=i.get(C);if(C.version>0&&V.__version!==C.version){X(V,C,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function W(C,b){let V=i.get(C);if(C.version>0&&V.__version!==C.version){it(V,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let tt={[Il]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},at={[Be]:n.NEAREST,[ep]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[qo]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},ot={[ap]:n.NEVER,[fp]:n.ALWAYS,[op]:n.LESS,[xu]:n.LEQUAL,[lp]:n.EQUAL,[up]:n.GEQUAL,[cp]:n.GREATER,[hp]:n.NOTEQUAL};function Dt(C,b){if(b.type===Hn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===qo||b.magFilter===aa||b.magFilter===ls||b.minFilter===ln||b.minFilter===qo||b.minFilter===aa||b.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,tt[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,tt[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,tt[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,at[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Be||b.minFilter!==aa&&b.minFilter!==ls||b.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function It(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",M));let j=b.source,Q=f.get(j);Q===void 0&&(Q={},f.set(j,Q));let J=z(b);if(J!==C.__cacheKey){Q[J]===void 0&&(Q[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[J].usedTimes++;let Ct=Q[C.__cacheKey];Ct!==void 0&&(Q[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(b)),C.__cacheKey=J,C.__webglTexture=Q[J].texture}return V}function X(C,b,V){let j=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=n.TEXTURE_3D);let Q=It(C,b),J=b.source;e.bindTexture(j,C.__webglTexture,n.TEXTURE0+V);let Ct=i.get(J);if(J.version!==Ct.__version||Q===!0){e.activeTexture(n.TEXTURE0+V);let ft=ge.getPrimaries(ge.workingColorSpace),_t=b.colorSpace===Ii?null:ge.getPrimaries(b.colorSpace),ce=b.colorSpace===Ii||ft===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let lt=v(b.image,!1,s.maxTextureSize);lt=zt(b,lt);let Rt=r.convert(b.format,b.colorSpace),Yt=r.convert(b.type),Kt=_(b.internalFormat,Rt,Yt,b.colorSpace,b.isVideoTexture);Dt(j,b);let Lt,pe=b.mipmaps,se=b.isVideoTexture!==!0,Ce=Ct.__version===void 0||Q===!0,U=J.dataReady,xt=R(b,lt);if(b.isDepthTexture)Kt=y(b.format===Hs,b.type),Ce&&(se?e.texStorage2D(n.TEXTURE_2D,1,Kt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Kt,lt.width,lt.height,0,Rt,Yt,null));else if(b.isDataTexture)if(pe.length>0){se&&Ce&&e.texStorage2D(n.TEXTURE_2D,xt,Kt,pe[0].width,pe[0].height);for(let Z=0,rt=pe.length;Z<rt;Z++)Lt=pe[Z],se?U&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Rt,Yt,Lt.data):e.texImage2D(n.TEXTURE_2D,Z,Kt,Lt.width,Lt.height,0,Rt,Yt,Lt.data);b.generateMipmaps=!1}else se?(Ce&&e.texStorage2D(n.TEXTURE_2D,xt,Kt,lt.width,lt.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,Rt,Yt,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,lt.width,lt.height,0,Rt,Yt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Kt,pe[0].width,pe[0].height,lt.depth);for(let Z=0,rt=pe.length;Z<rt;Z++)if(Lt=pe[Z],b.format!==Tn)if(Rt!==null)if(se){if(U)if(b.layerUpdates.size>0){let St=su(Lt.width,Lt.height,b.format,b.type);for(let wt of b.layerUpdates){let ee=Lt.data.subarray(wt*St/Lt.data.BYTES_PER_ELEMENT,(wt+1)*St/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,wt,Lt.width,Lt.height,1,Rt,ee)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Lt.width,Lt.height,lt.depth,Rt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Kt,Lt.width,Lt.height,lt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Lt.width,Lt.height,lt.depth,Rt,Yt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Kt,Lt.width,Lt.height,lt.depth,0,Rt,Yt,Lt.data)}else{se&&Ce&&e.texStorage2D(n.TEXTURE_2D,xt,Kt,pe[0].width,pe[0].height);for(let Z=0,rt=pe.length;Z<rt;Z++)Lt=pe[Z],b.format!==Tn?Rt!==null?se?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Rt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Kt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?U&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Rt,Yt,Lt.data):e.texImage2D(n.TEXTURE_2D,Z,Kt,Lt.width,Lt.height,0,Rt,Yt,Lt.data)}else if(b.isDataArrayTexture)if(se){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Kt,lt.width,lt.height,lt.depth),U)if(b.layerUpdates.size>0){let Z=su(lt.width,lt.height,b.format,b.type);for(let rt of b.layerUpdates){let St=lt.data.subarray(rt*Z/lt.data.BYTES_PER_ELEMENT,(rt+1)*Z/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,Rt,Yt,St)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Rt,Yt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,lt.width,lt.height,lt.depth,0,Rt,Yt,lt.data);else if(b.isData3DTexture)se?(Ce&&e.texStorage3D(n.TEXTURE_3D,xt,Kt,lt.width,lt.height,lt.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Rt,Yt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,lt.width,lt.height,lt.depth,0,Rt,Yt,lt.data);else if(b.isFramebufferTexture){if(Ce)if(se)e.texStorage2D(n.TEXTURE_2D,xt,Kt,lt.width,lt.height);else{let Z=lt.width,rt=lt.height;for(let St=0;St<xt;St++)e.texImage2D(n.TEXTURE_2D,St,Kt,Z,rt,0,Rt,Yt,null),Z>>=1,rt>>=1}}else if(pe.length>0){if(se&&Ce){let Z=At(pe[0]);e.texStorage2D(n.TEXTURE_2D,xt,Kt,Z.width,Z.height)}for(let Z=0,rt=pe.length;Z<rt;Z++)Lt=pe[Z],se?U&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Rt,Yt,Lt):e.texImage2D(n.TEXTURE_2D,Z,Kt,Rt,Yt,Lt);b.generateMipmaps=!1}else if(se){if(Ce){let Z=At(lt);e.texStorage2D(n.TEXTURE_2D,xt,Kt,Z.width,Z.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Yt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Kt,Rt,Yt,lt);m(b)&&p(j),Ct.__version=J.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function it(C,b,V){if(b.image.length!==6)return;let j=It(C,b),Q=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let J=i.get(Q);if(Q.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let Ct=ge.getPrimaries(ge.workingColorSpace),ft=b.colorSpace===Ii?null:ge.getPrimaries(b.colorSpace),_t=b.colorSpace===Ii||Ct===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,Rt=[];for(let rt=0;rt<6;rt++)!ce&&!lt?Rt[rt]=v(b.image[rt],!0,s.maxCubemapSize):Rt[rt]=lt?b.image[rt].image:b.image[rt],Rt[rt]=zt(b,Rt[rt]);let Yt=Rt[0],Kt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),pe=_(b.internalFormat,Kt,Lt,b.colorSpace),se=b.isVideoTexture!==!0,Ce=J.__version===void 0||j===!0,U=Q.dataReady,xt=R(b,Yt);Dt(n.TEXTURE_CUBE_MAP,b);let Z;if(ce){se&&Ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,pe,Yt.width,Yt.height);for(let rt=0;rt<6;rt++){Z=Rt[rt].mipmaps;for(let St=0;St<Z.length;St++){let wt=Z[St];b.format!==Tn?Kt!==null?se?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,wt.width,wt.height,Kt,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,pe,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,wt.width,wt.height,Kt,Lt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,pe,wt.width,wt.height,0,Kt,Lt,wt.data)}}}else{if(Z=b.mipmaps,se&&Ce){Z.length>0&&xt++;let rt=At(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,pe,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){se?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt[rt].width,Rt[rt].height,Kt,Lt,Rt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,pe,Rt[rt].width,Rt[rt].height,0,Kt,Lt,Rt[rt].data);for(let St=0;St<Z.length;St++){let ee=Z[St].image[rt].image;se?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,ee.width,ee.height,Kt,Lt,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,pe,ee.width,ee.height,0,Kt,Lt,ee.data)}}else{se?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Kt,Lt,Rt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,pe,Kt,Lt,Rt[rt]);for(let St=0;St<Z.length;St++){let wt=Z[St];se?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Kt,Lt,wt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,pe,Kt,Lt,wt.image[rt])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),J.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ht(C,b,V,j,Q,J){let Ct=r.convert(V.format,V.colorSpace),ft=r.convert(V.type),_t=_(V.internalFormat,Ct,ft,V.colorSpace),ce=i.get(b),lt=i.get(V);if(lt.__renderTarget=b,!ce.__hasExternalTextures){let Rt=Math.max(1,b.width>>J),Yt=Math.max(1,b.height>>J);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,J,_t,Rt,Yt,b.depth,0,Ct,ft,null):e.texImage2D(Q,J,_t,Rt,Yt,0,Ct,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Mt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,lt.__webglTexture,0,dt(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,lt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(C,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let j=b.depthTexture,Q=j&&j.isDepthTexture?j.type:null,J=y(b.stencilBuffer,Q),Ct=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=dt(b);Mt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,J,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,J,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,J,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,C)}else{let j=b.textures;for(let Q=0;Q<j.length;Q++){let J=j[Q],Ct=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),_t=_(J.internalFormat,Ct,ft,J.colorSpace),ce=dt(b);V&&Mt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,_t,b.width,b.height):Mt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,_t,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,_t,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);let Q=j.__webglTexture,J=dt(b);if(b.depthTexture.format===ks)Mt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Hs)Mt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function yt(C){let b=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");vt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=n.createRenderbuffer(),K(b.__webglDepthbuffer[j],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),K(b.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(C,b,V){let j=i.get(C);b!==void 0&&ht(j.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&yt(C)}function Qt(C){let b=C.texture,V=i.get(C),j=i.get(b);C.addEventListener("dispose",E);let Q=C.textures,J=C.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=b.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let _t=0;_t<b.mipmaps.length;_t++)V.__webglFramebuffer[ft][_t]=n.createFramebuffer()}else V.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)V.__webglFramebuffer[ft]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ft=0,_t=Q.length;ft<_t;ft++){let ce=i.get(Q[ft]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<Q.length;ft++){let _t=Q[ft];V.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let ce=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),Rt=_(_t.internalFormat,ce,lt,_t.colorSpace,C.isXRRenderTarget===!0),Yt=dt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Rt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),K(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)ht(V.__webglFramebuffer[ft][_t],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else ht(V.__webglFramebuffer[ft],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ft=0,_t=Q.length;ft<_t;ft++){let ce=Q[ft],lt=i.get(ce);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),Dt(n.TEXTURE_2D,ce),ht(V.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(ce)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,j.__webglTexture),Dt(ft,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)ht(V.__webglFramebuffer[_t],C,b,n.COLOR_ATTACHMENT0,ft,_t);else ht(V.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,ft,0);m(b)&&p(ft),e.unbindTexture()}C.depthBuffer&&yt(C)}function gt(C){let b=C.textures;for(let V=0,j=b.length;V<j;V++){let Q=b[V];if(m(Q)){let J=x(C),Ct=i.get(Q).__webglTexture;e.bindTexture(J,Ct),p(J),e.unbindTexture()}}}let Gt=[],I=[];function le(C){if(C.samples>0){if(Mt(C)===!1){let b=C.textures,V=C.width,j=C.height,Q=n.COLOR_BUFFER_BIT,J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(C),ft=b.length>1;if(ft)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let ce=i.get(b[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,Q,n.NEAREST),l===!0&&(Gt.length=0,I.length=0,Gt.push(n.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Gt.push(J),I.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let ce=i.get(b[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,ce,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function zt(C,b){let V=C.colorSpace,j=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Bi&&V!==Ii&&(ge.getTransfer(V)===Ae?(j!==Tn||Q!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function At(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Bt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Mt}function sx(n,t){function e(i,s=Ii){let r,a=ge.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lu)return n.BYTE;if(i===cu)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===Fn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===ds)return n.HALF_FLOAT;if(i===uu)return n.ALPHA;if(i===fu)return n.RGB;if(i===Tn)return n.RGBA;if(i===du)return n.LUMINANCE;if(i===pu)return n.LUMINANCE_ALPHA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===mu)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===gu)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===Ca||i===Ra||i===La||i===Pa)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nl||i===Fl||i===Ul||i===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Ol||i===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===Ol)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vl||i===Wl||i===Gl||i===Hl||i===ql||i===Xl||i===Yl||i===$l||i===Kl||i===Zl||i===Jl||i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ia||i===ec||i===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ia)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vu||i===ic||i===sc||i===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bc=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Di=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rx={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new de({vertexShader:ax,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends ki{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new Mc,m=e.getContextAttributes(),p=null,x=null,_=[],y=[],R=new fe,M=null,E=new sn;E.viewport=new qe;let A=new sn;A.viewport=new qe;let S=[E,A],w=new bc,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=_[X];return it===void 0&&(it=new Mr,_[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=_[X];return it===void 0&&(it=new Mr,_[X]=it),it.getGripSpace()},this.getHand=function(X){let it=_[X];return it===void 0&&(it=new Mr,_[X]=it),it.getHandSpace()};function k(X){let it=y.indexOf(X.inputSource);if(it===-1)return;let ht=_[it];ht!==void 0&&(ht.update(X.inputSource,X.frame,c||a),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",F);for(let X=0;X<_.length;X++){let it=y[X];it!==null&&(y[X]=null,_[X].disconnect(it))}L=null,P=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new nn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,ht=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Hs:ks,ht=m.stencil?Gs:Fn);let vt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new nn(f.textureWidth,f.textureHeight,{format:Tn,type:gi,depthTexture:new xi(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(X){for(let it=0;it<X.removed.length;it++){let ht=X.removed[it],K=y.indexOf(ht);K>=0&&(y[K]=null,_[K].disconnect(ht))}for(let it=0;it<X.added.length;it++){let ht=X.added[it],K=y.indexOf(ht);if(K===-1){for(let yt=0;yt<_.length;yt++)if(yt>=y.length){y.push(ht),K=yt;break}else if(y[yt]===null){y[yt]=ht,K=yt;break}if(K===-1)break}let vt=_[K];vt&&vt.connect(ht)}}let N=new D,Y=new D;function W(X,it,ht){N.setFromMatrixPosition(it.matrixWorld),Y.setFromMatrixPosition(ht.matrixWorld);let K=N.distanceTo(Y),vt=it.projectionMatrix.elements,yt=ht.projectionMatrix.elements,Bt=vt[14]/(vt[10]-1),Qt=vt[14]/(vt[10]+1),gt=(vt[9]+1)/vt[5],Gt=(vt[9]-1)/vt[5],I=(vt[8]-1)/vt[0],le=(yt[8]+1)/yt[0],dt=Bt*I,Mt=Bt*le,ut=K/(-I+le),zt=ut*-I;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(zt),X.translateZ(ut),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),vt[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let At=Bt+ut,C=Qt+ut,b=dt-zt,V=Mt+(K-zt),j=gt*Qt/C*At,Q=Gt*Qt/C*At;X.projectionMatrix.makePerspective(b,V,j,Q,At,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function tt(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let it=X.near,ht=X.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),w.near=A.near=E.near=it,w.far=A.far=E.far=ht,(L!==w.near||P!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,P=w.far),E.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,w.layers.mask=E.layers.mask|A.layers.mask;let K=X.parent,vt=w.cameras;tt(w,K);for(let yt=0;yt<vt.length;yt++)tt(vt[yt],K);vt.length===2?W(w,E,A):w.projectionMatrix.copy(E.projectionMatrix),at(X,w,K)};function at(X,it,ht){ht===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=oc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let ot=null;function Dt(X,it){if(h=it.getViewerPose(c||a),g=it,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let K=!1;ht.length!==w.cameras.length&&(w.cameras.length=0,K=!0);for(let yt=0;yt<ht.length;yt++){let Bt=ht[yt],Qt=null;if(d!==null)Qt=d.getViewport(Bt);else{let Gt=u.getViewSubImage(f,Bt);Qt=Gt.viewport,yt===0&&(t.setRenderTargetTextures(x,Gt.colorTexture,f.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(x))}let gt=S[yt];gt===void 0&&(gt=new sn,gt.layers.enable(yt),gt.viewport=new qe,S[yt]=gt),gt.matrix.fromArray(Bt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Bt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),yt===0&&(w.matrix.copy(gt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),K===!0&&w.cameras.push(gt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let yt=u.getDepthInformation(ht[0]);yt&&yt.isValid&&yt.texture&&v.init(t,yt,s.renderState)}}for(let ht=0;ht<_.length;ht++){let K=y[ht],vt=_[ht];K!==null&&vt!==void 0&&vt.update(K,it,c||a)}ot&&ot(X,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let It=new bu;It.setAnimationLoop(Dt),this.setAnimationLoop=function(X){ot=X},this.dispose=function(){}}},ns=new vi,lx=new ve;function cx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,wu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,ns.copy(y),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(ns)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hx(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let R=_.program;i.updateUBOMapping(x,R);let M=t.render.frame;r[x.id]!==M&&(f(x),r[x.id]=M)}function h(x){let _=u();x.__bindingPointIndex=_;let y=n.createBuffer(),R=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],y=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,E=y.length;M<E;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let S=0,w=A.length;S<w;S++){let L=A[S];if(d(L,M,S,R)===!0){let P=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],z=0;for(let F=0;F<k.length;F++){let N=k[F],Y=v(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,P+z,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,_,y,R){let M=x.value,E=_+"_"+y;if(R[E]===void 0)return typeof M=="number"||typeof M=="boolean"?R[E]=M:R[E]=M.clone(),!0;{let A=R[E];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return R[E]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(x){let _=x.uniforms,y=0,R=16;for(let E=0,A=_.length;E<A;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,L=S.length;w<L;w++){let P=S[w],k=Array.isArray(P.value)?P.value:[P.value];for(let z=0,F=k.length;z<F;z++){let N=k[z],Y=v(N),W=y%R,tt=W%Y.boundary,at=W+tt;y+=tt,at!==0&&R-at<Y.storage&&(y+=R-at),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=Y.storage}}}let M=y%R;return M>0&&(y+=R-M),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var qa=class{constructor(t={}){let{canvas:e=pp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=Fi,this.toneMappingExposure=1;let y=this,R=!1,M=0,E=0,A=null,S=-1,w=null,L=new qe,P=new qe,k=null,z=new $t(0),F=0,N=e.width,Y=e.height,W=1,tt=null,at=null,ot=new qe(0,0,N,Y),Dt=new qe(0,0,N,Y),It=!1,X=new Ga,it=!1,ht=!1,K=new ve,vt=new ve,yt=new D,Bt=new qe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Gt(){return A===null?W:1}let I=i;function le(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uc}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",wt,!1),I===null){let O="webgl2";if(I=le(O,T),I===null)throw le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let dt,Mt,ut,zt,At,C,b,V,j,Q,J,Ct,ft,_t,ce,lt,Rt,Yt,Kt,Lt,pe,se,Ce,U;function xt(){dt=new Tv(I),dt.init(),se=new sx(I,dt),Mt=new _v(I,dt,t,se),ut=new ex(I,dt),Mt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),zt=new Rv(I),At=new W1,C=new ix(I,dt,ut,At,Mt,se,zt),b=new bv(y),V=new Ev(y),j=new Up(I),Ce=new xv(I,j),Q=new Av(I,j,zt,Ce),J=new Pv(I,Q,j,zt),Kt=new Lv(I,Mt,C),lt=new wv(At),Ct=new V1(y,b,V,dt,Mt,Ce,lt),ft=new cx(y,At),_t=new H1,ce=new Z1(dt),Yt=new vv(y,b,V,ut,J,d,l),Rt=new Q1(y,J,Mt),U=new hx(I,zt,Mt,ut),Lt=new yv(I,dt,zt),pe=new Cv(I,dt,zt),zt.programs=Ct.programs,y.capabilities=Mt,y.extensions=dt,y.properties=At,y.renderLists=_t,y.shadowMap=Rt,y.state=ut,y.info=zt}xt();let Z=new Sc(y,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(N,Y,!1))},this.getSize=function(T){return T.set(N,Y)},this.setSize=function(T,O,G=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,Y=O,e.width=Math.floor(T*W),e.height=Math.floor(O*W),G===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(N*W,Y*W).floor()},this.setDrawingBufferSize=function(T,O,G){N=T,Y=O,W=G,e.width=Math.floor(T*G),e.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,O,G,H){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,O,G,H),ut.viewport(L.copy(ot).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Dt)},this.setScissor=function(T,O,G,H){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,O,G,H),ut.scissor(P.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(T){ut.setScissorTest(It=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(T=!0,O=!0,G=!0){let H=0;if(T){let B=!1;if(A!==null){let ct=A.texture.format;B=ct===Wc||ct===Vc||ct===Bc}if(B){let ct=A.texture.type,bt=ct===gi||ct===Fn||ct===Er||ct===Gs||ct===zc||ct===Oc,Nt=Yt.getClearColor(),Ft=Yt.getClearAlpha(),Jt=Nt.r,ne=Nt.g,Ut=Nt.b;bt?(g[0]=Jt,g[1]=ne,g[2]=Ut,g[3]=Ft,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Jt,v[1]=ne,v[2]=Ut,v[3]=Ft,I.clearBufferiv(I.COLOR,0,v))}else H|=I.COLOR_BUFFER_BIT}O&&(H|=I.DEPTH_BUFFER_BIT),G&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),_t.dispose(),ce.dispose(),At.dispose(),b.dispose(),V.dispose(),J.dispose(),Ce.dispose(),U.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",jh),Z.removeEventListener("sessionend",Qh),Zi.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=zt.autoReset,O=Rt.enabled,G=Rt.autoUpdate,H=Rt.needsUpdate,B=Rt.type;xt(),zt.autoReset=T,Rt.enabled=O,Rt.autoUpdate=G,Rt.needsUpdate=H,Rt.type=B}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let O=T.target;O.removeEventListener("dispose",ee),Oe(O)}function Oe(T){rn(T),At.remove(T)}function rn(T){let O=At.get(T).programs;O!==void 0&&(O.forEach(function(G){Ct.releaseProgram(G)}),T.isShaderMaterial&&Ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,H,B,ct){O===null&&(O=Qt);let bt=B.isMesh&&B.matrixWorld.determinant()<0,Nt=_d(T,O,G,H,B);ut.setMaterial(H,bt);let Ft=G.index,Jt=1;if(H.wireframe===!0){if(Ft=Q.getWireframeAttribute(G),Ft===void 0)return;Jt=2}let ne=G.drawRange,Ut=G.attributes.position,xe=ne.start*Jt,Re=(ne.start+ne.count)*Jt;ct!==null&&(xe=Math.max(xe,ct.start*Jt),Re=Math.min(Re,(ct.start+ct.count)*Jt)),Ft!==null?(xe=Math.max(xe,0),Re=Math.min(Re,Ft.count)):Ut!=null&&(xe=Math.max(xe,0),Re=Math.min(Re,Ut.count));let Le=Re-xe;if(Le<0||Le===1/0)return;Ce.setup(B,H,Nt,G,Ft);let gn,_e=Lt;if(Ft!==null&&(gn=j.get(Ft),_e=pe,_e.setIndex(gn)),B.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*Gt()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(B.isLine){let Vt=H.linewidth;Vt===void 0&&(Vt=1),ut.setLineWidth(Vt*Gt()),B.isLineSegments?_e.setMode(I.LINES):B.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else B.isPoints?_e.setMode(I.POINTS):B.isSprite&&_e.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)_e.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))_e.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Vt=B._multiDrawStarts,ai=B._multiDrawCounts,we=B._multiDrawCount,Bn=Ft?j.get(Ft).bytesPerElement:1,_s=At.get(H).currentProgram.getUniforms();for(let Mn=0;Mn<we;Mn++)_s.setValue(I,"_gl_DrawID",Mn),_e.render(Vt[Mn]/Bn,ai[Mn])}else if(B.isInstancedMesh)_e.renderInstances(xe,Le,B.count);else if(G.isInstancedBufferGeometry){let Vt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ai=Math.min(G.instanceCount,Vt);_e.renderInstances(xe,Le,ai)}else _e.render(xe,Le)};function Se(T,O,G){T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,ra(T,O,G),T.side=Ui,T.needsUpdate=!0,ra(T,O,G),T.side=Ue):ra(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=ce.get(G),p.init(O),_.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let H=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let Nt=ct[bt];Se(Nt,G,B),H.add(Nt)}else Se(ct,G,B),H.add(ct)}),_.pop(),p=null,H},this.compileAsync=function(T,O,G=null){let H=this.compile(T,O,G);return new Promise(B=>{function ct(){if(H.forEach(function(bt){At.get(bt).currentProgram.isReady()&&H.delete(bt)}),H.size===0){B(T);return}setTimeout(ct,10)}dt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let On=null;function ri(T){On&&On(T)}function jh(){Zi.stop()}function Qh(){Zi.start()}let Zi=new bu;Zi.setAnimationLoop(ri),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(T){On=T,Z.setAnimationLoop(T),T===null?Zi.stop():Zi.start()},Z.addEventListener("sessionstart",jh),Z.addEventListener("sessionend",Qh),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,A),p=ce.get(T,_.length),p.init(O),_.push(p),vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(vt),ht=this.localClippingEnabled,it=lt.init(this.clippingPlanes,ht),m=_t.get(T,x.length),m.init(),x.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&Ho(ct,O,-1/0,y.sortObjects)}Ho(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(tt,at),gt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,gt&&Yt.addToRenderList(m,T),this.info.render.frame++,it===!0&&lt.beginShadows();let G=p.state.shadowsArray;Rt.render(G,T,O),it===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ct=O.cameras;if(B.length>0)for(let bt=0,Nt=ct.length;bt<Nt;bt++){let Ft=ct[bt];e0(H,B,T,Ft)}gt&&Yt.render(T);for(let bt=0,Nt=ct.length;bt<Nt;bt++){let Ft=ct[bt];t0(m,T,Ft,Ft.viewport)}}else B.length>0&&e0(H,B,T,O),gt&&Yt.render(T),t0(m,T,O);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(y,T,O),Ce.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],it===!0&&lt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ho(T,O,G,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){H&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let bt=J.update(T),Nt=T.material;Nt.visible&&m.push(T,bt,Nt,G,Bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){let bt=J.update(T),Nt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Bt.copy(bt.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Nt)){let Ft=bt.groups;for(let Jt=0,ne=Ft.length;Jt<ne;Jt++){let Ut=Ft[Jt],xe=Nt[Ut.materialIndex];xe&&xe.visible&&m.push(T,bt,xe,G,Bt.z,Ut)}}else Nt.visible&&m.push(T,bt,Nt,G,Bt.z,null)}}let ct=T.children;for(let bt=0,Nt=ct.length;bt<Nt;bt++)Ho(ct[bt],O,G,H)}function t0(T,O,G,H){let B=T.opaque,ct=T.transmissive,bt=T.transparent;p.setupLightsView(G),it===!0&&lt.setGlobalState(y.clippingPlanes,G),H&&ut.viewport(L.copy(H)),B.length>0&&sa(B,O,G),ct.length>0&&sa(ct,O,G),bt.length>0&&sa(bt,O,G),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function e0(T,O,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new nn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ds:gi,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let ct=p.state.transmissionRenderTarget[H.id],bt=H.viewport||L;ct.setSize(bt.z,bt.w);let Nt=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(z),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),gt&&Yt.render(G);let Ft=y.toneMapping;y.toneMapping=Fi;let Jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),it===!0&&lt.setGlobalState(y.clippingPlanes,H),sa(T,G,H),C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ut=0,xe=O.length;Ut<xe;Ut++){let Re=O[Ut],Le=Re.object,gn=Re.geometry,_e=Re.material,Vt=Re.group;if(_e.side===Ue&&Le.layers.test(H.layers)){let ai=_e.side;_e.side=cn,_e.needsUpdate=!0,n0(Le,G,H,gn,_e,Vt),_e.side=ai,_e.needsUpdate=!0,ne=!0}}ne===!0&&(C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct))}y.setRenderTarget(Nt),y.setClearColor(z,F),Jt!==void 0&&(H.viewport=Jt),y.toneMapping=Ft}function sa(T,O,G){let H=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ct=T.length;B<ct;B++){let bt=T[B],Nt=bt.object,Ft=bt.geometry,Jt=H===null?bt.material:H,ne=bt.group;Nt.layers.test(G.layers)&&n0(Nt,O,G,Ft,Jt,ne)}}function n0(T,O,G,H,B,ct){T.onBeforeRender(y,O,G,H,B,ct),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,O,G,H,T,ct),B.transparent===!0&&B.side===Ue&&B.forceSinglePass===!1?(B.side=cn,B.needsUpdate=!0,y.renderBufferDirect(G,O,H,B,T,ct),B.side=Ui,B.needsUpdate=!0,y.renderBufferDirect(G,O,H,B,T,ct),B.side=Ue):y.renderBufferDirect(G,O,H,B,T,ct),T.onAfterRender(y,O,G,H,B,ct)}function ra(T,O,G){O.isScene!==!0&&(O=Qt);let H=At.get(T),B=p.state.lights,ct=p.state.shadowsArray,bt=B.state.version,Nt=Ct.getParameters(T,B.state,ct,O,G),Ft=Ct.getProgramCacheKey(Nt),Jt=H.programs;H.environment=T.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(T.isMeshStandardMaterial?V:b).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",ee),Jt=new Map,H.programs=Jt);let ne=Jt.get(Ft);if(ne!==void 0){if(H.currentProgram===ne&&H.lightsStateVersion===bt)return s0(T,Nt),ne}else Nt.uniforms=Ct.getUniforms(T),T.onBeforeCompile(Nt,y),ne=Ct.acquireProgram(Nt,Ft),Jt.set(Ft,ne),H.uniforms=Nt.uniforms;let Ut=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),s0(T,Nt),H.needsLights=bd(T),H.lightsStateVersion=bt,H.needsLights&&(Ut.ambientLightColor.value=B.state.ambient,Ut.lightProbe.value=B.state.probe,Ut.directionalLights.value=B.state.directional,Ut.directionalLightShadows.value=B.state.directionalShadow,Ut.spotLights.value=B.state.spot,Ut.spotLightShadows.value=B.state.spotShadow,Ut.rectAreaLights.value=B.state.rectArea,Ut.ltc_1.value=B.state.rectAreaLTC1,Ut.ltc_2.value=B.state.rectAreaLTC2,Ut.pointLights.value=B.state.point,Ut.pointLightShadows.value=B.state.pointShadow,Ut.hemisphereLights.value=B.state.hemi,Ut.directionalShadowMap.value=B.state.directionalShadowMap,Ut.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ut.spotShadowMap.value=B.state.spotShadowMap,Ut.spotLightMatrix.value=B.state.spotLightMatrix,Ut.spotLightMap.value=B.state.spotLightMap,Ut.pointShadowMap.value=B.state.pointShadowMap,Ut.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=ne,H.uniformsList=null,ne}function i0(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Os.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function s0(T,O){let G=At.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function _d(T,O,G,H,B){O.isScene!==!0&&(O=Qt),C.resetTextureUnits();let ct=O.fog,bt=H.isMeshStandardMaterial?O.environment:null,Nt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bi,Ft=(H.isMeshStandardMaterial?V:b).get(H.envMap||bt),Jt=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ne=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ut=!!G.morphAttributes.position,xe=!!G.morphAttributes.normal,Re=!!G.morphAttributes.color,Le=Fi;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=y.toneMapping);let gn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=gn!==void 0?gn.length:0,Vt=At.get(H),ai=p.state.lights;if(it===!0&&(ht===!0||T!==w)){let In=T===w&&H.id===S;lt.setState(H,T,In)}let we=!1;H.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ai.state.version||Vt.outputColorSpace!==Nt||B.isBatchedMesh&&Vt.batching===!1||!B.isBatchedMesh&&Vt.batching===!0||B.isBatchedMesh&&Vt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Vt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Vt.instancing===!1||!B.isInstancedMesh&&Vt.instancing===!0||B.isSkinnedMesh&&Vt.skinning===!1||!B.isSkinnedMesh&&Vt.skinning===!0||B.isInstancedMesh&&Vt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Vt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Vt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Vt.instancingMorph===!1&&B.morphTexture!==null||Vt.envMap!==Ft||H.fog===!0&&Vt.fog!==ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==lt.numPlanes||Vt.numIntersection!==lt.numIntersection)||Vt.vertexAlphas!==Jt||Vt.vertexTangents!==ne||Vt.morphTargets!==Ut||Vt.morphNormals!==xe||Vt.morphColors!==Re||Vt.toneMapping!==Le||Vt.morphTargetsCount!==_e)&&(we=!0):(we=!0,Vt.__version=H.version);let Bn=Vt.currentProgram;we===!0&&(Bn=ra(H,O,B));let _s=!1,Mn=!1,pr=!1,Pe=Bn.getUniforms(),jn=Vt.uniforms;if(ut.useProgram(Bn.program)&&(_s=!0,Mn=!0,pr=!0),H.id!==S&&(S=H.id,Mn=!0),_s||w!==T){ut.buffers.depth.getReversed()?(K.copy(T.projectionMatrix),gp(K),vp(K),Pe.setValue(I,"projectionMatrix",K)):Pe.setValue(I,"projectionMatrix",T.projectionMatrix),Pe.setValue(I,"viewMatrix",T.matrixWorldInverse);let Si=Pe.map.cameraPosition;Si!==void 0&&Si.setValue(I,yt.setFromMatrixPosition(T.matrixWorld)),Mt.logarithmicDepthBuffer&&Pe.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Pe.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Mn=!0,pr=!0)}if(B.isSkinnedMesh){Pe.setOptional(I,B,"bindMatrix"),Pe.setOptional(I,B,"bindMatrixInverse");let In=B.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Pe.setValue(I,"boneTexture",In.boneTexture,C))}B.isBatchedMesh&&(Pe.setOptional(I,B,"batchingTexture"),Pe.setValue(I,"batchingTexture",B._matricesTexture,C),Pe.setOptional(I,B,"batchingIdTexture"),Pe.setValue(I,"batchingIdTexture",B._indirectTexture,C),Pe.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Pe.setValue(I,"batchingColorTexture",B._colorsTexture,C));let mr=G.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0)&&Kt.update(B,G,Bn),(Mn||Vt.receiveShadow!==B.receiveShadow)&&(Vt.receiveShadow=B.receiveShadow,Pe.setValue(I,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(jn.envMap.value=Ft,jn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(jn.envMapIntensity.value=O.environmentIntensity),Mn&&(Pe.setValue(I,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&wd(jn,pr),ct&&H.fog===!0&&ft.refreshFogUniforms(jn,ct),ft.refreshMaterialUniforms(jn,H,W,Y,p.state.transmissionRenderTarget[T.id]),Os.upload(I,i0(Vt),jn,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Os.upload(I,i0(Vt),jn,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Pe.setValue(I,"center",B.center),Pe.setValue(I,"modelViewMatrix",B.modelViewMatrix),Pe.setValue(I,"normalMatrix",B.normalMatrix),Pe.setValue(I,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let In=H.uniformsGroups;for(let Si=0,Ei=In.length;Si<Ei;Si++){let r0=In[Si];U.update(r0,Bn),U.bind(r0,Bn)}}return Bn}function wd(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function bd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,G){At.get(T.texture).__webglTexture=O,At.get(T.depthTexture).__webglTexture=G;let H=At.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let G=At.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,G=0){A=T,M=O,E=G;let H=!0,B=null,ct=!1,bt=!1;if(T){let Ft=At.get(T);if(Ft.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(Ft.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ft.__hasExternalTextures)C.rebindTextures(T,At.get(T.texture).__webglTexture,At.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(Ft.__boundDepthTexture!==Ut){if(Ut!==null&&At.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Jt=T.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(bt=!0);let ne=At.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ne[O])?B=ne[O][G]:B=ne[O],ct=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?B=At.get(T).__webglMultisampledFramebuffer:Array.isArray(ne)?B=ne[G]:B=ne,L.copy(T.viewport),P.copy(T.scissor),k=T.scissorTest}else L.copy(ot).multiplyScalar(W).floor(),P.copy(Dt).multiplyScalar(W).floor(),k=It;if(ut.bindFramebuffer(I.FRAMEBUFFER,B)&&H&&ut.drawBuffers(T,B),ut.viewport(L),ut.scissor(P),ut.setScissorTest(k),ct){let Ft=At.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ft.__webglTexture,G)}else if(bt){let Ft=At.get(T.texture),Jt=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,G||0,Jt)}S=-1},this.readRenderTargetPixels=function(T,O,G,H,B,ct,bt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(Nt=Nt[bt]),Nt){ut.bindFramebuffer(I.FRAMEBUFFER,Nt);try{let Ft=T.texture,Jt=Ft.format,ne=Ft.type;if(!Mt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&G>=0&&G<=T.height-B&&I.readPixels(O,G,H,B,se.convert(Jt),se.convert(ne),ct)}finally{let Ft=A!==null?At.get(A).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,H,B,ct,bt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(Nt=Nt[bt]),Nt){let Ft=T.texture,Jt=Ft.format,ne=Ft.type;if(!Mt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-H&&G>=0&&G<=T.height-B){ut.bindFramebuffer(I.FRAMEBUFFER,Nt);let Ut=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.bufferData(I.PIXEL_PACK_BUFFER,ct.byteLength,I.STREAM_READ),I.readPixels(O,G,H,B,se.convert(Jt),se.convert(ne),0);let xe=A!==null?At.get(A).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,xe);let Re=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await mp(I,Re,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ct),I.deleteBuffer(Ut),I.deleteSync(Re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,G=0){T.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let H=Math.pow(2,-G),B=Math.floor(T.image.width*H),ct=Math.floor(T.image.height*H),bt=O!==null?O.x:0,Nt=O!==null?O.y:0;C.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,bt,Nt,B,ct),ut.unbindTexture()},this.copyTextureToTexture=function(T,O,G=null,H=null,B=0){T.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,G=null);let ct,bt,Nt,Ft,Jt,ne,Ut,xe,Re,Le=T.isCompressedTexture?T.mipmaps[B]:T.image;G!==null?(ct=G.max.x-G.min.x,bt=G.max.y-G.min.y,Nt=G.isBox3?G.max.z-G.min.z:1,Ft=G.min.x,Jt=G.min.y,ne=G.isBox3?G.min.z:0):(ct=Le.width,bt=Le.height,Nt=Le.depth||1,Ft=0,Jt=0,ne=0),H!==null?(Ut=H.x,xe=H.y,Re=H.z):(Ut=0,xe=0,Re=0);let gn=se.convert(O.format),_e=se.convert(O.type),Vt;O.isData3DTexture?(C.setTexture3D(O,0),Vt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Vt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Vt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let ai=I.getParameter(I.UNPACK_ROW_LENGTH),we=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Bn=I.getParameter(I.UNPACK_SKIP_PIXELS),_s=I.getParameter(I.UNPACK_SKIP_ROWS),Mn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Le.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Le.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ne);let pr=T.isDataArrayTexture||T.isData3DTexture,Pe=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let jn=At.get(T),mr=At.get(O),In=At.get(jn.__renderTarget),Si=At.get(mr.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,In.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let Ei=0;Ei<Nt;Ei++)pr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(T).__webglTexture,B,ne+Ei),T.isDepthTexture?(Pe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(O).__webglTexture,B,Re+Ei),I.blitFramebuffer(Ft,Jt,ct,bt,Ut,xe,ct,bt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Pe?I.copyTexSubImage3D(Vt,B,Ut,xe,Re+Ei,Ft,Jt,ct,bt):I.copyTexSubImage2D(Vt,B,Ut,xe,Re+Ei,Ft,Jt,ct,bt);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pe?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Vt,B,Ut,xe,Re,ct,bt,Nt,gn,_e,Le.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Vt,B,Ut,xe,Re,ct,bt,Nt,gn,Le.data):I.texSubImage3D(Vt,B,Ut,xe,Re,ct,bt,Nt,gn,_e,Le):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,B,Ut,xe,ct,bt,gn,_e,Le.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,B,Ut,xe,Le.width,Le.height,gn,Le.data):I.texSubImage2D(I.TEXTURE_2D,B,Ut,xe,ct,bt,gn,_e,Le);I.pixelStorei(I.UNPACK_ROW_LENGTH,ai),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Bn),I.pixelStorei(I.UNPACK_SKIP_ROWS,_s),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Mn),B===0&&O.generateMipmaps&&I.generateMipmap(Vt),ut.unbindTexture()},this.copyTextureToTexture3D=function(T,O,G=null,H=null,B=0){return T.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,G,H,B)},this.initRenderTarget=function(T){At.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){M=0,E=0,A=null,ut.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var zi=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ks=class extends An{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Be,h=Be,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Oi=class n extends Xe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function x(){let y=new D,R=new D,M=0,E=(e-t)/i;for(let A=0;A<=r;A++){let S=[],w=A/r,L=w*(e-t)+t;for(let P=0;P<=s;P++){let k=P/s,z=k*l+o,F=Math.sin(z),N=Math.cos(z);R.x=L*F,R.y=-w*i+m,R.z=L*N,u.push(R.x,R.y,R.z),y.set(F,E,N).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-w),S.push(g++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let w=v[S][A],L=v[S+1][A],P=v[S+1][A+1],k=v[S][A+1];(t>0||S!==0)&&(h.push(w,L,k),M+=3),(e>0||S!==r-1)&&(h.push(L,P,k),M+=3)}c.addGroup(p,M,0),p+=M}function _(y){let R=g,M=new fe,E=new D,A=0,S=y===!0?t:e,w=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let L=g;for(let P=0;P<=s;P++){let z=P/s*l+o,F=Math.cos(z),N=Math.sin(z);E.x=S*N,E.y=m*w,E.z=S*F,u.push(E.x,E.y,E.z),f.push(0,w,0),M.x=F*.5+.5,M.y=N*.5*w+.5,d.push(M.x,M.y),g++}for(let P=0;P<s;P++){let k=R+P,z=L+P;y===!0?h.push(z,z+1,k):h.push(z+1,z,k),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ec=class n extends Xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new D,y=new D,R=new D;for(let M=0;M<e.length;M+=3)d(e[M+0],_),d(e[M+1],y),d(e[M+2],R),l(_,y,R,x)}function l(x,_,y,R){let M=R+1,E=[];for(let A=0;A<=M;A++){E[A]=[];let S=x.clone().lerp(y,A/M),w=_.clone().lerp(y,A/M),L=M-A;for(let P=0;P<=L;P++)P===0&&A===M?E[A][P]=S:E[A][P]=S.clone().lerp(w,P/L)}for(let A=0;A<M;A++)for(let S=0;S<2*(M-A)-1;S++){let w=Math.floor(S/2);S%2===0?(f(E[A][w+1]),f(E[A+1][w]),f(E[A][w])):(f(E[A][w+1]),f(E[A+1][w+1]),f(E[A+1][w]))}}function c(x){let _=new D;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new D;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;a.push(y,1-R)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],R=a[x+4],M=Math.max(_,y,R),E=Math.min(_,y,R);M>.9&&E<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let x=new D,_=new D,y=new D,R=new D,M=new fe,E=new fe,A=new fe;for(let S=0,w=0;S<r.length;S+=9,w+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),M.set(a[w+0],a[w+1]),E.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),R.copy(x).add(_).add(y).divideScalar(3);let L=m(R);v(M,w+0,x,L),v(E,w+2,_,L),v(A,w+4,y,L)}}function v(x,_,y,R){R<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Xa=class n extends Ec{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Cr=class n extends Xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let M=R/e;u.x=-t*Math.cos(s+M*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+M*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(M+y,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let _=h[p][x+1],y=h[p][x],R=h[p+1][x],M=h[p+1][x+1];(p!==0||a>0)&&d.push(_,y,M),(p!==i-1||l<Math.PI)&&d.push(y,R,M)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Aa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ux(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case h0:r=t,o=2*e-i;break;case u0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case h0:a=t,l=2*i-e;break;case u0:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+x*a[c+R]+_*a[l+R]+y*a[u+R];return r}},Ac=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Cc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ux(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ac;var us=class extends Xn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Da;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Xn{};Rc.prototype.ValueTypeName="color";var Lc=class extends Xn{};Lc.prototype.ValueTypeName="number";var Pc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ya=class extends Xn{InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Xn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Da;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Xn{};Ic.prototype.ValueTypeName="vector";var Dc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},fx=new Dc,Nc=class{constructor(t){this.manager=t!==void 0?t:fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var je=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hc="\\[\\]\\.:\\/",dx=new RegExp("["+Hc+"]","g"),qc="[^"+Hc+"]",px="[^"+Hc.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",qc),gx=/(WCOD+)?/.source.replace("WCOD",px),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),yx=new RegExp("^"+mx+gx+vx+xx+"$"),_x=["material","materials","bones","map"],Fc=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(t){let e=yx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Fc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);var Lr=72,wx=[396047,659986,1315089,989973,1120042,1448735,1317422,1252905,1253915,1451549,1712432,1714717,3743256,2042684,2241824,3291174,2376237,5582112,4079165,3819046,3034929,4214060,5327172,3692860,5133613,7620399,4416054,5528413,6512949,4812092,4812400,9461562,5733183,7107424,6061944,5999428,7441996,11106633,7897517,7638402,6790986,8364116,9804185,9090395,7972584,11775138,15644546,13096161,13650474,15632940,15779904,15245504,10119888,5926624,16052970,10512440,13142096,6957594,11062512,16763008,12099808,12606090,15780056,7360688,7383264,5937824,10275008,15251656,14192816,16047332,13146808],Au=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,bx=`
uniform sampler2D tCol; uniform sampler2D tDep; uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform float uGrade; uniform float uDof; uniform float uFocusD; uniform float uBloom; uniform sampler2D tBloom; uniform float uVig; uniform float uHi; uniform vec3 uHaze;
uniform float uOut; uniform float uQuant; uniform float uLevels; uniform vec3 uPal[${Lr}]; uniform float uPalN; uniform float uSat; uniform float uDith;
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
    for (int i = 0; i < ${Lr}; i++) {
      if (float(i) >= uPalN) break;
      vec3 e = uPal[i] - q; float dd = dot(e * e, vec3(0.32, 0.42, 0.26));
      if (dd < bd) { bd = dd; best = uPal[i]; }
    }
    c = best;
  } else if (uQuant > 0.5) {
    c = floor(c * uLevels + 0.5 + t * uDith * 2.0) / uLevels;      // a few steps a channel
  }
  gl_FragColor = vec4(c, 1.0);
}`,Mx=`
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
}`,Gi=4,Ja=class{constructor(){let t=new xi(64,64);t.type=Fn,t.minFilter=t.magFilter=Be,this.rt=new nn(64,64,{depthTexture:t,depthBuffer:!0,minFilter:Be,magFilter:Be}),this.U={tCol:{value:this.rt.texture},tDep:{value:t},uRes:{value:new fe(64,64)},uNear:{value:.1},uFar:{value:2e3},uOut:{value:1},uQuant:{value:0},uLevels:{value:7},uPal:{value:Array.from({length:Lr},()=>new D)},uPalN:{value:0},uSat:{value:1.08},uDith:{value:.08},uVol:{value:1},uProjInv:{value:new ve},uCamWorld:{value:new ve},uCamPos:{value:new D},uGroundY:{value:0},uVolDen:{value:.022},uVolI:{value:1},uVolN:{value:28},uGrade:{value:0},uDof:{value:0},uFocusD:{value:10},uBloom:{value:.14},uVig:{value:.35},uHi:{value:0},uHaze:{value:new $t(.7,.8,.92)}},this.mat=new de({uniforms:this.U,vertexShader:Au,fragmentShader:bx,depthTest:!1,depthWrite:!1});let e={minFilter:ln,magFilter:ln,type:ds,depthBuffer:!1};this.down=Array.from({length:Gi},()=>new nn(16,16,e)),this.up=Array.from({length:Gi-1},()=>new nn(16,16,e)),this.BU={tSrc:{value:null},tAdd:{value:null},uTexel:{value:new fe},uMode:{value:0},uThr:{value:.8}},this.bmat=new de({uniforms:this.BU,vertexShader:Au,fragmentShader:Mx,depthTest:!1,depthWrite:!1}),this.U.tBloom={value:this.up[0].texture};let i=new Xe;i.setAttribute("position",new qt([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new qt([0,0,2,0,0,2],2)),this.quad=new he(i,this.mat),this.quad.frustumCulled=!1,this.sc=new zi,this.sc.add(this.quad),this.cam=new Ys,this.bquad=new he(i,this.bmat),this.bquad.frustumCulled=!1,this.bsc=new zi,this.bsc.add(this.bquad),this.setPalette(wx)}setSize(t,e){this.rt.setSize(t,e),this.U.uRes.value.set(t,e);for(let i=0;i<Gi;i++){let s=2<<i;this.down[i].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s))),i<Gi-1&&this.up[i].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s)))}}bloom(t){let e=this.BU,i=(s,r,a,o)=>{e.tSrc.value=s.texture||s,e.tAdd.value=r?r.texture:null,e.uMode.value=o;let l=(s.texture||s).image;e.uTexel.value.set(1/(l.width||64),1/(l.height||64)),t.setRenderTarget(a),t.render(this.bsc,this.cam)};i(this.rt,null,this.down[0],0);for(let s=1;s<Gi;s++)i(this.down[s-1],null,this.down[s],1);for(let s=Gi-2;s>=0;s--)i(s===Gi-2?this.down[Gi-1]:this.up[s+1],this.down[s],this.up[s],2)}setPalette(t){t.slice(0,Lr).forEach((e,i)=>this.U.uPal.value[i].set((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)),this.U.uPalN.value=Math.min(Lr,t.length)}share(t){for(let e of["uShadow","uShadowN","uShadowMat","uShadowMatN","uShadowOn","uSun","uSunCol","uAmb","uTime","uWind","uCloud","uNight"])this.U[e]=t[e]}render(t,e,i,s){this.U.uNear.value=i.near,this.U.uFar.value=i.far,this.U.uProjInv.value.copy(i.projectionMatrixInverse),this.U.uCamWorld.value.copy(i.matrixWorld),this.U.uCamPos.value.copy(i.position),s&&(this.U.uGroundY.value=s.cam.ty),t.setRenderTarget(this.rt),t.render(e,i),this.U.uGrade.value>.5&&this.bloom(t),t.setRenderTarget(null),t.render(this.sc,this.cam)}};var te={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},jt={DEFAULT:0,FAN:1,BLOSSOM:2,LOBED:3,PALMATE:4,HEART:5,COMPOUND:6},Xt={DEFAULT:0,CHERRY:1,FURROWED:2,SMOOTH:3,FLAKING:4,BIRCH:5,POPLAR:6};function We(n){let t=n>>>0||1,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return e.r=(i,s)=>i+(s-i)*e(),e}var nt=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],ue=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Sx=n=>Math.hypot(n[0],n[1],n[2]),Ve=n=>{let t=Sx(n)||1;return[n[0]/t,n[1]/t,n[2]/t]},Cu=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Wt=(n,t)=>[Math.cos(n)*Math.cos(t),Math.sin(t),Math.sin(n)*Math.cos(t)];function ei(n){let t=Math.abs(n[1])<.9?[0,1,0]:[1,0,0],e=Ve(Cu(t,n));return[e,Cu(n,e)]}var ke=class{constructor(){this.p=[]}bark(t,e,i,s,r=3){this.p.push(te.BARK,r,t[0],t[1],t[2],e[0],e[1],e[2],i,s)}clump(t,e,i,s,r){this.p.push(t,e,i[0],i[1],i[2],i[0],i[1],i[2],s,r)}dot(t,e,i){this.p.push(te.DOT,t,e[0],e[1],e[2],e[0],e[1],e[2],i,0)}spike(t,e,i){this.p.push(te.SPIKE,t,e[0],e[1],e[2],0,i,0,0,0)}strand(t,e,i,s=0){this.p.push(te.STRAND,t,e[0],e[1],e[2],0,i,0,0,s)}frond(t,e,i,s,r,a){this.p.push(te.FROND,t,e[0],e[1],e[2],i,s,r,a,0)}paddle(t,e,i,s,r,a,o=0){this.p.push(te.PADDLE,t,e[0],e[1],e[2],i,s,r,a,o)}out(){return new Float32Array(this.p)}};function ye(n,t,e,i,s,r,a,o={}){let l=Math.max(2,Math.round(s/(o.seg||.06))),c=s/l,h=[e],u=[i],f=[r],d=Ve(i),g=e,v=t()*6.28;for(let m=1;m<=l;m++){let p=m/l,x=(o.up0||0)+((o.up1||0)-(o.up0||0))*p;v+=t.r(-1,1)*1.4;let[_,y]=ei(d),R=(o.wig||0)*t.r(.4,1);if(d=Ve(nt(nt(d,[0,x*c*6,0]),nt(ue(_,Math.cos(v)*R),ue(y,Math.sin(v)*R)))),o.out){let A=Ve([d[0],0,d[2]]);d=Ve(nt(d,ue(A,o.out*c*6)))}o.minY!=null&&g[1]+d[1]*c<o.minY&&(d=Ve([d[0],Math.max(d[1],.25),d[2]]));let M=nt(g,ue(d,c)),E=r+(a-r)*p;n.bark(g,M,f[f.length-1],E,o.ramp),h.push(M),u.push(d),f.push(E),g=M}return{pts:h,dirs:u,ws:f,L:s}}function Pt(n,t){let e=Math.min(n.pts.length-1.001,Math.max(0,t*(n.pts.length-1))),i=Math.floor(e),s=e-i,r=n.pts[i],a=n.pts[i+1];return{p:[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s,r[2]+(a[2]-r[2])*s],d:n.dirs[i+1],w:n.ws[i]+(n.ws[i+1]-n.ws[i])*s}}function Cn(n,t,e,i,s=4){for(let r=0;r<s;r++){let a=r/s*6.28+t.r(-.4,.4),o=Wt(a,0);n.bark(nt(e,[o[0]*i*.15,i*.9,o[2]*i*.15]),nt(e,[o[0]*i*.95,-i*.15,o[2]*i*.95]),i*.55,i*.25)}}function Ex(n,t){let e=new ke,i=We(t*2654435761+6),s=Wt(i()*6.28,Math.PI/2-i.r(0,.06)),r=n*.07;Cn(e,i,[0,0,0],r);let a=ye(e,i,[0,0,0],s,n*.97,r,n*.012,{seg:n*.05,wig:.03,up0:.15,up1:.2}),o=n*.032,l=(u,f,d,g=1)=>{for(let v=f;v<=1.001;v+=d/u.L*i.r(.8,1.25)){let m=Pt(u,v),[p,x]=ei(m.d);for(let _=i()<.55?2:1,y=i()<.5?1:-1;_>0;_--,y=-y){let R=nt(nt(ue(p,y*i.r(.4,.9)*o),ue(x,i.r(-.6,.6)*o)),[0,o*i.r(.1,.6),0]);e.clump(te.LEAF,0,nt(m.p,R),o*g*i.r(.75,1.2)*(.8+.3*v),i.r(.6,.8))}}},c=10+Math.floor(i()*4),h=i()*6.28;for(let u=0;u<c;u++){let f=.2+.68*(u+i.r(-.3,.3))/c,d=Pt(a,f);h+=2.4+i.r(-.5,.5);let g=i.r(.55,.85)+f*.2,v=n*(.52-.38*f)*i.r(.8,1.15),m=ye(e,i,d.p,Wt(h,g),v,d.w*.5,n*.008,{seg:n*.05,wig:.02,up0:.02,up1:-.04}),p=2+Math.floor(i()*3);for(let x=0;x<p;x++){let _=.3+.6*(x+i()*.5)/p,y=Pt(m,_),R=x%2?1:-1,M=Math.atan2(y.d[2],y.d[0])+R*i.r(.6,1),E=ye(e,i,y.p,Wt(M,i.r(.2,.5)),v*i.r(.28,.42),y.w*.6,n*.005,{seg:n*.045,wig:.03,up0:0,up1:-.05});if(i()<.7){let A=Pt(E,i.r(.35,.7)),S=Math.atan2(A.d[2],A.d[0])-R*i.r(.5,.9);l(ye(e,i,A.p,Wt(S,i.r(.2,.6)),v*i.r(.12,.2),A.w*.7,n*.004,{seg:n*.04,wig:.04}),.2,n*.04,.9)}l(E,.15,n*.04,.95)}l(m,.25,n*.042)}return l({...a,pts:a.pts.slice(-6),dirs:a.dirs.slice(-6),ws:a.ws.slice(-6),L:n*.2},0,n*.04,.9),e.out()}function Tx(n,t){let e=new ke,i=We(t*2246822519+2),s=n*.12,r=i()*6.28;Cn(e,i,[0,0,0],s,5);let a=ye(e,i,[0,0,0],Wt(r,Math.PI/2-i.r(.1,.22)),n*i.r(.4,.46),s,s*.45,{seg:n*.05,wig:.07}),o=(c,h,u,f)=>{for(let d=h;d<=1.001;d+=u/c.L*i.r(.75,1.3)){let g=Pt(c,d),[v,m]=ei(g.d),p=n*.046*f*i.r(.8,1.2),x=nt(nt(ue(v,i.r(-.5,.5)*p),ue(m,i.r(-.5,.5)*p)),[0,p*i.r(.2,.55),0]);e.clump(te.FLOWER,1,nt(g.p,x),p,i.r(.55,.72))}},l=4+Math.floor(i()*3);for(let c=0;c<=l;c++){let h=c===l,u=h?1:.5+.45*(c+i()*.6)/l,f=Pt(a,u),d=r+c/l*6.28+i.r(-.35,.35),g=h?i.r(1.1,1.3):i.r(.55,.85)-.15*(1-u),v=n*(h?i.r(.45,.55):i.r(.62,.82)*(1.1-.25*u)),m=ye(e,i,f.p,Wt(d,g),v,f.w*(h?.95:.7),n*.016,{seg:n*.05,wig:.09,up0:h?0:.04,up1:-.09,out:h?0:.02}),p=4+Math.floor(i()*3);for(let x=0;x<p;x++){let _=.25+.7*(x+i()*.6)/p,y=Pt(m,_),R=x%2?1:-1,M=(h||x%3===0)&&Math.hypot(y.p[0],y.p[2])>n*.08,E=M?Math.atan2(-y.p[2],-y.p[0])+i.r(-.5,.5):Math.atan2(y.d[2],y.d[0])+R*i.r(.5,1.1),A=n*i.r(.24,.38)*(1.15-.4*_)*(M?.8:1),S=ye(e,i,y.p,Wt(E,M?i.r(.45,.8):i.r(.05,.45)),A,y.w*.6,n*.006,{seg:n*.045,wig:.1,up0:.02,up1:-.06}),w=3+Math.floor(i()*2);for(let L=0;L<w;L++){let P=Pt(S,.35+.55*(L+i()*.5)/w),k=Math.atan2(P.d[2],P.d[0])+(L%2?1:-1)*i.r(.5,1),z=ye(e,i,P.p,Wt(k,i.r(-.1,.5)),A*i.r(.35,.55),P.w*.7,n*.004,{seg:n*.04,wig:.12,up1:-.03});if(o(z,.15,n*.034,.85),i()<.6){let F=Pt(z,i.r(.5,1));e.clump(te.FLOWER,1,nt(F.p,[0,n*i.r(.05,.09),0]),n*.042*i.r(.8,1.2),i.r(.6,.75))}}o(S,.3,n*.038,1)}o(m,h?.3:.45,n*.04,1.1);for(let x=0;x<3;x++){let _=Pt(m,i.r(.15,.6));e.dot(1,nt(_.p,[0,_.w*.6,0]),n*.012)}}return e.out()}function un(n,t,e,i,s,r,a,o={}){let l=Math.max(1,Math.round(s/(o.seg||.08))),c=[e],h=[Ve(i)],u=[r],f=Ve(i),d=f,g=e,v=t()<.5?1:-1,m=0,[p,x]=ei(f);for(let _=1;_<=l;_++){if(_>1){v=-v;let E=v*t.r(.45,1)*(o.kink||.5),A=t.r(-.6,.6);d=Ve(nt(d,nt(ue(p,Math.cos(A)*E),ue(x,Math.sin(A)*E)))),f=Ve(nt(f,[0,o.up||0,0])),d=Ve(nt(d,ue(f,o.keep||.4)))}o.minY!=null&&g[1]<o.minY+.05&&d[1]<.2&&(d=Ve([d[0],.2,d[2]]));let y=_===l?s-m:Math.min(s-m,s/l*t.r(.7,1.3));m+=y;let R=nt(g,ue(d,y)),M=r+(a-r)*m/s;n.bark(g,R,u[u.length-1],M,o.ramp),c.push(R),h.push(d),u.push(M),g=R}return{pts:c,dirs:h,ws:u,L:s}}function Uu(n,t,e,i,s,r){let a=nt(t,ue(Ve(e),i));return n.bark(t,a,s,r),{pts:[t,a],dirs:[Ve(e),Ve(e)],ws:[s,r],L:i}}function Hi(n,t,e,i,s,r,a={}){for(let o=i;o<=1.001;o+=s/e.L*t.r(.7,1.3)){if(t()>(a.chance??.9))continue;let l=Pt(e,o),[c,h]=ei(l.d),u=t()<(a.pair??.35)?2:1;for(let f=0;f<u;f++){let d=t()*6.28,g=l.w*.6+r*.5,v=nt(l.p,nt(ue(c,Math.cos(d)*g),ue(h,Math.sin(d)*g))),m=o>.85&&t()<(a.bud??.5);n.dot(m?2:1,nt(v,[0,r*.3,0]),r*(m?.55:t.r(.85,1.15)))}}}function Ax(n,t){let e=new ke,i=We(t*1597334677+45),s=n*.085,r=i()*6.28;Cn(e,i,[0,0,0],s,4);let a=un(e,i,[0,0,0],Wt(r,Math.PI/2-i.r(.25,.5)),n*i.r(.26,.34),s,s*.62,{seg:n*.08,kink:.32,keep:.5}),o=n*.017,l=(h,u,f,d)=>{for(let g=0;g<f;g++){let v=Pt(h,u+(1-u)*(g+i()*.7)/f),m=Math.atan2(v.d[2],v.d[0])+i.r(-.9,.9),p=Uu(e,nt(v.p,[0,v.w*.4,0]),Wt(m,i.r(.7,1.35)),n*i.r(.08,.18)*d,n*.0055,n*.0028);Hi(e,i,p,.15,n*.03,o,{bud:.6,pair:.2})}},c=3+Math.floor(i()*2);for(let h=0;h<c;h++){let u=h===0?1:i.r(.5,.95),f=Pt(a,u),d=r+(h/c-.4)*4.4+i.r(-.35,.35),g=h===0?i.r(.6,.95):i.r(.02,.45),v=n*(h===0?i.r(.42,.55):i.r(.5,.68)),m=un(e,i,f.p,Wt(d,g),v,f.w*(h===0?.9:.68),n*.01,{seg:n*.075,kink:.75,keep:.35,up:.015,minY:n*.1}),p=4+Math.floor(i()*3);for(let x=0;x<p;x++){let _=.15+.8*(x+i()*.6)/p,y=Pt(m,_),R=x%2?1:-1,M=Math.atan2(y.d[2],y.d[0])+R*i.r(.6,1.4),E=un(e,i,y.p,Wt(M,i.r(.1,.8)),n*i.r(.14,.26)*(1.15-.5*_),y.w*.62,n*.005,{seg:n*.05,kink:.7,keep:.3,up:.06});l(E,.25,1+Math.floor(i()*3),1),Hi(e,i,E,.25,n*.034,o,{chance:.75});for(let A=0,S=1+Math.floor(i()*2);A<S;A++){let w=Pt(E,i.r(.35,.9)),L=un(e,i,w.p,Wt(Math.atan2(w.d[2],w.d[0])+(A%2?1:-1)*i.r(.5,1.2),i.r(-.1,.6)),n*i.r(.06,.12),w.w*.7,n*.003,{seg:n*.035,kink:.6,keep:.3});Hi(e,i,L,.2,n*.03,o,{chance:.8,pair:.2})}}l(m,.35,1+Math.floor(i()*2),1.2),Hi(e,i,m,.3,n*.045,o,{chance:.6,pair:.2})}return Hi(e,i,a,.6,n*.06,o,{chance:.5,pair:0,bud:0}),e.out()}function Cx(n,t){let e=new ke,i=We(t*3266489917+46),s=2+Math.floor(i()*2),r=i()*6.28,a=n*.0125,o=(l,c,h,u,f)=>{for(let d=c;d<=1.001;d+=h/l.L*i.r(.7,1.3)){if(i()>f)continue;let g=Pt(l,d),[v,m]=ei(g.d),p=2+Math.floor(i()*3),x=i()*6.28,_=nt(g.p,nt(ue(v,Math.cos(x)*(g.w*.7+a)),ue(m,Math.sin(x)*(g.w*.7+a))));for(let y=0;y<p;y++)e.dot(y===0&&i()<.4?2:1,nt(_,[i.r(-1,1)*a*1.2*u,i.r(-.6,1)*a*1.2*u,i.r(-1,1)*a*1.2*u]),a*i.r(.8,1.15)*u)}};for(let l=0;l<s;l++){let c=r+l/s*6.28+i.r(-.4,.4),h=n*i.r(.04,.055);Cn(e,i,[0,0,0],h*1.3,3);let u=un(e,i,[Math.cos(c)*h*.5,0,Math.sin(c)*h*.5],Wt(c,Math.PI/2-i.r(.28,.5)),n*i.r(.26,.34),h,h*.6,{seg:n*.09,kink:.25,keep:.5});o(u,.3,n*.05,1,.45);let f=3+Math.floor(i()*2);for(let d=0;d<f;d++){let g=d===0,v=Pt(u,g?1:i.r(.55,.95)),m=g?c+Math.PI+i.r(-.6,.6):c+(d-f/2)*.9+i.r(-.3,.3),p=un(e,i,v.p,Wt(m,g?i.r(.85,1.15):i.r(.25,.7)),n*(g?i.r(.32,.4):i.r(.42,.56)),v.w*.72,n*.008,{seg:n*.07,kink:.5,keep:.4,up:-.03,minY:n*.2});o(p,.15,n*.045,1,.5);let x=3+Math.floor(i()*3);for(let _=0;_<x;_++){let y=.25+.7*(_+i()*.6)/x,R=Pt(p,y),M=_%2?1:-1,E=un(e,i,R.p,Wt(Math.atan2(R.d[2],R.d[0])+M*i.r(.5,1.1),i.r(.1,.8)),n*i.r(.12,.22)*(1.2-.5*y),R.w*.65,n*.004,{seg:n*.04,kink:.6,keep:.3,up:.02});o(E,.1,n*.027,.95,.9);for(let A=0;A<2;A++){let S=Pt(E,.3+.5*A+i()*.2),w=un(e,i,S.p,Wt(Math.atan2(S.d[2],S.d[0])+(A?1:-1)*i.r(.5,1),i.r(.2,.9)),n*i.r(.06,.11),S.w*.7,n*.003,{seg:n*.03,kink:.6,keep:.3});o(w,.15,n*.025,.9,.95)}}}}return e.out()}function Rx(n,t){let e=new ke,i=We(t*2654435761+41),s=n*.085,r=i()*6.28;Cn(e,i,[0,0,0],s,4);let a=ye(e,i,[0,0,0],Wt(r,Math.PI/2-i.r(.03,.12)),n*i.r(.15,.2),s,s*.8,{seg:n*.06,wig:.05}),o=n*.0175,l=(u,f,d,g,v)=>{for(let m=0;m<d;m++){let p=Pt(u,f+(1-f)*(m+i()*.6)/d),x=v&&m%2?Math.atan2(-p.p[2],-p.p[0])+i.r(-.4,.4):Math.atan2(p.d[2],p.d[0])+i.r(-1.2,1.2),_=Uu(e,nt(p.p,[0,p.w*.4,0]),Wt(x,i.r(.9,1.35)),n*i.r(.09,.17)*g,n*.006,n*.003);if(Hi(e,i,_,.1,n*.019,o,{pair:.5,bud:.4}),i()<.75){let y=Pt(_,i.r(.3,.8));e.clump(te.FLOWER,1,nt(y.p,[0,o*.6,0]),n*i.r(.024,.032),i.r(.8,1))}if(i()<.45){let y=Pt(_,1);e.clump(te.LEAF,0,nt(y.p,[0,o*.5,0]),n*i.r(.012,.017),i.r(.9,1.2))}}},c=3+Math.floor(i()*2),h=i()*6.28;for(let u=0;u<c;u++){let f=Pt(a,.7+.3*(u+i()*.5)/c),d=h+u/c*6.28+i.r(-.3,.3),g=ye(e,i,f.p,Wt(d,i.r(.6,.85)),n*i.r(.44,.54),f.w*.72,n*.012,{seg:n*.06,wig:.08,up0:-.01,up1:.05});l(g,.2,4+Math.floor(i()*2),1.1,!0);let v=3+Math.floor(i()*2);for(let m=0;m<v;m++){let p=.25+.6*(m+i()*.5)/v,x=Pt(g,p),_=m%2?1:-1,y=ye(e,i,x.p,Wt(Math.atan2(x.d[2],x.d[0])+_*i.r(.6,1.2),i.r(.4,.8)),n*i.r(.2,.3)*(1.1-.4*p),x.w*.65,n*.006,{seg:n*.05,wig:.1,up1:.04});l(y,.15,3+Math.floor(i()*2),1,!1),Hi(e,i,y,.4,n*.03,o,{chance:.7})}Hi(e,i,g,.5,n*.04,o,{chance:.5})}return e.out()}function ku(n,t){return n.type==="cone"?e=>{let i=e[1]/t,s=Math.hypot(e[0],e[2])/t;return i<n.y0-.05?!0:i>n.y1?!1:s<=n.r0*Math.pow(Math.min(1,(n.y1-i)/(n.y1-n.y0)),n.p||1)}:n.type==="vase"?e=>{let i=e[1]/t,s=Math.hypot(e[0],e[2])/t;if(i<n.y0-.05)return!0;if(i<=n.y1)return s<=n.r0+(n.r1-n.r0)*Math.max(0,(i-n.y0)/(n.y1-n.y0));let r=(i-n.y1)/n.capH;return r<1&&s<=n.r1*Math.sqrt(1-r*r)}:e=>{let i=e[1]/t-n.cy,s=Math.hypot(e[0],e[2])/t,r=i>0?n.ryT:n.ryB;return e[1]/t<n.cy-n.ryB-.05?!0:s*s/(n.rx*n.rx)+i*i/(r*r)<=1}}function Lx(n,t,e,i){let s=n(t);for(let r=1;r<=14;r++){let a=i*r/14,o=nt(t,ue(e,a)),l=n(o);if(s&&!l)return Math.max(i*.25,a-i/14);s=s||l}return i}function Px(n,t,e){let i=new ke,s=We(t*374761393+(e.salt||1)),r=ku(e.env,n),a=n*e.tw,o=s()*6.28;Cn(i,s,[0,0,0],a,e.flare||4);let l=n*e.trunk*s.r(.92,1.08),c=e.leader?n*e.leader:l,h=ye(i,s,[0,0,0],Wt(o,Math.PI/2-s.r(0,e.lean||.05)),c,a,e.leader?n*.012:a*.7,{seg:n*.05,wig:e.wig*.5,up0:.1,up1:.1}),u=n*e.clu*1.45,f=(_,y)=>{r(ue(_,.96))&&i.clump(te.LEAF,0,_,u*y*s.r(.8,1.2),s.r(e.flat[0],e.flat[1]))},d=(_,y,R,M)=>{for(let E=y;E<=1.001;E+=R/_.L*s.r(.75,1.3)){let A=Pt(_,E),[S,w]=ei(A.d);for(let L=s()<Math.min(.9,e.pair+.15)?2:1,P=s()<.5?1:-1;L>0;L--,P=-P)f(nt(nt(A.p,nt(ue(S,P*s.r(.3,.8)*u),ue(w,s.r(-.5,.5)*u))),[0,u*s.r(e.rise[0],e.rise[1]),0]),M*(.8+.3*E))}},g=[],v=(_,y,R,M,E)=>{R=Lx(r,_,y,R);let A=e.br[E-1],S=ye(i,s,_,y,R,M,Math.max(n*.004,M*A.taper),{seg:n*(E===1?.05:.04),wig:e.wig*(E===1?1:1.3),up0:A.up0,up1:A.up1,out:E===1&&e.out||0,minY:n*.2});if(E<3){let w=A.kids+(s()<.5?1:0);for(let L=0;L<w;L++){let P=A.from+(1-A.from)*(L+s()*.7)/w,k=Pt(S,P),z=L%2?1:-1,F=Math.atan2(k.d[2],k.d[0])+z*s.r(A.spread*.6,A.spread*1.2);s()<(e.inward||.2)&&Math.hypot(k.p[0],k.p[2])>n*.06&&(F=Math.atan2(-k.p[2],-k.p[0])+s.r(-.6,.6));let N=s.r(A.el[0],A.el[1]);v(k.p,Wt(F,N),R*s.r(A.len[0],A.len[1])*(1.1-.3*P),k.w*.6,E+1)}}return E>=e.leafFrom?d(S,E===3?.1:.35,u*e.step*.85,E===3?.9:1):E===1&&d(S,.6,u*e.step*1.6,.9),g.push([S,E]),S},m=e.limbs[0]+Math.floor(s()*(e.limbs[1]-e.limbs[0]+1)),p=s()*6.28;for(let _=0;_<m;_++){let y=e.leader?e.lfrom+(e.lto-e.lfrom)*(_+s()*.6)/m:.75+.25*(_+s())/m,R=Pt(h,y);p+=e.leader?2.4+s.r(-.4,.4):6.28/m+s.r(-.4,.4);let M=s.r(e.el[0],e.el[1])+(e.leader?-.25*(1-y):0),E=n*s.r(e.len[0],e.len[1])*(e.leader?1.25-.9*y:1);v(R.p,Wt(p,M),E,R.w*(e.leader?.45:.7),1)}e.leader?d({...h,pts:h.pts.slice(-5),dirs:h.dirs.slice(-5),ws:h.ws.slice(-5),L:n*.18},0,u*e.step,.9):v(h.pts[h.pts.length-1],Wt(p+1,s.r(1.2,1.45)),n*e.len[1]*.8,a*.6,1);let x=e.fl;if(x){for(let[_,y]of g)if(!(y<x.order))for(let R=x.from;R<=1.001;R+=x.step*n/_.L*s.r(.7,1.4)){if(s()>x.chance)continue;let M=Pt(_,R);if(x.kind==="dot")i.dot(x.ramp,nt(M.p,[s.r(-1,1)*u*.6,s.r(x.dy[0],x.dy[1])*u,s.r(-1,1)*u*.6]),n*x.size*s.r(.8,1.2));else if(x.kind==="hang")for(let E=0;E<4;E++)i.dot(x.ramp,nt(M.p,[s.r(-.3,.3)*u,-u*(.4+E*.45),s.r(-.3,.3)*u]),n*x.size*(1-E*.15));else if(x.kind==="panicle"){let E=nt(M.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),A=n*x.size*s.r(.8,1.2);for(let S=0;S<3;S++)i.clump(te.FLOWER,x.ramp,nt(E,[0,A*S*1.1,0]),A*(1-S*.28),1)}else i.clump(te.FLOWER,x.ramp,nt(M.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),n*x.size*s.r(.8,1.2),x.flat||.7)}}return i.out()}function Pr(n,t,e){let i=new ke,s=We(t*374761393+(e.salt||1)),r=ku(e.env,n),a=e.env,o=a.type==="vase"?[a.r1*1.05,a.y0,a.y1+a.capH]:a.type==="cone"?[a.r0*1.05,a.y0,a.y1]:[a.rx,a.cy-a.ryB,a.cy+a.ryT],l=[],c=e.nA||320;for(let N=0;l.length<c&&N<c*40;N++){let Y=[s.r(-o[0],o[0])*n,s.r(o[1],o[2])*n,s.r(-o[0],o[0])*n];if(Y[1]<o[1]*n||!r(Y)||e.bands&&(Y[1]/n-o[1])/e.bands[0]%1>e.bands[1])continue;let W=ue(Y,.82);W[1]=Y[1]*.82+(a.type==="vase"?0:(a.type==="cone"?a.y0+(a.y1-a.y0)*.35:a.cy)*n*.18),!(r(W)&&s()<(e.shell||.55))&&l.push(Y)}let h=s()*6.28,u=s.r(0,e.lean||.05),f=(a.type==="vase"||a.type==="cone"?a.y0:a.cy-a.ryB)*n*(e.trunkK||1),d=[{p:[0,0,0],par:-1,d:[0,1,0],kids:0,n:0}],g=n*(e.D||.045),v=n*(e.di||.32),m=n*(e.dk||.07),p=0,x=Wt(h,Math.PI/2-u),_;if(e.leader||e.stems){let N=e.stems?e.stems[0]+Math.floor(s()*(e.stems[1]-e.stems[0]+1)):1,Y=s()*6.28;for(let W=0;W<N;W++){let tt=0,at=N>1?Wt(Y+W/N*6.28+s.r(-.5,.5),Math.PI/2-s.r(e.stemLean[0],e.stemLean[1])):x,ot=(e.leader||f/n)*n*(W?s.r(.8,.95):1);for(;d[tt].p[1]<ot;)at=Ve(nt(at,[s.r(-1,1)*.03,N>1?.03:0,s.r(-1,1)*.03])),d.push({p:nt(d[tt].p,ue(at,g)),par:tt,d:at,kids:0,n:0}),d[tt].kids++,tt=d.length-1}_=0}else{for(;d[p].p[1]<f;)x=Ve(nt(x,[s.r(-1,1)*.05,0,s.r(-1,1)*.05])),d.push({p:nt(d[p].p,ue(x,g)),par:p,d:x,kids:0,n:0}),d[p].kids++,p=d.length-1;_=p}let y=[0,e.trop||0,0],R=new Map,M=N=>Math.floor(N/v),E=(N,Y,W)=>(N+512)*1048576+(Y+512)*1024+(W+512),A=N=>{let Y=d[N].p,W=E(M(Y[0]),M(Y[1]),M(Y[2])),tt=R.get(W);tt?tt.push(N):R.set(W,[N])};if(e.leader||e.stems)for(let N=1;N<d.length;N++)d[N].p[1]>=f*.85&&A(N);else for(let N=_;N<d.length;N++)A(N);for(let N=0;N<90&&l.length;N++){let Y=new Map;for(let W=l.length-1;W>=0;W--){let tt=l[W],at=-1,ot=v,Dt=M(tt[0]),It=M(tt[1]),X=M(tt[2]);for(let K=Dt-1;K<=Dt+1;K++)for(let vt=It-1;vt<=It+1;vt++)for(let yt=X-1;yt<=X+1;yt++){let Bt=R.get(E(K,vt,yt));if(Bt)for(let Qt of Bt){let gt=d[Qt].p,Gt=Math.hypot(tt[0]-gt[0],tt[1]-gt[1],tt[2]-gt[2]);Gt<ot&&(ot=Gt,at=Qt)}}if(at<0)continue;if(ot<m){l.splice(W,1);continue}let it=Ve([tt[0]-d[at].p[0],tt[1]-d[at].p[1],tt[2]-d[at].p[2]]),ht=Y.get(at);ht?(ht[0]+=it[0],ht[1]+=it[1],ht[2]+=it[2]):Y.set(at,it.slice())}if(!Y.size)break;for(let[W,tt]of Y){let at=d[W],ot=Ve(nt(nt(ue(Ve(tt),1),ue(at.d,e.stiff||.5)),nt(y,[s.r(-1,1)*(e.wig||.1),s.r(-1,1)*(e.wig||.1)*.5,s.r(-1,1)*(e.wig||.1)])));if(at.kids>=3)continue;let Dt=nt(at.p,ue(ot,g));Dt[1]<n*.12||(d.push({p:Dt,par:W,d:ot,kids:0,n:0}),at.kids++,A(d.length-1))}}for(let N=d.length-1;N>0;N--){let Y=d[N];Y.n||(Y.n=1),d[Y.par].n+=Y.n}d[0].n=Math.max(d[0].n,1);let S=n*(e.tipW||.005),w=d[0].n,L=n*e.tw,P=N=>Math.max(S,L*Math.pow(d[N].n/w,1/2.3)),k=n*(e.twigW||0);for(let N=1;N<d.length;N++){let Y=d[N],W=d[Y.par],tt=P(N);i.bark(W.p,Y.p,P(Y.par),tt,tt<k?2:e.barkPal||3)}Cn(i,s,[0,0,0],L,e.flare||4);let z=n*e.clu;for(let N=_+1;N<d.length;N++){let Y=d[N];if(Y.n>(e.leafN||3)||s()>(e.leafP??.85))continue;let[W,tt]=ei(Y.d),at=nt(nt(Y.p,nt(ue(W,s.r(-.5,.5)*z),ue(tt,s.r(-.5,.5)*z))),[0,z*s.r(e.rise[0],e.rise[1]),0]),ot=e.leafRamps?e.leafRamps[Math.floor(s()*e.leafRamps.length)]:0;i.clump(e.leafKind||te.LEAF,ot,at,z*s.r(.8,1.2)*(Y.n===1?1:.9),s.r(e.flat[0],e.flat[1]))}let F=e.fl;if(F)for(let N=_+1;N<d.length;N++){let Y=d[N];if(Y.n>F.n||s()>F.chance)continue;let W=Y.p;if(F.kind==="dot")i.dot(F.ramp,nt(W,[s.r(-1,1)*z*.6,s.r(F.dy[0],F.dy[1])*z,s.r(-1,1)*z*.6]),n*F.size*s.r(.8,1.2));else if(F.kind==="hang")for(let tt=0;tt<4;tt++)i.dot(F.ramp,nt(W,[s.r(-.3,.3)*z,-z*(.4+tt*.45),s.r(-.3,.3)*z]),n*F.size*(1-tt*.15));else if(F.kind==="panicle"){let tt=nt(W,[0,z*s.r(F.dy[0],F.dy[1]),0]),at=n*F.size*s.r(.8,1.2);for(let ot=0;ot<3;ot++)i.clump(te.FLOWER,F.ramp,nt(tt,[0,at*ot*1.1,0]),at*(1-ot*.28),1)}else if(F.kind==="strand"){if(i.strand(F.ramp,nt(W,[s.r(-.4,.4)*z,-z*.2,s.r(-.4,.4)*z]),n*s.r(F.len[0],F.len[1]),F.taper||0),F.pod&&s()<F.pod){let tt=nt(W,[s.r(-.3,.3)*z,-z*.1,s.r(-.3,.3)*z]);i.bark(tt,nt(tt,[s.r(-.01,.01)*n,-n*s.r(.09,.15),s.r(-.01,.01)*n]),n*.007,n*.006,2)}}else if(F.kind==="umbel"){let tt=nt(W,[s.r(-.3,.3)*z,z*s.r(F.dy[0],F.dy[1]),s.r(-.3,.3)*z]),at=3+Math.floor(s()*3),ot=n*F.size;for(let Dt=0;Dt<at;Dt++){let It=Dt/at*6.28+s.r(-.4,.4),X=s.r(-1,.6),it=ot*s.r(1.2,2),ht=s()<(F.bud||.3);i.dot(ht?2:F.ramp,nt(tt,[Math.cos(It)*Math.cos(X)*it,Math.sin(X)*it,Math.sin(It)*Math.cos(X)*it]),ot*(ht?.6:s.r(.85,1.15)))}s()<(F.mass||0)&&i.clump(te.FLOWER,F.ramp,nt(tt,[0,ot*.5,0]),ot*s.r(2.2,2.9),s.r(.75,.95))}else F.kind==="spike"?i.spike(F.ramp,nt(W,[s.r(-.3,.3)*z,z*.2,s.r(-.3,.3)*z]),n*s.r(F.len[0],F.len[1])):i.clump(te.FLOWER,F.ramps?F.ramps[Math.floor(s()*F.ramps.length)]:F.ramp,nt(W,[0,z*s.r(F.dy[0],F.dy[1]),0]),n*F.size*s.r(.8,1.2),F.flat||.7)}return i.out()}var Ee=(n,t,e,i,s,r,a,o,l,c=.35)=>({kids:n,from:t,spread:e,el:[i,s],len:[r,a],up0:o,up1:l,taper:c}),js={0:{trunk:.3,tw:.1,lean:.04,limbs:[5,6],el:[.45,.9],len:[.6,.72],wig:.12,out:.02,env:{type:"ell",cy:.62,rx:.58,ryT:.38,ryB:.4},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[Ee(4,.3,.9,.1,.5,.45,.6,.02,-.06),Ee(3,.3,.9,0,.5,.35,.55,.02,-.03)]},4:{trunk:.3,tw:.08,limbs:[4,5],el:[.6,.95],len:[.45,.6],wig:.08,env:{type:"ell",cy:.6,rx:.42,ryT:.4,ryB:.3},clu:.048,step:1.25,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[Ee(4,.3,.8,.2,.7,.45,.6,.03,-.04),Ee(3,.3,.8,.1,.6,.35,.55,.02,-.02)]},34:{trunk:.38,tw:.08,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.1,env:{type:"ell",cy:.64,rx:.5,ryT:.36,ryB:.28},clu:.055,step:1.4,pair:.5,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[Ee(4,.3,.9,.1,.6,.45,.6,.02,-.05),Ee(3,.3,.9,0,.5,.35,.5,0,-.04)],fl:{kind:"dot",ramp:2,order:3,from:.4,step:.12,chance:.4,dy:[-1,-.6],size:.014}},35:{trunk:.28,tw:.075,limbs:[5,6],el:[.95,1.22],len:[.62,.75],wig:.06,out:.03,env:{type:"vase",y0:.3,r0:.1,y1:.78,r1:.5,capH:.2},clu:.04,step:1.3,pair:.6,rise:[-.2,.3],flat:[.7,.85],leafFrom:2,inward:.1,br:[Ee(4,.35,.6,.3,.8,.4,.55,-.01,-.07),Ee(3,.3,.8,-.2,.3,.35,.5,-.02,-.06)]},36:{trunk:.22,tw:.075,leader:.9,lfrom:.25,lto:.92,limbs:[10,12],el:[.55,.85],len:[.42,.5],wig:.05,env:{type:"ell",cy:.55,rx:.38,ryT:.45,ryB:.33},clu:.046,step:1.2,pair:.65,rise:[.1,.5],flat:[.75,.9],leafFrom:1,br:[Ee(3,.3,.9,0,.5,.4,.55,.02,-.04),Ee(2,.3,.8,0,.5,.35,.5,0,-.03)]},38:{trunk:.48,tw:.065,leader:.75,lfrom:.62,lto:.95,limbs:[5,6],el:[.6,.95],len:[.36,.44],wig:.04,env:{type:"ell",cy:.74,rx:.36,ryT:.26,ryB:.2},clu:.06,step:1.5,pair:.4,rise:[.2,.6],flat:[.7,.85],leafFrom:2,br:[Ee(3,.4,.8,.2,.6,.4,.55,.03,-.02),Ee(2,.4,.8,.1,.5,.35,.5,.02,0)]},39:{trunk:.24,tw:.08,limbs:[5,6],el:[.7,1.05],len:[.55,.68],wig:.06,env:{type:"ell",cy:.58,rx:.46,ryT:.42,ryB:.34},clu:.042,step:1.2,pair:.7,rise:[0,.4],flat:[.6,.75],leafFrom:2,br:[Ee(4,.25,.9,.1,.6,.45,.6,.02,-.05),Ee(3,.3,.9,-.1,.4,.35,.5,0,-.04)]},9:{trunk:.26,tw:.09,lean:.1,limbs:[4,5],el:[.45,.85],len:[.5,.62],wig:.12,env:{type:"ell",cy:.58,rx:.5,ryT:.36,ryB:.26},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[Ee(4,.3,.9,.1,.6,.45,.6,.02,-.06),Ee(3,.3,.9,0,.5,.35,.5,0,-.05)],fl:{kind:"dot",ramp:1,order:2,from:.3,step:.07,chance:.6,dy:[-.6,.2],size:.022}},40:{trunk:.16,tw:.07,lean:.15,limbs:[4,5],el:[.7,1.1],len:[.6,.72],wig:.08,env:{type:"ell",cy:.58,rx:.44,ryT:.42,ryB:.36},clu:.045,step:1.5,pair:.4,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[Ee(3,.3,.8,.3,.8,.45,.6,.03,-.02),Ee(3,.3,.8,.2,.7,.35,.5,.03,0)],fl:{kind:"clump",ramp:1,order:2,from:.4,step:.06,chance:.8,dy:[.3,.8],size:.026,flat:1.15}},43:{trunk:.3,tw:.075,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.48,ryT:.36,ryB:.28},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.65,.8],leafFrom:2,br:[Ee(4,.3,.9,.1,.6,.45,.6,.02,-.04),Ee(3,.3,.9,0,.5,.35,.5,0,-.03)],fl:{kind:"panicle",ramp:1,order:3,from:.7,step:.12,chance:.85,dy:[.5,.9],size:.022}},44:{trunk:.32,tw:.09,limbs:[3,4],el:[.5,.9],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.48,ryT:.34,ryB:.26},clu:.065,step:1.6,pair:.4,rise:[.2,.6],flat:[.75,.9],leafFrom:2,br:[Ee(3,.35,.9,.2,.6,.45,.6,.02,-.02),Ee(2,.35,.8,.1,.6,.4,.55,.02,0)],fl:{kind:"panicle",ramp:1,order:3,from:.75,step:.12,chance:.9,dy:[.5,.9],size:.026}},54:{trunk:.3,tw:.065,limbs:[4,5],el:[.8,1.1],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.34,ryT:.38,ryB:.28},clu:.042,step:1.25,pair:.6,rise:[0,.4],flat:[.65,.8],leafFrom:2,br:[Ee(3,.3,.8,.3,.8,.45,.6,.03,-.02),Ee(3,.3,.8,.1,.6,.35,.5,0,-.03)],fl:{kind:"dot",ramp:1,order:3,from:.7,step:.1,chance:.7,dy:[.2,.7],size:.02}},55:{trunk:.28,tw:.065,limbs:[4,5],el:[.7,1],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.4,ryT:.4,ryB:.3},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[Ee(4,.3,.8,.2,.7,.45,.6,.02,-.05),Ee(3,.3,.8,0,.5,.35,.5,0,-.05)],fl:{kind:"hang",ramp:1,order:3,from:.5,step:.09,chance:.6,size:.016}},96:{trunk:.2,tw:.075,lean:.2,limbs:[4,5],el:[.45,.8],len:[.6,.75],wig:.12,out:.02,env:{type:"ell",cy:.58,rx:.62,ryT:.38,ryB:.32},clu:.05,step:1.25,pair:.6,rise:[0,.25],flat:[.42,.55],leafFrom:2,br:[Ee(4,.25,.9,-.05,.25,.45,.6,0,-.04),Ee(3,.3,.9,-.1,.2,.35,.5,0,-.03)]}};for(let n in js)js[n].br.push(Ee(0,0,0,0,0,0,0,0,0)),js[n].salt=+n;var ze={6:Ex,2:Tx,45:Ax,46:Cx,41:Rx};for(let n in js)ze[n]=(t,e)=>Px(t,e,js[n]);var Ru={0:{nA:380,shell:.5,wig:.2,stiff:.35,trop:-.02,clu:.068},4:{nA:340,shell:.55,wig:.1,stiff:.5,trop:.04,clu:.062},34:{nA:330,shell:.6,wig:.14,stiff:.45,trop:0,clu:.07},35:{nA:320,shell:.85,wig:.08,stiff:.7,trop:.1,clu:.055,trunkK:.85,env:{type:"vase",y0:.28,r0:.06,y1:.8,r1:.56,capH:.16}},36:{nA:360,shell:.45,wig:.06,stiff:.6,trop:.05,clu:.06},38:{nA:160,shell:.6,wig:.05,stiff:.7,trop:.06,clu:.08},39:{nA:380,shell:.5,wig:.08,stiff:.5,trop:.02,clu:.058,trunkK:.8},9:{nA:240,shell:.5,wig:.18,stiff:.4,trop:-.02,clu:.065},40:{nA:150,shell:.6,wig:.1,stiff:.6,trop:.06,clu:.058,trunkK:.6,leafP:0,fl:{kind:"clump",ramp:1,n:1,chance:.85,dy:[.25,.55],size:.026,flat:1.35}},43:{nA:280,shell:.6,wig:.1,stiff:.5,trop:0,clu:.06},44:{nA:200,shell:.6,wig:.08,stiff:.55,trop:.02,clu:.085},54:{nA:240,shell:.55,wig:.08,stiff:.55,trop:.05,clu:.056},55:{nA:280,shell:.55,wig:.1,stiff:.5,trop:0,clu:.06},96:{nA:300,shell:.4,wig:.14,stiff:.45,trop:-.03,clu:.062,trunkK:.7,bands:[.16,.5],flat:[.4,.52]}};ze[42]=(n,t)=>Pr(n,t,{env:{type:"ell",cy:.6,rx:.48,ryT:.34,ryB:.3},tw:.085,lean:.06,nA:340,shell:.5,wig:.17,stiff:.4,trop:.02,trunkK:.85,clu:.034,leafP:.3,leafN:2,rise:[-.1,.4],flat:[.75,.9],salt:42,fl:{kind:"umbel",ramp:1,n:2,chance:.7,dy:[-.4,.3],size:.014,bud:.3,mass:.75}});function Ix(n,t,e){let i=new ke,s=We(t*2246822519+e.salt),r=n*e.tw,a=s()*6.28;Cn(i,s,[0,0,0],r,5);let o=ye(i,s,[0,0,0],Wt(a,Math.PI/2-s.r(e.lean[0],e.lean[1])),n*s.r(e.trunk[0],e.trunk[1]),r,r*.55,{seg:n*.06,wig:.08}),l=(h,u,f)=>{for(let d=u;d<=1.001;d+=f/h.L*s.r(.6,1.4)){let g=Pt(h,d),[v,m]=ei(g.d),p=s()*6.28,x=nt(ue(v,Math.cos(p)*g.w),ue(m,Math.sin(p)*g.w)),_=nt(g.p,x),y=_[1]-n*e.floor*s.r(.5,1.6),R=Math.min(y,n*s.r(e.sLen[0],e.sLen[1]));R>n*.05&&i.strand(e.sRamp,_,R,e.taper||0);let M=e.top;if(M&&s()<M.chance){let E=n*M.size*s.r(.8,1.2);i.clump(M.kind,M.ramp,nt(_,[s.r(-.5,.5)*E,E*s.r(.1,.5),s.r(-.5,.5)*E]),E,M.flat)}e.dots&&s()<e.dots&&i.dot(e.sRamp,nt(_,[0,n*.008,0]),n*.014)}},c=e.limbs[0]+Math.floor(s()*(e.limbs[1]-e.limbs[0]+1));for(let h=0;h<=c;h++){let u=h===c,f=Pt(o,u?1:.55+.45*(h+s()*.6)/c),d=a+h/c*6.28+s.r(-.35,.35),g=u?s.r(1.25,1.45):s.r(e.el[0],e.el[1]),v=n*s.r(e.len[0],e.len[1])*(u?.75:1),m=ye(i,s,f.p,Wt(d,g),v,f.w*(u?.85:.7),n*.01,{seg:n*.05,wig:e.wig||.08,up0:e.up0,up1:e.up1,out:u?0:.02}),p=e.sec[0]+Math.floor(s()*(e.sec[1]-e.sec[0]+1));for(let x=0;x<p;x++){let _=.25+.7*(x+s()*.6)/p,y=Pt(m,_),R=x%2?1:-1,M=u?s()*6.28:Math.atan2(y.d[2],y.d[0])+R*s.r(.5,1.2),E=ye(i,s,y.p,Wt(M,s.r(.35,.9)),n*s.r(e.sl[0],e.sl[1])*(1.1-.3*_),y.w*.65,n*.005,{seg:n*.04,wig:(e.wig||.08)*1.2,up0:.02,up1:e.up1*1.2});l(E,.25,n*e.step)}l(m,.45,n*e.step*1.4)}return i.out()}var Lu={7:{salt:7,trunk:[.28,.36],tw:.11,lean:[.06,.25],limbs:[4,6],el:[.8,1.15],len:[.45,.6],up0:.04,up1:-.11,sec:[3,5],sl:[.2,.3],sLen:[.4,.75],floor:.04,step:.022,sRamp:0,top:{kind:te.LEAF,ramp:0,chance:.3,size:.028,flat:.7},wig:.1},95:{salt:95,trunk:[.42,.5],tw:.09,lean:[0,.08],limbs:[5,6],el:[.6,.95],len:[.42,.55],up0:.07,up1:-.2,sec:[3,4],sl:[.18,.28],sLen:[.15,.8],floor:.06,step:.026,sRamp:1,top:{kind:te.FLOWER,ramp:1,chance:.5,size:.034,flat:.75},dots:.3}};for(let n in Lu)ze[n]=(t,e)=>Ix(t,e,Lu[n]);function Dx(n,t){let e=new ke,i=We(t*3266489917+92),s=2+Math.floor(i()*2),r=n*i.r(.46,.56),a=i()*6.28,o=i.r(.9,1.4),l=[i.r(-.03,.03)*n,r,i.r(-.03,.03)*n];for(let u=0;u<s;u++){let f=null,d=9,g=n*i.r(.04,.05);for(let v=0;v<=d;v++){let m=v/d,p=a+u/s*6.28+m*o*6.28,x=n*.03*(1-.5*m),_=[Math.cos(p)*x+l[0]*m,m*r,Math.sin(p)*x+l[2]*m];f&&e.bark(f,_,g*(1-.35*(m-1/d)),g*(1-.35*m)),f=_}}Cn(e,i,[0,0,0],n*.07,4);let c=(u,f,d)=>{for(let g=f;g<=1.001;g+=d/u.L*i.r(.6,1.4)){let v=Pt(u,g),m=nt(v.p,[i.r(-1,1)*n*.01,-v.w*.5,i.r(-1,1)*n*.01]),p=Math.min(m[1]-n*.06,n*i.r(.1,.2));if(p>n*.04&&e.strand(1,m,p,1),i()<.55){let x=n*i.r(.03,.042);e.clump(te.LEAF,0,nt(v.p,[i.r(-.5,.5)*x,x*i.r(.3,.7),i.r(-.5,.5)*x]),x,.6)}}},h=5+Math.floor(i()*3);for(let u=0;u<h;u++){let f=a+u/h*6.28+i.r(-.3,.3),d=ye(e,i,l,Wt(f,i.r(.05,.4)),n*i.r(.32,.44),n*.035,n*.008,{seg:n*.045,wig:.2,up0:.01,up1:-.04});for(let g=0;g<3;g++){let v=Pt(d,.25+.25*g+i()*.15),m=ye(e,i,v.p,Wt(Math.atan2(v.d[2],v.d[0])+(g%2?1:-1)*i.r(.5,1.1),i.r(0,.4)),n*i.r(.12,.2),v.w*.7,n*.005,{seg:n*.04,wig:.2,up1:-.04});c(m,.2,n*.024)}c(d,.3,n*.03)}for(let u=0;u<5;u++){let f=n*.04;e.clump(te.LEAF,0,nt(l,[i.r(-1,1)*n*.12,n*i.r(.02,.07),i.r(-1,1)*n*.12]),f,.6)}return e.out()}ze[92]=Dx;function Nx(n,t){let e=n.pp||1;switch(n.prof){case"flame":return Math.pow(1-t,.85)*Math.min(1,.8+t*1.6);case"dome":return Math.pow(Math.max(0,1-Math.pow(t,2.5)),.5);case"tiers":return 1-.55*Math.pow(t,1.4);case"round":return Math.pow(Math.sin(Math.PI*Math.min(1,.2+t*.85)),.6);case"umbrella":return 1-.4*t;default:return Math.pow(1-t,e)}}function zu(n,t,e){let i=new ke,s=We(t*2654435761+e.salt),r=n*e.tw,a=n*e.top*s.r(.95,1.03),o=n*e.base*s.r(.9,1.1);Cn(i,s,[0,0,0],r,e.flare||4);let l=ye(i,s,[0,0,0],Wt(s()*6.28,Math.PI/2-s.r(0,e.lean||.03)),a,r,n*.008,{seg:n*.06,wig:e.trunkWig||.02}),c=(g,v,m)=>{for(let p=v;p<=1.001;p+=n*e.step/g.L*s.r(.8,1.25)){if(s()>(e.padP||1))continue;let x=Pt(g,p),_=n*e.pad*s.r(.8,1.2)*(.75+.25*p)*m,y=nt(x.p,[s.r(-.2,.2)*_,_*(e.lift??.25),s.r(-.2,.2)*_]);i.clump(te.NEEDLE,0,y,_,e.flat*s.r(.9,1.1)),e.stack&&s()<e.stack&&i.clump(te.NEEDLE,0,nt(y,[s.r(-.3,.3)*_,_*e.flat*.55,s.r(-.3,.3)*_]),_*s.r(.65,.85),e.flat*1.15),e.snow&&s()<e.snow&&i.clump(te.FLOWER,2,nt(y,[0,_*e.flat*.55,0]),_*s.r(.7,.95),.32)}},h=(g,v)=>{let m=e.cone;if(!m||v<(m.from||0)||s()>m.chance)return;let p=n*m.size;m.up?i.bark(nt(g,[0,p*.3,0]),nt(g,[0,p*2.6,0]),p*1.1,p*.7,2):i.bark(nt(g,[0,-p*.2,0]),nt(g,[s.r(-.2,.2)*p,-p*2.4,s.r(-.2,.2)*p]),p,p*.6,2)},u=e.whorls[0]+Math.floor(s()*(e.whorls[1]-e.whorls[0]+1)),f=s()*6.28;for(let g=0;g<u;g++){let v=(g+s.r(.25,.75))/u,m=o+(a*.96-o)*v,p=Pt(l,m/a),x=Nx(e,v),_=e.per[0]+Math.floor(s()*(e.per[1]-e.per[0]+1));for(let y=0;y<_;y++){let R=f+g*2.4+y/_*6.28+s.r(-.35,.35),M=n*e.reach*x*s.r(.8,1.12);if(M<n*.035){let w=n*e.pad*Math.max(.45,M/(n*.035))*.8;i.clump(te.NEEDLE,0,nt(p.p,[Math.cos(R)*w*.6,w*.2,Math.sin(R)*w*.6]),w,e.flat);continue}let E=e.el0+(e.el1-e.el0)*v+s.r(-.1,.1),A=ye(i,s,p.p,Wt(R,E),M,Math.max(n*.005,r*.5*(.35+.65*x)),n*.004,{seg:Math.max(n*.05,M/4),wig:e.wig||.05,up0:0,up1:e.tip}),S=e.side+(s()<.5?1:0);for(let w=0;w<S;w++){let L=.3+.6*(w+s()*.5)/Math.max(1,S),P=Pt(A,L),k=ye(i,s,P.p,Wt(Math.atan2(P.d[2],P.d[0])+(w%2?1:-1)*s.r(.6,1.1),Math.asin(Math.max(-1,Math.min(1,P.d[1])))+s.r(-.1,.12)),M*e.sideL*(1.15-.5*L),P.w*.6,n*.003,{seg:n*.05,wig:.05,up1:e.tip});c(k,.2,.85)}c(A,e.padFrom,1),h(Pt(A,s.r(.6,1)).p,v)}}let d=Pt(l,1);if(e.cap){let g=nt(d.p,[0,n*.015,0]);i.clump(te.NEEDLE,0,g,n*e.cap,e.flat),i.clump(te.NEEDLE,0,nt(g,[n*.04,n*.02,-n*.03]),n*e.cap*.7,e.flat)}if(e.nod){let g=ye(i,s,d.p,Wt(s()*6.28,.9),n*.09,n*.006,n*.003,{seg:n*.02,up1:-.5});c(g,0,.7)}return c({pts:[Pt(l,Math.max(.5,(a-n*.12)/a)).p,d.p],dirs:[[0,1,0],[0,1,0]],ws:[n*.01,n*.005],L:n*.12},0,.75),i.out()}var Pu={47:{salt:47,top:.98,base:.05,tw:.06,whorls:[14,18],per:[4,6],reach:.35,prof:"cone",pp:1,el0:-.25,el1:.25,tip:.1,pad:.039,flat:.55,step:.034,padFrom:.15,side:2,sideL:.35,cone:{chance:.18,size:.008,from:.4}},10:{salt:10,top:.98,base:.04,tw:.065,whorls:[13,16],per:[4,6],reach:.33,prof:"cone",pp:1.1,el0:-.08,el1:.15,tip:.02,pad:.046,flat:.52,step:.034,padFrom:.1,side:3,sideL:.3,snow:.6},48:{salt:48,top:.95,base:.05,tw:.065,whorls:[11,14],per:[4,6],reach:.42,prof:"cone",pp:.9,el0:-.35,el1:.05,tip:-.12,pad:.036,flat:.45,step:.028,padFrom:.15,side:3,sideL:.42,nod:!0,cone:{chance:.12,size:.006}},51:{salt:51,top:.96,base:.2,tw:.09,whorls:[8,10],per:[4,6],reach:.44,prof:"cone",pp:.65,el0:0,el1:.45,tip:.18,pad:.056,flat:.6,step:.045,padFrom:.35,side:3,sideL:.4,cone:{chance:.3,size:.014,up:!0,from:.6}},52:{salt:52,top:.97,base:.08,tw:.06,whorls:[10,12],per:[4,5],reach:.37,prof:"cone",pp:.95,el0:-.05,el1:.25,tip:-.08,pad:.041,flat:.72,step:.034,padFrom:.1,padP:1,side:3,sideL:.35,lift:0,cone:{chance:.15,size:.006,up:!0}},5:{salt:5,top:.98,base:.02,tw:.07,whorls:[15,18],per:[6,7],reach:.23,prof:"flame",el0:.75,el1:1.1,tip:.15,pad:.07,flat:1.15,step:.042,padFrom:.1,side:1,sideL:.4,lift:0},89:{salt:89,top:.86,base:.18,tw:.11,whorls:[4,5],per:[5,6],reach:.56,prof:"tiers",el0:-.04,el1:.12,tip:.03,pad:.066,flat:.42,step:.05,padFrom:.15,side:4,sideL:.5,lift:.12,stack:.5,cone:{chance:.2,size:.011,up:!0,from:.3}},90:{salt:90,top:.98,base:.35,tw:.14,flare:6,whorls:[12,15],per:[4,6],reach:.22,prof:"cone",pp:.7,el0:-.3,el1:.2,tip:.15,pad:.04,flat:.7,step:.035,padFrom:.2,side:2,sideL:.35},87:{salt:87,top:.97,base:.34,tw:.075,whorls:[8,10],per:[5,6],reach:.4,prof:"dome",el0:-.15,el1:.25,tip:.45,pad:.026,flat:1,step:.019,padFrom:.04,side:0,sideL:.4,lift:0},1:{salt:1,top:.95,base:.4,tw:.09,whorls:[6,8],per:[3,5],reach:.36,prof:"round",el0:-.05,el1:.55,tip:.22,wig:.12,pad:.06,flat:.5,step:.042,padFrom:.4,side:2,sideL:.5,cone:{chance:.2,size:.008}},88:{salt:88,top:.84,base:.58,tw:.11,whorls:[4,5],per:[4,5],reach:.48,prof:"umbrella",el0:.35,el1:.6,tip:-.2,wig:.08,pad:.074,flat:.42,step:.038,padFrom:.4,side:4,sideL:.5,lift:.1,stack:.2,cap:.1}};for(let n in Pu)ze[n]=(t,e)=>zu(t,e,Pu[n]);function Fx(n,t){let e=new ke,i=We(t*1597334677+93),s=n*.09,r=i()*6.28;Cn(e,i,[0,0,0],s,5);let a=un(e,i,[0,0,0],Wt(r,Math.PI/2-i.r(.25,.5)),n*i.r(.75,.85),s,n*.015,{seg:n*.11,kink:.35,keep:.45,up:.06}),o=(c,h)=>{let u=5+Math.floor(i()*3);for(let f=0;f<u;f++){let d=f/u*6.28+i.r(-.3,.3),g=h*i.r(.25,.7);e.clump(te.NEEDLE,0,nt(c,[Math.cos(d)*g,i.r(-.2,.25)*h*.4,Math.sin(d)*g]),h*i.r(.45,.58),.56)}e.clump(te.NEEDLE,0,nt(c,[0,h*.18,0]),h*.55,.6)},l=5+Math.floor(i()*3);for(let c=0;c<l;c++){let h=.3+.65*(c+i()*.5)/l,u=Pt(a,h),f=r+(c%2?1:-1)*i.r(.9,2.4)+i.r(-.3,.3),d=n*i.r(.25,.42)*(1.2-.5*h),g=un(e,i,u.p,Wt(f,i.r(-.25,.3)),d,u.w*.6,n*.008,{seg:n*.07,kink:.45,keep:.4,up:.03}),v=Pt(g,1);if(o(nt(v.p,[0,n*.03,0]),n*i.r(.15,.2)),i()<.8){let m=Pt(g,.55);o(nt(m.p,[0,n*.03,0]),n*i.r(.09,.12))}}return o(nt(Pt(a,1).p,[0,n*.04,0]),n*i.r(.16,.2)),e.out()}function Ux(n,t){let e=new ke,i=We(t*3266489917+91),s=n*.12,r=i()*6.28;Cn(e,i,[0,0,0],s,6);let a=un(e,i,[0,0,0],Wt(r,Math.PI/2-i.r(.15,.4)),n*i.r(.38,.48),s,s*.6,{seg:n*.08,kink:.45,keep:.4}),o=(c,h)=>{for(let u=h;u<=1.001;u+=n*.026/c.L){let f=Pt(c,u);e.clump(te.NEEDLE,0,nt(f.p,[i.r(-.01,.01)*n,n*.012,i.r(-.01,.01)*n]),n*i.r(.046,.058)*(.8+.25*u),.85)}},l=4+Math.floor(i()*2);for(let c=0;c<l;c++){let h=Pt(a,c===0?1:i.r(.5,.95)),u=r+(c-1)*i.r(1.1,1.7),f=c>1&&i()<.25,d=un(e,i,h.p,Wt(u,i.r(.2,.9)),n*i.r(.35,.5),h.w*.6,n*.012,{seg:n*.07,kink:.6,keep:.35,up:.05});if(!f){for(let g=0;g<3+Math.floor(i()*2);g++){let v=Pt(d,.3+.6*i()),m=un(e,i,v.p,Wt(Math.atan2(v.d[2],v.d[0])+(g%2?1:-1)*i.r(.5,1.2),i.r(.2,.9)),n*i.r(.15,.25),v.w*.7,n*.008,{seg:n*.05,kink:.5,keep:.35,up:.1});if(o(m,.15),i()<.4){let p=Pt(m,i.r(.5,1));e.bark(nt(p.p,[0,n*.01,0]),nt(p.p,[0,n*.035,0]),n*.012,n*.008,2)}}o(d,.3)}}for(let c=0;c<.999;c+=.12){let h=Pt(a,c),u=Pt(a,Math.min(1,c+.12)),[f]=ei(h.d);e.bark(nt(h.p,ue(f,h.w*.42)),nt(u.p,ue(f,u.w*.42)),h.w*.3,u.w*.3,2)}return e.out()}ze[93]=Fx;ze[91]=Ux;var De=n=>({tw:.035,lean:.05,stems:[4,7],stemLean:[.35,.8],leader:.32,nA:100,shell:.45,wig:.15,stiff:.4,trop:.04,D:.085,di:.38,dk:.1,leafN:5,leafP:.9,flat:[.75,.9],rise:[-.1,.3],flare:3,...n,clu:(n.clu||.07)*1.15}),Iu={11:De({salt:11,env:{type:"ell",cy:.46,rx:.62,ryT:.48,ryB:.44},stems:[3,5],leader:.2,nA:140,shell:.25,clu:.074,leafN:7,leafP:1,flat:[.85,1],rise:[-.2,.2]}),12:De({salt:12,env:{type:"ell",cy:.48,rx:.62,ryT:.5,ryB:.45},stems:[5,8],clu:.08,fl:{kind:"clump",ramps:[1,1,2],n:1,chance:.5,dy:[.2,.55],size:.085,flat:.85}}),13:De({salt:13,env:{type:"ell",cy:.3,rx:.62,ryT:.3,ryB:.28},leader:.3,stems:[6,9],stemLean:[.4,.8],leafKind:te.NEEDLE,clu:.07,flat:[.7,.85],fl:{kind:"spike",ramp:1,n:1,chance:.95,len:[.35,.55]}}),15:De({salt:15,env:{type:"ell",cy:.4,rx:.75,ryT:.45,ryB:.4},stems:[6,9],stemLean:[.6,1.1],leader:.35,clu:.08,fl:{kind:"umbel",ramp:1,n:2,chance:.4,dy:[-.1,.3],size:.03,bud:.25}}),16:De({salt:16,env:{type:"ell",cy:.45,rx:.7,ryT:.45,ryB:.4},stems:[5,8],stemLean:[.4,.8],clu:.07,fl:{kind:"umbel",ramp:1,n:2,chance:.8,dy:[.1,.5],size:.035,bud:.1,mass:.6}}),61:De({salt:61,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.45},stems:[3,5],stemLean:[.15,.4],leader:.6,clu:.075,fl:{kind:"dot",ramp:1,n:2,chance:.45,dy:[0,.4],size:.065}}),62:De({salt:62,env:{type:"ell",cy:.5,rx:.68,ryT:.5,ryB:.45},trop:-.06,wig:.2,leafP:.35,fl:{kind:"umbel",ramp:1,n:3,chance:.85,dy:[-.1,.4],size:.026,bud:.2,mass:1}}),63:De({salt:63,env:{type:"ell",cy:.46,rx:.56,ryT:.44,ryB:.42},stems:[3,5],stemLean:[.25,.6],leader:.35,clu:.085,leafN:6,leafP:1,leafRamps:[0,1,2,2]}),64:De({salt:64,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.5},stems:[5,8],stemLean:[.15,.4],leader:.6,trop:.1,stiff:.55,clu:.065,fl:{kind:"umbel",ramp:1,n:1,chance:.6,dy:[.2,.6],size:.026,bud:.2,mass:.6}}),65:De({salt:65,env:{type:"ell",cy:.5,rx:.6,ryT:.5,ryB:.45},wig:.22,trop:-.03,clu:.065,fl:{kind:"dot",ramp:1,n:3,chance:.8,dy:[-.2,.5],size:.034}}),67:De({salt:67,env:{type:"cone",y0:.03,y1:1,r0:.56,p:.6},stems:[1,2],stemLean:[.05,.15],leader:.85,nA:140,clu:.076,shell:.45,leafN:6,leafP:1,fl:{kind:"umbel",ramp:1,n:2,chance:.4,dy:[-.1,.3],size:.017,bud:.2}}),68:De({salt:68,env:{type:"ell",cy:.5,rx:.5,ryT:.48,ryB:.46},stems:[5,8],stemLean:[.1,.35],leader:.5,nA:130,clu:.07,leafN:5,leafP:1,shell:.45}),69:De({salt:69,env:{type:"ell",cy:.62,rx:.36,ryT:.38,ryB:.4},stems:[6,10],stemLean:[.05,.25],leader:.85,stiff:.8,trop:.2,clu:.07,flat:[.5,.65],fl:{kind:"hang",ramp:1,n:1,chance:.25,size:.016}}),72:De({salt:72,env:{type:"ell",cy:.5,rx:.68,ryT:.5,ryB:.45},stems:[7,10],stemLean:[.3,.7],leader:.6,nA:150,trop:-.12,wig:.1,leafP:.15,fl:{kind:"dot",ramp:1,n:4,chance:.95,dy:[-.3,.3],size:.03}}),73:De({salt:73,env:{type:"ell",cy:.5,rx:.55,ryT:.5,ryB:.45},trop:-.05,clu:.065,fl:{kind:"dot",ramp:1,n:2,chance:.5,dy:[0,.5],size:.058}}),74:De({salt:74,env:{type:"ell",cy:.55,rx:.45,ryT:.45,ryB:.5},stems:[2,4],stemLean:[.1,.3],leader:.7,nA:130,clu:.065,shell:.65,fl:{kind:"dot",ramp:1,n:2,chance:.5,dy:[.2,.6],size:.065}}),75:De({salt:75,env:{type:"ell",cy:.5,rx:.6,ryT:.45,ryB:.45},stems:[4,6],clu:.075,fl:{kind:"clump",ramp:1,n:2,chance:.45,dy:[.1,.5],size:.075,flat:.75}}),77:De({salt:77,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.45},stems:[5,8],stemLean:[.15,.4],leader:.6,clu:.06,fl:{kind:"umbel",ramp:1,n:2,chance:.45,dy:[-.2,.2],size:.017,bud:.3}}),78:De({salt:78,env:{type:"ell",cy:.35,rx:.8,ryT:.4,ryB:.35},stems:[7,10],stemLean:[.8,1.2],leader:.25,leafKind:te.NEEDLE,clu:.08,flat:[.6,.75],fl:{kind:"dot",ramp:1,n:2,chance:.3,dy:[0,.4],size:.03}}),79:De({salt:79,env:{type:"ell",cy:.45,rx:.7,ryT:.45,ryB:.4},stems:[5,8],stemLean:[.5,.9],wig:.22,clu:.055,leafP:.8}),80:De({salt:80,env:{type:"ell",cy:.35,rx:.85,ryT:.4,ryB:.35},stems:[6,9],stemLean:[.9,1.25],leader:.2,clu:.075,flat:[.6,.75]}),82:De({salt:82,env:{type:"ell",cy:.4,rx:.65,ryT:.4,ryB:.38},leafKind:te.NEEDLE,clu:.07,fl:{kind:"spike",ramp:1,n:1,chance:.85,len:[.2,.32]}}),83:De({salt:83,env:{type:"ell",cy:.35,rx:.7,ryT:.4,ryB:.35},stems:[6,9],stemLean:[.5,1],leader:.3,clu:.085,flat:[.5,.65],fl:{kind:"dot",ramp:1,n:1,chance:.3,dy:[.4,.8],size:.05}}),84:De({salt:84,env:{type:"ell",cy:.5,rx:.62,ryT:.5,ryB:.45},stems:[5,8],stemLean:[.4,.8],leader:.6,trop:-.12,clu:.06,fl:{kind:"dot",ramp:1,n:2,chance:.6,dy:[0,.5],size:.046}}),85:De({salt:85,env:{type:"ell",cy:.45,rx:.65,ryT:.45,ryB:.4},clu:.07,shell:.65,fl:{kind:"umbel",ramp:1,n:2,chance:.7,dy:[.1,.5],size:.032,bud:.15,mass:.6}})},ja=!0;if(ja)for(let n in Iu)ze[n]=(t,e)=>Pr(t,e,Iu[n]);ja&&(ze[76]=(n,t)=>zu(n,t,{salt:76,top:.97,base:.03,tw:.045,whorls:[9,11],per:[5,6],reach:.38,prof:"cone",pp:.8,el0:.45,el1:.95,tip:.1,pad:.072,flat:.95,step:.05,padFrom:0,side:1,sideL:.4,lift:0}));function kx(n,t){let e=new ke,i=We(t*2246822519+81),s=7+Math.floor(i()*3),r=i()*6.28;for(let a=0;a<7;a++){let o=a/7*6.28+i(),l=n*i.r(.08,.3);e.clump(te.NEEDLE,0,[Math.cos(o)*l,n*(.2-l/n*.3),Math.sin(o)*l],n*i.r(.13,.16),.7)}for(let a=0;a<s;a++){let o=r+a/s*6.28+i.r(-.3,.3),l=ye(e,i,[0,n*.02,0],Wt(o,i.r(.1,.35)),n*i.r(.55,.8),n*.045,n*.01,{seg:n*.08,wig:.15,up0:-.02,up1:.3,minY:n*.03});for(let c=0;c<2;c++){let h=Pt(l,.45+.3*c+i()*.1),u=ye(e,i,h.p,Wt(o+(c?1:-1)*i.r(.5,1),i.r(.2,.6)),n*i.r(.25,.4),h.w*.7,n*.008,{seg:n*.07,wig:.12,up1:.12});for(let f=.3;f<=1.001;f+=.18){let d=Pt(u,f);e.clump(te.NEEDLE,0,nt(d.p,[0,n*.03,0]),n*i.r(.1,.125),.62)}}for(let c=.3;c<=1.001;c+=.12){let h=Pt(l,c);e.clump(te.NEEDLE,0,nt(h.p,[0,n*.035,0]),n*i.r(.09,.12),.65)}}return e.out()}ja&&(ze[81]=kx);var Xc={37:{env:{type:"ell",cy:.56,rx:.17,ryT:.44,ryB:.42},tw:.075,lean:.02,leader:.97,nA:440,shell:.4,wig:.06,stiff:.6,trop:.25,D:.035,di:.2,dk:.05,clu:.043,leafN:5,leafP:1,flat:[1,1.25],salt:37},3:{env:{type:"ell",cy:.6,rx:.33,ryT:.38,ryB:.36},tw:.055,lean:.06,stems:[1,3],stemLean:[.06,.2],leader:.86,nA:360,shell:.4,wig:.14,stiff:.45,trop:-.06,clu:.043,leafN:5,leafP:.97,flat:[.8,1],twigW:.007,salt:3},53:{env:{type:"ell",cy:.66,rx:.27,ryT:.32,ryB:.33},tw:.058,lean:.03,leader:.94,nA:300,shell:.4,wig:.1,stiff:.5,trop:.06,clu:.046,leafN:5,leafP:.97,flat:[.8,1],twigW:.005,salt:53},49:{env:{type:"cone",y0:.18,y1:1,r0:.4,p:.38},tw:.065,lean:.02,leader:.93,nA:340,shell:.4,wig:.1,stiff:.55,trop:.02,clu:.048,leafN:5,leafP:.97,flat:[.7,.85],salt:49,fl:{kind:"hang",ramp:2,n:1,chance:.18,size:.007}},50:{env:{type:"ell",cy:.62,rx:.3,ryT:.37,ryB:.36},tw:.075,lean:.03,leader:.9,nA:320,shell:.45,wig:.08,stiff:.55,trop:.12,clu:.05,leafN:5,leafP:.97,flat:[.85,1.05],salt:50}};Xc[29]={env:{type:"ell",cy:.64,rx:.44,ryT:.32,ryB:.3},tw:.09,lean:.06,nA:280,shell:.5,wig:.12,stiff:.45,trop:.02,clu:.052,leafN:4,leafP:.65,flat:[.65,.8],salt:29,fl:{kind:"strand",ramp:1,n:3,chance:.9,len:[.15,.3],taper:.7,pod:.12}};for(let n in Xc)ze[n]=(t,e)=>Pr(t,e,{rise:[-.1,.35],...Xc[n]});for(let n in Ru){let t=js[n],e=Ru[n],i={...t,...e,rise:[-.1,.4],flat:e.flat||t.flat,fl:e.fl!==void 0?e.fl:t.fl?{...t.fl,n:t.fl.order>=3?1:3}:null};ze[n]=(s,r)=>Pr(s,r,i)}var Ou=(n,t)=>{let e=new Float32Array(n.length+t.length);return e.set(n),e.set(t,n.length),e};function Bu(n,t,e,i,s,r,a=4,o=3){let l=t;for(let c=1;c<=a;c++){let h=c/a,u=[t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h+i*4*h*(1-h),t[2]+(e[2]-t[2])*h];n.bark(l,u,s+(r-s)*(h-1/a),s+(r-s)*h,o),l=u}}var Du={8:{env:{type:"ell",cy:.62,rx:.56,ryT:.3,ryB:.28},tw:.08,lean:.1,nA:320,shell:.5,wig:.13,stiff:.45,trop:.02,clu:.05,leafP:.5,flat:[.6,.8],salt:8,fl:{kind:"clump",ramp:1,n:2,chance:.85,dy:[.1,.5],size:.05,flat:.75}},21:{env:{type:"ell",cy:.58,rx:.5,ryT:.38,ryB:.32},tw:.1,lean:.04,nA:360,shell:.5,wig:.1,stiff:.5,trop:.03,clu:.062,leafP:.97,flat:[.75,.95],salt:21},22:{env:{type:"ell",cy:.66,rx:.78,ryT:.24,ryB:.2},tw:.11,lean:.04,trunkK:.7,nA:400,shell:.45,wig:.12,stiff:.4,trop:0,clu:.058,leafP:.95,flat:[.55,.7],salt:22,fl:{kind:"dot",ramp:1,n:2,chance:.35,dy:[.2,.6],size:.03}},23:{env:{type:"ell",cy:.52,rx:.55,ryT:.42,ryB:.36},tw:.09,lean:.04,nA:360,shell:.5,wig:.1,stiff:.5,trop:.03,clu:.062,leafP:.97,flat:[.8,1],salt:23,fl:{kind:"panicle",ramp:1,n:1,chance:.28,dy:[.2,.5],size:.018}},27:{env:{type:"ell",cy:.64,rx:.74,ryT:.2,ryB:.18},tw:.1,lean:.05,trunkK:.8,nA:380,shell:.45,wig:.12,stiff:.4,trop:0,clu:.055,leafP:.6,flat:[.5,.65],salt:27,fl:{kind:"clump",ramp:1,n:2,chance:.9,dy:[.15,.55],size:.05,flat:.6}},28:{env:{type:"ell",cy:.66,rx:.42,ryT:.32,ryB:.32},tw:.085,lean:.02,leader:.95,flare:6,nA:320,shell:.5,wig:.08,stiff:.6,trop:-.06,bands:[.14,.55],clu:.048,leafP:.45,flat:[.6,.75],salt:28,fl:{kind:"clump",ramp:1,n:2,chance:.75,dy:[.2,.6],size:.03,flat:1.1}},31:{env:{type:"ell",cy:.58,rx:.52,ryT:.36,ryB:.3},tw:.075,lean:.06,nA:320,shell:.5,wig:.12,stiff:.4,trop:-.04,clu:.055,leafP:.8,flat:[.7,.9],salt:31,fl:{kind:"umbel",ramp:1,n:2,chance:.42,dy:[0,.4],size:.024,bud:.2,mass:.7}},32:{env:{type:"ell",cy:.66,rx:.42,ryT:.3,ryB:.28},tw:.07,lean:.05,nA:300,shell:.5,wig:.12,stiff:.5,trop:.05,clu:.045,leafP:.3,flat:[.6,.8],salt:32,fl:{kind:"clump",ramp:1,n:2,chance:.92,dy:[.1,.5],size:.05,flat:.85}},33:{env:{type:"ell",cy:.74,rx:.3,ryT:.24,ryB:.3},tw:.075,lean:.03,leader:.97,barkPal:7,nA:320,shell:.45,wig:.1,stiff:.5,trop:-.02,clu:.05,leafN:5,leafP:.95,flat:[.7,.9],salt:33},20:{env:{type:"ell",cy:.6,rx:.8,ryT:.32,ryB:.26},tw:.13,lean:.03,trunkK:.85,flare:6,nA:420,shell:.45,wig:.1,stiff:.45,trop:0,clu:.065,leafP:.97,flat:[.7,.85],salt:20,roots:"hang"},94:{env:{type:"ell",cy:.6,rx:.5,ryT:.36,ryB:.3},tw:.08,lean:.03,trunkK:.85,nA:320,shell:.5,wig:.12,stiff:.45,trop:.02,clu:.06,leafP:.97,flat:[.75,.9],salt:94,roots:"stilt"}};for(let n in Du){let t={rise:[-.1,.35],...Du[n]};ze[n]=(e,i)=>{let s=Pr(e,i,t);if(!t.roots)return s;let r=new ke,a=We(i*2246822519+t.salt*7);if(t.roots==="stilt")for(let o=0;o<10;o++){let l=o*.628+a.r(-.2,.2),c=a.r(.1,.28)*e,h=a.r(.24,.4)*e;Bu(r,[Math.cos(l)*e*.02,c,Math.sin(l)*e*.02],[Math.cos(l)*h,0,Math.sin(l)*h],e*.07,e*.026,e*.018)}else{let o=[];for(let l=0;l<s.length;l+=10)s[l]===0&&s[l+6]>e*.4&&s[l+6]<e*.62&&Math.hypot(s[l+5],s[l+7])>e*.18&&o.push(l);for(let l=0;l<22&&o.length;l++){let c=o.splice(Math.floor(a()*o.length),1)[0],h=[s[c+5],s[c+6],s[c+7]],u=l<5;r.bark(h,[h[0],u?0:h[1]*a.r(.3,.75),h[2]],u?e*.018:e*.004,u?e*.028:e*.003)}}return Ou(s,r.out())}}function zx(n,t){let e=new ke,i=We(t*3266489917+24),s=i.r(-.03,.03)*n,r=[[0,.4],[.1,.47],[.22,.5],[.34,.46],[.46,.38],[.56,.3],[.62,.25]];for(let l=0;l+1<r.length;l++)e.bark([s*r[l][0],r[l][0]*n,0],[s*r[l+1][0],r[l+1][0]*n,0],r[l][1]*n,r[l+1][1]*n,8);let a=[s*.62,.6*n,0],o=7+Math.floor(i()*3);for(let l=0;l<o;l++){let c=l/o*6.28+i.r(-.3,.3),h=nt(a,[Math.cos(c)*.07*n,i.r(-.02,.03)*n,Math.sin(c)*.07*n]),u=un(e,i,h,Wt(c,i.r(.3,.8)),n*i.r(.2,.28),n*.06,n*.02,{seg:n*.07,kink:.4,keep:.4,up:.04});for(let d=0;d<3;d++){let g=Pt(u,.45+.27*d),v=un(e,i,g.p,Wt(c+i.r(-.9,.9),i.r(.3,.9)),n*i.r(.1,.16),g.w*.6,n*.008,{seg:n*.05,kink:.5,keep:.4});for(let m=.34;m<=1.001;m+=.33){let p=Pt(v,m);e.clump(te.LEAF,0,nt(p.p,[0,n*.025,0]),n*i.r(.06,.075),.7)}if(i()<.3){let m=Pt(v,.8),p=nt(m.p,[0,-n*.07,0]);e.bark(m.p,p,n*.004,n*.004),e.dot(1,p,n*.025)}}let f=Pt(u,1);e.clump(te.LEAF,0,nt(f.p,[0,n*.03,0]),n*.07,.7)}return e.out()}function Ox(n,t){let e=new ke,i=We(t*2654435761+86),s=ye(e,i,[0,0,0],Wt(i()*6.28,Math.PI/2-i.r(0,.05)),n*.38,n*.1,n*.075,{seg:n*.1,wig:.03});Cn(e,i,[0,0,0],n*.1,5);let r=[],a=(c,h,u,f,d)=>{let g=ye(e,i,c,h,u,f,f*.78,{seg:u/2,wig:.04}),v=Pt(g,1);if(d===0){r.push(v.p);return}let m=i()<.3?3:2,p=Math.atan2(h[2],h[0])+i()*6.28;for(let x=0;x<m;x++){let _=p+x/m*6.28,y=Math.asin(Math.max(-1,Math.min(1,h[1])))-i.r(.15,.35);a(v.p,Ve(nt(ue(Wt(_,y),.8),ue(h,.45))),u*.85,f*.72,d-1)}},o=Pt(s,1),l=3+Math.floor(i()*2);for(let c=0;c<l;c++)a(o.p,Wt(c/l*6.28+i.r(-.3,.3),i.r(.75,.95)),n*.17,n*.05,3);for(let c of r)e.clump(te.NEEDLE,0,nt(c,[0,n*.035,0]),n*i.r(.075,.09),.5),e.clump(te.NEEDLE,0,nt(c,[i.r(-1,1)*n*.04,n*.06,i.r(-1,1)*n*.04]),n*i.r(.05,.065),.55);return e.out()}function Bx(n,t){let e=new ke,i=We(t*1597334677+30),s=ye(e,i,[0,0,0],Wt(i()*6.28,Math.PI/2-i.r(.03,.12)),n*.32,n*.075,n*.06,{seg:n*.08,wig:.05}),r=(l,c,h,u,f)=>{let d=ye(e,i,l,c,h,u,u*.85,{seg:h/3,wig:.06,up0:.06,up1:.12}),g=Pt(d,1);if(f===0){let m=6+Math.floor(i()*3);for(let p=0;p<m;p++)e.paddle(0,g.p,p/m*6.28+i.r(-.3,.3),i.r(.3,.85),n*i.r(.18,.23),n*.075,0);if(i()<.85)for(let p=0;p<7;p++)e.dot(1,nt(g.p,[i.r(-1,1)*n*.045,n*i.r(.06,.11),i.r(-1,1)*n*.045]),n*i.r(.024,.03));return}let v=i()*6.28;for(let m=0;m<2;m++)r(g.p,Ve(nt(Wt(v+m*3.14+i.r(-.4,.4),i.r(.35,.7)),ue(c,.3))),h*.8,u*.8,f-1)},a=Pt(s,1),o=3;for(let l=0;l<o;l++)r(a.p,Wt(l/o*6.28+i.r(-.3,.3),i.r(.45,.8)),n*.17,n*.05,2+(i()<.4?1:0));return e.out()}function Vx(n,t,e){let i=new ke,s=We(t*2654435761+e.salt),r=e.stems?e.stems[0]+Math.floor(s()*(e.stems[1]-e.stems[0]+1)):1;for(let a=0;a<r;a++){let o=r>1?[s.r(-1,1)*e.spread*n,0,s.r(-1,1)*e.spread*n]:[0,0,0],l=r>1?Math.atan2(o[2],o[0])+s.r(-.5,.5):s()*6.28,c=e.h*n*(a?s.r(.55,.95):1)*s.r(.92,1.06),h=ye(i,s,o,Wt(l,Math.PI/2-s.r(e.lean[0],e.lean[1])),c,e.tw*n,e.tw*n*(e.taper||.8),{seg:n*.07,wig:e.wig||.02,up0:e.curve||0,up1:e.curve||0,ramp:e.ring===!1?3:5}),u=Pt(h,1).p,f=e.fronds[0]+Math.floor(s()*(e.fronds[1]-e.fronds[0]+1)),d=a?.8:1;for(let g=0;g<f;g++){let v=g/f,m=e.el0-(e.el0-e.el1)*v+s.r(-.12,.12),p=e.len*n*d*s.r(.85,1.05)*(.8+.25*v);e.paddle!=null?i.paddle(0,u,g*2.39996+s.r(-.2,.2),m,p,e.lw*n*d,e.paddle):i.frond(0,u,g*2.39996+s.r(-.2,.2),m,p,e.lw*n*d)}for(let g=0;g<(e.dry||0);g++)i.frond(2,nt(u,[0,-n*.02,0]),s()*6.28,s.r(-1.35,-1),e.len*n*.6,e.lw*n*.6);if(e.nuts&&!a)for(let g=0;g<e.nuts;g++){let v=s()*6.28;i.dot(2,nt(u,[Math.cos(v)*n*.03,-n*s.r(.02,.05),Math.sin(v)*n*.03]),n*.024)}if(e.cone&&!a&&i.bark(nt(u,[0,-n*.01,0]),nt(u,[0,n*e.cone,0]),n*e.cone*.7,n*e.cone*.35,2),e.curl&&!a)for(let g=0;g<e.curl;g++){let v=s()*6.28;i.dot(2,nt(u,[Math.cos(v)*n*.02,n*.04,Math.sin(v)*n*.02]),n*.018)}}return i.out()}var Nu={17:{salt:17,h:.78,tw:.045,taper:.75,lean:[.15,.3],curve:.05,fronds:[18,22],el0:.8,el1:-.4,len:.55,lw:.16,dry:2,nuts:6},56:{salt:56,stems:[6,9],spread:.1,h:.62,tw:.022,taper:.8,lean:[.08,.35],curve:.03,fronds:[6,8],el0:1.05,el1:.15,len:.42,lw:.09},26:{salt:26,h:.5,tw:.065,taper:.85,lean:[0,.1],ring:!1,fronds:[16,20],el0:.75,el1:-.25,len:.56,lw:.11,dry:4,curl:3},60:{salt:60,h:.16,tw:.11,taper:.9,lean:[0,.08],fronds:[20,24],el0:.85,el1:.05,len:.7,lw:.085,cone:.07},18:{salt:18,stems:[2,3],spread:.08,h:.5,tw:.075,taper:.75,lean:[0,.12],ring:!1,fronds:[8,10],el0:1.3,el1:0,len:.62,lw:.24,paddle:1}};for(let n in Nu)ze[n]=(t,e)=>Vx(t,e,Nu[n]);var Wx=ze[18];ze[18]=(n,t)=>{let e=new ke,i=We(t*7+18),s=[n*.06,n*.48,0];e.bark(s,nt(s,[n*.05,-n*.12,0]),n*.012,n*.01);for(let r=0;r<8;r++)e.dot(2,nt(s,[n*(.02+.006*r)+i.r(-.01,.01)*n,-n*.015*r,i.r(-1,1)*n*.025]),n*.022);return e.dot(1,nt(s,[n*.06,-n*.15,0]),n*.03),Ou(Wx(n,t),e.out())};function Gx(n,t){let e=new ke,i=We(t*1597334677+25),s=i()*6.28,r=ye(e,i,[0,0,0],Wt(s,Math.PI/2-i.r(0,.05)),n*.42,n*.06,n*.05,{seg:n*.08,wig:.02,ramp:5}),a=Pt(r,1).p,o=18+Math.floor(i()*4);for(let l=0;l<o;l++){let c=l%2?0:Math.PI,h=(l>>1)/(o>>1),u=1.5-h*1.15+i.r(-.05,.05),f=nt(a,[Math.cos(s+c)*n*.01*h,-n*.02*h,Math.sin(s+c)*n*.01*h]),d=Wt(s+c+i.r(-.08,.08),u),g=nt(f,ue(d,n*.16));e.bark(f,g,n*.014,n*.01),e.paddle(0,g,s+c+i.r(-.08,.08),u-.15,n*i.r(.32,.4),n*.16,1)}return e.out()}function Vu(n,t,e){let i=new ke,s=We(t*2246822519+e.salt),r=e.culms[0]+Math.floor(s()*(e.culms[1]-e.culms[0]+1));for(let a=0;a<r;a++){let o=s()*6.28,l=Math.sqrt(s())*e.spread*n,c=[Math.cos(o)*l,0,Math.sin(o)*l],h=n*s.r(e.h[0],e.h[1]),u=ye(i,s,c,Wt(o+s.r(-.4,.4),Math.PI/2-s.r(.04,e.lean)-l/n*.6),h,n*e.w,n*e.w*.6,{seg:n*.08,wig:.015,up0:0,up1:-.06,ramp:9});for(let f=e.from+s()*.06;f<=1.001;f+=e.step*s.r(.8,1.2)){let d=Pt(u,f),g=s()*6.28,v=n*e.clu*s.r(.8,1.15)*(.75+.35*f),m=nt(d.p,[Math.cos(g)*v*.9,0,Math.sin(g)*v*.9]);i.clump(te.LEAF,0,nt(m,[0,-v*.1,0]),v*.7,e.flat);for(let p=0;p<e.sprays;p++){let x=g+s.r(-1.2,1.2);i.strand(0,nt(d.p,[Math.cos(x)*v*s.r(.6,1.4),v*.2,Math.sin(x)*v*s.r(.6,1.4)]),n*s.r(.08,.14),.6)}}}return i.out()}ze[19]=(n,t)=>Vu(n,t,{salt:19,culms:[13,17],spread:.12,h:[.75,1],lean:.2,w:.022,from:.38,step:.075,clu:.05,flat:.55,sprays:3});ze[71]=(n,t)=>Vu(n,t,{salt:71,culms:[16,22],spread:.28,h:[.55,1],lean:.35,w:.02,from:.3,step:.1,clu:.075,flat:.6,sprays:3});ze[25]=Gx;ze[24]=zx;ze[86]=Ox;ze[30]=Bx;function Hx(n,t,e){let i=new ke,s=We(t*374761393+e.salt),r=e.n[0]+Math.floor(s()*(e.n[1]-e.n[0]+1));for(let a=0;a<r;a++){let o=a/r,l=a*2.39996+s.r(-.3,.3),c=s.r(e.reach[0],e.reach[1])*n,h=s.r(e.hgt[0],e.hgt[1])*n*(1-.3*o),u=[Math.cos(l)*c*.25,0,Math.sin(l)*c*.25],f=[Math.cos(l)*c,h,Math.sin(l)*c];e.stalk!==!1&&h>.02*n&&Bu(i,u,f,h*.1,n*e.sw,n*e.sw*.7,3);let d=e.el[0]+(e.el[1]-e.el[0])*o+s.r(-.12,.12);if(e.lobes)for(let g=0;g<e.lobes;g++)i.paddle(0,f,l+(g-(e.lobes-1)/2)*e.fan,d,n*e.len*s.r(.85,1.1)*(g%2?.85:1),n*e.lw,e.mode);else i.paddle(0,e.stalk===!1?u:f,l,d,n*e.len*s.r(.85,1.1)*(e.grow?.7+.3*(1-o):1),n*e.lw,e.mode)}if(e.fern)for(let a=0;a<e.fern;a++)i.frond(0,[0,n*.03,0],a*2.39996+s.r(-.2,.2),1.15-.95*a/e.fern+s.r(-.1,.1),n*e.len*s.r(.8,1.05),n*e.lw);if(e.plumes)for(let a=0;a<e.plumes;a++)i.spike(1,[s.r(-.1,.1)*n,0,s.r(-.1,.1)*n],n*s.r(.9,1.15));if(e.birds)for(let a=0;a<e.birds;a++){let o=s()*6.28,l=[Math.cos(o)*n*.08,n*s.r(.5,.65),Math.sin(o)*n*.08];i.bark([l[0]*.3,0,l[2]*.3],l,n*.014,n*.012),i.bark(l,nt(l,[Math.cos(o)*n*.09,n*.01,Math.sin(o)*n*.09]),n*.022,n*.008,2);for(let c=0;c<3;c++)i.dot(1,nt(l,[Math.cos(o+.3*c)*n*.03,n*(.03+.012*c),Math.sin(o+.3*c)*n*.03]),n*.028);i.dot(2,nt(l,[Math.cos(o)*n*.05,n*.025,Math.sin(o)*n*.05]),n*.02)}return i.out()}var Fu={14:{salt:14,n:[0,0],reach:[0,0],hgt:[0,0],el:[0,0],fern:22,len:.85,lw:.12},57:{salt:57,n:[15,18],reach:[.12,.42],hgt:[.35,.95],el:[.35,-.05],sw:.016,lobes:8,fan:.78,len:.26,lw:.09,mode:2},58:{salt:58,n:[9,12],reach:[.12,.36],hgt:[.4,.85],el:[.55,-.1],sw:.026,len:.44,lw:.38,mode:3},59:{salt:59,n:[7,9],reach:[.1,.3],hgt:[.45,.85],el:[.8,.3],sw:.026,len:.5,lw:.4,mode:0},66:{salt:66,n:[13,16],reach:[.04,.18],hgt:[.3,.6],el:[1.25,.65],sw:.014,len:.4,lw:.15,mode:1,birds:4},70:{salt:70,n:[11,14],reach:[.12,.42],hgt:[.3,.8],el:[.35,-.05],sw:.018,lobes:7,fan:.42,len:.27,lw:.11,mode:2},97:{salt:97,n:[24,30],reach:[0,.04],hgt:[0,0],el:[1.35,.12],stalk:!1,len:.56,lw:.12,mode:2,grow:!0},98:{salt:98,n:[60,70],reach:[0,.12],hgt:[0,0],el:[1.45,.7],stalk:!1,len:.75,lw:.04,mode:0,plumes:12}};for(let n in Fu)ze[n]=(t,e)=>Hx(t,e,Fu[n]);var Ir={0:{leafK:jt.LOBED},4:{leafK:jt.PALMATE},34:{leafK:jt.PALMATE,barkK:Xt.FLAKING},35:{leafK:jt.DEFAULT},36:{leafK:jt.HEART},38:{leafK:jt.PALMATE,barkK:Xt.SMOOTH},39:{leafK:jt.DEFAULT,barkK:Xt.SMOOTH},9:{leafK:jt.DEFAULT},40:{leafK:jt.DEFAULT,barkK:Xt.SMOOTH},43:{leafK:jt.COMPOUND},44:{leafK:jt.HEART},54:{leafK:jt.COMPOUND,barkK:Xt.SMOOTH},55:{leafK:jt.DEFAULT,barkK:Xt.CHERRY},96:{leafK:jt.PALMATE,barkK:Xt.SMOOTH},45:{ramp:[[2578979,10473849],[12087432,16775930],[9190488,15769784],[1446416,5918278]],leafK:jt.BLOSSOM,barkK:Xt.FURROWED},46:{leafK:jt.BLOSSOM,barkK:Xt.SMOOTH},41:{leafK:jt.BLOSSOM,barkK:Xt.CHERRY},42:{leafK:jt.BLOSSOM,barkK:Xt.FLAKING},37:{ramp:[[2575388,10471780],[2575388,10471780],[3813414,9075300],[2894888,15131864]],barkK:Xt.POPLAR},3:{ramp:[[4023331,13360767],[4023331,13360767],[2758674,8014908],[1841688,16184298]],barkK:Xt.BIRCH},53:{ramp:[[8542733,15918211],[8542733,15918211],[3813414,9075300],[2500130,14738130]],barkK:Xt.POPLAR},49:{ramp:[[1652766,7380823],[1652766,7380823],[2365458,6965812],[2959396,7957601]],barkK:Xt.FURROWED},50:{barkK:Xt.FURROWED},7:{leafK:jt.DEFAULT,barkK:Xt.FURROWED},95:{leafK:jt.BLOSSOM,barkK:Xt.CHERRY},92:{leafK:jt.COMPOUND,barkK:Xt.SMOOTH},29:{ramp:[[2576670,10471778],[11569680,16775328],[2759184,6965802],[2957850,10127992]],leafK:jt.COMPOUND,barkK:Xt.SMOOTH},47:{ramp:[[796706,4621143],[796706,4621143],[2759184,9067060],[2431507,6506035]],barkK:Xt.FLAKING},10:{ramp:[[1454907,6593181],[1454907,6593181],[10135744,16580095],[2497815,8022618]],barkK:Xt.SMOOTH},48:{ramp:[[1257768,6330474],[1257768,6330474],[3811866,10123860],[2957336,7951936]],barkK:Xt.FURROWED},51:{ramp:[[1192229,6002788],[1192229,6002788],[3810320,10514490],[4531477,12215096]],barkK:Xt.FLAKING},52:{ramp:[[7688461,15914099],[7688461,15914099],[4861976,10517066],[2956564,7949878]],barkK:Xt.FLAKING},5:{barkK:Xt.FURROWED},90:{barkK:Xt.FURROWED},87:{barkK:Xt.SMOOTH},89:{ramp:[[1323308,6592641],[1323308,6592641],[4866096,11575424],[2957850,7953222]],barkK:Xt.FURROWED},1:{ramp:[[797218,6595692],[797218,6595692],[3810836,10121284],[3416090,13138506]],barkK:Xt.FLAKING},88:{barkK:Xt.FLAKING},93:{barkK:Xt.FURROWED},91:{ramp:[[1125411,5607530],[1125411,5607530],[2759186,8015928],[6051920,16313816]],barkK:Xt.FURROWED},12:{leafK:jt.BLOSSOM},16:{leafK:jt.BLOSSOM},62:{leafK:jt.BLOSSOM},64:{leafK:jt.BLOSSOM},85:{leafK:jt.BLOSSOM},67:{leafK:jt.LOBED,barkK:Xt.SMOOTH},69:{leafK:jt.COMPOUND},73:{leafK:jt.COMPOUND},75:{leafK:jt.COMPOUND},84:{leafK:jt.COMPOUND},83:{leafK:jt.PALMATE},61:{leafK:jt.DEFAULT},74:{leafK:jt.DEFAULT,barkK:Xt.SMOOTH},6:{ramp:[[8015366,16770688],[8015366,16770688],[8015366,16770688],[3090724,10260868]],leafK:jt.FAN,barkK:Xt.FURROWED,brush:3},2:{ramp:[[8802410,16773620],[8802410,16773620],[10107994,15902396],[2167573,9069920]],leafK:jt.BLOSSOM,barkK:Xt.CHERRY,brush:3}};Object.assign(Ir,{8:{set:{0:[2773542,10275946],1:[4864666,13154559],2:[3811962,10128096]},leafK:jt.BLOSSOM,barkK:Xt.FURROWED},21:{barkK:Xt.FURROWED},23:{barkK:Xt.FURROWED},22:{set:{1:[10107482,16756936]},leafK:jt.COMPOUND,barkK:Xt.FURROWED},27:{set:{0:[2050588,9224282],1:[9050644,16742970],2:[6951952,13647904]},leafK:jt.BLOSSOM,barkK:Xt.SMOOTH},28:{set:{1:[9050640,16738874],2:[6957584,14712896]},leafK:jt.BLOSSOM,barkK:Xt.SMOOTH},31:{set:{0:[2379818,10275946],1:[8006250,16298204],2:[5904976,14186680]},leafK:jt.HEART,barkK:Xt.SMOOTH},32:{set:{1:[10111594,16765152],2:[9058906,15769792]},leafK:jt.BLOSSOM,barkK:Xt.FURROWED},33:{set:{1:[9062932,15769680],2:[3811946,9075408]}},20:{barkK:Xt.SMOOTH},24:{leafK:jt.PALMATE,barkK:Xt.SMOOTH},86:{barkK:Xt.SMOOTH},30:{set:{1:[13150312,16775920],2:[13668368,16764992]},barkK:Xt.SMOOTH},18:{set:{1:[4856378,10504826],2:[4876826,11587664]}},17:{set:{2:[4864540,10521162]}},26:{set:{2:[3811864,9071168]}},60:{set:{2:[6965786,13672528]}},66:{set:{1:[10504720,16752704],2:[1714810,6982399]}},19:{set:{0:[2379806,10274912]}},71:{set:{0:[2379806,10274912]}}});if(!ja)for(let n of[12,16,62,64,85,67,69,73,75,84,83,61,74])delete Ir[n];function Wu(n,t,e){let i=ze[n];return i?i(e,t):null}var qx=[0,0,0],ae={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},Xx=[0,.23492,.43838,.63145,.81805,1],Gu=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255],Qa=n=>Math.max(0,Math.min(1,n));function Xu(n,t,e){let i=t<4?t:0,s=Gu(n.ramp[i][0]),r=Gu(n.ramp[i][1]);t===4&&(s=[s[0]+.03,s[1]+.02,s[2]-.02],r=[r[0]+.07,r[1]+.05,r[2]-.05]),t===5&&(s=[s[0]-.02,s[1],s[2]+.03],r=[r[0]-.05,r[1]-.01,r[2]+.05]);let a=e*.2,o=(1-a)*(1-a),l=a*a,c=Xx[e],h=[0,1,2].map(u=>s[u]+(r[u]-s[u])*c);return[Qa(h[0]-.015*o+.045*l),Qa(h[1]+.03*l),Qa(h[2]+.05*o-.035*l)]}function Yx(n){let t=n>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function $x(n,t,e=!1){let i=n.length/10,s=[];for(let L=0;L<i;L++)s.push(Array.from(n.subarray(L*10,L*10+10)));let r=t.height,a=[0,0,0],o=0,l=L=>L===ae.LEAF||L===ae.FLOWER||L===ae.NEEDLE||L===ae.DOT;for(let L of s)l(L[0])&&(a[0]+=L[2],a[1]+=L[3],a[2]+=L[4],o++);o?a=a.map(L=>L/o):a=[0,r*.6,0];let c=.05;for(let L of s)l(L[0])&&(c=Math.max(c,Math.hypot(L[2]-a[0],L[3]-a[1],L[4]-a[2])));c*=.85;let h=[],u=[],f=[],d=[],g=[],v=[],m=[],p=[],x=0;for(let L of s)l(L[0])&&x++;let _=e?[]:s.filter(L=>L[0]===ae.LEAF||L[0]===ae.FLOWER||L[0]===ae.NEEDLE).map(L=>[L[2],L[3],L[4],L[8]*1.02,L[8]*L[9]*1.02]),y=L=>{let P=[0,0,0];for(let F of _){if(F===L)continue;let N=F[0]-L[0],Y=F[1]-L[1],W=F[2]-L[2],tt=Math.hypot(N,Y,W)||1,at=tt/(L[3]+F[3]);if(at>1.6)continue;let ot=Math.min(1,(1.6-at)/.9)*Math.min(1.5,F[3]/L[3]);P[0]+=N/tt*ot,P[1]+=Y/tt*ot,P[2]+=W/tt*ot}let k=Math.hypot(...P),z=k>1.2?1.2/k:1;return P.map(F=>F*z)},R=-1,M=Yx(t.sp*7919+13),E=(L,P,k,z,F,N,Y=qx)=>{h.push(L[0],L[1],L[2]),u.push(P[0],P[1]),f.push(k[0],k[1]),d.push(z[0],z[1],z[2]),g.push(F[0],F[1],F[2],F[3]),v.push(N),m.push(Y[0],Y[1],Y[2])},A=(L,P,k,z)=>{let F=h.length/3;E(...L),E(...P),E(...k),E(...z),p.push(F,F+1,F+2,F,F+2,F+3)},S=L=>Math.max(0,Math.min(1.3,L/r));for(let L of s){let[P,k,z,F,N,Y,W,tt,at,ot]=L,Dt=M();if(P===ae.LEAF||P===ae.FLOWER||P===ae.NEEDLE||P===ae.DOT){if(e&&x>10&&Dt>.5)continue;let It=[(z-a[0])/c,(F-a[1])/c,(N-a[2])/c],X=Math.hypot(It[0],It[1]+.3,It[2])||1,it=[It[0]/X,(It[1]+.3)/X,It[2]/X],ht=Math.min(1,Math.hypot(...It)),K=Qa(-It[1]),vt=(P===ae.DOT,at),yt=P===ae.DOT?at:at*ot,Bt=(P===ae.DOT?1:1.18)*(e&&x>10?1.3:1),Qt=(P===ae.LEAF||P===ae.NEEDLE)&&k===0?Dt<.125?4:Dt<.25?5:0:k,gt=[P,Qt,Dt,Math.min(ht,.999)+Math.floor(K*99)*2],Gt=[z,F,N],I=[vt*Bt,yt*Bt],le=S(F);if(P!==ae.DOT&&R++,!e&&P===ae.DOT){let dt=null,Mt=1.08;for(let ut of _){let zt=(z-ut[0])/ut[3],At=(F-ut[1])/ut[4],C=(N-ut[2])/ut[3],b=Math.hypot(zt,At,C);b<Mt&&(Mt=b,dt=[ut,zt,At,C,b])}if(dt){let[ut,zt,At,C,b]=dt,V=1.06/Math.max(b,.05);Gt[0]=ut[0]+zt*V*ut[3],Gt[1]=ut[1]+At*V*ut[4],Gt[2]=ut[2]+C*V*ut[3]}}if(!e&&P!==ae.DOT){let dt=y(_[R]),Mt=[P+30,gt[1],gt[2],gt[3]];A([Gt,[-1,-1],I,it,Mt,le,dt],[Gt,[1,-1],I,it,Mt,le,dt],[Gt,[1,1],I,it,Mt,le,dt],[Gt,[-1,1],I,it,Mt,le,dt]);continue}A([Gt,[-1,-1],I,it,gt,le],[Gt,[1,-1],I,it,gt,le],[Gt,[1,1],I,it,gt,le],[Gt,[-1,1],I,it,gt,le])}else if(P===ae.BARK){if(e&&at<.03)continue;let It=[z,F,N],X=[Y,W,tt],it=[Y-z,W-F,tt-N],ht=Math.hypot(...it)||1e-4,K=it.map(dt=>dt/ht),vt=Math.abs(K[1])<.9?[0,1,0]:[1,0,0],yt=[vt[1]*K[2]-vt[2]*K[1],vt[2]*K[0]-vt[0]*K[2],vt[0]*K[1]-vt[1]*K[0]],Bt=Math.hypot(...yt);yt=yt.map(dt=>dt/Bt);let Qt=[K[1]*yt[2]-K[2]*yt[1],K[2]*yt[0]-K[0]*yt[2],K[0]*yt[1]-K[1]*yt[0]],gt=e?at>.1?5:3:at>.06?7:5,Gt=Math.max(.004,at*.5),I=Math.max(.003,ot*.5),le=[P,k,Dt,0];for(let dt=0;dt<gt;dt++){let Mt=dt/gt*Math.PI*2,ut=(dt+1)/gt*Math.PI*2,zt=[0,1,2].map(Q=>yt[Q]*Math.cos(Mt)+Qt[Q]*Math.sin(Mt)),At=[0,1,2].map(Q=>yt[Q]*Math.cos(ut)+Qt[Q]*Math.sin(ut)),C=[0,1,2].map(Q=>It[Q]+zt[Q]*Gt),b=[0,1,2].map(Q=>It[Q]+At[Q]*Gt),V=[0,1,2].map(Q=>X[Q]+zt[Q]*I),j=[0,1,2].map(Q=>X[Q]+At[Q]*I);A([C,[0,0],[0,0],zt,le,S(C[1])],[b,[0,0],[0,0],At,le,S(b[1])],[j,[0,1],[0,0],At,le,S(j[1])],[V,[0,1],[0,0],zt,le,S(V[1])])}}else if(P===ae.FROND||P===ae.PADDLE){let It=Y,X=W,it=tt,ht=[Math.cos(It),0,Math.sin(It)],K=[-Math.sin(It),0,Math.cos(It)],vt=Math.round(ot),yt=P===ae.FROND?.55:vt===2?.05:vt===1?.22:.38,Bt=(P===ae.FROND?12:9)/(e?2:1),Qt=Gt=>[z+ht[0]*it*Gt*Math.cos(X),F+it*Gt*Math.sin(X)-yt*it*Gt*Gt,N+ht[2]*it*Gt*Math.cos(X)],gt=[P,k,Dt,vt];for(let Gt=0;Gt<Bt;Gt++){let I=Gt/Bt,le=(Gt+1)/Bt,dt=Qt(I),Mt=Qt(le),ut=[Mt[0]-dt[0],Mt[1]-dt[1],Mt[2]-dt[2]],zt=[K[1]*ut[2]-K[2]*ut[1],K[2]*ut[0]-K[0]*ut[2],K[0]*ut[1]-K[1]*ut[0]],At=Math.hypot(...zt)||1;if(zt=zt.map(C=>C/At),zt[1]<0&&(zt=zt.map(C=>-C)),P===ae.PADDLE){let C=ce=>at*.5*Math.sin(Math.PI*Math.min(1,ce*1.08))*(vt===2?.8:1),b=C(I),V=C(le),j=[dt[0]-K[0]*b,dt[1],dt[2]-K[2]*b],Q=[dt[0]+K[0]*b,dt[1],dt[2]+K[2]*b],J=[Mt[0]-K[0]*V,Mt[1],Mt[2]-K[2]*V],Ct=[Mt[0]+K[0]*V,Mt[1],Mt[2]+K[2]*V],ft=S(dt[1])+I*.4,_t=S(Mt[1])+le*.4;A([j,[-1,I],[0,0],zt,gt,ft],[Q,[1,I],[0,0],zt,gt,ft],[Ct,[1,le],[0,0],zt,gt,_t],[J,[-1,le],[0,0],zt,gt,_t])}else{let C=at*Math.sin(Math.PI*Math.min(1,I*1.15))*(1-.25*I),b=S(dt[1])+I*.5,V=.01;A([[dt[0]-K[0]*V,dt[1],dt[2]-K[2]*V],[0,I],[0,0],zt,gt,b],[[dt[0]+K[0]*V,dt[1],dt[2]+K[2]*V],[0,I],[0,0],zt,gt,b],[[Mt[0]+K[0]*V,Mt[1],Mt[2]+K[2]*V],[0,le],[0,0],zt,gt,b],[[Mt[0]-K[0]*V,Mt[1],Mt[2]-K[2]*V],[0,le],[0,0],zt,gt,b]);for(let j of[-1,1])for(let Q of e?[.25]:[0,.5]){let J=I+Q/Bt,Ct=Qt(J),ft=Qt(J+.6/Bt),_t=[Ct[0]+K[0]*C*j+ht[0]*C*.3,Ct[1]-C*.55,Ct[2]+K[2]*C*j+ht[2]*C*.3],ce=[ft[0]+K[0]*C*j*.9+ht[0]*C*.35,ft[1]-C*.6,ft[2]+K[2]*C*j*.9+ht[2]*C*.35],lt=S(_t[1])+J*.5;A([Ct,[.2*j,J],[0,0],zt,gt,b],[_t,[j,J],[0,0],zt,gt,lt],[ce,[j,J],[0,0],zt,gt,lt],[ft,[.2*j,J],[0,0],zt,gt,b])}}}}else if(P===ae.STRAND&&!e){let It=W,X=Math.max(.01,r*.008)*1.15,it=Math.hypot(z,N)||1,ht=z/it,K=N/it,vt=Math.max(3,Math.min(14,Math.round(It/.1))),yt=[P+10,k,Dt,It],Bt=S(F);for(let Qt=0;Qt<2;Qt++){let gt=null;for(let Gt=0;Gt<=vt;Gt++){let I=Gt/vt,le=.1*It*Math.sin(Math.min(1,I*2.5)*Math.PI/2)+.02*It*Math.sin(I*7+Dt*20),dt=[z+ht*le+K*.03*It*Math.sin(I*5+Dt*9),F-It*I,N+K*le-ht*.03*It*Math.sin(I*5+Dt*9)],Mt=X*(ot>0?1+.45*ot-ot*I:1),ut=Dt*6.2832+Qt*Math.PI/2+I*2.4,zt=Math.cos(ut)*Mt,At=Math.sin(ut)*Mt,C=[-Math.sin(ut),0,Math.cos(ut)],b={L:[dt[0]-zt,dt[1],dt[2]-At],R:[dt[0]+zt,dt[1],dt[2]+At],t:I,nn:C,sw:Bt};gt&&A([gt.L,[-1,gt.t],[Mt,-1],gt.nn,yt,gt.sw],[gt.R,[1,gt.t],[Mt,-1],gt.nn,yt,gt.sw],[b.R,[1,I],[Mt,-1],C,yt,b.sw],[b.L,[-1,I],[Mt,-1],C,yt,b.sw]),gt=b}}}else if(P===ae.SPIKE||P===ae.STRAND){if(e&&Dt>.5)continue;let It=W,X=P===ae.SPIKE?Math.max(.018,r*.022):Math.max(.01,r*.008)*(e?1.8:1),it=P===ae.SPIKE?[z,F+It,N]:[z,F-It,N],ht=[z,F,N],K=[P,k,Dt,It],vt=S(F),yt=P===ae.STRAND?vt:S(it[1]),Bt=P===ae.STRAND&&ot>0?X*(1+.45*ot):X,Qt=P===ae.STRAND&&ot>0?X*(1-.55*ot):X;A([ht,[-1,0],[Bt,-1],[0,1,0],K,vt],[ht,[1,0],[Bt,-1],[0,1,0],K,vt],[it,[1,1],[Qt,-1],[0,1,0],K,yt],[it,[-1,1],[Qt,-1],[0,1,0],K,yt])}}let w=new Xe;return w.setAttribute("position",new qt(h,3)),w.setAttribute("aCorner",new qt(u,2)),w.setAttribute("aSize",new qt(f,2)),w.setAttribute("normal",new qt(d,3)),w.setAttribute("aInfo",new qt(g,4)),w.setAttribute("aSway",new qt(v,1)),w.setAttribute("aLocal",new qt(m,3)),w.setIndex(p),w}var Hu=`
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
}`,qu=`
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
}`;function Kx(n){let t=n.length/10,e=[],i=0;for(let s=0;s<t;s++)n[s*10]===ae.BARK&&i++;for(let s=0;s<t;s++){let r=Array.from(n.subarray(s*10,s*10+10)),a=r[0];if(a===ae.BARK){r[8]<.02&&(r[8]*=1.6,r[9]*=1.6),e.push(...r);continue}if(a===ae.FROND||a===ae.PADDLE){if(i>20&&s%2)continue;r[1]=0,r[6]=r[3]>.12?Math.min(r[6],.1)-.55:Math.min(r[6]*.45,.3),a===ae.PADDLE&&(r[9]=0),e.push(...r);continue}if(a===ae.SPIKE){if(s%2)continue;r[1]=0,e.push(...r);continue}}return new Float32Array(e)}var Zx=n=>{let t=(i,s)=>{let r=i[0]*.3+i[1]*.55+i[2]*.15;return[0,1,2].map(a=>i[a]*(1-s)+(r*.95+[.03,.02,0][a])*s)},e=[];for(let i=0;i<6;i++)for(let s=0;s<6;s++){if(i===3){let l=t(Xu(n,3,s),.78);e.push(new D(l[0]*1.18+.03,l[1]*1.16+.03,l[2]*1.14+.03));continue}let r=s/5,a=[.25,.17,.1],o=[.74,.62,.42];e.push(new D(...a.map((l,c)=>l+(o[c]-l)*Math.pow(r,.9))))}return e},Dr=[["iPos",3],["iScale",1],["iRot",1],["iTint",3],["iFade",1]];function Yc(n,t){let e=new je;for(let i of Object.keys(n.attributes))e.setAttribute(i,n.attributes[i]);n.index&&e.setIndex(n.index);for(let[i,s]of Dr){let r=new Je(t[i],s);r.setUsage(Vi),e.setAttribute(i,r)}return e.instanceCount=0,e}var $c=n=>({iPos:new Float32Array(n*3),iScale:new Float32Array(n),iRot:new Float32Array(n),iTint:new Float32Array(n*3),iFade:new Float32Array(n).fill(1)}),ps=class n{static near=1;constructor(t,e,i,s=null){this.full=t,this.lodGeo=s,this.mat=e,this.cap=i,this.n=0,this.owner=[],this.alloc(i)}alloc(t){let e=this.A,i=this.n;if(this.cap=t,this.A=$c(t),e)for(let[r,a]of Dr)this.A[r].set(e[r].subarray(0,i*a));this.pos=this.A.iPos,this.scale=this.A.iScale,this.rot=this.A.iRot,this.tint=this.A.iTint,this.fade=this.A.iFade;let s=Yc(this.lodGeo||this.full,this.A);if(s.instanceCount=i,this.mesh?this.mesh.geometry=s:(this.mesh=new he(s,this.mat),this.mesh.frustumCulled=!1),this.geo=s,this.lodGeo){this.N=$c(t),this.F=$c(t);let r=Yc(this.full,this.N),a=Yc(this.lodGeo,this.F);this.meshN?(this.meshN.geometry=r,this.meshF.geometry=a):(this.meshN=new he(r,this.mat.near||this.mat),this.meshF=new he(a,this.mat),this.meshN.frustumCulled=this.meshF.frustumCulled=!1,this.mesh.visible=!1),this.geoN=r,this.geoF=a,this.splitV=-1}}grow(){this.alloc(this.cap*2)}version(){let t=0;for(let[e]of Dr)t+=this.geo.attributes[e].version;return t+this.n*1e6}split(t,e,i,s,r){let a=this.version();if(!r&&a===this.splitV)return;this.splitV=a;let o=this.A,l=this.N,c=this.F,h=0,u=0;for(let f=0;f<this.n;f++){let d=o.iPos[f*3]-t,g=o.iPos[f*3+1]-e,v=o.iPos[f*3+2]-i,m=n.near*(20+4.5*s*o.iScale[f]),p=d*d+g*g+v*v<m*m?l:c,x=p===l?h++:u++;p.iPos[x*3]=o.iPos[f*3],p.iPos[x*3+1]=o.iPos[f*3+1],p.iPos[x*3+2]=o.iPos[f*3+2],p.iScale[x]=o.iScale[f],p.iRot[x]=o.iRot[f],p.iFade[x]=o.iFade[f],p.iTint[x*3]=o.iTint[f*3],p.iTint[x*3+1]=o.iTint[f*3+1],p.iTint[x*3+2]=o.iTint[f*3+2]}this.geoN.instanceCount=h,this.geoF.instanceCount=u,this.nn=h,this.nf=u,this.mesh.visible||(this.meshN.visible=h>0,this.meshF.visible=u>0);for(let[f]of Dr)this.geoN.attributes[f].needsUpdate=!0,this.geoF.attributes[f].needsUpdate=!0}add(t,e,i,s,r,a){this.n>=this.cap&&this.grow();let o=this.n++;return this.pos.set([t,e,i],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}removeAt(t){let e=this.n-1;if(t!==e){let i=this.owner[e];this.owner[t]=i,i&&(i.i=t),this.pos.copyWithin(t*3,e*3,e*3+3),this.scale[t]=this.scale[e],this.rot[t]=this.rot[e],this.tint.copyWithin(t*3,e*3,e*3+3),this.fade[t]=this.fade[e]}this.owner.length=this.n-1,this.n--,this.geo.instanceCount=this.n,this.dirty()}clear(){this.n=0,this.owner.length=0,this.geo.instanceCount=0,this.dirty()}dirty(){for(let[t]of Dr)this.geo.attributes[t].needsUpdate=!0}},Jx=3,to=class{constructor(t,e,i,s){this.core=t,this.U=e,this.scene=i,this.common=s,this.species=t.species();for(let r in Ir)if(this.species[r]){let a=this.species[r],{set:o,...l}=Ir[r];if(Object.assign(a,l),o){a.ramp=a.ramp.slice();for(let c in o)a.ramp[c]=o[c]}}this.groups=new Map,this.mats=new Map}material(t,e=!1){let i=e?t+":d":t;if(this.mats.has(i))return this.mats.get(i);let s=this.species[t],r=e?Zx(s):[];if(!e)for(let l=0;l<6;l++)for(let c=0;c<6;c++)r.push(new D(...Xu(s,l,c)));let a=Object.assign({},this.U,{uRamp:{value:r},uFloor:{value:s.floor},uGrain:{value:s.grain},uBrush:{value:s.brush},uH:{value:s.height},uLeafK:{value:s.leafK||0},uBarkK:{value:s.barkK||0}}),o=new de({uniforms:a,vertexShader:this.common+Hu,fragmentShader:this.common+qu,side:Ue});return o.near=new de({uniforms:a,vertexShader:this.common+Hu,fragmentShader:this.common+qu,side:Ue,defines:{IMPOSTOR:1}}),this.mats.set(i,o),o}geometry(t,e,i=!1,s=!1){let r=t+":"+e+(i?":f":"")+(s?":d":"");if(this.geos||(this.geos=new Map),!this.geos.has(r)){this.parts||(this.parts=new Map);let a=t+":"+e,o=1e3+e*7717+t*31;this.parts.has(a)||this.parts.set(a,Wu(t,o,this.species[t].height)||this.core.plant(t,o));let l=this.parts.get(a);this.geos.set(r,$x(s?Kx(l):l,this.species[t],i))}return this.geos.get(r)}group(t,e,i=!1){let s=t+":"+e+(i?":d":""),r=this.groups.get(s);if(!r){let a=this.geometry(t,e,!1,i);r=new ps(a,this.material(t,i),i?8:64,this.geometry(t,e,!0,i)),r.sp=t,r.v=e,r.dead=i,this.groups.set(s,r),this.scene.add(r.mesh,r.meshN,r.meshF)}return r}add(t,e,i,s,r,a,o,l=Math.floor(Math.random()*Jx),c=!1){let h=this.group(t,l,c),u={g:h,i:h.add(e,i,s,r,a,o)};return h.owner[u.i]=u,u}update(t){let e=!this.eye||this.eye.distanceToSquared(t)>16;e&&(this.eye=t.clone());for(let i of this.groups.values())i.lodGeo&&i.split(this.eye.x,this.eye.y,this.eye.z,this.species[i.sp].height,e)}light(t){for(let e of this.groups.values())if(e.lodGeo){let i=t==="near";e.mesh.visible=t===!0&&e.n>0,e.meshN.visible=(!t||i)&&e.nn>0,e.meshF.visible=!t&&e.nf>0}}tris(){let t=0,e=0;for(let i of this.groups.values())t+=i.full.index.count/3*i.n,e+=(i.lodGeo?i.lodGeo.index.count/3:0)*i.n;return{full:t,lite:e}}remove(t){t&&t.i>=0&&(t.g.removeAt(t.i),t.i=-1)}count(){let t=0;for(let e of this.groups.values())t+=e.n;return t}*all(){for(let t of this.groups.values())for(let e=0;e<t.n;e++)yield[t,e]}};var io=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255],jx=1,Qx=2,ty=3,ey=4,ny=5,iy=6,sy=7,ry=8,ay=9,oy=10,ly=11,cy=12,hy=13,uy=14,Un=n=>({s:jx,p:[n.n,n.W,n.cr??.28,n.tb??.25,n.tA??.72,n.pt??0,n.tip??0,n.cst??0,n.inner??0,n.pin??0,n.grad??0,n.jit??.08,n.eye??0,n.crease??0],card:[1.08,-1.08,1.08,n.sq??1]});function Yn(n){let t=n.f,e=n.b??[0,0,0,1,.4],i=n.by??.05,s=n.wav??0,r=n.jit??0,a=[...t,...e,n.tb??.5,n.tA??.55,n.pt??.3,s,n.open??0,n.cst??0,n.iy??1,n.iw??.5,n.grad??0,r,n.gloss??0,i],o=.3,l=.3,c=-.3;for(let[h,u]of[[t,0],[e,i]])for(let f=0;f<h[0];f++){let d=f-(h[0]-1)/2,g=d*h[1],v=h[3];for(let m of[-r/2,r/2])o=Math.max(o,Math.abs(d*h[2])+Math.abs(Math.sin(g+m))*v+h[4]*(1.15+s)),l=Math.max(l,u+Math.cos(g+m)*v+h[4]*Math.abs(Math.sin(g+m))+.1),c=Math.min(c,u+Math.cos(g+m)*v-h[4])}return n.open&&(l=Math.max(l,(n.iy??1)+(n.iw??.5)*(n.cst===4?.85:.8))),{s:Qx,p:a,card:[o,c,l,0]}}var fy=n=>({s:ty,p:[n.H,n.W0,n.W1,n.nl,n.lobe,n.op],card:[n.W1*(1+n.lobe)+.08,-.05,n.H+n.W1*n.op*1.3+n.lobe*.6]}),eo=n=>({s:ey,p:[n.m,n.typ,n.fs,n.y1,n.taper??.3,n.arch??0,n.spread??.5,n.one??0,n.budTop??0,n.y0??.1],card:[Math.abs(n.arch??0)+(n.spread??.5)*n.fs*1.3+n.fs*1.4,-.2,n.y1+n.fs*1.1]}),Nr=n=>({s:ny,p:[n.m,n.np,n.fs,n.D,n.dh,n.loose??0,n.grad??0,n.eye??0,n.budN??0,n.y0??.25],card:[n.D+n.fs+.05,(n.y0??.25)-n.D*.8-n.fs,(n.y0??.25)+n.dh+n.fs+.05]}),no=n=>({s:iy,p:[n.sub,n.R0,n.yc],card:[n.R0*1.2,n.yc-n.R0*1.2,n.yc+n.R0*1.2]}),dy=n=>({s:sy,p:[n.fL,n.fW,n.sL,n.sW,n.beard],card:[1.35,-1,1.45]}),py=n=>({s:ry,p:[n.H,n.W],card:[n.W+.45,-.05,n.H*1.18]}),my=n=>({s:ay,p:[n.n,n.L,n.W,n.Yt,n.ang],card:[1.3,-.1,n.Yt+.8]}),gy=n=>({s:oy,p:[n.R1,n.H,n.nb,n.bL,n.bW],card:[n.bL+n.bW+.1,-.45,.4+n.H]}),vy=n=>({s:ly,p:[n.n,n.L,n.W,n.sp],card:[n.L*Math.sin(n.sp)+n.W+.1,-.15,n.L+.1]}),xy=n=>({s:cy,p:[n.nb,n.fs,n.ax,n.ay],card:[n.ax+n.fs*1.2,-.35,n.ay+.35]}),yy=n=>({s:hy,p:[n.nb,n.fs,n.ax,n.ay],card:[n.ax+n.fs,-.45,n.ay+.25]}),_y=()=>({s:uy,p:[],card:[1.15,-.75,1.35]}),Zt=(n,t)=>({...n,leaf:t.leaf,lc:t.lc,stem:t.stem??1,side:t.side??[0,0,.5,.25],fixed:!!t.fixed}),so=[Zt(Yn({f:[3,.62,.1,1.4,.3],b:[2,1.15,.12,1.3,.28],tb:.4,tA:.55,pt:.15,wav:.16,jit:.6}),{leaf:[3,12,.7,.3],lc:3963444,stem:1.6,side:[1,.5,.8,.3]}),Zt(Un({n:22,W:.085,cr:.3,tb:.2,tA:.72,pt:.2,cst:2,inner:.66,jit:.04}),{leaf:[1,7,.5,.3],lc:3830312,stem:1.1}),Zt(my({n:6,L:1.05,W:.27,Yt:2.4,ang:1}),{leaf:[3,12,.85,.27],lc:3701298,stem:1.6,fixed:!0}),Zt(Nr({m:16,np:4,fs:.27,D:.82,dh:.4,grad:1,eye:1,budN:3}),{leaf:[2,2,.32,.5],lc:3828262,stem:.9,side:[3,.45,.62,.3],fixed:!0}),Zt(Nr({m:20,np:4,fs:.25,D:.85,dh:.5,budN:2}),{leaf:[2,1,.38,.32],lc:2776610,side:[3,.3,.6,.3]}),Zt(Un({n:5,W:.36,cr:.06,tb:.85,tA:.68,pt:.1,pin:1,eye:.5,cst:3,jit:.03}),{leaf:[2,1,.55,.26],lc:3829290,stem:2.2,side:[3,.7,.92,.3]}),Zt(xy({nb:4,fs:.55,ax:1.7,ay:1}),{leaf:[1,2,.5,.36],lc:3040294,stem:.8}),Zt(Yn({f:[3,.4,.1,1,.3],b:[6,.36,.06,1.12,.29],tb:.45,tA:.45,pt:.9,open:.35,cst:3,iy:.62,iw:.5,grad:1,by:.08}),{leaf:[4,8,.75,.5],lc:3963450,stem:1.1,side:[1,.4,.75,.2],fixed:!0}),Zt(gy({R1:.55,H:1.15,nb:7,bL:.9,bW:.3}),{leaf:[3,12,.8,.25],lc:3701298,stem:1.6,fixed:!0}),Zt(Nr({m:14,np:5,fs:.3,D:.85,dh:.38,eye:1,budN:1}),{leaf:[2,2,.32,.45],lc:3829800,side:[3,.35,.6,.3]}),Zt(Un({n:15,W:.17,cr:.24,tb:.35,tA:.62,cst:2,inner:.68,crease:1,jit:.05}),{leaf:[2,1,.32,.34],lc:3961896,side:[1,.35,.55,.25]}),Zt(vy({n:9,L:1.5,W:.17,sp:1.05}),{leaf:[0,9,.9,.16],lc:3829296,stem:1.4,fixed:!0}),Zt(Yn({f:[3,.1,.3,1.6,.45],b:[2,.1,.3,1.7,.36],tb:.55,tA:.55,pt:.5,by:.06}),{leaf:[0,0,.55,.25],lc:5144408,stem:1.2,side:[0,0,.5,.15]}),Zt(Un({n:17,W:.09,cr:.27,tb:.25,tA:.75,jit:.1}),{leaf:[1,3,.45,.34],lc:4487724,stem:.85,side:[1,.25,.4,.2]}),Zt(Un({n:8,W:.3,cr:.2,tb:.6,tA:.72,tip:2,crease:1,jit:.05}),{leaf:[2,6,.38,.55],lc:4882480,stem:.8,side:[3,.6,.6,.35]}),Zt(eo({m:18,typ:0,fs:.34,y0:.15,y1:2.9,taper:.55,spread:.6,budTop:.22}),{leaf:[1,5,.38,.75],lc:4880946,stem:1.2,side:[3,.4,.45,.2]}),Zt(eo({m:7,typ:3,fs:.62,y0:0,y1:2.9,taper:.25,arch:1.2,spread:.6,one:1}),{leaf:[0,0,.8,.12],lc:4092976,stem:.8,side:[3,.45,.1,.15]}),Zt(Yn({f:[2,.62,.18,.95,.5],b:[3,.42,.1,1,.46],tb:.8,tA:.65,pt:0,open:.6,iy:.72,iw:.5,cst:6,gloss:1}),{leaf:[1,11,.45,.8],lc:4885036,stem:.8,side:[3,.6,.55,.3]}),Zt(Un({n:9,W:.2,cr:.3,tb:.5,tA:.85,tip:3,jit:.1}),{leaf:[2,1,.4,.14],lc:6982242,stem:.8,side:[1,.45,.6,.25]}),Zt(no({sub:0,R0:.82,yc:.1}),{leaf:[2,11,.45,.7],lc:3038758,stem:1.3,side:[1,.5,.65,.25]}),Zt(eo({m:16,typ:1,fs:.4,y0:.15,y1:2,taper:.22,spread:.5,budTop:.1}),{leaf:[0,0,.6,.2],lc:4094516,stem:1.4}),Zt(dy({fL:1.05,fW:.42,sL:.95,sW:.32,beard:1}),{leaf:[0,9,.85,.14],lc:5143642,stem:1.1,side:[1,.5,.7,.2]}),Zt(Yn({f:[2,.75,.25,1,.62],b:[2,.5,.2,1.08,.6],tb:.75,tA:.6,pt:0,wav:.08,open:.4,cst:2,iy:.72,iw:.52}),{leaf:[1,7,.4,.3],lc:6193744,stem:.75,side:[2,.6,.55,.25]}),Zt(eo({m:10,typ:2,fs:.52,y0:.2,y1:3.6,taper:.45,spread:.6,one:1,budTop:.2}),{leaf:[1,2,.45,.4],lc:5143104,stem:1.3}),Zt(Un({n:9,W:.17,cr:.38,tb:.3,tA:.4,pt:.8,tip:5,cst:6,jit:.3}),{leaf:[1,1,.55,.22],lc:9083520}),Zt(fy({H:1.5,W0:.28,W1:.62,nl:5,lobe:.32,op:.5}),{leaf:[1,1,.6,.35],lc:3829292,stem:1.2}),Zt(Un({n:24,W:.065,cr:.32,jit:.1}),{leaf:[1,3,.5,.3],lc:4880948,side:[1,.3,.5,.25]}),Zt(Yn({f:[2,.62,.2,1,.55],b:[2,.42,.16,1.05,.55],tb:.75,tA:.6,pt:0,wav:.1,open:.55,cst:1,iy:.78,iw:.48}),{leaf:[1,7,.5,.35],lc:7244382,stem:.7,side:[2,.5,.5,.2]}),Zt(Nr({m:9,np:5,fs:.26,D:1,dh:.9,loose:1,eye:1}),{leaf:[1,3,.75,.4],lc:6982232,stem:.6}),Zt(Nr({m:10,np:5,fs:.27,D:.95,dh:.5,loose:1,eye:2,budN:2}),{leaf:[2,1,.3,.3],lc:4880946,stem:.7,side:[3,.7,.5,.3]}),Zt(Yn({f:[3,.3,.15,1.3,.34],b:[3,.3,.1,1.35,.32],tb:.5,tA:.5,pt:.4,open:.4,cst:1,iy:1.15,iw:.5,gloss:2}),{leaf:[1,6,.55,.5],lc:5930572,side:[1,.3,.6,.3]}),Zt(Un({n:5,W:.42,cr:.1,tb:.75,tA:.7,tip:1,pin:1,eye:.42,cst:3,jit:.03}),{leaf:[1,3,.8,.4],lc:4885034,stem:.8,side:[3,.75,.05,.3]}),Zt(Yn({f:[2,.8,.2,1,.6],b:[3,.45,.12,1.05,.55],tb:.75,tA:.6,pt:0,wav:.06,open:.45,cst:1,iy:.7,iw:.5}),{leaf:[2,1,.35,.28],lc:6192726,stem:.9,side:[2,.4,.6,.45]}),Zt(no({sub:1,R0:.85,yc:.3}),{leaf:[1,11,.4,.8],lc:4094510,side:[1,.4,.6,.25]}),Zt(_y(),{leaf:[1,11,.4,.8],lc:5931112,stem:.7,side:[3,.55,.55,.9],fixed:!0}),Zt(Yn({f:[2,.7,.18,.9,.52],b:[3,.45,.1,.95,.5],tb:.8,tA:.65,pt:0,open:.65,cst:1,iy:.68,iw:.52,gloss:1}),{leaf:[1,8,.5,.5],lc:3041828,side:[3,.5,.5,.3]}),Zt(Un({n:5,W:.5,cr:.4,tb:.5,tA:.6,pt:.1,tip:4,cst:7,sq:2,jit:.03}),{leaf:[5,0,0,0],lc:5917232,stem:0,fixed:!0}),Zt(Yn({f:[4,.5,.14,1,.2],b:[7,.4,.06,1.15,.18],tb:.35,tA:.35,pt:1,open:1,cst:4,iy:.82,iw:.62,grad:-1}),{leaf:[2,1,.3,.3],lc:5143132,stem:1.6,fixed:!0}),Zt(Un({n:10,W:.16,cr:.8,tb:.3,tA:.6,pt:.2,cst:5,jit:.03}),{leaf:[2,11,.35,.8],lc:3501610,stem:.8,side:[1,.3,.6,.25]}),Zt(Un({n:24,W:.1,cr:.52,tb:.2,tA:.45,pt:.9,cst:1,inner:.9,crease:1,jit:.06}),{leaf:[2,4,.32,.6],lc:4092968,stem:2.2,side:[1,.3,.72,.15]}),Zt(no({sub:3,R0:.95,yc:0}),{leaf:[1,7,.75,.22],lc:4881968,stem:.7,side:[3,.45,.05,.3]}),Zt(py({H:1.9,W:.5}),{leaf:[3,13,.75,.45],lc:3041838,stem:1.2}),Zt(yy({nb:5,fs:.46,ax:2,ay:.85}),{leaf:[2,6,.4,.55],lc:5933648,stem:.8,fixed:!0}),Zt(no({sub:2,R0:.9,yc:.35}),{leaf:[1,7,.55,.3],lc:8030830,stem:1.4,fixed:!0}),Zt(Yn({f:[3,.14,.18,1.5,.3],b:[2,.1,.16,1.55,.28],tb:.5,tA:.5,pt:.5,open:.3,cst:5,iy:1.35,iw:.38}),{leaf:[0,10,1.3,.08],lc:4092976})],Kc=10;function wy(n){let t=new Float32Array(Kc*4*n);for(let i=0;i<n;i++){let s=so[i]||so[13],r=s.p.concat(new Array(23).fill(0)).slice(0,23),a=i*Kc*4;t.set([s.s,r[0],r[1],r[2],r[3],r[4],r[5],r[6],r[7],r[8],r[9],r[10],r[11],r[12],r[13],r[14]],a),t.set([s.card[0],s.card[1],s.card[2],s.card[3]??0,...s.leaf,...io(s.lc),s.stem,...s.side],a+16),t.set([r[15],r[16],r[17],r[18],r[19],r[20],r[21],r[22]],a+32)}let e=new Ks(t,Kc,n,Tn,Hn);return e.minFilter=e.magFilter=Be,e.needsUpdate=!0,e}var by=`
attribute vec4 aPart;   // x across -1..1, y along 0..1, z part (0 stem, 1 head, 2 side head, 3 branch, 4 leaf), w leaf index
attribute vec3 iPos; attribute vec4 iA; attribute vec3 iP; attribute vec4 iQ; attribute vec3 iC; attribute float iShow;   // iA: height, size, kind (+100 withered), random
uniform highp sampler2D uFlw;
varying vec2 vUV; varying vec3 vW; varying float vD; varying float vLit;
flat varying vec4 vK; flat varying vec4 vM; flat varying vec3 vP; flat varying vec3 vQ; flat varying vec3 vC; flat varying vec3 vLc; flat varying vec2 vL;
vec3 stemAt(vec3 b, float h, vec2 bend, float t) { return b + vec3(bend.x * t * t, h * t, bend.y * t * t); }
void main(){
  float dead = step(50.0, iA.z); int f = int(iA.z - dead * 100.0 + 0.5);
  vec4 C4 = texelFetch(uFlw, ivec2(4, f), 0), C5 = texelFetch(uFlw, ivec2(5, f), 0), C6 = texelFetch(uFlw, ivec2(6, f), 0), C7 = texelFetch(uFlw, ivec2(7, f), 0);
  float h = iA.x * iShow, R = iA.y * 0.6 * iShow * (1.0 - 0.3 * dead), rnd = iA.w, part = aPart.z;
  float g = gust(iPos.xz), ph = iPos.x * 0.7 + iPos.z * 0.5 + rnd * 6.0;
  vec2 lean = vec2(rnd - 0.5, fract(rnd * 7.3) - 0.5) * (0.25 + 0.5 * dead) * h;
  vec2 sway = (uWind * (0.06 + 0.22 * g) + vec2(sin(uTime * 2.7 + ph), cos(uTime * 2.3 + ph)) * 0.03 * (0.4 + g)) * h;
  vec2 bend = lean + sway;
  vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), camU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 rightH = normalize(vec3(camR.x, 0.0, camR.z) + vec3(1e-5, 0.0, 0.0));
  float dc = length(iPos - cameraPosition), el = 0.5;
  // some plants carry a bud or a second bloom on a side stem
  float sideOn = (C7.x > 0.5 && fract(rnd * 31.7) < C7.y && dc < 30.0 && dead < 0.5) ? 1.0 : 0.0, saz = rnd * 47.0;
  vec3 S = stemAt(iPos, h, bend, C7.z);
  vec3 Bs = S + vec3(cos(saz), 0.0, sin(saz)) * h * 0.15 + vec3(0.0, h * (1.0 - C7.z) * 0.72, 0.0) + vec3(sway.x, 0.0, sway.y) * 0.3;
  vec3 p = iPos, vo = vec3(0.0);
  vUV = aPart.xy; vLit = 0.5;
  if (part < 0.5) {                     // the stem tapers and bends with the wind
    float t = aPart.y;
    p = stemAt(iPos, h, bend, t) + rightH * aPart.x * max(0.0042, h * 0.024) * C6.w * (1.0 - 0.4 * t) * (1.0 - 0.4 * dead);
  } else if (part < 2.5) {              // the head and the side head face the eye
    bool side = part > 1.5;
    vec3 c = side ? Bs : stemAt(iPos, h, bend, 1.0);
    if (dead > 0.5) c += vec3(bend.x, 0.0, bend.y) * 0.6 - vec3(0.0, R * 1.3, 0.0);   // a withered head hangs over
    float sz = side ? R * (C7.x > 2.5 ? 0.72 : 0.5) * sideOn : R;
    vec4 cd = (side && C7.x < 2.5) ? vec4(0.75, -1.4, 1.15, 0.0) : C4;
    vec2 hc = vec2(aPart.x * cd.x, mix(cd.y, cd.z, aPart.y));
    vUV = hc;
    el = clamp(normalize(cameraPosition - c).y * 1.3, 0.0, 1.0);
    hc.y *= cd.w > 1.5 ? mix(0.3, 1.0, el) : (cd.w > 0.5 ? mix(0.66, 1.0, el) : 1.0);   // discs facing up look flatter from low down
    float tl = (fract(rnd * 17.3) - 0.5) * C7.w * (side ? 1.6 : 1.0) + dead * (rnd > 0.5 ? 2.2 : -2.2);
    hc = vec2(hc.x * cos(tl) - hc.y * sin(tl), hc.x * sin(tl) + hc.y * cos(tl));
    p = c; vo = vec3(hc * sz, sz * 0.4);
  } else if (part < 3.5) {              // the side stem
    float t = aPart.y;
    p = mix(S, Bs, t) + vec3(0.0, h * 0.05 * sin(t * 3.1416), 0.0) + rightH * aPart.x * max(0.0035, h * 0.016) * C6.w;
    if (sideOn < 0.5 || dc > 20.0) p = iPos;
  } else {                              // three leaves
    float li = aPart.w, t = aPart.y, place = C5.x;
    float az = rnd * 19.0 + li * 2.0944 + (fract(rnd * 5.1 + li * 0.37) - 0.5) * 0.9;
    float L = C5.z * h * (0.85 + 0.3 * fract(rnd * 3.7 + li * 0.61)), Wd = C5.w * L;
    vec3 dirH = vec3(cos(az), 0.0, sin(az)), sideV = vec3(-sin(az), 0.0, cos(az)), P, T;
    if (place > 3.5) {   // a pad on a stalk
      vec3 top = iPos + vec3(0.0, h * (0.42 + 0.14 * li), 0.0) + dirH * h * 0.1 + vec3(sway.x, 0.0, sway.y) * 0.3;
      vec3 a0 = top - dirH * L * 0.5, a1 = top + dirH * L * 0.5 + vec3(0.0, L * 0.12, 0.0);
      P = t < 0.5 ? mix(iPos, a0, t * 2.0) : mix(a0, a1, t * 2.0 - 1.0);
      T = normalize(a1 - a0); Wd = L * 0.5;
    } else {
      vec3 B = iPos; float e = 1.15 - 0.12 * li, droop = 0.5;
      if (place > 0.5 && place < 1.5) { e = 0.3 + 0.07 * li; droop = 0.15; }
      else if (place > 1.5 && place < 2.5) { B = stemAt(iPos, h, bend, 0.2 + 0.2 * li); e = 0.55; droop = 0.42; }
      else if (place > 2.5) { e = 1.08 - 0.1 * li; droop = 0.55; }
      vec3 d = dirH * cos(e) + vec3(0.0, sin(e), 0.0);
      P = B + d * L * t - vec3(0.0, droop * L * t * t, 0.0) + vec3(sway.x, 0.0, sway.y) * 0.25 * t * t;
      T = normalize(d * L - vec3(0.0, 2.0 * droop * L * t, 0.0));
    }
    float tw = (fract(rnd * 9.1 + li * 0.3) - 0.5) * 0.9;
    vec3 nr = normalize(cross(T, sideV)), wv = sideV * cos(tw) + nr * sin(tw);
    p = P + wv * aPart.x * Wd;
    vLit = abs(dot(normalize(cross(T, wv)), uSun));
    if (place > 4.5 || dc > 15.0 || uDepthPass > 0.5 || dead > 0.5) p = iPos;
  }
  vec4 v = viewMatrix * vec4(p, 1.0); v.xyz += vo;
  vW = p + transpose(mat3(viewMatrix)) * vo;
  vec2 l2 = vec2(dot(uSun, camR), dot(uSun, camU)) + vec2(0.0, 0.45);
  vL = l2 / max(length(l2), 1e-3);
  vK = vec4(part, float(f), el, C7.x);
  vM = vec4(fract(rnd * 13.7) * 6.2832, rnd, fract(rnd * 3.3) > 0.5 ? 1.0 : -1.0, iQ.w + dead * 2.0);
  vP = iP; vQ = iQ.rgb; vC = iC; vLc = C6.rgb * (0.9 + 0.2 * fract(rnd * 23.0));
  vD = -v.z; gl_Position = projectionMatrix * v;
}`,My=`
uniform highp sampler2D uFlw;
varying vec2 vUV; varying vec3 vW; varying float vD; varying float vLit;
flat varying vec4 vK; flat varying vec4 vM; flat varying vec3 vP; flat varying vec3 vQ; flat varying vec3 vC; flat varying vec3 vLc; flat varying vec2 vL;
float p[23]; vec2 gL; float gRot, gRnd, gElev, gAlt; vec3 gLeaf;
// four tones a colour, shadows cool, lights warm (pixel art ramps)
vec3 pal(vec3 c, float l) {
  float s = floor(clamp(l, 0.0, 0.999) * 4.0);
  if (s < 1.0) return c * vec3(0.4, 0.42, 0.56);
  if (s < 2.0) return c * vec3(0.7, 0.71, 0.82);
  if (s < 3.0) return c;
  return mix(c, vec3(1.0, 0.95, 0.8), 0.28);
}
vec4 stalk() { return vec4(pal(gLeaf * 0.9, 0.5), 1.0); }
float sdSeg(vec2 q, vec2 a, vec2 b) { vec2 pa = q - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)); }
// a petal's half width along it (0 base .. 1 tip): narrow base widening until tb, rounding (pt 0) or pointing (pt 1) after tA
float pW(float t, float tb, float tA, float pt) {
  if (t < 0.0 || t > 1.0) return -1.0;
  float b = clamp(t / max(tb, 0.001), 0.0, 1.0); b = 0.3 + 0.7 * (1.0 - (1.0 - b) * (1.0 - b));
  float s = clamp((t - tA) / max(1.0 - tA, 0.001), 0.0, 1.0);
  return b * pow(max(0.0, 1.0 - pow(s, 2.0 - pt)), 0.5 + 0.5 * pt);
}
// a petal from b toward angle a (0 up, + toward +x): x hit, y along 0..1, z across -1..1
vec3 petal(vec2 q, vec2 b, float a, float L, float W, float tb, float tA, float pt, float wav) {
  vec2 d = vec2(sin(a), cos(a)), e = q - b;
  float t = dot(e, d) / L, v = (e.x * d.y - e.y * d.x) / W;
  float w = pW(t, tb, tA, pt) * (1.0 + wav * sin(t * 15.0 + a * 7.0 + v * 2.0));
  return vec3(step(abs(v), w) * step(0.0, w), t, v / max(w, 0.001));
}
// a petal's light: lit when it points toward the light, dark at its base, one edge lit and one shaded
float petTone(float t, float vn, float a, float base) {
  vec2 d = vec2(sin(a), cos(a)), s = vec2(d.y, -d.x) * sign(vn);
  return base + 0.2 * dot(d, gL) + 0.1 * t - 0.2 * (1.0 - smoothstep(0.0, 0.2, t)) + 0.18 * dot(s, gL) * smoothstep(0.4, 0.95, abs(vn));
}
float ringJ(int i, float m) { float s = (i % 2 == 0) ? -1.0 : 1.0; return mod(m, 2.0) > 0.5 ? float((i + 1) / 2) * s : (float(i / 2) + 0.5) * s; }

vec4 centre(vec2 q, float cr, float cst) {
  vec2 e = q / cr; float u = length(e), a = atan(e.x, e.y) + gRot;
  vec3 c = vC; float l = 0.56 + 0.3 * dot(e, gL) * (1.0 - u * 0.4) - 0.22 * smoothstep(0.78, 1.0, u);
  if (cst == 1.0) {          // sunflower: seeds on crossing spirals, a ring of open florets at the rim
    if (fract(u * 6.5 + a * 2.07) < 0.45 && fract(u * 6.5 - a * 3.34) < 0.45) l -= 0.22;
    if (u > 0.8) { c = mix(vC, vP, 0.5); l += 0.08; }
  } else if (cst == 2.0) {   // gerbera, zinnia: a dark eye ringed with small yellow florets
    if (u > 0.55) { c = mix(vec3(1.0, 0.86, 0.3), vP, 0.25); l += 0.14 * (h21(floor(q * 14.0)) - 0.3); } else l -= 0.08;
  } else if (cst == 5.0) {   // passion flower: a ring of banded filaments, the petals show between them
    if (u > 0.36) {
      if (fract(a * 6.3662) > 0.55) return vec4(0.0);
      c = u < 0.52 ? vC : (u < 0.7 ? vec3(0.97) : mix(vC, vec3(0.45, 0.4, 0.9), 0.6)); l = 0.6 + 0.15 * dot(e, gL);
    } else { c = vec3(0.62, 0.74, 0.36); if (u > 0.18 && fract(a * 0.7958) < 0.3) c = vec3(0.86, 0.8, 0.3); if (u < 0.14) c = vC * 0.8; }
  } else if (cst == 6.0) {   // edelweiss: a woolly knot of small florets
    vec2 gq = fract(e * 2.6) - 0.5; c = mix(vC, vec3(0.92), 0.35); l = 0.45 + 0.3 * (1.0 - length(gq) * 1.6) + 0.15 * dot(e, gL);
  } else if (cst == 7.0) {   // rafflesia: the rim of the disc, a dark well with spikes
    if (u > 0.72) { c = vC; l = 0.62 + 0.2 * dot(e, gL); }
    else if (u > 0.55) { c = vP * 0.6; l = 0.28 + 0.15 * (u - 0.55) / 0.17; }
    else { c = vP * 0.55; l = 0.3; vec2 wq = q * 14.0, wc = fract(wq) - 0.5; if (h21(floor(wq)) > 0.55 && dot(wc, wc) < 0.1) { c = vC; l = 0.45; } }
  } else if (cst == 3.0) { l = 0.45; }   // a dot in the throat
  else l += 0.1 * (h21(floor(q * 12.0)) - 0.5);   // a domed disc of florets
  return vec4(pal(c, l), 1.0);
}

vec4 rayHead(vec2 q) {
  float n = p[0], W = p[1], cr = p[2], tb = p[3], tA = p[4], pt = p[5], tip = p[6], cst = p[7], inner = p[8], pin = p[9], grad = p[10], jit = p[11], eye = p[12], crease = p[13];
  float r = length(q);
  if (r < cr) { vec4 c = centre(q, cr, cst); if (c.a > 0.5) return c; }
  float slot = 6.2832 / n, a = atan(q.x, q.y) + gRot;
  for (int L = 0; L < 2; L++) {
    float sc = L == 0 ? inner : 1.0;
    if (sc <= 0.0) continue;
    float off = L == 0 ? 0.5 : 0.0, k0 = floor(a / slot - off + 0.5);
    for (int j = 0; j < 3; j++) {
      if (pin < 0.5 && j > 0) break;
      float k = pin < 0.5 ? k0 : k0 + float(j) - 1.0, ac = (k + off) * slot - gRot;
      float len = sc * (1.0 - jit * h21(vec2(k + 13.0 * float(L), gRnd * 91.0))), b0 = cr * 0.75;
      vec3 h = petal(q, vec2(sin(ac), cos(ac)) * b0, ac, len - b0, W * (L == 0 ? 0.9 : 1.0), tb, tA, pt, 0.0);
      if (h.x < 0.5) continue;
      float t = h.y, vn = h.z;
      if (tip == 1.0 && t > 1.0 - 0.2 * pow(1.0 - abs(vn), 3.0)) continue;          // a heart notch
      if (tip == 2.0 && t > 1.0 - 0.1 * (0.5 - 0.5 * cos(vn * 6.2832))) continue;   // three teeth
      if (tip == 3.0 && t > 1.0 - 0.32 * abs(sin(vn * 7.85))) continue;             // fringed
      if (tip == 5.0 && abs(vn) > 0.7 && h21(floor(q * 11.0)) > 0.55) continue;     // a woolly edge
      vec3 c = grad > 0.5 ? mix(vQ, vP, smoothstep(0.1, 0.7, t)) : vP;
      float l = petTone(t, vn, ac, L == 0 ? 0.5 : 0.6);
      if (crease > 0.5 && abs(vn) < 0.16 && t > 0.12 && t < 0.82) l -= 0.14;
      if (pin > 0.5 && vn < -0.8) l -= 0.18;   // the overlapped edge
      if (eye > 0.0 && r < eye * (1.0 + 0.35 * cos(n * a))) { c = vC; l = 0.62 + 0.15 * dot(q, gL); }
      if (tip == 4.0) { vec2 wq = q * 9.0 + 3.0, wc = fract(wq) - 0.5; if (h21(floor(wq)) > 0.45 && dot(wc, wc) < 0.09) { c = vC; l = 0.66; } }   // warts
      return vec4(pal(c, l), 1.0);
    }
  }
  return vec4(0.0);
}

vec3 cupCol(float t, float grad) { return grad > 0.5 ? mix(vQ, vP, smoothstep(0.15, 0.8, t)) : (grad < -0.5 ? mix(vP, vQ, smoothstep(0.4, 1.0, t)) : vP); }
vec4 cupHead(vec2 q) {
  float fm = p[0], fsp = p[1], fbo = p[2], fL = p[3], fW = p[4], bm = p[5], bsp = p[6], bbo = p[7], bL = p[8], bW = p[9];
  float tb = p[10], tA = p[11], pt = p[12], wav = p[13], op = p[14], cst = p[15], iy = p[16], iw = p[17], grad = p[18], jit = p[19], gloss = p[20], by = p[21];
  for (int i = 0; i < 7; i++) {   // the front ring, middle petal first
    if (float(i) >= fm) break;
    float j = ringJ(i, fm), a = j * fsp + jit * (h21(vec2(j, gRnd * 37.0)) - 0.5);
    vec3 h = petal(q, vec2(j * fbo, 0.0), a, fL * (1.0 - 0.05 * abs(j)), fW, tb, tA, pt, wav);
    if (h.x > 0.5) {
      float l = petTone(h.y, h.z, a, 0.56) + 0.08 * (1.0 - h.z * h.z);
      if (gloss == 2.0 && abs(h.z) > 0.7) l += 0.18;   // silky hairs catch the light
      return vec4(pal(cupCol(h.y, grad), l), 1.0);
    }
  }
  if (op > 0.0) {                 // the inside of the cup
    vec2 e = (q - vec2(0.0, iy)) / vec2(iw, cst == 4.0 ? iw * 0.8 : iw * op * (0.7 + 0.6 * gElev));
    float u = length(e);
    if (u < 1.0) {
      vec3 c = vP * 0.8; float l = 0.35 + 0.3 * u + 0.1 * e.y;
      if (cst == 1.0 && u < 0.5) { c = vC; l = 0.55 + 0.25 * dot(e, gL) + 0.2 * (h21(floor(q * 13.0)) - 0.5); if (u < 0.18) c = vec3(0.45, 0.6, 0.3); }   // a boss of stamens
      if (cst == 2.0) {   // poppy: a seed head with a dark star on top, dark stamens, black blotches
        if (u < 0.24) { c = vec3(0.5, 0.58, 0.42); l = 0.55 + 0.3 * dot(e, gL); if (fract(atan(e.x, e.y) * 1.27) < 0.25) l = 0.3; }
        else if (u < 0.62) { c = vC; l = 0.4 + 0.2 * h21(floor(q * 14.0)); }
      }
      if (cst == 3.0 && u < 0.62) { c = vC; l = 0.6 + 0.2 * e.y; if (u < 0.44 && h21(floor(q * 12.0)) > 0.7) l = 0.35; if (u > 0.46) { c = vec3(1.0, 0.85, 0.35); l = 0.7; } }   // lotus pod and stamens
      if (cst == 4.0) { c = vC; l = 0.5 + 0.3 * dot(e, gL) + 0.12 * step(0.5, fract(q.x * 9.0 + e.y * 2.0)); }   // protea's woolly dome
      if (cst == 5.0 && u < 0.55 && abs(fract(atan(e.x, e.y) * 0.477) - 0.5) < 0.14) { c = vC; l = 0.65; }    // crocus stigmas
      if (cst == 6.0 && u < 0.4) { c = mix(vC, vec3(0.6, 0.7, 0.3), 0.4); l = 0.6; }
      return vec4(pal(c, l), 1.0);
    }
  }
  for (int i = 0; i < 7; i++) {   // the back ring: we see their inner faces
    if (float(i) >= bm) break;
    float j = ringJ(i, bm), a = j * bsp + jit * (h21(vec2(j + 5.0, gRnd * 37.0)) - 0.5);
    vec3 h = petal(q, vec2(j * bbo, by), a, bL * (1.0 - 0.04 * abs(j)), bW, tb, tA, pt, wav);
    if (h.x > 0.5) {
      vec3 c = cupCol(h.y, grad); float l = petTone(h.y, h.z, a, 0.52);
      if (cst == 2.0 && h.y < 0.25) { c = vC; l = 0.4; }
      if (gloss == 1.0 && h.y > 0.5 && h.y < 0.72 && h.z > -0.5 && h.z < 0.0) l = 0.95;   // buttercup gloss
      if (gloss == 2.0 && abs(h.z) > 0.7) l += 0.18;
      return vec4(pal(c, l), 1.0);
    }
  }
  if (q.y < 0.12 && q.y > -0.28 && abs(q.x) < 0.2 + 0.5 * max(q.y, 0.0)) return vec4(pal(gLeaf, 0.5 + 0.2 * q.x * gL.x), 1.0);   // the green cup under it
  return vec4(0.0);
}

vec4 trumpetHead(vec2 q) {   // gentian: a pleated trumpet, its five lobes open round a dark spotted throat
  float H = p[0], W0 = p[1], W1 = p[2], nl = p[3], lobe = p[4], op = p[5];
  vec2 m = (q - vec2(0.0, H)) / vec2(W1, W1 * op * (0.55 + 0.7 * gElev));
  float mr = length(m), ma = atan(m.x, m.y) + gRot, rl = 1.0 + lobe * pow(abs(cos(nl * 0.5 * ma)), 3.0);
  if (mr < rl) {
    vec3 c = vP; float l = 0.62 + 0.2 * dot(m / max(mr, 0.01), gL);
    if (mr < 0.78) { l = 0.2 + 0.25 * mr; if (abs(fract(ma * nl / 6.2832) - 0.5) < 0.1 && mr > 0.3) { c = vC; l = 0.5; } }
    return vec4(pal(c, l), 1.0);
  }
  if (q.y > 0.0 && q.y < H) {
    float s = q.y / H, w = W0 + (W1 - W0) * pow(s, 2.2);
    if (abs(q.x) < w) {
      float xn = q.x / w; vec3 c = vP; float l = 0.55 + 0.25 * xn * gL.x + 0.1 * s;
      if (abs(fract(xn * 1.25 + 0.5) - 0.5) < 0.1) { c = mix(vP, gLeaf, 0.45); l -= 0.05; }   // pleats
      if (s < 0.25) { c = gLeaf; l = 0.5 + 0.2 * xn * gL.x; }
      return vec4(pal(c, l), 1.0);
    }
  }
  return vec4(0.0);
}

vec4 floret(vec2 e, float typ, float s, float bud, float shade) {
  float r = length(e);
  if (bud > 0.5) { if (r > 0.62) return vec4(0.0); return vec4(pal(mix(vP * 0.8, gLeaf, 0.3), 0.5 + 0.25 * dot(e, gL) + shade), 1.0); }
  if (typ == 0.0) {   // lupine: a pale banner over the keel
    vec2 b = e - vec2(0.0, 0.25);
    if (dot(b, b) < 0.36) return vec4(pal(mix(vP, vec3(1.0), 0.3), 0.6 + 0.2 * e.y + shade), 1.0);
    vec2 k = (e + vec2(0.0, 0.25)) / vec2(0.8, 0.55);
    if (dot(k, k) < 1.0) return vec4(pal(vP, 0.5 + 0.2 * e.x * gL.x + shade), 1.0);
    return vec4(0.0);
  }
  if (typ == 1.0) {   // hyacinth: a six-pointed star with curled tips
    float a = atan(e.x, e.y) + s * 5.0, rr = 0.45 + 0.5 * pow(abs(cos(3.0 * a)), 1.5);
    if (r > rr) return vec4(0.0);
    return vec4(pal(vP, r < 0.16 ? 0.25 : 0.55 + 0.2 * dot(e, gL) + (r > rr - 0.18 ? 0.15 : 0.0) + shade), 1.0);
  }
  if (typ == 2.0) {   // foxglove: a tubular bell hanging forward, the spotted mouth at its lower end
    vec2 mo = (e - vec2(0.0, -0.62)) / vec2(0.5, 0.3);
    if (dot(mo, mo) < 1.0) {
      vec3 c = vC; float l = 0.62 - 0.3 * max(0.0, mo.y);
      if (h21(floor(e * 6.0 + 9.0 * s)) > 0.6 && mo.y < 0.4) { c = vP * 0.55; l = 0.45; }
      return vec4(pal(c, l + shade), 1.0);
    }
    float w = 0.3 + 0.22 * smoothstep(0.75, -0.55, e.y);
    if (e.y > 0.8 || e.y < -0.62 || abs(e.x) > w) return vec4(0.0);
    return vec4(pal(vP, 0.55 + 0.12 * e.y + 0.2 * (e.x / w) * gL.x + shade), 1.0);
  }
  // bluebell: a bell hanging from its stalk, the tips curled out at the mouth
  if (sdSeg(e, vec2(0.0, 0.55), vec2(-0.6, 1.0)) < 0.08) return stalk();
  if (e.y > 0.6 || e.y < -0.85) return vec4(0.0);
  float w = 0.3 + 0.32 * smoothstep(0.6, -0.5, e.y) + (e.y < -0.55 ? 0.8 * (-0.55 - e.y) : 0.0);
  if (abs(e.x) > w || e.y < -0.85 + 0.18 * abs(sin(e.x * 4.7))) return vec4(0.0);
  float l = 0.55 + 0.25 * (e.x / w) * gL.x + 0.1 * e.y + shade;
  if (e.y < -0.5 && abs(e.x) < 0.3) l -= 0.15;
  return vec4(pal(vP, l), 1.0);
}
vec4 racemeHead(vec2 q) {
  float m = p[0], typ = p[1], fs = p[2], y1 = p[3], taper = p[4], arch = p[5], spread = p[6], one = p[7], budTop = p[8], y0 = p[9];
  vec4 best = vec4(0.0); float bd = -9.0;
  for (int i = 0; i < 22; i++) {
    if (float(i) >= m) break;
    float s = float(i) / max(m - 1.0, 1.0), ph = float(i) * 2.39996 + gRnd * 6.0;
    vec2 A = vec2(arch * s * s, mix(y0, y1, s) - abs(arch) * s * s * 0.35);
    float side = one > 0.5 ? (typ == 2.0 ? (i % 2 == 0 ? -0.7 : 0.7) : 1.0) : sin(ph), depth = one > 0.5 ? -s : cos(ph), sz = fs * (1.0 - taper * s);
    vec2 c = typ == 3.0 ? A + vec2(spread * sz * 1.2, -sz * 0.9) : A + vec2(side * spread * sz, 0.0);
    vec2 e = (q - c) / sz;
    if (dot(e, e) > 2.6) continue;
    float shade = (one > 0.5 ? 0.0 : 0.1 * depth) + 0.1 * side * gL.x;
    vec4 h = floret(e, typ, s, s > 1.0 - budTop + 0.001 ? 1.0 : 0.0, shade);
    if (h.a > 0.5 && depth > bd) { best = h; bd = depth; }
  }
  if (best.a > 0.5) return best;
  float s = clamp((q.y - y0) / max(y1 - y0, 0.01), 0.0, 1.0);
  if (q.y > -0.2 && q.y < y1 + 0.05 && abs(q.x - arch * s * s) < 0.07) return stalk();
  return vec4(0.0);
}

vec4 clusterHead(vec2 q) {
  float m = p[0], np = p[1], fs = p[2], D = p[3], dh = p[4], loose = p[5], grad = p[6], eye = p[7], budN = p[8], y0 = p[9];
  vec4 best = vec4(0.0); float bd = -9.0; bool ped = false;
  for (int i = 0; i < 20; i++) {
    if (float(i) >= m) break;
    float rr = sqrt((float(i) + 0.5) / m) * D, an = float(i) * 2.39996 + gRot, u = rr / D;
    vec2 c = vec2(rr * sin(an), y0 + dh * (1.0 - u * u) * (1.0 - 0.35 * gElev) - rr * cos(an) * (0.3 + 0.5 * gElev));
    float depth = -cos(an) * u + (1.0 - u) * 0.5, sz = fs * (1.0 - 0.2 * u * u);
    if (loose > 0.5 && sdSeg(q, vec2(0.0, -0.05), c) < 0.05) ped = true;
    vec2 e = (q - c) / sz; float r = length(e);
    if (r > 1.0 || depth <= bd) continue;
    vec3 col = grad > 0.5 ? mix(vQ, vP, smoothstep(0.35, 0.75, u)) : vP; float l;
    if (float(i) < budN) {   // buds in the middle
      if (r > 0.55) continue;
      if (eye == 2.0) col = vec3(0.95, 0.62, 0.78);
      l = 0.5 + 0.25 * dot(e, gL);
    } else {
      float a = atan(e.x, e.y) + an * 1.7, rp = 0.5 + 0.5 * pow(abs(cos(np * 0.5 * a)), 0.7);
      if (r > rp) continue;
      l = 0.6 + 0.18 * dot(e, gL) + 0.12 * depth;
      if (r > rp - 0.12) l -= 0.1;
      if (eye == 1.0 && r < 0.2) { col = vC; l = 0.55; }
      if (eye == 2.0 && r < 0.36) { col = r < 0.16 ? vC : vec3(0.97); l = 0.62; }
    }
    bd = depth; best = vec4(pal(col, l), 1.0);
  }
  if (best.a > 0.5) return best;
  if (ped) return stalk();
  return vec4(0.0);
}

vec4 ballHead(vec2 q) {
  float sub = p[0], R0 = p[1], yc = p[2];
  if (sub == 3.0 && gAlt > 0.5 && gAlt < 1.5) {   // a dandelion still in yellow flower
    p[0] = 34.0; p[1] = 0.06; p[2] = 0.0; p[3] = 0.2; p[4] = 0.8; p[5] = 0.0; p[6] = 2.0; p[7] = 0.0; p[8] = 0.72; p[9] = 0.0; p[10] = 0.0; p[11] = 0.06; p[12] = 0.0; p[13] = 0.0;
    return rayHead(q);
  }
  vec2 e = (q - vec2(0.0, yc)) / R0; float r = length(e), a = atan(e.x, e.y) + gRot, sl = 0.55 + 0.3 * dot(e, gL);
  if (sub == 0.0) {   // peony: ruffled petals wrapped round a ball
    if (r > 1.0 + 0.07 * sin(a * 11.0 + gRnd * 20.0)) return vec4(0.0);
    float f = fract(r * 3.2 + 0.25 * sin(a * 6.0 + gRnd * 9.0));
    vec3 c = e.y < -0.45 ? vP * 0.92 : vP; float l = sl + 0.12 * f - (f < 0.2 ? 0.22 : 0.0);
    if (r < 0.2 && gRnd > 0.72) { c = vC; l = 0.6 + 0.2 * h21(floor(q * 12.0)); }   // some show their golden stamens
    return vec4(pal(c, l), 1.0);
  }
  if (sub == 1.0) {   // globeflower: incurved petals closed into a ball
    if (r > 1.0 || e.y > 0.88) return vec4(0.0);
    float lon = asin(clamp(e.x / sqrt(max(1.0 - e.y * e.y, 0.01)), -1.0, 1.0)), f = fract(lon * 1.6 + 0.5 + (e.y > 0.3 ? 0.5 : 0.0));
    float l = sl + 0.1 * sqrt(max(0.0, 1.0 - r * r)) - (f < 0.14 ? 0.2 : 0.0);
    if (e.y > 0.72 && abs(e.x) < 0.2) l = 0.25;
    return vec4(pal(vP, l), 1.0);
  }
  if (sub == 2.0) {   // snow lotus: a woolly cushion, purple florets peeping out of the top
    e.x /= 0.85;
    r = length(e);
    float rr = 0.86 + 0.2 * pow(abs(cos(a * 3.5)), 8.0) * step(-0.3, e.y);
    if (r > rr || e.y < -0.95) return vec4(0.0);
    float lon = asin(clamp(e.x / sqrt(max(1.0 - e.y * e.y, 0.01)), -1.0, 1.0)), f = fract(lon * 1.4 + (e.y > 0.1 ? 0.5 : 0.0));
    vec3 c = vP; float l = sl + 0.1 * sqrt(max(0.0, 1.0 - r * r)) - (f < 0.12 ? 0.16 : 0.0);
    vec2 cp = (e - vec2(0.0, 0.62)) / vec2(0.42, 0.3);
    if (dot(cp, cp) < 1.0 && h21(floor(q * 8.0) + 3.0) > 0.3) { c = vC; l = 0.5 + 0.2 * cp.y; }
    c = mix(c, gLeaf, 0.25 * smoothstep(0.3, -0.6, e.y)); if (e.y < -0.55) c = mix(vP, gLeaf, 0.45);
    return vec4(pal(c, l), 1.0);
  }
  // dandelion clock: a ball of seeds with a fuzzy rim
  if (r > 1.0 || (r > 0.82 && h21(floor(q * 10.0)) > 0.55)) return vec4(0.0);
  vec3 c = vP; float l = 0.62 + 0.25 * dot(e, gL) - (h21(floor(q * 9.0) + 7.0) > 0.72 ? 0.25 : 0.0);
  if (r < 0.16) { c = vC; l = 0.45; }
  return vec4(pal(c, l), 1.0);
}

vec4 irisHead(vec2 q) {
  float fL = p[0], fW = p[1], sL = p[2], sW = p[3], beard = p[4];
  vec2 B = vec2(0.0, 0.35);
  for (int i = 0; i < 3; i++) {   // falls: the front one hangs toward us, the others out and down
    float a = i == 0 ? 3.1416 : (i == 1 ? 2.15 : -2.15);
    vec3 h = petal(q, B, a, i == 0 ? fL * 0.8 : fL, fW, 0.35, 0.6, 0.0, 0.04);
    if (h.x > 0.5) {
      vec3 c = vP * 0.85; float l = petTone(h.y, h.z, a, 0.55);
      if (h.y < 0.4 && abs(fract(h.z * 2.5) - 0.5) < 0.22) { c = mix(vec3(1.0), vP, 0.35); l = 0.7; }   // the veined throat
      if (beard > 0.5 && h.y < 0.55 && abs(h.z) < 0.2) { c = vC; l = 0.66; }
      return vec4(pal(c, l), 1.0);
    }
  }
  for (int i = 0; i < 3; i++) {   // standards: three cupped petals standing up
    float a = i == 0 ? 0.0 : (i == 1 ? 0.45 : -0.45);
    vec3 h = petal(q, B + vec2(0.0, 0.05), a, sL, sW, 0.5, 0.55, 0.15, 0.05);
    if (h.x > 0.5) return vec4(pal(mix(vP, vec3(1.0), 0.12), petTone(h.y, h.z, a, 0.64)), 1.0);
  }
  if (q.y < 0.4 && q.y > -0.3 && abs(q.x) < 0.12) return stalk();
  return vec4(0.0);
}

vec4 callaHead(vec2 q) {   // one white spathe rolled into a funnel round a yellow spadix, its tip curled back
  float H = p[0], W = p[1];
  vec2 m = (q - vec2(0.05 * W, 0.78 * H)) / vec2(W, 0.24 * H);
  if (dot(m, m) < 1.0) {
    if (abs(q.x - 0.03 * W) < 0.11 * W && q.y > 0.66 * H && q.y < 0.92 * H) return vec4(pal(vC, 0.6 + 0.3 * sign(q.x) * gL.x), 1.0);
    return vec4(pal(vP, 0.5 + 0.3 * m.y + 0.1 * m.x * gL.x), 1.0);
  }
  if (q.y > 0.0 && q.y < 0.8 * H) {
    float s = q.y / H, w = W * (0.18 + 0.82 * smoothstep(0.0, 0.78, s));
    if (abs(q.x) < w) return vec4(pal(s < 0.25 ? mix(vP, gLeaf, 0.6) : vP, 0.55 + 0.28 * (q.x / w) * gL.x + 0.1 * s), 1.0);
  }
  vec3 h = petal(q, vec2(0.25 * W, 0.85 * H), 0.55, 0.5 * H, 0.55 * W, 0.2, 0.3, 1.0, 0.0);
  if (h.x > 0.5) return vec4(pal(vP, 0.62 + 0.15 * h.y), 1.0);
  return vec4(0.0);
}

vec4 heliHead(vec2 q) {   // heliconia: boat-shaped red bracts in a zigzag, yellow lips, green-tipped
  float n = p[0], L = p[1], W = p[2], Yt = p[3], ang = p[4];
  for (int i = 0; i < 8; i++) {
    if (float(i) >= n) break;
    float s = float(i) / n, side = (i % 2 == 0) ? -1.0 : 1.0;
    vec3 h = petal(q, vec2(side * 0.06, Yt * s), side * ang, L * (1.0 - 0.45 * s), W * (1.0 - 0.3 * s), 0.2, 0.3, 1.0, 0.0);
    if (h.x > 0.5) {
      vec3 c = vP; float l = petTone(h.y, h.z, side * ang, 0.58);
      if (h.z * side < -0.45) { c = vC; l = 0.65; }
      if (h.y > 0.86) { c = mix(vC, gLeaf, 0.5); l = 0.6; }
      return vec4(pal(c, l), 1.0);
    }
  }
  if (q.y > 0.0 && q.y < Yt && abs(q.x) < 0.07) return vec4(pal(vP, 0.35), 1.0);
  return vec4(0.0);
}

vec4 torchHead(vec2 q) {   // torch ginger: a cone of waxy scales on a ruff of big pink bracts
  float R1 = p[0], H = p[1], nb = p[2], bL = p[3], bW = p[4];
  for (int pass = 0; pass < 2; pass++) {
    if (pass == 1) {
      vec2 e = (q - vec2(0.0, 0.3 + H * 0.5)) / vec2(R1, H * 0.5);
      e.x /= 1.0 - 0.3 * max(e.y, 0.0);
      if (dot(e, e) < 1.0) {
        float row = floor(q.y * 5.0); vec2 cell = fract(vec2(q.x * 4.5 + mod(row, 2.0) * 0.5, q.y * 5.0)) - 0.5;
        vec3 c = vP; float l = 0.55 + 0.25 * dot(e, gL) + 0.1 * cell.y;
        if (cell.y < -0.5 + 0.22 * (1.0 - 4.0 * cell.x * cell.x)) { c = vC; l += 0.1; }
        return vec4(pal(c, l), 1.0);
      }
    }
    for (int i = 0; i < 9; i++) {
      if (float(i) >= nb) break;
      float a = mix(-2.0, 2.0, float(i) / max(nb - 1.0, 1.0));
      if ((pass == 0) != (abs(a) > 1.5)) continue;
      vec3 h = petal(q, vec2(0.0, 0.25), a, bL, bW, 0.35, 0.5, 0.0, 0.05);
      if (h.x > 0.5) return vec4(pal(abs(h.z) > 0.75 ? vC : vQ, petTone(h.y, h.z, a, 0.56)), 1.0);
    }
  }
  return vec4(0.0);
}

vec4 bromHead(vec2 q) {   // bromeliad: a star of stiff red bracts, little flowers at the inner tips
  float n = p[0], L = p[1], W = p[2], sp = p[3];
  for (int i = 0; i < 11; i++) {
    if (float(i) >= n) break;
    float j = ringJ(i, n), a = j * sp / max((n - 1.0) * 0.5, 1.0), Li = L * (1.0 - 0.35 * pow(abs(a) / sp, 2.0));
    vec3 h = petal(q, vec2(0.0), a, Li, W, 0.25, 0.3, 1.0, 0.0);
    if (h.x > 0.5) {
      vec3 c = vP; float l = petTone(h.y, h.z, a, 0.58);
      if (h.y > 0.82 && abs(a) < 0.5) { c = vC; l = 0.6; }
      return vec4(pal(c, l), 1.0);
    }
  }
  return vec4(0.0);
}

vec4 moth(vec2 e) {   // a moth orchid: lip, two round petals, three sepals
  vec2 lp = (e - vec2(0.0, -0.22)) / vec2(0.22, 0.2);
  if (dot(lp, lp) < 1.0) return vec4(pal(lp.y > 0.3 ? vec3(1.0, 0.85, 0.3) : vP * 0.7, 0.5), 1.0);
  if (length(e - vec2(0.0, 0.02)) < 0.1) return vec4(pal(vC, 0.7), 1.0);
  for (int k = 0; k < 2; k++) {
    vec2 d = (e - vec2(k == 0 ? -0.4 : 0.4, 0.06)) / vec2(0.44, 0.4);
    if (dot(d, d) < 1.0) return vec4(pal(mix(vP, vQ, 0.5), 0.62 + 0.2 * dot(d, gL) - (abs(fract(atan(d.x, d.y) * 1.6) - 0.5) < 0.06 ? 0.1 : 0.0)), 1.0);
  }
  vec3 h = petal(e, vec2(0.0, 0.1), 0.0, 0.62, 0.28, 0.5, 0.6, 0.2, 0.0);
  if (h.x < 0.5) h = petal(e, vec2(0.0, -0.05), 2.6, 0.62, 0.24, 0.5, 0.6, 0.2, 0.0);
  if (h.x < 0.5) h = petal(e, vec2(0.0, -0.05), -2.6, 0.62, 0.24, 0.5, 0.6, 0.2, 0.0);
  if (h.x > 0.5) return vec4(pal(vP, 0.58 + 0.15 * h.y), 1.0);
  return vec4(0.0);
}
vec4 orchidHead(vec2 q) {
  float nb = p[0], fs = p[1], ax = p[2], ay = p[3];
  for (int i = 0; i < 6; i++) {
    if (float(i) >= nb) break;
    float s = 0.4 + 0.6 * float(i) / max(nb - 1.0, 1.0), sz = fs * (1.0 - 0.22 * float(i) / nb);
    vec2 c = vec2(ax * s, ay * sin(s * 2.4)) + vec2(0.0, -sz * 0.75), e = (q - c) / sz;
    if (float(i) > nb - 1.5 && gRnd > 0.4) { vec2 b = e / vec2(0.3, 0.38); if (dot(b, b) < 1.0) return vec4(pal(mix(vP, gLeaf, 0.35), 0.55 + 0.2 * b.x * gL.x), 1.0); continue; }
    vec4 b = moth(e);
    if (b.a > 0.5) return b;
  }
  float s = q.x / ax;
  if (s > -0.03 && s < 1.0 && abs(q.y - ay * sin(clamp(s, 0.0, 1.0) * 2.4)) < 0.06) return vec4(pal(mix(gLeaf, vec3(0.4, 0.25, 0.3), 0.4), 0.5), 1.0);
  return vec4(0.0);
}

vec4 heartHead(vec2 q) {   // bleeding heart: pink hearts dangling in a row under an arching stem
  float nb = p[0], fs = p[1], ax = p[2], ay = p[3];
  for (int i = 0; i < 7; i++) {
    if (float(i) >= nb) break;
    float s = 0.3 + 0.68 * float(i) / max(nb - 1.0, 1.0), sz = fs * (1.0 - 0.45 * float(i) / nb);
    vec2 e = (q - vec2(ax * s, ay * sin(s * 2.6))) / sz;
    if (e.y < 0.0 && e.y > -0.45 && abs(e.x) < 0.09) return stalk();
    vec2 hp = (e - vec2(0.0, -1.1)) / 0.62;
    float x = hp.x * 1.1, y = hp.y * 1.15 + 0.25, a3 = x * x + y * y - 1.0;
    if (a3 * a3 * a3 - x * x * y * y * y < 0.0) return vec4(pal(vP, 0.6 + 0.2 * dot(hp, gL) + (hp.y > 0.3 ? 0.1 : 0.0)), 1.0);
    vec2 tp = (e - vec2(0.0, -1.75)) / vec2(0.16, 0.22);
    if (dot(tp, tp) < 1.0) return vec4(pal(vC, 0.66), 1.0);
  }
  float s = q.x / ax;
  if (s > -0.03 && s < 1.0 && abs(q.y - ay * sin(clamp(s, 0.0, 1.0) * 2.6)) < 0.06) return stalk();
  return vec4(0.0);
}

vec4 columbHead(vec2 q) {   // columbine: stamens, a pale cup, five pointed sepals, spurs reaching back
  vec2 st = (q - vec2(0.0, -0.5)) / 0.16;
  if (dot(st, st) < 1.0) return vec4(pal(vC, 0.62), 1.0);
  vec2 cu = (q - vec2(0.0, -0.1)) / vec2(0.42, 0.4);
  if (dot(cu, cu) < 1.0 && cu.y > -0.85 + 0.25 * abs(sin(cu.x * 5.0))) return vec4(pal(vQ, 0.6 + 0.2 * dot(cu, gL)), 1.0);
  for (int k = 0; k < 5; k++) {
    float a = -2.4 + float(k) * 1.2;
    vec3 h = petal(q, vec2(0.0, 0.0), a, 0.95, 0.25, 0.35, 0.5, 0.9, 0.0);
    if (h.x > 0.5) return vec4(pal(vP, petTone(h.y, h.z, a, 0.58)), 1.0);
  }
  for (int k = 0; k < 5; k++) {
    float x = (float(k) - 2.0) * 0.18;
    vec3 h = petal(q, vec2(x, 0.2), x * 0.9, 1.0, 0.07, 0.1, 0.8, 0.0, 0.0);
    if (h.x > 0.5 || length(q - vec2(x, 0.2) - vec2(sin(x * 0.9), cos(x * 0.9))) < 0.09) return vec4(pal(vP, 0.45 + 0.1 * float(k == 2)), 1.0);
  }
  return vec4(0.0);
}

vec4 budHead(vec2 q, float typ) {   // a bud wrapped in green sepals; a nodding one hangs from a crook
  vec2 e = q;
  if (typ > 1.5) {
    if (q.y > -0.1 && abs(length(q - vec2(0.18, -0.1)) - 0.18) < 0.06) return stalk();
    e = vec2(q.x - 0.36, -(q.y + 0.1));
  }
  vec2 d = (e - vec2(0.0, 0.48)) / vec2(0.34, 0.5);
  d.x /= 1.0 - 0.35 * clamp(d.y, 0.0, 1.0);
  if (dot(d, d) > 1.0) return vec4(0.0);
  vec3 c = vP * 0.9; float l = 0.52 + 0.25 * dot(d, gL);
  if (d.y < -0.1 || abs(fract(d.x * 1.5 + 0.5) - 0.5) < 0.12) c = gLeaf;
  return vec4(pal(c, l), 1.0);
}

vec4 leafPaint(vec2 uv, float blade, float ratio, float place) {
  float x = uv.x, t = uv.y, ax = abs(x), w = 0.0, l = 0.47 + 0.3 * vLit + (x > 0.0 ? 0.08 : -0.08);
  vec3 c = gLeaf;
  if (place > 3.5) {   // a round pad on a stalk
    if (t < 0.5) return ax < 0.07 ? vec4(pal(c * 0.9, 0.5), 1.0) : vec4(0.0);
    vec2 d = vec2(x, (t - 0.75) * 4.0); float r = length(d);
    if (r > 1.0) return vec4(0.0);
    l = 0.45 + 0.3 * vLit + 0.1 * d.x + (abs(fract(atan(d.x, d.y) * 1.91) - 0.5) < 0.07 && r > 0.15 ? 0.1 : 0.0) + (r < 0.12 ? 0.12 : 0.0);
    return vec4(pal(c, l), 1.0);
  }
  if (blade == 5.0 || blade == 11.0) {   // fingers fanned from the leaf stalk
    bool palm = blade == 5.0;
    float nf = palm ? 7.0 : 3.0, spr = palm ? 1.25 : 0.75, fw = palm ? 0.075 : 0.2;
    vec2 e = vec2(x * ratio, t); float r = length(e), a = atan(e.x, e.y), st = 2.0 * spr / (nf - 1.0);
    float k = clamp(floor(a / st + 0.5), -(nf - 1.0) * 0.5, (nf - 1.0) * 0.5), af = k * st, u = r / (1.0 - 0.3 * abs(af) / spr);
    if (u > 1.0 || r < 0.02) return vec4(0.0);
    float fwid = fw * pow(sin(3.1416 * min(pow(u, 0.7), 1.0)), 0.6) * (palm ? 1.0 : 0.8 + 0.2 * abs(sin(u * 18.0)));
    if (abs(a - af) * r > fwid) return (t < 0.12 && ax * ratio < 0.02) ? vec4(pal(c * 0.9, 0.5), 1.0) : vec4(0.0);
    l = 0.47 + 0.3 * vLit + (a > af ? 0.08 : -0.08) + (abs(a - af) * r < fwid * 0.15 ? 0.08 : 0.0);
    return vec4(pal(c, l), 1.0);
  }
  if (blade == 8.0) {   // round, notched where the stalk joins
    vec2 d = vec2(x, t * 2.0 - 1.0); float r = length(d);
    if (r > 1.0 || (d.y < -0.3 && ax < (-d.y - 0.3) * 0.5)) return vec4(0.0);
    return vec4(pal(c, l + (abs(fract(atan(d.x, d.y) * 1.91) - 0.5) < 0.07 && r > 0.2 ? 0.1 : 0.0)), 1.0);
  }
  if (blade == 6.0) {   // feathery: a midrib with narrow leaflets set at an angle along it
    float X = ax * ratio, sa = 0.8, ca = 0.6, N = 7.0;
    if (X < 0.012 && t < 0.97) return vec4(pal(c, l + 0.06), 1.0);
    float t0 = t - X * ca / sa, k = floor(t0 * N + 0.5) / N, u = X / sa;
    float ll = ratio * pow(sin(3.1416 * pow(clamp(k, 0.0, 1.0), 0.75)), 0.9) * 0.95 / sa;
    if (k <= 0.0 || k >= 1.0 || u > ll || abs(t0 - k) * sa > 0.03 * (1.0 - 0.6 * u / max(ll, 0.001))) return vec4(0.0);
    return vec4(pal(c, l + (x > 0.0 ? 0.0 : -0.04)), 1.0);
  }
  if (blade == 0.0) w = min(1.0, (1.0 - t) * 3.5) * (0.7 + 0.3 * min(1.0, t * 4.0));
  else if (blade == 1.0) w = pow(sin(3.1416 * pow(t, 0.75)), 0.9);
  else if (blade == 2.0) w = pow(sin(3.1416 * pow(t, 0.6)), 0.65);
  else if (blade == 3.0) w = pow(sin(3.1416 * pow(t, 1.5)), 0.6) * mix(0.3, 1.0, min(1.0, t * 2.0));
  else if (blade == 4.0) w = t < 0.12 ? 0.08 : pow(sin(3.1416 * (0.2 + 0.8 * (t - 0.12) / 0.88)), 0.7);
  else if (blade == 7.0) w = pow(sin(3.1416 * pow(t, 0.75)), 0.9) * (0.5 + 0.5 * fract(t * 6.0 + 0.3));
  else if (blade == 9.0) w = min(1.0, (1.0 - t) * 2.4) * 0.9;
  else if (blade == 10.0) w = (1.0 - t * t) * 0.7;
  else if (blade == 12.0) w = t < 0.07 ? 0.12 : pow(sin(3.1416 * pow((t - 0.07) / 0.93, 0.8)), 0.55);
  else { float tt = (t - 0.15) / 0.85; w = t < 0.15 ? 0.06 : (tt < 0.2 ? mix(0.6, 1.0, tt / 0.2) : min(1.0, (1.0 - tt) * 1.5)); }   // arrow
  if (ax > w) return vec4(0.0);
  float xn = x / max(w, 0.001);
  if (abs(xn) < 0.12 && t < 0.9) l += 0.08;   // the midrib
  if (t < 0.1) l -= 0.1;
  if (blade == 9.0 && xn > 0.25) l -= 0.1;     // a folded sword
  if (blade == 10.0 && abs(xn) < 0.25) c = mix(c, vec3(0.95), 0.45);   // the crocus's pale stripe
  if (blade == 12.0 && fract(t * 11.0 - ax * 2.0) < 0.15) l -= 0.07;    // parallel veins
  if (blade == 13.0 && h21(floor(uv * vec2(5.0, 12.0))) > 0.9) c = mix(c, vec3(0.95), 0.4);   // calla's pale spots
  return vec4(pal(c, l), 1.0);
}

void main(){
  if (vW.y < uClipY) discard;
  gL = vL; gRot = vM.x; gRnd = vM.y; gElev = vK.z; gAlt = vM.w; gLeaf = vLc;
  int f = int(vK.y + 0.5); float part = vK.x; bool dead = vM.w > 1.5;
  vec4 o; vec2 q = vUV;
  if (part > 0.5 && part < 2.5) {
    if (part > 1.5 && vK.w < 2.5) o = budHead(q, vK.w);
    else {
      vec4 K0 = texelFetch(uFlw, ivec2(0, f), 0), K1 = texelFetch(uFlw, ivec2(1, f), 0), K2 = texelFetch(uFlw, ivec2(2, f), 0), K3 = texelFetch(uFlw, ivec2(3, f), 0);
      vec4 K8 = texelFetch(uFlw, ivec2(8, f), 0), K9 = texelFetch(uFlw, ivec2(9, f), 0);
      p[0] = K0.y; p[1] = K0.z; p[2] = K0.w; p[3] = K1.x; p[4] = K1.y; p[5] = K1.z; p[6] = K1.w; p[7] = K2.x; p[8] = K2.y; p[9] = K2.z; p[10] = K2.w;
      p[11] = K3.x; p[12] = K3.y; p[13] = K3.z; p[14] = K3.w; p[15] = K8.x; p[16] = K8.y; p[17] = K8.z; p[18] = K8.w; p[19] = K9.x; p[20] = K9.y; p[21] = K9.z; p[22] = K9.w;
      q.x *= vM.z; gL.x *= vM.z;   // mirrored for variety
      float s = K0.x;
      o = s < 1.5 ? rayHead(q) : s < 2.5 ? cupHead(q) : s < 3.5 ? trumpetHead(q) : s < 4.5 ? racemeHead(q) : s < 5.5 ? clusterHead(q) : s < 6.5 ? ballHead(q)
        : s < 7.5 ? irisHead(q) : s < 8.5 ? callaHead(q) : s < 9.5 ? heliHead(q) : s < 10.5 ? torchHead(q) : s < 11.5 ? bromHead(q) : s < 12.5 ? orchidHead(q) : s < 13.5 ? heartHead(q) : columbHead(q);
    }
    if (dead && o.a > 0.5) {   // withered: most petals have fallen, the rest dried brown
      float lum = dot(o.rgb, vec3(0.3, 0.5, 0.2));
      if (h21(floor(q * 3.0) + gRnd * 17.0) > 0.45 && length(q) > 0.35) discard;
      o.rgb = mix(vec3(0.56, 0.44, 0.28), vP, 0.12) * (0.55 + 0.6 * lum);
    }
  } else if (part < 3.5) {   // stem, side stem
    o = vec4(dead ? vec3(0.62, 0.54, 0.35) * (0.85 + 0.15 * sign(vUV.x * vL.x)) : pal(vLc * 0.9, 0.5 + 0.12 * sign(vUV.x * vL.x)), 1.0);
  } else {
    vec4 C5 = texelFetch(uFlw, ivec2(5, f), 0);
    o = leafPaint(vUV, C5.y, C5.w, C5.x);
  }
  if (o.a < 0.5) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 col = o.rgb * (0.72 + 0.28 * shadowFast(vW + vec3(0.0, 0.02, 0.0)));
  vec3 lt = (uAmb * 0.55 + uSunCol * 0.75) / 1.01;
  vec3 c = col * lt + col * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`;function Sy(){let n=[],t=[],e=(s,r,a=0)=>{let o=n.length/4;for(let l of r)n.push(-1,l,s,a,1,l,s,a);for(let l=0;l<r.length-1;l++){let c=o+l*2;t.push(c,c+1,c+3,c,c+3,c+2)}};e(0,[0,.5,1]),e(1,[0,1]),e(2,[0,1]),e(3,[0,1]);for(let s=0;s<3;s++)e(4,[0,.5,1],s);let i=new Xe;return i.setAttribute("aPart",new qt(n,4)),i.setAttribute("position",new qt(new Array(n.length/4*3).fill(0),3)),i.setIndex(t),i}var Fr=class{constructor(t,e,i,s,r=2e4){this.kinds=t.flowers(),e.uFlw||(e.uFlw={value:wy(this.kinds.length)});let a=Sy(),o=new je;o.setAttribute("aPart",a.attributes.aPart),o.setAttribute("position",a.attributes.position),o.setIndex(a.index),this.cap=r,this.n=0,this.pos=new Float32Array(r*3),this.a=new Float32Array(r*4),this.p=new Float32Array(r*3),this.q=new Float32Array(r*4),this.c=new Float32Array(r*3),this.show=new Float32Array(r).fill(1);let l=(c,h)=>{let u=new Je(c,h);return u.setUsage(Vi),u};o.setAttribute("iPos",l(this.pos,3)),o.setAttribute("iA",l(this.a,4)),o.setAttribute("iP",l(this.p,3)),o.setAttribute("iQ",l(this.q,4)),o.setAttribute("iC",l(this.c,3)),o.setAttribute("iShow",l(this.show,1)),o.instanceCount=0,this.geo=o,this.mesh=new he(o,new de({uniforms:e,vertexShader:s+by,fragmentShader:s+My,side:Ue})),this.mesh.frustumCulled=!1,i.add(this.mesh)}kindsFor(t){return this.kinds.filter(e=>e.biome===t).map(e=>e.f)}add(t,e,i,s,r=Math.random,a=!1){if(this.n>=this.cap)return-1;let o=this.kinds[t],l=so[t]||so[13],c=this.n++,h=o.petal2!==o.petal&&r()<.5,u=.92+r()*.16;l.fixed&&(h=!1);let f=h?o.petal2:o.petal,d=l.fixed?o.petal2:f;return this.pos.set([e,i,s],c*3),this.a.set([o.height*(.85+.3*r())*(a?.85:1),o.size*(.9+.2*r()),t+(a?100:0),r()],c*4),this.p.set(io(f).map(g=>g*u),c*3),this.q.set([...io(d).map(g=>g*u),h?1:0],c*4),this.c.set(io(o.centre),c*3),this.show[c]=1,this.geo.instanceCount=this.n,this.dirty(),c}patch(t,e,i,s,r,a,o=Math.random,l=!1){let c=o()*6.2832,h=[];for(let u=0;u<r;u++){let f=s*Math.sqrt((u+.5)/r)*(.9+.2*o()),d=c+u*2.39996,g=e+Math.cos(d)*f,v=i+Math.sin(d)*f;h.push(this.add(t,g,a(g,v)-.01,v,o,l))}return h}dirty(){for(let t of["iPos","iA","iP","iQ","iC","iShow"])this.geo.attributes[t].needsUpdate=!0}};var Ey=`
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
}`,Ty=`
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
}`,ro=class{constructor(t,e,i,s=11e3){let r=[],a=[];for(let l=0;l<5;l++){let c=l*5;r.push(-1,0,l,1,0,l,-1,.5,l,1,.5,l,0,1,l),a.push(c,c+1,c+3,c,c+3,c+2,c+2,c+3,c+4)}let o=new je;o.setAttribute("aB",new qt(r,3)),o.setIndex(a),o.setAttribute("position",new qt(new Array(r.length).fill(0),3)),this.cap=s,this.pos=new Float32Array(s*4),this.r=new Float32Array(s*2),o.setAttribute("iPos",new Je(this.pos,4)),o.setAttribute("iR",new Je(this.r,2)),o.instanceCount=0,this.geo=o,this.U=Object.assign({},t,{uFocus:{value:new D(1e6,0,1e6)},uRad:{value:13}}),this.mesh=new he(o,new de({uniforms:this.U,vertexShader:i+Ey,fragmentShader:i+Ty,side:Ue})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.at=null}follow(t,e,i,s){let r=Math.max(6,Math.min(16,i*.6));if(i>45){this.mesh.visible=!1;return}if(this.mesh.visible=!0,this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<r*.25&&Math.abs(this.at[2]-r)<2)return;this.at=[t,e,r],this.U.uFocus.value.set(t,0,e),this.U.uRad.value=r;let a=0,o=r*2/Math.sqrt(this.cap*1.25);for(let l=e-r;l<e+r&&a<this.cap;l+=o)for(let c=t-r;c<t+r&&a<this.cap;c+=o){let h=Math.round(c/o),u=Math.round(l/o),f=Zc(h,u,1),d=Zc(h,u,2),g=Zc(h,u,3),v=(h+f-.5)*o,m=(u+d-.5)*o;if(Math.hypot(v-t,m-e)>r)continue;let p=s.at(v,m);if(!p||p.templ<0||p.sw<.25||p.sp<.3||p.soil>.25||p.soil<-.2)continue;let x=s.groundY(v,m);if(x>14.3)continue;let _=.05+.09*g*(.6+.4*(p.patch??.5))+(p.sw<.6?.05:0);this.pos.set([v,x-.01,m,_],a*4),this.r.set([f*6.28,d],a*2),a++}this.geo.instanceCount=a,this.geo.attributes.iPos.needsUpdate=!0,this.geo.attributes.iR.needsUpdate=!0}};function Zc(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function jc(n,t,e,i,s,r){n.pos.push(t.x,t.y,t.z),n.nor.push(e.x,e.y,e.z),n.part.push(i),n.piv.push(...s),n.piv2.push(...r)}function yn(n,t,e,i,s=6,r=i){let a=t.map((l,c)=>{let h=t[Math.max(0,c-1)],u=t[Math.min(t.length-1,c+1)],f=new D(u[0]-h[0],u[1]-h[1],u[2]-h[2]).normalize(),d=Math.abs(f.y)>.9?new D(1,0,0):new D(0,1,0),g=new D().crossVectors(f,d).normalize(),v=new D().crossVectors(g,f).normalize();Math.abs(f.y)>.9&&(g.set(1,0,0),v.crossVectors(g,f).normalize()),g.x<0&&(g.negate(),v.negate());let m=[];for(let p=0;p<s;p++){let x=p/s*Math.PI*2+Math.PI/s,_=Math.cos(x),y=Math.sin(x),R=new D(l[0],l[1],l[2]).addScaledVector(g,_*l[3]).addScaledVector(v,y*l[4]),M=new D().addScaledVector(g,_/Math.max(.001,l[3])).addScaledVector(v,y/Math.max(.001,l[4])).normalize(),E=Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2])||1,A=Math.abs(_),S=Math.abs(y),w=((u[3]-h[3])*A+(u[4]-h[4])*S)/(A+S)/E;M.addScaledVector(f,-w).normalize(),m.push([R,M])}return{pts:m,c:new D(l[0],l[1],l[2]),t:f}}),o=(l,c,h)=>{for(let[u,f]of[l,c,h])jc(n,u,f,e,i,r)};for(let l=0;l<a.length-1;l++)for(let c=0;c<s;c++){let h=a[l].pts,u=a[l+1].pts,f=(c+1)%s;o(h[c],u[c],u[f]),o(h[c],u[f],h[f])}for(let[l,c]of[[a[0],-1],[a[a.length-1],1]]){let h=l.t.clone().multiplyScalar(c);for(let u=0;u<s;u++){let f=l.pts[u],d=l.pts[(u+1)%s];c>0?o([l.c,h],f,d):o([l.c,h],d,f)}}}function Yu(n,t,e,i){let s=t.map(a=>new D(...a)),r=new D().crossVectors(s[1].clone().sub(s[0]),s[2].clone().sub(s[0])).normalize();for(let a=1;a<s.length-1;a++)for(let o of[s[0],s[a],s[a+1]])jc(n,o,r,e,i,i)}function oo(n,t,e,i,s,r,a,o,l,c=5,h=4){let u=new D(...t),f=new D(...e).normalize(),d=new D(...i).normalize(),g=new D().crossVectors(d,f).normalize(),v=[];for(let p=0;p<=c;p++){let x=p/c,_=r*Math.pow(Math.sin(Math.PI*(.22+.78*x)),.75),y=[];for(let R=0;R<=h;R++){let M=R/h*2-1,E=u.clone().addScaledVector(f,s*x).addScaledVector(d,M*_).addScaledVector(g,a*M*M*(_/r)*r),A=g.clone().addScaledVector(d,-2*a*M).normalize();y.push([E,A])}v.push(y)}let m=(p,x,_)=>{for(let[y,R]of[p,x,_])jc(n,y,R,o,l,l)};for(let p=0;p<c;p++)for(let x=0;x<h;x++)m(v[p][x],v[p+1][x],v[p+1][x+1]),m(v[p][x],v[p+1][x+1],v[p][x+1])}function Qc(n){let t=new je;return t.setAttribute("position",new qt(n.pos,3)),t.setAttribute("normal",new qt(n.nor,3)),t.setAttribute("aPart",new qt(n.part,1)),t.setAttribute("aPiv",new qt(n.piv,3)),t.setAttribute("aPiv2",new qt(n.piv2,3)),t}var th=()=>({pos:[],nor:[],part:[],piv:[],piv2:[]});function Ay(n,t,e){let i={};for(let[s,r]of e){let a=new Float32Array(t*r),o=new Je(a,r);o.setUsage(Vi),n.setAttribute(s,o),i[s]=a}return n.instanceCount=0,i}var eh=`
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
`,ao=n=>`vec3(${n.map(t=>t.toFixed(3)).join(", ")})`,Jc=[0,.86,.42],ms=[0,1.27,.64];function Cy(){let n=th();yn(n,[[0,.95,-.63,.025,.03],[0,.94,-.6,.085,.1],[0,.925,-.54,.135,.165],[0,.91,-.45,.158,.2],[0,.9,-.34,.16,.208],[0,.885,-.2,.148,.2],[0,.875,-.05,.158,.21],[0,.885,.1,.168,.225],[0,.91,.24,.158,.225],[0,.95,.35,.135,.2],[0,.99,.43,.105,.16],[0,1.02,.48,.07,.1],[0,1.03,.5,.02,.03]],0,[0,.88,0],16),yn(n,[[0,.93,.36,.1,.14],[0,1.02,.45,.085,.115],[0,1.12,.52,.068,.088],[0,1.21,.58,.058,.07],[0,1.28,.62,.054,.062]],1,Jc,12),yn(n,[[0,1.3,.575,.03,.03],[0,1.325,.6,.058,.062],[0,1.335,.645,.066,.07],[0,1.322,.695,.062,.064],[0,1.298,.755,.048,.052],[0,1.276,.815,.037,.043],[0,1.262,.87,.031,.037],[0,1.255,.905,.027,.03],[0,1.252,.925,.012,.016]],2,ms,12);for(let t of[1,-1])oo(n,[.04*t,1.37,.615],[.75*t,.5,-.3],[.2*t,-.2,1],.16,.048,.022,3,[.04*t,1.37,.615]);for(let t of[1,-1]){let e=.082*t,i=4+(t>0?0:1),s=6+(t>0?0:1),r=[e,.9,.3],a=[e,.44,.33];yn(n,[[e,.9,.29,.045,.08],[e*1.05,.8,.31,.055,.085],[e*1.1,.7,.335,.05,.065],[e,.6,.34,.038,.045],[e,.5,.335,.029,.034],[e,.42,.33,.027,.03]],i,r,10),yn(n,[[e,.47,.332,.029,.032],[e,.4,.33,.021,.026],[e,.26,.334,.016,.02],[e,.12,.338,.016,.019],[e,.075,.345,.021,.024],[e,.035,.36,.021,.026],[e,0,.375,.023,.03],[e,-.005,.38,.01,.012]],i+6,r,8,a);let o=.085*t,l=[o,.92,-.4],c=[o,.46,-.5];yn(n,[[o,.92,-.38,.05,.12],[o*1.12,.8,-.385,.068,.15],[o*1.12,.7,-.39,.06,.12],[o,.63,-.42,.05,.08],[o,.54,-.465,.034,.05],[o,.45,-.5,.028,.034]],s,l,10),yn(n,[[o,.49,-.505,.028,.036],[o,.42,-.49,.02,.027],[o,.26,-.455,.016,.02],[o,.12,-.425,.016,.019],[o,.075,-.415,.021,.024],[o,.035,-.4,.021,.026],[o,0,-.385,.023,.03],[o,-.005,-.38,.01,.012]],s+6,l,8,c)}yn(n,[[0,.98,-.585,.04,.03],[0,.95,-.64,.045,.028],[0,.89,-.69,.035,.02],[0,.84,-.7,.015,.01]],8,[0,.97,-.58],8);for(let t of[1,-1])yn(n,[[.035*t,1.385,.62,.014,.014],[.08*t,1.47,.58,.012,.012],[.13*t,1.58,.56,.01,.01],[.16*t,1.68,.6,.008,.008],[.15*t,1.77,.66,.005,.005]],9,ms,6),yn(n,[[.07*t,1.45,.59,.009,.009],[.08*t,1.5,.68,.007,.007],[.07*t,1.52,.74,.003,.003]],9,ms,5),yn(n,[[.13*t,1.58,.56,.008,.008],[.15*t,1.65,.65,.005,.005],[.14*t,1.68,.7,.003,.003]],9,ms,5),yn(n,[[.155*t,1.67,.6,.007,.007],[.22*t,1.75,.58,.004,.004],[.25*t,1.79,.58,.002,.002]],9,ms,5);return Qc(n)}var Ry=`
attribute float aPart; attribute vec3 aPiv; attribute vec3 aPiv2;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iPose;   // neck down 0..1, leg phase, stride (0 still .. 1 walk), lying 0..1
attribute vec4 iPose2;  // body pitch, head nod, tail, running 0..1
attribute vec4 iMisc;   // head turn, ear flick, scale, kind (0 doe, 1 fawn, 2 stag)
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying float vPart; varying float vKind; varying vec3 vLN;
${eh}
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
  if (headish) { mat3 R = ry(iMisc.x) * rx(neck * -0.38 + iPose2.y); p = ${ao(ms)} + R * (p - ${ao(ms)}); n = R * n; }
  if (headish || (part > 0.5 && part < 1.5)) { mat3 R = rx(neck * 1.95 - lie * 0.25); p = ${ao(Jc)} + R * (p - ${ao(Jc)}); n = R * n; }
  p.y -= lie * 0.64;
  p.y += run * abs(sin(ph)) * 0.09;
  mat3 B = ry(iPos.w) * rx(iPose2.x);
  p = B * (p * iMisc.z) + iPos.xyz; n = B * n;
  vN = n; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Ly=`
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
}`;function Py(){let n=th();yn(n,[[0,0,-.13,.01,.008],[0,.005,-.07,.035,.03],[0,.01,.03,.04,.038],[0,.015,.09,.025,.025],[0,.01,.12,.008,.008]],0,[0,0,0],5),Yu(n,[[0,0,-.13],[.05,0,-.19],[-.05,0,-.19]],0,[0,0,0]);for(let t of[1,-1])Yu(n,[[.02*t,.015,.05],[.02*t,.015,-.05],[.2*t,.015,-.06],[.27*t,.015,0],[.14*t,.015,.05]],t>0?1:2,[.02*t,.015,0]);return Qc(n)}var Iy=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iFly;    // wing angle, bank, scale, shade
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
${eh}
void main(){
  float part = floor(aPart + 0.5); vec3 p = position, n = normal; vPart = part; vS = iFly.w;
  if (part > 0.5) { mat3 R = rz((part < 1.5 ? 1.0 : -1.0) * iFly.x); p = aPiv + R * (p - aPiv); n = R * n; }
  mat3 B = ry(iPos.w) * rz(iFly.y);
  p = B * (p * iFly.z) + iPos.xyz; n = B * n;
  vN = n; vW = p; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Dy=`
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = mix(vec3(0.16, 0.15, 0.15), vec3(0.30, 0.24, 0.20), vS);
  if (vPart < 0.5 && n.y < -0.2) c *= 1.6;
  vec3 col = shade(c, n, 1.0, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function Ny(){let n=th();yn(n,[[0,0,-.25,.006,.008],[0,0,-.22,.016,.022],[0,.002,-.17,.03,.034],[0,.004,-.1,.052,.048],[0,.006,-.02,.068,.058],[0,.006,.05,.072,.06],[0,.004,.11,.066,.054],[0,0,.16,.053,.044],[0,-.004,.2,.036,.032],[0,-.006,.23,.018,.02],[0,-.007,.245,.004,.006]],0,[0,0,0],12);for(let t of[1,-1])oo(n,[0,0,-.235],[.42*t,0,-1],[1,0,.42*t],.15,.05,.004,1,[0,0,-.235],5,3);for(let t of[1,-1])oo(n,[.05*t,-.022,.1],[t,-.25,-.55],[0,0,1],.1,.034,.006,2,[.05*t,-.022,.1],4,2);return oo(n,[0,.05,.08],[0,.18,-1],[0,1,0],.2,.026,0,3,[0,.05,0],5,2),Qc(n)}var Fy=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iSwim;   // wave phase, wave strength, scale, pattern seed
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vK; varying float vPart; varying vec3 vLN;
${eh}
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
}`,Uy=`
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
}`,qi=Math.PI*2,ky=n=>{for(;n>Math.PI;)n-=qi;for(;n<-Math.PI;)n+=qi;return n},yi=(n,t,e)=>n+(t-n)*e,co=[10,20,35,55,80,120],nh=!1;function Ur(n){if(!nh)return 0;let t=0;for(let e of co)n>=e&&t++;return t}var lo=class{constructor(t,e,i){this.sc=t,this.U=e,this.score=0,this.rand=Math.random;let s=(r,a,o,l,c)=>{let h=Ay(r,l,c),u=new he(r,new de({uniforms:e,vertexShader:i+a,fragmentShader:i+o,side:Ue}));return u.frustumCulled=!1,t.scene.add(u),{geo:r,at:h,m:u}};this.D=s(Cy(),Ry,Ly,16,[["iPos",4],["iPose",4],["iPose2",4],["iMisc",4]]),this.B=s(Py(),Iy,Dy,40,[["iPos",4],["iFly",4]]),this.K=s(Ny(),Fy,Uy,80,[["iPos",4],["iSwim",4]]),this.K.m.renderOrder=3,this.K.m.material.transparent=!0,this.deer=[],this.flocks=[],this.koi=[],this.birdWait=8,this.obst=null,this.obstAt=-1}setHabitat(t){this.score=t;let e=Ur(t);for(;this.deer.length>e;)this.deer.pop();this.deer.length<e&&this.sc.land&&this.addDeer(e-this.deer.length)}reset(){this.deer=[],this.flocks=[],this.obst=null,this.findPonds(),this.setHabitat(this.score)}obstacles(){let t=performance.now();if(this.obst&&t-this.obstAt<2500)return this.obst;let e=new Map,i=(s,r,a)=>{let o=Math.floor(s)+","+Math.floor(r),l=e.get(o);l||e.set(o,l=[]),l.push(s,r,a)};for(let[s,r]of this.sc.plants.all()){let a=this.sc.species[s.sp],o=s.scale[r];i(s.pos[r*3],s.pos[r*3+2],a.shrub?.25+.35*o:.22+.12*o*Math.min(3,a.height))}for(let s of this.sc.rocks)for(let r=0;r<s.n;r++)s.scale[r]>.3&&i(s.pos[r*3],s.pos[r*3+2],s.scale[r]*.85);return this.obst=e,this.obstAt=t,e}blocked(t,e,i=.35){let s=this.obstacles(),r=Math.floor(t),a=Math.floor(e);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let c=s.get(r+l+","+(a+o));if(c){for(let h=0;h<c.length;h+=3)if(Math.hypot(c[h]-t,c[h+1]-e)<c[h+2]+i)return!0}}return!1}walkable(t,e){let i=this.sc.at(t,e);return!!i&&i.templ>=0&&i.dOut===0&&i.sw>.08&&this.sc.slope(t,e)<.7}free(t,e,i){return this.walkable(t,e)&&!this.blocked(t,e,i)}openSpot(t,e,i,s,r=40){let a=this.rand;for(let o=0;o<r;o++){let l=a()*qi,c=i+(s-i)*Math.sqrt(a()),h=t+Math.cos(l)*c,u=e+Math.sin(l)*c;if(this.free(h,u,.5)&&this.sc.slope(h,u)<.45)return[h,u]}return null}addDeer(t){let e=this.sc.land.tiles,i=this.rand;for(let s=0;s<t;s++){let r=null;if(this.deer.length){let l=this.deer[Math.floor(i()*this.deer.length)];r=this.openSpot(l.x,l.z,1.5,5)}for(let l=0;!r&&l<30;l++){let c=e[Math.floor(i()*e.length)];r=this.openSpot(c.gx*32+16,c.gz*32+16,0,15,20)}if(!r)return;let a=this.deer.length,o=a===1?2:a===2||a===5?1:0;this.deer.push({x:r[0],z:r[1],yaw:i()*qi,kind:o,scale:o===1?.62:o===2?1.08:.95+i()*.08,state:"graze",t:2+i()*6,neck:1,lie:0,ph:i()*qi,stride:0,speed:0,head:0,headGoal:0,ear:0,earT:i()*3,nod:0,tail:0,run:0,pitch:0,tx:0,tz:0,stuck:0})}}decide(t,e){let i=this.rand(),s=this.herdCentre(t);if(t.state==="lie"){t.state="look",t.t=2+this.rand()*3;return}if(i<(e?.3:.07)&&t.state!=="walk"){t.state="lie",t.t=25+this.rand()*50;return}if(i<.45){t.state="graze",t.t=5+this.rand()*10;return}if(i<.65){t.state="look",t.t=2+this.rand()*4,t.headGoal=(this.rand()-.5)*1.6;return}let r=s?t.x*.4+s[0]*.6:t.x,a=s?t.z*.4+s[1]*.6:t.z,o=this.openSpot(r,a,2,9);o&&!this.nearEye(o[0],o[1],8)?(t.state="walk",t.tx=o[0],t.tz=o[1],t.t=30):(t.state="graze",t.t=4+this.rand()*6)}herdCentre(t){let e=0,i=0,s=0;for(let r of this.deer)r!==t&&(e+=r.x,i+=r.z,s++);return s?[e/s,i/s]:null}nearEye(t,e,i){if(this.tame)return!1;let s=this.sc.camera.position;return Math.hypot(s.x-t,s.z-e)<i&&s.y-this.sc.groundY(s.x,s.z)<8}step(t,e,i){let s=Math.atan2(t.tx-t.x,t.tz-t.z),r=.5+i*.25,a=null;for(let f of[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7]){let d=s+f,g=t.x+Math.sin(d)*r,v=t.z+Math.cos(d)*r;if(this.free(g,v,.3*t.scale)){a=d;break}}if(a==null)return t.stuck+=e,t.speed=yi(t.speed,0,e*4),t.stuck<1.5;t.stuck=0;let o=ky(a-t.yaw),l=i>2?4:2.2;t.yaw+=Math.max(-l*e,Math.min(l*e,o));let c=i*Math.max(.15,Math.cos(Math.min(1.5,Math.abs(o))));t.speed=yi(t.speed,c,e*3);let h=t.x+Math.sin(t.yaw)*t.speed*e,u=t.z+Math.cos(t.yaw)*t.speed*e;return this.free(h,u,.25*t.scale)?(t.x=h,t.z=u):t.speed=0,!0}updateDeer(t,e){let i=this.U.uNight.value>.6;for(let r of this.deer){if(r.state!=="run"&&r.lie<.5&&this.nearEye(r.x,r.z,5.5)){let u=this.sc.camera.position,f=Math.atan2(r.x-u.x,r.z-u.z),d=null;for(let g of[0,.5,-.5,1,-1,1.5,-1.5]){let v=r.x+Math.sin(f+g)*14,m=r.z+Math.cos(f+g)*14;if(this.walkable(v,m)){d=[v,m];break}}d&&(r.state="run",r.tx=d[0],r.tz=d[1],r.t=8)}else r.state==="lie"&&r.lie>.5&&this.nearEye(r.x,r.z,4)&&(r.state="look",r.t=1);r.t-=t;let a=0,o=0,l=0;r.state==="graze"?(a=1,Math.sin(e*.7+r.ph)>.92&&(o=.12)):r.state==="look"?(a=0,r.headGoal=Math.sin(e*.5+r.ph)*.8):r.state==="lie"?(l=1,a=.15,r.headGoal=Math.sin(e*.13+r.ph)*.9):r.state==="walk"?(o=.7,a=.05,Math.hypot(r.tx-r.x,r.tz-r.z)<.5&&(r.t=0)):r.state==="run"&&(o=4.2,a=0,Math.hypot(r.tx-r.x,r.tz-r.z)<1&&(r.t=0)),o>.3?this.step(r,t,o)||(r.t=0):o>0?(r.tx=r.x+Math.sin(r.yaw)*2,r.tz=r.z+Math.cos(r.yaw)*2,this.step(r,t,o)||(r.yaw+=t*.6)):r.speed=yi(r.speed,0,t*5),r.lie>.05&&l<.5&&(r.speed=0),r.t<=0&&(r.state==="run"?(r.state="look",r.t=3+this.rand()*3,r.headGoal=0):this.decide(r,i)),r.neck=yi(r.neck,a,t*2.2),r.lie=yi(r.lie,l,t*1.1),r.head=yi(r.head,r.state==="look"||r.state==="lie"?r.headGoal:0,t*2.5),r.run=yi(r.run,r.state==="run"?1:0,t*5),r.stride=Math.min(1,r.speed/.7),r.ph+=t*(r.run>.5?r.speed*2.6:r.speed*7.5),r.earT-=t,r.earT<0&&(r.earT=1+this.rand()*5,r.ear=1),r.ear=yi(r.ear,0,t*6),r.tail=.3*Math.max(0,Math.sin(e*9+r.ph))*(r.state==="graze"?1:0)+r.run*.9,r.nod=r.state==="graze"?.12*Math.sin(e*2.3+r.ph):0;let c=this.sc.groundY(r.x+Math.sin(r.yaw)*.4,r.z+Math.cos(r.yaw)*.4),h=this.sc.groundY(r.x-Math.sin(r.yaw)*.4,r.z-Math.cos(r.yaw)*.4);r.pitch=Math.atan2(h-c,.8)*.8+r.neck*.08+r.run*.05*Math.sin(r.ph*1)}let s=this.D.at;this.deer.forEach((r,a)=>{s.iPos.set([r.x,this.sc.groundY(r.x,r.z)-.02,r.z,r.yaw],a*4),s.iPose.set([r.neck,r.ph,r.stride,r.lie],a*4),s.iPose2.set([r.pitch,r.nod,r.tail,r.run],a*4),s.iMisc.set([r.head,r.ear,r.scale,r.kind],a*4)}),this.D.geo.instanceCount=this.deer.length;for(let r of["iPos","iPose","iPose2","iMisc"])this.D.geo.attributes[r].needsUpdate=!0}updateBirds(t,e,i){let s=this.U.uNight.value>.4,r=this.rand;if(this.birdWait-=t,this.birdWait<=0&&!s&&this.score>=3){let l=i>=6&&i<9||i>=16&&i<19,c=i>=11&&i<14,h=(l?35:c?80:60)*(this.score>=30?.6:1);this.birdWait=Math.max(12,h*(.2+1.6*r())),this.startFlock()}let a=0,o=this.B.at;for(let l of this.flocks){l.t+=t;let c=l.t*l.v,h=l.x0+l.dx*c-l.dz*Math.sin(l.t*l.bend)*4,u=l.z0+l.dz*c+l.dx*Math.sin(l.t*l.bend)*4,f=Math.atan2(l.dx,l.dz)+Math.cos(l.t*l.bend)*l.bend*.6,d=l.t%6>4.2;for(let g of l.b){if(a>=40)break;let v=Math.sin(l.t*.7+g.ph)*g.lag,m=g.ox*Math.cos(f)+(g.oz-v)*Math.sin(f),p=-g.ox*Math.sin(f)+(g.oz-v)*Math.cos(f);g.ph+=t*g.rate*(d?.15:1);let x=d?.12:Math.sin(g.ph)*.95;o.iPos.set([h+m,l.y+g.oy+Math.sin(l.t*1.3+g.ph)*.15,u+p,f],a*4),o.iFly.set([x,-Math.sin(l.t*l.bend)*l.bend*.5,l.scale,g.shade],a*4),a++}}this.flocks=this.flocks.filter(l=>l.t*l.v<l.len),this.B.geo.instanceCount=a,this.B.geo.attributes.iPos.needsUpdate=!0,this.B.geo.attributes.iFly.needsUpdate=!0}startFlock(){let t=this.rand,e=this.sc.cam,i=[20,8,18,20,16,8,5,3,2],s=t()*100,r=1;for(let x=0,_=0;x<9;x++)if(_+=i[x],s<_){r=x+1;break}this.score<10&&(r=Math.min(r,2));let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=6+30*t()*t(),c=e.tx+a*(l-e.dist*.5),h=e.tz+o*(l-e.dist*.5),u=t()<.5?1:-1,f=Math.atan2(o,a)+u*Math.PI/2+(t()-.5)*.8,d=Math.cos(f),g=Math.sin(f),v=70+e.dist,m=Math.max(this.sc.groundY(c,h),this.sc.surfaceY(c,h))+5+t()*9+e.dist*.15,p=[];for(let x=0;x<r;x++){let _=Math.ceil(x/2),y=x%2?1:-1;p.push({ox:_*.55*y+(t()-.5)*.2,oz:-_*.6+(t()-.5)*.2,oy:(t()-.5)*.4,ph:t()*qi,rate:15+t()*6,lag:t()<.2?.6:.1,shade:t()})}this.flocks.push({x0:c-d*v/2,z0:h-g*v/2,dx:d,dz:g,y:m,v:6+t()*3,t:0,len:v,bend:(t()-.5)*.25,scale:.9+t()*.3,b:p})}callBirds(){this.birdWait=0}findPonds(){let t=this.sc.land;if(this.koi=[],!t)return;let e=Math.ceil(t.NX*.5),i=Math.ceil(t.NZ*.5),s=new Uint8Array(e*i),r=this.rand,a=(o,l)=>{let c=this.sc.at(o,l);return!c||c.templ<0||c.sw>=-.05?!1:this.sc.surfaceY(o,l)-this.sc.groundY(o,l)>.32};for(let o=0;o<i;o++)for(let l=0;l<e;l++){if(s[o*e+l])continue;let c=t.x0+l+.5,h=t.z0+o+.5;if(s[o*e+l]=1,!a(c,h))continue;let u=[[l,o]],f=[[l,o]];for(;f.length&&u.length<4e3;){let[g,v]=f.pop();for(let[m,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=g+m,_=v+p;x<0||_<0||x>=e||_>=i||s[_*e+x]||(s[_*e+x]=1,a(t.x0+x+.5,t.z0+_+.5)&&(u.push([x,_]),f.push([x,_])))}}if(u.length<8)continue;let d=Math.min(9,Math.max(2,Math.round(u.length/14)));for(let g=0;g<d&&this.koi.length<80;g++){let[v,m]=u[Math.floor(r()*u.length)];this.koi.push({x:t.x0+v+.5,z:t.z0+m+.5,yaw:r()*qi,turn:0,v:.25,vGoal:.3,ph:r()*qi,seed:r(),scale:.9+r()*.55,dep:.09+r()*.1,rest:0})}}this.deep=a}updateKoi(t){let e=this.rand,i=this.K.at,s=this.sc;this.koi.forEach((r,a)=>{r.turn+=(e()-.5)*t*2,r.turn*=Math.pow(.4,t),e()<t*.08&&(r.vGoal=e()<.25?.04:.2+e()*.35);let o=.45*r.scale+.3;if(!this.deep(r.x+Math.sin(r.yaw)*o,r.z+Math.cos(r.yaw)*o)){let u=this.deep(r.x+Math.sin(r.yaw+.9)*o,r.z+Math.cos(r.yaw+.9)*o);r.turn=(u?1:-1)*1.6,r.v*=.9}r.yaw+=r.turn*t,r.v=yi(r.v,r.vGoal,t*.8);let l=r.x+Math.sin(r.yaw)*r.v*t,c=r.z+Math.cos(r.yaw)*r.v*t;this.deep(l,c)?(r.x=l,r.z=c):r.yaw+=2.5*t,r.ph+=t*(3+r.v*14);let h=Math.max(s.surfaceY(r.x,r.z)-r.dep,s.groundY(r.x,r.z)+.06);i.iPos.set([r.x,h,r.z,r.yaw],a*4),i.iSwim.set([r.ph,.4+r.v*1.6+Math.abs(r.turn)*.3,r.scale,r.seed],a*4)}),this.K.geo.instanceCount=this.koi.length,this.K.geo.attributes.iPos.needsUpdate=!0,this.K.geo.attributes.iSwim.needsUpdate=!0}update(t,e,i){this.sc.land&&(this.updateDeer(t,e),this.updateBirds(t,e,i),this.updateKoi(t))}count(){return{deer:this.deer.length,birds:this.flocks.reduce((t,e)=>t+e.b.length,0),koi:this.koi.length}}};var Qs=.5;function tr(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function zy(n,t,e){let i={};for(let[s,r]of e){let a=new Float32Array(t*r);n.setAttribute(s,new Je(a,r)),i[s]=a}return n.instanceCount=0,i}function Oy(){let n=[],t=[],e=[0,.4,.7,.72,.9,.92,1];for(let s=0;s<7;s++){let r=n.length/3;for(let a of e)n.push(-1,a,s,1,a,s);for(let a=0;a<e.length-1;a++){let o=r+a*2;t.push(o,o+1,o+3,o,o+3,o+2)}}let i=new je;return i.setAttribute("position",new qt(n,3)),i.setIndex(t),i}var By=`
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
}`,Vy=`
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
}`;function Wy(){let n=[0,0,0,0,0],t=16,e=[];for(let a=0;a<=t;a++){let o=.32+a/t*(Math.PI*2-.64);n.push(Math.cos(o),0,Math.sin(o),1,o)}for(let a=1;a<=t;a++)e.push(0,a+1,a);let i=new je,s=[],r=[];for(let a=0;a<n.length;a+=5)s.push(n[a],n[a+1],n[a+2]),r.push(n[a+3],n[a+4]);return i.setAttribute("position",new qt(s,3)),i.setAttribute("aR",new qt(r,2)),i.setIndex(e),i}var Gy=`
attribute vec2 aR; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; radius, seed, flower, tint
varying vec2 vL; varying float vRim; varying vec3 vW; varying float vD; varying vec2 vS;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec2 q = position.xz * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.y, iPos.y + bob + position.y + aR.x * 0.004, iPos.z + s * q.x + c * q.y);
  vL = position.xz; vRim = aR.x; vS = iP.yw; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Hy=`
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
}`;function qy(){let n=[],t=[],e=[],i=(a,o,l,c)=>(n.push(a,o,l),t.push(c),n.length/3-1);for(let a=0;a<16;a++){let o=a>=8,l=a%8/8*Math.PI*2+(o?.39:0),c=o?.07:.095,h=o?.075:.05,u=o?.022:.028,f=Math.cos(l),d=Math.sin(l),g=i(-d*u*.4,.005,f*u*.4,0),v=i(d*u*.4,.005,-f*u*.4,0),m=i(f*c*.6-d*u,h*.55,d*c*.6+f*u,.6),p=i(f*c*.6+d*u,h*.55,d*c*.6-f*u,.6),x=i(f*c,h,d*c,1);e.push(g,v,p,g,p,m,m,p,x)}let s=i(0,.03,0,2);for(let a=0;a<6;a++){let o=a/6*Math.PI*2,l=(a+1)/6*Math.PI*2;e.push(s,i(Math.cos(l)*.02,.025,Math.sin(l)*.02,2),i(Math.cos(o)*.02,.025,Math.sin(o)*.02,2))}let r=new je;return r.setAttribute("position",new qt(n,3)),r.setAttribute("aT",new qt(t,1)),r.setIndex(e),r}var Xy=`
attribute float aT; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; size, seed, pink, -
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec3 q = position * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.z, iPos.y + bob + q.y, iPos.z + s * q.x + c * q.z);
  vT = aT; vPink = iP.z; vW = p; vN = normalize(vec3(c * position.x - s * position.z, 0.6, s * position.x + c * position.z));
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Yy=`
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 tip = vPink > 0.5 ? vec3(0.96, 0.62, 0.74) : vec3(0.98, 0.97, 0.92), base = vPink > 0.5 ? vec3(0.92, 0.82, 0.86) : vec3(0.9, 0.92, 0.78);
  vec3 c = vT > 1.5 ? vec3(1.0, 0.82, 0.25) : mix(base, tip, vT);
  vec3 col = shade(c, normalize(vN), 1.0, shadowAt(vW, vec3(0.0, 1.0, 0.0))) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 0.0);
}`;function $y(){let n=[],t=[];for(let i=0;i<4;i++){let s=n.length/3;for(let r=0;r<=5;r++)n.push(-1,r/5,i,1,r/5,i);for(let r=0;r<5;r++){let a=s+r*2;t.push(a,a+1,a+3,a,a+3,a+2)}}let e=new je;return e.setAttribute("position",new qt(n,3)),e.setIndex(t),e}var Ky=`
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
}`,Zy=`
varying float vT; varying float vB; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 c = mix(vec3(0.10, 0.24, 0.14), mix(vec3(0.24, 0.42, 0.18), vec3(0.36, 0.40, 0.16), vB), vT);
  vec3 col = shade(c, vec3(0.0, 1.0, 0.0), 0.6 + 0.4 * vT, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`,ho=class{constructor(t,e,i){this.sc=t;let s=(a,o,l,c,h,u={})=>{let f=zy(a,c,h),d=new he(a,new de(Object.assign({uniforms:e,vertexShader:i+o,fragmentShader:i+l,side:Ue},u)));return d.frustumCulled=!1,t.scene.add(d),{geo:a,at:f,m:d,cap:c}},r=[["iPos",4],["iP",4]];this.reeds=s(Oy(),By,Vy,9e3,r),this.pads=s(Wy(),Gy,Hy,6e3,r),this.flow=s(qy(),Xy,Yy,800,r),this.weed=s($y(),Ky,Zy,6e3,r)}bodies(){let t=this.sc.land,e=t.NX,i=t.NZ,s=new Uint8Array(e*i),r=[],a=o=>t.S[o*5+2];for(let o=0;o<e*i;o++){if(s[o]||a(o)>=-.02||t.templ[o]<0)continue;let l=[o],c=[];s[o]=1;let h=0;for(;l.length;){let u=l.pop();c.push(u),a(u)<-.6&&h++;for(let f of[1,-1,e,-e]){let d=u+f;d<0||d>=e*i||s[d]||a(d)>=-.02||(s[d]=1,l.push(d))}}h>=10&&r.push(c)}return r}build(){let t=this.sc.land,e=t.NX,i=this;for(let r of[this.reeds,this.pads,this.flow,this.weed])r.n=0;if(!t)return;let s=(r,a,o)=>{r.n>=r.cap||(r.at.iPos.set(a,r.n*4),r.at.iP.set(o,r.n*4),r.n++)};for(let r of this.bodies())for(let a of r){let o=a%e,l=(a-o)/e,c=t.S[a*5+2],h=t.x0+o*Qs,u=t.z0+l*Qs,f=tr(o,l,1),d=tr(o,l,2),g=tr(o,l,3),v=tr(o,l,4),m=t.surf[a],p=t.H[a],x=m-p,_=Math.abs(t.surf[Math.min(a+1,e*t.NZ-1)]-m)+Math.abs(t.surf[Math.min(a+e,e*t.NZ-1)]-m)<.02,y=tr(o>>4,l>>4,9),R=tr(o>>3,l>>3,7);if(c>-.6&&c<-.04&&f<.22+.55*y*y){let M=(d-.5)*Qs,E=(g-.5)*Qs;s(this.reeds,[h+M,this.sc.groundY(h+M,u+E)-.05,u+E,v*6.28],[Math.max(.6,x+.55)*(.8+.5*d),g,v<.35?1:0,0])}else if(_&&c<-.7&&R>.45&&f<.55*(R-.45)/.55+.08){let M=.12+.12*d,E=(g-.5)*.3,A=(v-.5)*.3;s(this.pads,[h+E,m+.012,u+A,f*40],[M,g,0,v]),d>.82&&s(this.flow,[h+E,m+.016,u+A,g*6.28],[.8+M*1.6,v,f>.5?1:0,0])}else c<-.45&&x>.35&&f>.94-.08*y&&s(this.weed,[h+(d-.5)*Qs,p-.03,u+(g-.5)*Qs,v*6.28],[Math.min(.85,x-.15)*(.6+.4*d),g,0,0])}for(let r of[this.reeds,this.pads,this.flow,this.weed])r.geo.instanceCount=r.n,r.geo.attributes.iPos.needsUpdate=!0,r.geo.attributes.iP.needsUpdate=!0}count(){return{reeds:this.reeds.n,pads:this.pads.n,flowers:this.flow.n,weed:this.weed.n}}meshes(){return[this.reeds.m,this.pads.m,this.flow.m,this.weed.m]}};var $u=/cherry|plum|peach|sakura|almond|apple|magnolia|blossom|crab|pear|wisteria|redbud|dogwood|jacaranda/i,Ku=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255],Jy=`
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
}`,jy=`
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
}`,uo=class{constructor(t,e,i,s=1200){this.sc=t,this.cap=s;let r=new je;r.setAttribute("aC",new qt([-1,-1,1,-1,1,1,-1,1],2)),r.setAttribute("position",new qt(new Array(12).fill(0),3)),r.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(s*4),this.B=new Float32Array(s*4),this.C=new Float32Array(s*3),r.setAttribute("iA",new Je(this.A,4)),r.setAttribute("iB",new Je(this.B,4)),r.setAttribute("iCol",new Je(this.C,3)),r.instanceCount=0,this.geo=r,this.mesh=new he(r,new de({uniforms:e,vertexShader:i+Jy,fragmentShader:i+jy,side:Ue})),this.mesh.frustumCulled=!1,t.scene.add(this.mesh),this.at=null,this.night=-1}follow(t,e,i,s){let r=this.sc;if(!r.land)return;let a=Math.max(8,Math.min(30,i*.8)),o=s?1:0;if(this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<a*.3&&Math.abs(this.at[2]-a)<4&&this.night===o)return;this.at=[t,e,a],this.night=o;let l=Math.random,c=[];for(let[f,d]of r.plants.all()){let g=f.pos[d*3],v=f.pos[d*3+2];if(Math.hypot(g-t,v-e)>a)continue;let m=r.species[f.sp];m.shrub&&!$u.test(m.name||"")||c.push([g,f.pos[d*3+1],v,m.height*f.scale[d],m])}let h=0,u=(f,d,g)=>{h>=this.cap||(this.A.set(f,h*4),this.B.set(d,h*4),this.C.set(g,h*3),h++)};for(let[f,d,g,v,m]of c){let p=$u.test(m.name||""),x=p?Math.min(26,6+v*4):l()<.45?1+v*.5:0;for(let _=0;_<x;_++){let y=l()*6.28,R=Math.sqrt(l())*Math.max(.6,v*.35),M=d+v*(.45+.4*l()),E=p&&m.ramp[1]?Ku(m.ramp[1][1]):Ku(m.ramp[0][l()<.5?0:1]);!p&&l()<.3&&(E[0]=Math.min(1,E[0]+.35),E[1]=Math.min(1,E[1]+.1),E[2]*=.6),u([f+Math.cos(y)*R,M,g+Math.sin(y)*R,M-d+.1],[l(),p?7+l()*5:9+l()*7,p?1:0,p?.016+l()*.008:.024+l()*.012],E)}}for(let f=0;f<(s?90:70)&&h<this.cap;f++){let d=l()*6.28,g=Math.sqrt(l())*a,v=t+Math.cos(d)*g,m=e+Math.sin(d)*g,p=r.at(v,m);if(!p||p.templ<0||p.sw<-.3)continue;let x=r.groundY(v,m)+(s?.3+l()*1.2:.6+l()*2);u([v,x,m,0],[l(),1,s?3:2,s?.03:.008],s?[.75,1,.35]:[.95,.9,.7])}this.geo.instanceCount=h;for(let f of["iA","iB","iCol"])this.geo.attributes[f].needsUpdate=!0}};var sh=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Zu(n){return kr(n)}function kr(n){let t=n>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Qy(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}var Ju=new D(-.55,.62,-.45).normalize(),Rn=`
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
`,ni=2048,Ge=.5,er=16;function t_(n){let t=n.tiles(),e=1e9,i=1e9,s=-1e9,r=-1e9;for(let M of t)e=Math.min(e,M.gx),i=Math.min(i,M.gz),s=Math.max(s,M.gx),r=Math.max(r,M.gz);let a=e*32-er,o=i*32-er,l=Math.round(((s-e+1)*32+2*er)/Ge)+1,c=Math.round(((r-i+1)*32+2*er)/Ge)+1,h=n.sample(a,o,l,c,Ge),u=l*c,f=new Float32Array(u),d=new Float32Array(u),g=new Int8Array(u),v=new Float32Array(u),m=new Map(t.map(M=>[M.i,M.templ]));for(let M=0;M<c;M++)for(let E=0;E<l;E++){let A=M*l+E,S=n.tileAt(a+E*Ge,o+M*Ge);g[A]=S>=0?m.get(S):-1}let p=new Int32Array(u);for(let M=0;M<u;M++)v[M]=g[M]>=0?0:1e9,p[M]=M;let x=Ge,_=Ge*1.414,y=(M,E,A)=>{v[E]+A<v[M]&&(v[M]=v[E]+A,p[M]=p[E])};for(let M=0;M<c;M++)for(let E=0;E<l;E++){let A=M*l+E;E>0&&y(A,A-1,x),M>0&&(y(A,A-l,x),E>0&&y(A,A-l-1,_),E<l-1&&y(A,A-l+1,_))}for(let M=c-1;M>=0;M--)for(let E=l-1;E>=0;E--){let A=M*l+E;E<l-1&&y(A,A+1,x),M<c-1&&(y(A,A+l,x),E<l-1&&y(A,A+l+1,_),E>0&&y(A,A+l-1,_))}let R=1e9;for(let M=0;M<u;M++)g[M]>=0&&(R=Math.min(R,h[M*5]));for(let M=0;M<u;M++){let E=h[M*5],A=h[M*5+2];if(g[M]<0){let w=p[M],L=sh(0,er*.8,v[M]),P=M%l,k=M/l|0,z=Math.sin(P*.9)*Math.sin(k*.7)+.5*Math.sin(P*2.3+k*1.7);E=Math.max(h[w*5],R)*(1-L)+(R-7)*L+z*.5*L*(1-L)*4,A=Math.max(1,h[w*5+2]),h[M*5]=E,h[M*5+2]=A,h[M*5+1]=h[w*5+1],h[M*5+3]=Math.max(1,h[w*5+3]),h[M*5+4]=Math.max(h[w*5+4],L*.8)}d[M]=E;let S=E;A<0?S-=Math.min(2.4,.12+.62*-A):A<.3&&(S-=.08*(1-A/.3)),f[M]=S}return{tiles:t,x0:a,z0:o,NX:l,NZ:c,S:h,H:f,surf:d,templ:g,dOut:v,minTileH:R}}function e_(n,t,e,i){let{NX:s,NZ:r}=n,a=t[i*s+Math.max(0,e-1)],o=t[i*s+Math.min(s-1,e+1)],l=t[Math.max(0,i-1)*s+e],c=t[Math.min(r-1,i+1)*s+e];return new D(a-o,4*Ge,l-c).normalize()}function n_(n,t){let{NX:e,NZ:i,x0:s,z0:r,S:a,H:o,templ:l,dOut:c}=n,h=e*i,u=new Float32Array(h*3),f=new Float32Array(h*3),d=new Float32Array(h*4),g=new Float32Array(h*3);for(let x=0;x<i;x++)for(let _=0;_<e;_++){let y=x*e+_;u.set([s+_*Ge,o[y],r+x*Ge],y*3);let R=e_(n,o,_,x);f.set([R.x,R.y,R.z],y*3),d.set([a[y*5+1],a[y*5+2],a[y*5+3],a[y*5+4]],y*4),g.set([l[y],c[y],a[y*5]],y*3)}let v=[];for(let x=0;x<i-1;x++)for(let _=0;_<e-1;_++){let y=x*e+_;Math.min(c[y],c[y+1],c[y+e],c[y+e+1])>er-.5||v.push(y,y+e,y+1,y+1,y+e,y+e+1)}let m=new Xe;m.setAttribute("position",new Ie(u,3)),m.setAttribute("normal",new Ie(f,3)),m.setAttribute("aGround",new Ie(d,4)),m.setAttribute("aExt",new Ie(g,3)),m.setIndex(v);let p=new de({uniforms:t,vertexShader:`
      attribute vec4 aGround; attribute vec3 aExt;
      varying vec4 vG; varying vec3 vE; varying vec3 vN; varying vec3 vW; varying float vD;
      void main(){ vG = aGround; vE = aExt; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:Rn+`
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
      }`});return new he(m,p)}function i_(n,t){let{NX:e,NZ:i,x0:s,z0:r,S:a,H:o,surf:l}=n,c=e*i,h=new Float32Array(c*3),u=new Float32Array(c*4);for(let m=0;m<i;m++)for(let p=0;p<e;p++){let x=m*e+p,_=a[x*5+2],y=_<0?l[x]:l[x]-.06,R=k=>a[k*5+2]<.02?l[k]:l[x],M=R(m*e+Math.max(0,p-1)),E=R(m*e+Math.min(e-1,p+1)),A=R(Math.max(0,m-1)*e+p),S=R(Math.min(i-1,m+1)*e+p),w=M-E,L=A-S,P=Math.hypot(w,L);h.set([s+p*Ge,y,r+m*Ge],x*3),u.set([Math.max(0,l[x]-o[x]),_,P>.001?w/P*Math.min(1,P*3):0,P>.001?L/P*Math.min(1,P*3):0],x*4)}let f=[];for(let m=0;m<i-1;m++)for(let p=0;p<e-1;p++){let x=m*e+p;Math.min(a[x*5+2],a[(x+1)*5+2],a[(x+e)*5+2],a[(x+e+1)*5+2])>=0||f.push(x,x+e,x+1,x+1,x+e,x+e+1)}let d=new Xe;d.setAttribute("position",new Ie(h,3)),d.setAttribute("aW",new Ie(u,4)),d.setIndex(f);let g=new de({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aW; uniform mat4 uReflMat;
      varying vec4 vA; varying vec3 vW; varying float vD; varying vec4 vR;
      void main(){ vA = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uReflMat * w;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:Rn+`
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
      }`}),v=new he(d,g);return v.renderOrder=2,v}function s_(n,t){let e=new hs(4e3,4e3,1,1);e.rotateX(-Math.PI/2);let i=new de({uniforms:t,transparent:!1,vertexShader:"varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }",fragmentShader:Rn+`varying vec3 vW; varying float vD;
      void main(){
        if (vW.y < uClipY) discard;
        vec2 p = vW.xz * 0.04 + vec2(uTime * 0.01, uTime * 0.004);
        float c = vnoise(p) * 0.6 + vnoise(p * 2.7) * 0.3 + vnoise(p * 6.1) * 0.1;
        vec3 col = mix(uFogCol * 0.86, uFogCol * 1.06, smoothstep(0.35, 0.75, c));
        col = mix(col, uSunCol * 0.5 + uFogCol * 0.6, smoothstep(0.7, 0.9, c) * 0.4);
        gl_FragColor = vec4(fogit(col, vD * 0.6), 1.0);
      }`}),s=new he(e,i);return s.position.set(n.x0+n.NX*Ge/2,n.minTileH-1.4,n.z0+n.NZ*Ge/2),s.renderOrder=0,s}function r_(n){let t=new Cr(900,32,16),e=new de({uniforms:n,side:cn,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
        gl_FragColor = vec4(c, 1.0); }`}),i=new he(t,e);return i.frustumCulled=!1,i.renderOrder=-1,i}var fo=38*Math.PI/180,mo=new D(0,Math.sin(fo),Math.cos(fo)),ju=new D(0,.27,0).addScaledVector(mo,.05),nr=ju.clone().addScaledVector(mo,.115);function a_(n){let t=new Di,e=new $t(.13,.14,.15),i=new $t(.46,.45,.42),s=new $t(1,.86,.62),r=(v,m,p)=>new ve().makeTranslation(v,m,p).multiply(new ve().makeRotationX(Math.PI/2-fo)),a=ju,o=nr,c=[[new Oi(.018,.012,.3,6),e,ih(0,.1,0),0],[new Cr(.035,8,6),i,ih(0,.255,0),0],[new Oi(.068,.058,.22,16),e,r(a.x,a.y,a.z),0],[new Oi(.074,.074,.025,16),i,r(o.x,o.y,o.z).multiply(ih(0,-.012,0)),0],[new Oi(.058,.058,.006,16),s,r(o.x,o.y,o.z),1]].map(([v,m,p,x])=>{let _=v.toNonIndexed();_.applyMatrix4(p),_.computeVertexNormals();let y=_.attributes.position.count,R=new Float32Array(y*3),M=new Float32Array(y);for(let E=0;E<y;E++)R.set([m.r,m.g,m.b],E*3),M[E]=x;return _.setAttribute("color",new Ie(R,3)),_.setAttribute("glow",new Ie(M,1)),_}),h=o_(c),u=new he(h,new de({uniforms:n,vertexShader:`attribute vec3 color; attribute float glow; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ vC = color; vG = glow; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:Rn+`uniform float uLampOn; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
        vec3 N = normalize(vN), c = shade(vC, N, 1.0, 1.0);
        c += vC * 0.6 * uLampCol * max(N.z, 0.0) * 0.3;                    // the lamp's own spill on its pole
        if (vG > 0.5) c = mix(vC * 0.35, vec3(1.0, 0.95, 0.82), uLampOn);   // the glowing face
        gl_FragColor = vec4(fogit(c, vD), 1.0); }`}));t.add(u);let f=new he(new hs(1.6,1.6),new de({uniforms:n,transparent:!0,depthWrite:!1,blending:Sr,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; uniform float uSoft; varying vec2 vU;
      float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); int i = int(q.x) + int(q.y) * 4; int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i]) + 0.5) / 16.0; }
      void main(){ if (uDepthPass > 0.5) discard; float r = length(vU); float a = pow(max(0.0, 1.0 - r), 2.2) * 0.55;
        if (uSoft < 0.5) a = floor(a * 5.0 + bayer(gl_FragCoord.xy)) / 5.0;
        gl_FragColor = vec4(uLampCol * a * 0.6, 1.0); }`}));f.position.copy(nr).addScaledVector(mo,.03),f.scale.setScalar(.45),f.renderOrder=5,t.add(f);let d=new Oi(.55,.05,1.6,24,1,!0);d.translate(0,.8,0),d.applyMatrix4(new ve().makeTranslation(nr.x,nr.y,nr.z).multiply(new ve().makeRotationX(Math.PI/2-fo)));let g=new he(d,new de({uniforms:n,transparent:!0,depthWrite:!1,blending:Sr,side:Ue,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; varying float vY; varying vec3 vN; varying vec3 vV;
      void main(){ if (uDepthPass > 0.5) discard; float rim = pow(abs(dot(normalize(vN), vV)), 2.0);
        float a = rim * pow(1.0 - vY, 1.3) * 0.11; gl_FragColor = vec4(uLampCol * a, 1.0); }`}));return g.renderOrder=4,t.add(g),t.visible=!1,t}function o_(n){let t=n.reduce((i,s)=>i+s.attributes.position.count,0),e=new Xe;for(let i of Object.keys(n[0].attributes)){let s=n[0].attributes[i].itemSize,r=new Float32Array(t*s),a=0;for(let o of n)r.set(o.attributes[i].array,a),a+=o.attributes[i].array.length;e.setAttribute(i,new Ie(r,s))}return e}function l_(n,t,e,i,s,r){let a=n.index?n.toNonIndexed():n;s&&a.applyMatrix4(s),a.computeVertexNormals();let o=a.attributes.position.count,l=new Float32Array(o*3),c=new Float32Array(o);for(let h=0;h<o;h++){let u=r?r(a,h):t;l.set([u.r,u.g,u.b],h*3);let f=a.attributes.position.getY(h);c[h]=i==null?0:Math.max(0,(f-e)/(i-e))}return a.setAttribute("color",new Ie(l,3)),a.setAttribute("sway",new Ie(c,1)),a}var ih=(n,t,e,i=1,s=1,r=1)=>new ve().compose(new D(n,t,e),new ti,new D(i,s,r)),z2=new $t(.36,.26,.19);function c_(n,t){let e=new Xa(1,2),i=kr(n),s=e.attributes.position,r=.85+i()*.5,a=.8+i()*.45,o=.5+i()*.3,l=.35+i()*.3,c=.2+i()*.35,h=[i()*9,i()*9,i()*9],u=new D,f=(x,_,y)=>Math.sin(x*2.1+h[0])*Math.sin(_*2.3+h[1])*Math.sin(y*1.9+h[2])*.6+Math.sin(x*4.7+h[1])*Math.sin(y*5.1+h[2])*.25;for(let x=0;x<s.count;x++){u.fromBufferAttribute(s,x);let _=1+.22*f(u.x,u.y,u.z),y=u.x*_*r,R=u.y*_*o,M=u.z*_*a;R>c*o+.2&&(R=c*o+.2+(R-c*o-.2)*l),R<-.1&&(R=-.1+(R+.1)*.25),s.setXYZ(x,y,R,M)}let d=.48+i()*.1,g=i()*.04,v=new $t(.4,.52,.25),m=new $t(.7,.69,.55);return l_(e,null,0,null,null,(x,_)=>{let y=x.attributes.position,R=Math.floor(_/3)*3,M=R/3,E=new D().fromBufferAttribute(y,R),A=new D().fromBufferAttribute(y,R+1),S=new D().fromBufferAttribute(y,R+2),w=A.clone().sub(E).cross(S.clone().sub(E)).normalize(),L=(E.y+A.y+S.y)/3,P=Qy(M,n,3),k=d*(.93+P*.12)+.08*Math.max(0,w.y)-.06*Math.max(0,-L*4),z=new $t(k+g,k+g*.6,k-.01);return t&&w.y>.5&&P<.75?z.lerp(v,.55+.35*w.y):w.y>.2&&P>.88&&z.lerp(m,.6),z})}var h_=`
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
}`,u_=`
varying vec3 vC; varying vec3 vN; varying float vD; varying float vFade; varying float vAo; varying vec3 vW;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;   // see-through by pixel dither
  vec3 N = normalize(vN);
  vec3 c = shade(vC, N, vAo, shadowAt(vW, N)) + vC * lampAt(vW, N, gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,rh=class{constructor(t,e,i){let s=new je;for(let a of["position","normal","color","sway"])s.setAttribute(a,t.attributes[a]);this.cap=i,this.pos=new Float32Array(i*3),this.scale=new Float32Array(i),this.rot=new Float32Array(i),this.tint=new Float32Array(i*3),this.fade=new Float32Array(i).fill(1);let r=(a,o)=>{let l=new Je(a,o);return l.setUsage(Vi),l};s.setAttribute("iPos",r(this.pos,3)),s.setAttribute("iScale",r(this.scale,1)),s.setAttribute("iRot",r(this.rot,1)),s.setAttribute("iTint",r(this.tint,3)),s.setAttribute("iFade",r(this.fade,1)),s.instanceCount=0,this.geo=s,this.n=0,this.mesh=new he(s,new de({uniforms:e,vertexShader:Rn+h_,fragmentShader:Rn+u_})),this.mesh.frustumCulled=!1}add(t,e,i,s,r,a){if(this.n>=this.cap)return-1;let o=this.n++;return this.pos.set([t,e,i],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}dirty(){for(let t of["iPos","iScale","iRot","iTint","iFade"])this.geo.attributes[t].needsUpdate=!0}},po=class{constructor(t,e){this.canvas=t,this.core=e,this.renderer=new qa({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Bi,this.scene=new zi,this.camera=new sn(42,1,.1,2e3),this.reflCam=new sn(42,1,.1,2e3),this.reflRT=new nn(64,64,{minFilter:ln,magFilter:ln}),this.post=new Ja,this.style={post:!1},this.U={uTime:{value:0},uSun:{value:Ju.clone()},uSunCol:{value:new $t(1,.95,.85).multiplyScalar(.72)},uAmb:{value:new $t(.5,.56,.66)},uFogCol:{value:new $t(.8,.88,.95)},uFog:{value:.0038},uWind:{value:new fe(.8,.6)},uClipY:{value:-1e9},uSoft:{value:0},uSkyTop:{value:new $t(.27,.52,.88)},uSkyHor:{value:new $t(.8,.88,.95)},uRefl:{value:this.reflRT.texture},uReflMat:{value:new ve},uReflOn:{value:1},uShadow:{value:null},uShadowMat:{value:new ve},uShadowOn:{value:1},uShadowTexel:{value:1/ni},uDepthPass:{value:0},uLampPos:{value:new D},uPlant:{value:new D(1e6,1e6,.5)},uLampCol:{value:new $t(0,0,0)},uLampOn:{value:0},uNight:{value:0},uShadowE:{value:22},uShadowRange:{value:499},uSunSize:{value:.014},uShadowN:{value:null},uShadowMatN:{value:new ve},uShadowEN:{value:6},uLightQ:{value:0},uPix:{value:0},uCloud:{value:0},uFill:{value:0},uClean:{value:0},uSunDir:{value:Ju.clone()},uMoonDir:{value:new D(.3,.5,.8).normalize()}};let i=new xi(ni,ni);i.type=Fn,i.minFilter=i.magFilter=Be,this.shadowRT=new nn(ni,ni,{depthTexture:i,depthBuffer:!0}),this.U.uShadow.value=i;let s=new xi(ni,ni);s.type=Fn,s.minFilter=s.magFilter=Be,this.shadowRTN=new nn(ni,ni,{depthTexture:s,depthBuffer:!0}),this.U.uShadowN.value=s,this.sunCamN=new $s(-6,6,6,-6,1,500),this.post.share(this.U),this.blank=new Ks(new Uint8Array([255,255,255,255]),1,1),this.blank.needsUpdate=!0,this.sunCam=new $s(-50,50,50,-50,1,500),this.lamp=a_(this.U),this.lampK=0,this.lampWant=0,this.scene.add(r_(this.U)),this.scene.add(this.lamp),this.plants=new to(e,this.U,this.scene,Rn),this.species=this.plants.species,this.flowers=new Fr(e,this.U,this.scene,Rn),this.grass=new ro(this.U,this.scene,Rn),this.life=new lo(this,this.U,Rn),this.hours=12,this.wplants=new ho(this,this.U,Rn),this.parts=new uo(this,this.U,Rn),this.rocks=[0,1,2,3,4,5].map(r=>{let a=new rh(c_(r*7+3,r<3),this.U,1500);return this.scene.add(a.mesh),a}),this.cam={tx:0,tz:0,ty:0,yaw:.7,pitch:.5,dist:60},this.goal={...this.cam},this.occlude=!1,this.windA=Math.random()*6.28}setWorld(t=!1){if(this.land)for(let r of this.land.meshes)this.scene.remove(r),r.geometry.dispose();let e=performance.now(),i=t_(this.core);i.meshes=[n_(i,this.U),i_(i,this.U),s_(i,this.U)];for(let r of i.meshes)this.scene.add(r);this.land=i;for(let r of this.rocks)r.n=0,r.geo.instanceCount=0;this.scatterRocks(),this.flowers.n=0,this.scatterWildflowers(),this.life.reset(),this.wplants.build(),this.parts.at=null,this.buildMs=performance.now()-e;let s=i.tiles[0];s&&!t&&(Object.assign(this.goal,{tx:s.gx*32+16,tz:s.gz*32+16}),Object.assign(this.cam,{tx:s.gx*32+16,tz:s.gz*32+16}))}sampleGrid(t,e,i){let s=this.land;if(!s)return 0;let r=Math.min(s.NX-1.001,Math.max(0,(e-s.x0)/Ge)),a=Math.min(s.NZ-1.001,Math.max(0,(i-s.z0)/Ge)),o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=s.NX,f=t[l*u+o],d=t[l*u+o+1],g=t[(l+1)*u+o],v=t[(l+1)*u+o+1];return(f+(d-f)*c)*(1-h)+(g+(v-g)*c)*h}groundY(t,e){return this.sampleGrid(this.land.H,t,e)}surfaceY(t,e){return this.sampleGrid(this.land.surf,t,e)}at(t,e){let i=this.land,s=Math.round((t-i.x0)/Ge),r=Math.round((e-i.z0)/Ge);if(s<0||r<0||s>=i.NX||r>=i.NZ)return null;let a=r*i.NX+s;return{patch:i.S[a*5+1],sw:i.S[a*5+2],sp:i.S[a*5+3],soil:i.S[a*5+4],templ:i.templ[a],dOut:i.dOut[a]}}slope(t,e){return Math.hypot(this.groundY(t+.6,e)-this.groundY(t-.6,e),this.groundY(t,e+.6)-this.groundY(t,e-.6))/(2*.6)}scatterRocks(){let t=this.land,e=kr(911),i=[1.4,1,.5,.5,1.4,.35,1.8,.25];for(let s of t.tiles){let r=i[s.templ]??1;for(let a=0;a<2600;a++){let o=s.gx*32+e()*32,l=s.gz*32+e()*32,c=this.at(o,l);if(!c||c.templ<0||c.sw<-.3||c.sp<.5)continue;let h=this.slope(o,l);if(h>.9)continue;let u=Math.max(0,c.soil)+Math.max(0,h-.35),f=(u>.25?.008+u*.03:.0012)*r,d=c.sw>-.3&&c.sw<.35;if(d&&(f+=.035*r),e()>f)continue;let g=u>.6&&e()<.2?1.2+e()*1:.25+e()*(u>.25?.8:.45),v=d?.12+e()*.22:g,m=v*(.2+e()*.2+h*.5),p=this.rocks[(s.biome===2?3:0)+Math.floor(e()*3)],x=.92+e()*.16;p.add(o,this.groundY(o,l)-m,l,v,e()*6.28,[x,x,x])}}}clearGarden(){if(this.garden)for(let t of this.garden.values())this.dropEntry(t);this.garden=new Map}dropEntry(t){if(t.h&&this.plants.remove(t.h),t.fl){for(let e of t.fl)e>=0&&(this.flowers.show[e]=0);this.flowers.geo.attributes.iShow.needsUpdate=!0}}syncGarden(t){this.garden||(this.garden=new Map);let e=new Set,i=s=>s*s*(3-2*s);for(let s of t){e.add(s.id);let r=this.garden.get(s.id),a=s.grow>=255?this.grown?.get(s.id)??1:Math.min(1,s.grow/254),o=!!(s.flags&32);if(r&&(r.sp!==s.sp||r.flower!==!!(s.flags&1)||r.dead!==o)&&(this.dropEntry(r),this.garden.delete(s.id),r=null),!r){let l=c=>{let h=s.seed*2654435761+c*40503+s.id*97>>>0;return h=Math.imul(h^h>>>15,2246822519)>>>0,((h^h>>>13)>>>0)/4294967296};if(r={sp:s.sp,flower:!!(s.flags&1),size:s.size,g:-1,dead:o},r.flower){let c=this.core.patchSize(s.sp,s.minutes,s.seed),h=Math.round(c.n),u=Math.max(1,Math.floor(h/8)),f=Zu(s.seed*31+7),d=(g,v)=>this.groundY(g,v);r.fl=this.flowers.patch(s.sp,s.x,s.z,c.r,h-2*u,d,f,o);for(let g=0;g<2;g++){let v=l(10+g)*6.2832,m=c.r*.35,p=this.core.flowerMix(s.sp,g+s.seed%3);r.fl.push(...this.flowers.patch(p,s.x+Math.cos(v)*m,s.z+Math.sin(v)*m,c.r*.7,u,d,f,o))}for(let g=r.fl.length-1;g>0;g--){let v=Math.floor(l(100+g)*(g+1));[r.fl[g],r.fl[v]]=[r.fl[v],r.fl[g]]}}else{let c=.93+l(2)*.14;r.h=this.plants.add(s.sp,s.x,this.groundY(s.x,s.z)-.03,s.z,.01,l(1)*6.2832,[c,c*(.97+l(3)*.06),c],s.seed%3,o)}this.garden.set(s.id,r)}if(r.growing=!!(s.flags&128),Math.abs(r.g-a)>1e-4&&(r.g=a,r.h&&(r.h.g.scale[r.h.i]=r.size*(.18+.82*i(a)),r.h.g.geo.attributes.iScale.needsUpdate=!0),r.fl)){let l=this.flowers,c=r.fl.length;r.fl.forEach((h,u)=>{h>=0&&(l.show[h]=Math.max(0,Math.min(1,a*c*1.15-u)))}),l.geo.attributes.iShow.needsUpdate=!0}}for(let[s,r]of this.garden)e.has(s)||(this.dropEntry(r),this.garden.delete(s))}gardenCount(){let t=0,e=0;if(this.garden)for(let i of this.garden.values())i.flower?e++:t++;return{trees:t,patches:e}}areaCentre(t,e){let i=this.land.tiles.find(s=>s.i===t);return i?{x:i.gx*32+(e%10+.5)*3.2,z:i.gz*32+(Math.floor(e/10)+.5)*3.2,t:i}:null}areaAt(t,e){let i=this.core.tileAt(t,e);if(i<0)return null;let s=this.land.tiles.find(o=>o.i===i),r=Math.max(0,Math.min(9,Math.floor((t-s.gx*32)/3.2))),a=Math.max(0,Math.min(9,Math.floor((e-s.gz*32)/3.2)));return{tile:i,area:a*10+r,t:s}}thumb(t,e,i=!1){if(!this.th){let _=new zi,y=new nn(72,72),R=document.createElement("canvas");R.width=R.height=72,this.th={sc:_,rt:y,cv:R,cam:new sn(30,1,.02,100),px:72,flowers:null,cache:new Map}}let r=this.th,a=t+":"+e+(i?":s":"");if(r.cache.has(a))return r.cache.get(a);for(;r.sc.children.length;)r.sc.remove(r.sc.children[0]);let o;if(t==="flower")r.flowers||(r.flowers=new Fr(this.core,this.U,r.sc,Rn,64)),r.flowers.n=0,r.sc.add(r.flowers.mesh),r.flowers.patch(e,0,0,.16,9,()=>0,Zu(e+5)),o=Math.max(.25,this.flowers.kinds[e].height*1.25);else{let _=this.species[e],y=new ps(this.plants.geometry(e,0),this.plants.material(e),1);y.add(0,0,0,1,.7,[1,1,1]),r.sc.add(y.mesh),o=_.height}let l=this.U,c={},h={uShadowOn:0,uFog:0,uClipY:-1e9,uNight:0};for(let _ in h)c[_]=l[_].value,l[_].value=h[_];let u=["uSun","uSunCol","uAmb","uLampCol"].map(_=>[_,l[_].value.clone()]);l.uSun.value.set(-.5,.75,.45).normalize(),l.uSunCol.value.setRGB(.72,.68,.61),l.uAmb.value.setRGB(.5,.56,.66),l.uLampCol.value.setRGB(0,0,0),r.cam.position.set(0,o*.62,o*2.5+.3),r.cam.lookAt(0,o*.5,0),r.cam.updateMatrixWorld();let f=this.renderer,d=new $t;f.getClearColor(d);let g=f.getClearAlpha();f.setClearColor(0,0),f.setRenderTarget(r.rt),f.clear(),f.render(r.sc,r.cam);let v=new Uint8Array(r.px*r.px*4);f.readRenderTargetPixels(r.rt,0,0,r.px,r.px,v),f.setRenderTarget(null),f.setClearColor(d,g);for(let _ in c)l[_].value=c[_];for(let[_,y]of u)l[_].value.copy(y);let m=r.cv.getContext("2d"),p=m.createImageData(r.px,r.px);for(let _=0;_<r.px;_++)p.data.set(v.subarray((r.px-1-_)*r.px*4,(r.px-_)*r.px*4),_*r.px*4);if(i)for(let _=0;_<p.data.length;_+=4)p.data[_+3]&&(p.data[_]=p.data[_+1]=p.data[_+2]=255,p.data[_+3]=40);m.putImageData(p,0,0);let x=r.cv.toDataURL();return r.cache.set(a,x),x}kindsFor(t,e=null){return this.species.filter(i=>i.biomes>>t&1&&(e==null||i.shrub===e)).map(i=>i.sp)}scatterWildflowers(){let t=kr(4242),e=this.flowers;for(let i of this.land.tiles){let s=e.kindsFor(i.biome===2?2:i.biome);if(!s.length)continue;let r=[.6,1,.7,1.2,.5,1.4,.5,1.6][i.templ]??1,a=Math.round(14*r);for(let o=0;o<a;o++){let l=i.gx*32+2+t()*28,c=i.gz*32+2+t()*28,h=this.at(l,c);if(!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.4)continue;let u=s[Math.floor(t()*s.length)],f=s[Math.floor(t()*s.length)],d=.6+t()*1.6,g=Math.round(d*d*(6+t()*10));for(let v=0;v<g;v++){let m=t()*6.2832,p=d*Math.pow(t(),.7),x=l+Math.cos(m)*p,_=c+Math.sin(m)*p,y=this.at(x,_);!y||y.sw<.3||y.sp<.35||y.soil>.2||e.add(t()<.8?u:f,x,this.groundY(x,_)-.01,_,t)}}for(let o=0;o<120*r;o++){let l=i.gx*32+t()*32,c=i.gz*32+t()*32,h=this.at(l,c);!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.45||e.add(s[Math.floor(t()*s.length)],l,this.groundY(l,c)-.01,c,t)}}}plantDemo(t=.3){let e=kr(77);for(let i of this.land.tiles){let s=this.kindsFor(i.biome,!1),r=this.kindsFor(i.biome,!0);for(let a=0;a<100;a++)for(let o of this.core.slots(i.i,a)){if(e()>t)continue;let l=this.at(o.x,o.z);if(!l||l.sw<.2||l.sp<.3)continue;let c=e()<.3,h=c?r:s,u=h[Math.floor(e()*h.length)];this.addTree(u,o.x,o.z,.8*(.8+e()*.5),e)}}}addTree(t,e,i,s,r=Math.random){let a=.92+r()*.16;return this.plants.add(t,e,this.groundY(e,i)-.03,i,s,r()*6.28,[a,a*(.97+r()*.06),a],Math.floor(r()*3))}treeCount(){return this.plants.count()}clearing(t,e,i){i>0?this.U.uPlant.value.set(t,e,i):this.U.uPlant.value.set(1e6,1e6,.5)}resetPlants(){this.clearGarden();for(let t of this.plants.groups.values())t.clear()}setStyle(t){let e=this.post.U;this.styleId=t,this.style.post=t>0,this.U.uPix.value=t===0?0:t===3?2:1;let i=t>=4;if(this.U.uCloud.value=i?1:0,this.U.uFill.value=i?1:0,this.U.uClean.value=t===6?1:0,e.uGrade.value=i?1:0,e.uDof.value=t===5?1:0,e.uHi.value=0,i){this.U.uPix.value=t===6?1:0,e.uOut.value=0,e.uQuant.value=0,e.uSat.value=1.06;return}e.uOut.value=1,e.uQuant.value=t===1?1:2,e.uLevels.value=8,e.uDith.value=t===1?.35:.05,e.uSat.value=t===1?1.1:1}resize(t,e,i){let s=Math.max(32,Math.round(t/i)),r=Math.max(32,Math.round(e/i));this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix(),this.reflRT.setSize(Math.max(32,s>>1),Math.max(32,r>>1)),this.post.setSize(s,r),this.size=[s,r]}pan(t,e,i){let s=this.goal.dist*1.25/i,r=Math.cos(this.goal.yaw),a=Math.sin(this.goal.yaw);this.goal.tx+=(-r*t-a*e)*s,this.goal.tz+=(a*t-r*e)*s;let o=this.land;o&&(this.goal.tx=Math.max(o.x0+8,Math.min(o.x0+o.NX*Ge-8,this.goal.tx)),this.goal.tz=Math.max(o.z0+8,Math.min(o.z0+o.NZ*Ge-8,this.goal.tz)))}turn(t,e){this.goal.yaw-=t*.006,this.goal.pitch=Math.max(.06,Math.min(1.4,this.goal.pitch+e*.004))}zoom(t){this.goal.dist=Math.max(this.minDist||3,Math.min(160,this.goal.dist*t))}update(t,e){let i=this.measure&&(this._mf=(this._mf||0)+1)%20===0,s=i?performance.now():0;if(i){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)))}this.U.uTime.value=e;let r=this.windA+.9*Math.sin(e/97)+.4*Math.sin(e/37+1.3),a=.55+.35*Math.sin(e/23+.7)+.15*Math.sin(e/7.3);this.U.uWind.value.set(Math.cos(r)*a,Math.sin(r)*a);let o=this.goal,l=this.cam,c=1-Math.exp(-t*9);for(let v of["tx","tz","yaw","pitch","dist"])l[v]+=(o[v]-l[v])*c;let h=Math.max(this.surfaceY(l.tx,l.tz),this.groundY(l.tx,l.tz))+(o.lift||0);l.ty+=(h-l.ty)*c;let u=Math.cos(l.pitch),f=l.tx+l.dist*u*Math.sin(l.yaw),d=l.tz+l.dist*u*Math.cos(l.yaw),g=l.ty+l.dist*Math.sin(l.pitch);if(g=Math.max(g,Math.max(this.groundY(f,d),this.surfaceY(f,d))+.8),this.camera.position.set(f,g,d),this.camera.lookAt(l.tx,l.ty,l.tz),this.camera.updateMatrixWorld(),this.lampK+=(this.lampWant-this.lampK)*(1-Math.exp(-t*2.5)),this.lamp.visible=this.lampK>.01,this.U.uLampOn.value=this.lampK,this.U.uLampCol.value.setRGB(1,.78,.5).multiplyScalar(1.5*this.lampK),this.land&&this.grass.follow(l.tx,l.tz,l.dist,this),this.land&&this.parts.follow(l.tx,l.tz,l.dist,this.U.uNight.value>.5),this.fadeNearRocks(),(this.occlude||this._wasOcc)&&this.updateOcclusion(),this.land&&this.life.update(t,e,this.hours),this.plants.update(this.camera.position),this._fr=(this._fr||0)+1,this.renderShadow(l,this._fr%2===0||!this._shadowDone),this._wasOcc=this.occlude,(this._fr%2===1||!this._reflDone)&&(this.renderReflection(l),this._reflDone=!0),this.style.post?(this.post.U.uFocusD.value=l.dist,this.post.U.uHaze.value.copy(this.U.uFogCol.value),this.post.render(this.renderer,this.scene,this.camera,this)):this.renderer.render(this.scene,this.camera),i){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)));let m=performance.now()-s;this.gpuMs=this.gpuMs?this.gpuMs*.6+m*.4:m}}renderShadow(t,e=!0){let i=this.U;if(!i.uShadowOn.value||!this.land)return;this._shadowDone=!0;let s=d=>Math.pow(1.25,Math.ceil(Math.log(d)/Math.log(1.25))),r=s(Math.max(22,Math.min(130,t.dist*.95+12))),a=s(Math.max(3.5,Math.min(16,t.dist*.5+2))),o=new D(t.tx,t.ty,t.tz),l=i.uSun.value,c=new ve().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h=(d,g,v)=>{let m=2*g/ni;d.right!==g&&(d.left=-g,d.right=g,d.top=g,d.bottom=-g,d.updateProjectionMatrix()),d.position.copy(o).addScaledVector(l,250),d.up.set(0,1,0),d.lookAt(o),d.updateMatrixWorld();let p=new D().setFromMatrixColumn(d.matrixWorld,0),x=new D().setFromMatrixColumn(d.matrixWorld,1),_=o.dot(p),y=o.dot(x),R=_-Math.round(_/m)*m,M=y-Math.round(y/m)*m;d.position.addScaledVector(p,-R).addScaledVector(x,-M),d.updateMatrixWorld(),d.matrixWorldInverse.copy(d.matrixWorld).invert(),v.copy(c).multiply(d.projectionMatrix).multiply(d.matrixWorldInverse)};e&&(h(this.sunCam,r,i.uShadowMat.value),i.uShadowE.value=r),h(this.sunCamN,a,i.uShadowMatN.value),i.uShadowEN.value=a,i.uShadowRange.value=this.sunCam.far-this.sunCam.near;let u=[this.land.meshes[1],this.land.meshes[2],this.lamp,this.grass.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh];t.dist>12&&u.push(this.flowers.mesh);let f=u.map(d=>d.visible);u.forEach(d=>d.visible=!1),this.plants.light(!0),i.uDepthPass.value=1,i.uShadow.value=i.uShadowN.value=this.blank;for(let[d,g,v]of[[this.shadowRT,this.sunCam,!0],[this.shadowRTN,this.sunCamN,"near"]])v===!0&&!e||v==="near"&&this.lightQ>=3||(this.plants.light(v),this.renderer.setRenderTarget(d),this.renderer.clear(),this.renderer.render(this.scene,g));this.renderer.setRenderTarget(null),i.uDepthPass.value=0,i.uShadow.value=this.shadowRT.depthTexture,i.uShadowN.value=this.shadowRTN.depthTexture,u.forEach((d,g)=>d.visible=f[g]),this.plants.light(!1)}setSky(t){let e=this.U;e.uSun.value.set(...t.key).normalize(),e.uSunCol.value.setRGB(...t.keyCol),e.uSunDir.value.set(...t.sun).normalize(),e.uMoonDir.value.set(...t.moon).normalize(),e.uAmb.value.setRGB(...t.amb),e.uSkyTop.value.setRGB(...t.top),e.uSkyHor.value.setRGB(...t.hor),e.uFogCol.value.setRGB(...t.hor),e.uNight.value=t.night,this.night=t.night}setLightStyle(t){this.U.uSoft.value=t?1:0}setLightQ(t){this.lightQ=t,this.U.uLightQ.value=t,this.post.U.uVolN.value=t===0?28:t===1?14:t===2?10:0}showLamp(t,e){if(this.lampWant=t?1:0,t&&e){let i=this.cam.yaw+.9,s=e.x+Math.sin(i)*.85,r=e.z+Math.cos(i)*.85;this.lamp.position.set(s,this.groundY(s,r)-.02,r),this.lamp.rotation.y=Math.atan2(e.x-s,e.z-r),this.lamp.updateMatrixWorld(!0),this.U.uLampPos.value.copy(nr).addScaledVector(mo,.06).applyMatrix4(this.lamp.matrixWorld)}}renderReflection(t){let e=this.land;if(!e||!this.U.uReflOn.value)return;let i=this.waterLevelNear(t.tx,t.tz);if(i==null)return;let s=this.camera,r=this.reflCam;r.projectionMatrix.copy(s.projectionMatrix),r.projectionMatrixInverse.copy(s.projectionMatrixInverse),r.position.set(s.position.x,2*i-s.position.y,s.position.z),r.up.set(0,-1,0),r.lookAt(t.tx,2*i-t.ty,t.tz),r.updateMatrixWorld();let a=new ve().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);this.U.uReflMat.value.copy(a).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=[e.meshes[1],this.grass.mesh,this.flowers.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh],l=o.map(c=>c.visible);o.forEach(c=>c.visible=!1),this.plants.light(!0),this.U.uClipY.value=i-.05,this.renderer.setRenderTarget(this.reflRT),this.renderer.render(this.scene,r),this.renderer.setRenderTarget(null),this.U.uClipY.value=-1e9,o.forEach((c,h)=>c.visible=l[h]),this.plants.light(!1)}waterLevelNear(t,e){if(this._wl&&Math.hypot(this._wl.x-t,this._wl.z-e)<4)return this._wl.y;let i=this.land,s=null,r=1e9,a=Math.round((t-i.x0)/Ge),o=Math.round((e-i.z0)/Ge);for(let l=0;l<120;l+=3)for(let c=o-l;c<=o+l;c+=3)for(let h=a-l;h<=a+l;h+=3){if(h<0||c<0||h>=i.NX||c>=i.NZ)continue;let u=c*i.NX+h;if(i.S[u*5+2]<-.3){let f=Math.hypot(h-a,c-o);f<r&&(r=f,s=i.surf[u])}if(s!=null&&l>r+6)break}return this._wl={x:t,z:e,y:s},s}bestYaw(t,e,i){let s=this.goal.yaw,r=1e9;for(let a=0;a<24;a++){let o=this.goal.yaw+a/24*Math.PI*2,l=t+Math.sin(o)*i,c=e+Math.cos(o)*i,h=Math.min(a,24-a)*.15,u=(f,d,g,v)=>{let m=((f-l)*(t-l)+(d-c)*(e-c))/(i*i);if(m<-.1||m>.92)return;let p=Math.abs((f-l)*(e-c)-(d-c)*(t-l))/i;p<g&&(h+=v*(1-p/g))};for(let[f,d]of this.plants.all())u(f.pos[d*3],f.pos[d*3+2],.5+.8*f.scale[d]*this.species[f.sp].height*.5,3);for(let f of this.rocks)for(let d=0;d<f.n;d++)u(f.pos[d*3],f.pos[d*3+2],f.scale[d]*1.2,2);for(let f=.2;f<.9;f+=.2){let d=l+(t-l)*f,g=c+(e-c)*f;this.groundY(d,g)>this.groundY(t,e)+.6+i*.4*(1-f)&&(h+=4)}h<r&&(r=h,s=o)}return s}fadeNearRocks(){let t=this.camera.position;for(let e of this.rocks){let i=!1;for(let s=0;s<e.n;s++){let r=Math.hypot(e.pos[s*3]-t.x,e.pos[s*3+1]-t.y,e.pos[s*3+2]-t.z),a=e.scale[s],o=r>a*2.5+1.2?1:sh(a*1.2+.3,a*2.5+1.2,r);Math.abs(e.fade[s]-o)>.02&&(e.fade[s]=o,i=!0)}i&&(e.geo.attributes.iFade.needsUpdate=!0)}}updateOcclusion(){let t=this.camera.position,e=this.cam,i=t.x,s=t.z,r=e.tx,a=e.tz,o=Math.hypot(r-i,a-s)||1,l=new Set;if(this.occlude&&this.garden)for(let h of this.garden.values())h.growing&&h.h&&l.add(h.h);let c=(h,u)=>{for(let f of l)if(f.g===h&&f.i===u)return!0;return!1};for(let h of this.plants.groups.values()){let u=!1;for(let f=0;f<h.n;f++){let d=1;if(this.occlude&&!c(h,f)){let g=h.pos[f*3],v=h.pos[f*3+2],m=((g-i)*(r-i)+(v-s)*(a-s))/(o*o);if(m>0&&m<.97){let p=Math.abs((g-i)*(a-s)-(v-s)*(r-i))/o;d=sh(.5,1.4*h.scale[f]+.4,p)}}Math.abs(h.fade[f]-d)>.01&&(h.fade[f]=d,u=!0)}u&&(h.geo.attributes.iFade.needsUpdate=!0)}}};async function Qu(n){let t,e={environ_get:()=>0,environ_sizes_get:(l,c)=>{let h=new DataView(t.buffer);return h.setUint32(l,0,!0),h.setUint32(c,0,!0),0},fd_close:()=>0,fd_fdstat_get:()=>0,fd_seek:()=>0,fd_write:(l,c,h,u)=>{let f=new DataView(t.buffer),d="",g=0;for(let v=0;v<h;v++){let m=f.getUint32(c+v*8,!0),p=f.getUint32(c+v*8+4,!0);d+=new TextDecoder().decode(new Uint8Array(t.buffer,m,p)),g+=p}return f.setUint32(u,g,!0),d.trim()&&console.log("[core]",d.trimEnd()),0},proc_exit:l=>{throw new Error("core exit "+l)}},i=typeof n=="string"?await(await fetch(n)).arrayBuffer():n,{instance:s}=await WebAssembly.instantiate(i,{wasi_snapshot_preview1:e}),r=s.exports;t=r.memory,r._initialize();let a=l=>{let c=new Uint8Array(t.buffer,l),h=0;for(;c[h];)h++;return new TextDecoder().decode(c.subarray(0,h))},o=r.ffw_malloc(64);return{X:r,reset:()=>r.ffw_reset(),fits:(l,c,h)=>!!r.ffw_fits(l,c,h),add:(l,c,h,u)=>r.ffw_add(l,c,h,u),bake:()=>r.ffw_bake(),tiles(){let l=[];for(let c=0;c<r.ffw_ntiles();c++){r.ffw_tile(c,o);let h=new Int32Array(t.buffer,o,8);l.push({i:c,gx:h[0],gz:h[1],templ:h[2],level:h[3],biome:h[4],seed:h[5],lmx:h[6]/16,lmz:h[7]/16,name:a(r.ffw_templ_name(h[2]))})}return l},templName:l=>a(r.ffw_templ_name(l)),tileAt:(l,c)=>r.ffw_tile_at(l,c),sample(l,c,h,u,f){let d=r.ffw_malloc(h*u*20);r.ffw_sample(l,c,h,u,f,d);let g=new Float32Array(t.buffer,d,h*u*5).slice();return r.ffw_free(d),g},slots(l,c){let h=r.ffw_slots(l,c,o),u=new Float32Array(t.buffer,o,27),f=[];for(let d=0;d<h;d++)f.push({x:u[d*3],z:u[d*3+1],s:u[d*3+2]});return f},species(){let l=r.ffw_malloc(80),c=[];for(let h=0;h<r.ffw_nspecies();h++){r.ffw_species(h,l);let u=new Float32Array(t.buffer,l,17);c.push({sp:h,name:a(r.ffw_species_name(h)),cn:a(r.ffw_species_cn(h)),height:u[0],biomes:u[1],shrub:!!u[2],colour:!!u[3],rarity:u[4],wk:u[5],brush:u[6],floor:u[7],grain:u[8],ramp:[0,1,2,3].map(f=>[u[9+f*2]>>>0,u[10+f*2]>>>0])})}return r.ffw_free(l),c},plant(l,c){let u=r.ffw_malloc(28e3),f=r.ffw_plant(l,c|0,u,700),d=new Float32Array(t.buffer,u,f*10).slice();return r.ffw_free(u),d},flowers(){let l=r.ffw_malloc(48),c=[];for(let h=0;h<r.ffw_nflowers();h++){r.ffw_flower(h,l);let u=new Float32Array(t.buffer,l,9);c.push({f:h,name:a(r.ffw_flower_name(h)),cn:a(r.ffw_flower_cn(h)),biome:u[0],head:u[1],petal:u[2]>>>0,petal2:u[3]>>>0,centre:u[4]>>>0,height:u[5],size:u[6],vivid:!!u[7],rarity:u[8]})}return r.ffw_free(l),c},maxTiles:()=>r.ffw_max_tiles(),gardenRoom:(l,c,h,u)=>!!r.ffw_garden_room(l,c,h,u),roomCount(l,c){r.ffw_room_count(l,c,o);let h=new Int32Array(t.buffer,o,2);return{slots:h[0],spots:h[1]}},gardenStart:(l,c,h,u,f,d,g)=>!!r.ffw_garden_start(l,c,h,u,f,d|0,g),gardenUpdate:l=>r.ffw_garden_update(l),gardenSetMain:l=>!!r.ffw_garden_set_main(l),gardenFinish:l=>r.ffw_garden_finish(l|0),gardenAbandon:()=>r.ffw_garden_abandon(),gardenView(){r.ffw_garden_view(o);let l=new Float32Array(t.buffer,o,4);return{x:l[0],z:l[1],h:l[2],flower:l[3]>.5}},plants(){let c=r.ffw_malloc(208e4),h=r.ffw_plants(c,4e4),u=new Float32Array(t.buffer,c,h*13),f=[];for(let d=0;d<h;d++){let g=d*13;f.push({x:u[g],z:u[g+1],seed:u[g+2],sp:u[g+3],minutes:u[g+4],tile:u[g+5],area:u[g+6],pos:u[g+7],flags:u[g+8],grow:u[g+9],planted:u[g+10],size:u[g+11],id:u[g+12]})}return r.ffw_free(c),f},plantAdd:l=>r.ffw_plant_add(l.tile,l.area,l.pos,l.flags,l.sp,l.minutes,l.seed,l.planted|0),plantsClear:()=>r.ffw_plants_clear(),plantsWipe:()=>r.ffw_plants_wipe(),patchSize(l,c,h){r.ffw_patch_size(l,c,h,o);let u=new Float32Array(t.buffer,o,2);return{r:u[0],n:u[1]}},flowerMix:(l,c)=>r.ffw_flower_mix(l,c),areaCap:(l,c)=>r.ffw_area_cap(l,c)}}var zr=35*Math.PI/180,vo=Math.PI/180;function f_(n){let t=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5;return((n.getTime()/864e5-e)%t+t)%t/t}function ef(n){return Math.floor((n-new Date(n.getFullYear(),0,0))/864e5)}function tf(n,t){let e=-Math.cos(t)*Math.sin(n),i=Math.sin(t)*Math.cos(zr)-Math.cos(t)*Math.cos(n)*Math.sin(zr),s=Math.sin(t)*Math.sin(zr)+Math.cos(t)*Math.cos(n)*Math.cos(zr);return[e,s,-i]}var ah=(n,t,e)=>n+(t-n)*e,go=(n,t,e)=>[ah(n[0],t[0],e),ah(n[1],t[1],e),ah(n[2],t[2],e)],oh=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Xi=[{e:-14,top:[.02,.035,.09],hor:[.07,.1,.19],amb:[.19,.23,.38],sun:[0,0,0]},{e:-6,top:[.08,.11,.28],hor:[.3,.28,.45],amb:[.27,.27,.42],sun:[0,0,0]},{e:-1.5,top:[.17,.24,.5],hor:[.93,.52,.36],amb:[.32,.29,.42],sun:[.4,.17,.08]},{e:4,top:[.27,.42,.76],hor:[.98,.76,.54],amb:[.44,.43,.52],sun:[.74,.5,.3]},{e:14,top:[.27,.5,.86],hor:[.82,.86,.9],amb:[.5,.55,.65],sun:[.72,.67,.58]},{e:40,top:[.25,.51,.9],hor:[.78,.87,.96],amb:[.5,.56,.66],sun:[.72,.68,.61]}];function d_(n){if(n<=Xi[0].e)return Xi[0];for(let t=1;t<Xi.length;t++)if(n<=Xi[t].e){let e=Xi[t-1],i=Xi[t],s=oh(e.e,i.e,n);return{top:go(e.top,i.top,s),hor:go(e.hor,i.hor,s),amb:go(e.amb,i.amb,s),sun:go(e.sun,i.sun,s)}}return Xi[Xi.length-1]}function nf(n,t=new Date){let e=ef(t),i=23.44*vo*Math.sin(2*Math.PI*(e-81)/365),s=(n-12)/24*2*Math.PI,r=tf(s,i),a=Math.asin(r[1])/vo,o=f_(t),l=(1-Math.cos(2*Math.PI*o))/2,c=tf(s-o*2*Math.PI,-i*.8),h=Math.asin(c[1])/vo,u=d_(a),f=oh(-2,-10,a),d=r,g=u.sun.slice();if(a<-3){d=c;let m=f*oh(-2,10,h)*(.45+.55*l);g=[.26*m,.33*m,.52*m]}if(d[1]<.12){let m=Math.hypot(d[0],d[2])||1,p=.12,x=Math.sqrt(1-p*p)/m;d=[d[0]*x,p,d[2]*x]}let v=u.amb.map((m,p)=>m*(1+f*.35*l*[.6,.8,1][p]));return{sun:r,sunE:a,moon:c,moonE:h,phase:o,illum:l,night:f,key:d,keyCol:g,amb:v,top:u.top,hor:u.hor}}function p_(n=new Date){let t=ef(n),e=23.44*vo*Math.sin(2*Math.PI*(t-81)/365),i=Math.acos(Math.max(-1,Math.min(1,-Math.tan(zr)*Math.tan(e))))/Math.PI*12;return{rise:12-i,set:12+i}}function sf(n,t=new Date){let e=p_(t);return{dawn:e.rise+.45,day:13,dusk:e.set-.3,night:23.5}[n]}var xo={strict:2e4,standard:6e4,flexible:18e4},lh={strict:"Strict",standard:"Standard",flexible:"Flexible",custom:"Custom"},rf=1e4,af=6e5,Or=5e3,of=(n,t)=>{try{let e=localStorage.getItem("ff."+n);return e==null?t:JSON.parse(e)}catch{return t}},lf=(n,t)=>{try{localStorage.setItem("ff."+n,JSON.stringify(t))}catch{}},cf=(n,t,e)=>Math.max(t,Math.min(e,n));function Ln(n){let t=Math.round(n/1e3),e=Math.floor(t/60),i=t%60;return t<120?`${t} s`:e?i?`${e} min ${i} s`:`${e} min`:`${i} s`}var hh={away:[],back:[],wither:[]},ir=null,be={LEVELS:xo,LEVEL_NAMES:lh,WARN_AT:.75,level(){let n=of("leave","standard");return lh[n]?n:"standard"},setLevel(n){lf("leave",n)},custom(){return cf(Math.round(of("leaveCustom",45e3)/Or)*Or,rf,af)},setCustom(n){lf("leaveCustom",cf(n,rf,af))},userLimit(){let n=this.level();return n==="custom"?this.custom():xo[n]},levelOf(n){for(let t in xo)if(xo[t]===n)return t;return"custom"},label(n){return`${lh[this.levelOf(n)]} \xB7 ${Ln(n)}`},fmt:Ln,cur:null,begin({limitMs:n,what:t="tree",away:e=null}){this.cur={limitMs:n,what:t,away:e}},end(){this.cur?.away!=null&&this.cancelWarn(),this.cur=null},hidden(n=Date.now()){let t=this.cur;!t||t.away!=null||(t.away=n,this.scheduleWarn(n),ch("away",{at:n,limitMs:t.limitMs}))},shown(n=Date.now(),t=1/0){let e=this.cur;if(!e||e.away==null)return{awayMs:0,state:"back"};let i=hf(e.away,n,e.limitMs,t);return e.away=null,this.cancelWarn(),i.state==="wither"?ch("wither",{awayMs:i.awayMs,limitMs:e.limitMs,at:i.witherAt}):ch("back",{awayMs:i.awayMs,limitMs:e.limitMs,state:i.state}),i},judge:hf,setPush(n){ir=n||null},pushReady(){return!!ir},scheduleWarn(n){if(!ir||!this.cur)return;let t=this.cur.what==="flower"?"Your flowers are":this.cur.what==="shrub"?"Your shrub is":"Your tree is";try{ir.schedule(n+this.cur.limitMs*this.WARN_AT,{title:"Focus Forest",body:`${t} about to wither. Come back!`,tag:"wither"})}catch(e){console.warn("leave push",e)}},cancelWarn(){if(ir)try{ir.cancel("wither")}catch(n){console.warn("leave push",n)}},on(n,t){return hh[n]?.push(t),()=>{let e=hh[n],i=e.indexOf(t);i>=0&&e.splice(i,1)}}};function ch(n,t){for(let e of hh[n])try{e(t)}catch(i){console.error(i)}}function hf(n,t,e,i=1/0){let s=Math.max(0,t-n),r=n+e;return r<Math.min(t,i)?{awayMs:s,state:"wither",witherAt:r}:{awayMs:s,state:t>=i?"ended":"back",witherAt:r}}var uf=[{id:"clear",kind:"tool",name:"Clear a withered plant",cost:1,info:"Clears one withered tree, shrub or flower patch and frees its spot."}];var m_=32;function ff(n){let{S:t,store:e,scene:i,core:s,$:r}=n,a=null,o=0;function l(){let p=Math.floor(t.totalMs/18e6),x=e.get("tokensSpent",0);return{earned:p,spent:x,have:Math.max(0,p-x),toNext:18e6-t.totalMs%18e6}}function c(p,x){let _=l();if(_.have<p.cost)return!1;e.set("tokensSpent",_.spent+p.cost);let y=e.get("shopLog",[]);return y.push({t:Date.now(),id:p.id,cost:p.cost,what:x}),e.set("shopLog",y.slice(-500)),!0}let h=p=>p.g+":"+p.a+":"+p.p+":"+(p.f&2);function u(){let p=s.tiles(),x=[];for(let _ of t.plants){if(!(_.f&m_))continue;let y=p.find(E=>E.gx===_.g[0]&&E.gz===_.g[1]);if(!y)continue;let R=s.plants().find(E=>E.tile===y.i&&E.area===_.a&&E.pos===_.p&&(E.flags&2)===(_.f&2)),M=_.f&1?i.flowers.kinds[_.sp].name+" patch":i.species[_.sp].name;x.push({q:_,name:M,land:y.name,x:R?R.x:y.gx*32+16,z:R?R.z:y.gz*32+16,when:_.t||0})}return x.sort((_,y)=>y.when-_.when)}function f(p){let x=uf[0];if(!c(x,p.name)){n.toast("Not enough tokens");return}let _=h(p.q);t.plants=t.plants.filter(y=>h(y)!==_),e.set("plants",t.plants),n.restorePlants(),i.syncGarden(s.plants()),n.savePlants(),n.refreshStats(),n.toast(`Cleared the withered ${p.name}`,2200),v()}function d(p){n.closeSheets(),Object.assign(i.goal,{tx:p.x,tz:p.z,dist:Math.min(i.goal.dist,9),pitch:.55}),n.toast(`Withered ${p.name} \xB7 ${p.land}`,2400)}let g=p=>p>=36e5?(p/36e5).toFixed(1)+" h":Math.ceil(p/6e4)+" min";function v(){let p=l();r("shopBal").textContent=String(p.have),r("shopNext").textContent=`Next token in ${g(p.toNext)} of focus \xB7 1 token per 5 h \xB7 ${p.earned} earned so far`,r("shopBar").style.width=((1-p.toNext/18e6)*100).toFixed(1)+"%";let x=r("shopItems");x.innerHTML="";let _=u();for(let y of uf){let R=document.createElement("div");if(R.className="item",R.innerHTML='<div class="itop"><b></b><span class="cost"></span></div><div class="small"></div>',R.querySelector("b").textContent=y.name,R.querySelector(".cost").textContent=`${y.cost} token${y.cost>1?"s":""}`,R.querySelector(".small").textContent=y.info+(y.id==="clear"&&!_.length?" You have no withered plants.":""),y.id==="clear")for(let M of _){let E=document.createElement("div");E.className="wrow";let A=new Date(M.when);E.innerHTML='<div class="wname"><b></b><span></span></div><div class="seg"><button class="hit">See</button><button class="hit danger"></button></div>',E.querySelector("b").textContent=M.name,E.querySelector("span").textContent=`${M.land}${M.when?" \xB7 "+A.toLocaleDateString(void 0,{month:"short",day:"numeric"}):""}`;let[S,w]=E.querySelectorAll("button");S.onclick=()=>d(M);let L=a===h(M.q)&&performance.now()-o<6e3;w.textContent=L?"Tap again to clear":`Clear \xB7 ${y.cost}`,w.disabled=p.have<y.cost||n.busy(),w.onclick=()=>{if(a===h(M.q)&&performance.now()-o<6e3){a=null,f(M);return}a=h(M.q),o=performance.now(),w.textContent="Tap again to clear",setTimeout(()=>{a===h(M.q)&&performance.now()-o>=5900&&(a=null,w.textContent=`Clear \xB7 ${y.cost}`)},6e3)},R.appendChild(E)}x.appendChild(R)}if(_.length&&p.have<1){let y=document.createElement("div");y.className="small",y.textContent="You need a token to clear one: keep focusing.",x.appendChild(y)}}function m(){a=null,v(),n.openSheet("sShop")}return r("bShop").onclick=()=>{if(t.showcase){n.toast("The Shop works in your own forest (Menu > World > Mine)",2400);return}m()},r("bShopClose").onclick=n.closeSheets,{tokens:l,withered:u,open:m,render:v}}var Co={};Sd(Co,{LIMITS:()=>Cf,_t:()=>k_,cancelSheet:()=>To,ctx:()=>Qe,finished:()=>F_,focusStarted:()=>Mh,gaveUp:()=>U_,go:()=>bh,left:()=>Ff,limitName:()=>Rf,mainChanged:()=>Sh,now:()=>wn,openFriends:()=>Pf,plugPush:()=>_h,setup:()=>yh});var Br="BPTKl3jy3Zf23qdwSbrP4V2TObPu4XY07ZSdPV9V00zqQUNXThT7lHumeGe9TUPPJrBFPCMMyaQqp4XfeyMp2cc";var Wr=/[?&]emu/.test(location.search),yo=Wr?{apiKey:"demo-key",projectId:"demo-ff",appId:"demo",databaseURL:"http://127.0.0.1:9000?ns=demo-ff"}:null,oe={fb:null,db:null,auth:null,me:null,offset:0,connected:!1,emu:Wr},pf=(n,t)=>{try{let e=localStorage.getItem("ff.net."+n);return e==null?t:JSON.parse(e)}catch{return t}},mf=(n,t)=>{try{localStorage.setItem("ff.net."+n,JSON.stringify(t))}catch{}},gf=()=>Date.now()+oe.offset,ph=()=>!!yo,mh=()=>pf("used",!1),fh=new Set;function vf(n){return fh.add(n),oe.connected&&n(!0),()=>fh.delete(n)}var Yi=n=>oe.fb.ref(oe.db,n),_o=()=>oe.fb.serverTimestamp(),sr=null,dh=null,df=0;function gh(){return yo?sr||(sr=(async()=>{let n=oe.fb=await import(new URL("lib/fb.js",document.baseURI).href),t=n.initializeApp(yo);oe.auth=n.getAuth(t),oe.db=n.getDatabase(t),Wr&&(n.connectAuthEmulator(oe.auth,"http://127.0.0.1:9099",{disableWarnings:!0}),n.connectDatabaseEmulator(oe.db,"127.0.0.1",9e3));let e=await new Promise(i=>{let s=n.onAuthStateChanged(oe.auth,r=>{s(),i(r)})});return oe.me=(e||(await n.signInAnonymously(oe.auth)).user).uid,mf("used",!0),n.onValue(Yi(".info/serverTimeOffset"),i=>{oe.offset=i.val()||0}),n.onValue(Yi(".info/connected"),i=>{oe.connected=!!i.val(),fh.forEach(s=>{try{s(oe.connected)}catch{}})}),uh(),setInterval(uh,10*6e4),document.addEventListener("visibilitychange",()=>{document.hidden||(uh(),oe.connected||(n.goOffline(oe.db),n.goOnline(oe.db)))}),oe})(),sr.catch(()=>{sr=null}),sr):Promise.reject(new Error("not set up"))}function uh(){!oe.auth?.currentUser||Date.now()-df<20*6e4||oe.auth.currentUser.getIdToken().then(n=>{dh=n,df=Date.now()}).catch(()=>{})}function Vr(n,t,e="update"){if(!oe.db||((e==="set"?oe.fb.set(Yi(n),t):e==="remove"?oe.fb.remove(Yi(n)):oe.fb.update(Yi(n),t)).catch(()=>{}),!dh))return;let i=yo.databaseURL.split("?")[0].replace(/\/$/,""),s=Wr?"&ns=demo-ff":"",r=e==="remove"?void 0:JSON.stringify(xf(t));try{fetch(`${i}/${n}.json?auth=${dh}${s}`,{method:e==="set"?"PUT":e==="remove"?"DELETE":"PATCH",body:r,keepalive:!0}).catch(()=>{})}catch{}}function xf(n){if(n&&typeof n=="object"){if(n._methodName==="serverTimestamp"||n[".sv"])return{".sv":"timestamp"};let t=Array.isArray(n)?[]:{};for(let e in n)t[e]=xf(n[e]);return t}return n}var wo=()=>"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&!!(Br||Wr),bo=()=>wo()&&Notification.permission==="granted"&&pf("push",!1);async function yf(){if(!wo())return"unsupported";if(await gh(),await Notification.requestPermission()!=="granted")return"denied";let t=await navigator.serviceWorker.ready,e=Br?Uint8Array.from(atob(Br.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-Br.length%4)%4)),a=>a.charCodeAt(0)):void 0,s=(await t.pushManager.getSubscription()||await t.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:e})).toJSON(),r=btoa(s.endpoint).replace(/[^A-Za-z0-9]/g,"").slice(-40);return await oe.fb.set(Yi(`push/${oe.me}/${r}`),{endpoint:s.endpoint,keys:s.keys,t:_o()}),mf("push",!0),"on"}var _f={schedule(n,{title:t,body:e,tag:i="leave"}={}){!bo()||!oe.db||Vr(`leave/${oe.me}/${i}`,{fireAt:n+oe.offset,title:t,body:e,t:_o()},"set")},cancel(n="leave"){oe.db&&Vr(`leave/${oe.me}/${n}`,null,"remove")}};var Te=n=>document.getElementById(n),wf="23456789ABCDEFGHJKMNPQRSTUVWXYZ",x_=1e4,y_=25e3,Ot=null,Et=null,Tt=null,me={friends:{},status:{},requests:{},invites:{},asks:{},subs:{}},Ne=null,Me=null,or=null,Xr=!1;var $n={aw:0,ax:0},lr=0,bf=null,Mo=null,Gr=!1,ar=null,Qe=null,tn={get:(n,t)=>Ot.store.get("co."+n,t),set:(n,t)=>Ot.store.set("co."+n,t)},wn=gf,gs=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Hr=n=>{let t=Math.max(0,Math.floor(n/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},kt=n=>Yi(n),He=()=>_o(),Cf=[[20,"Strict"],[60,"Standard"],[180,"Flexible"]],Rf=n=>(Cf.find(t=>t[0]===n)||[0,`${n} s`])[1],_n=()=>tn.get("name",""),vs=()=>!!(Ne&&Xr&&Ot.isFocusing());function yh(n){Ot=n,Te("bFriends").onclick=Pf,Te("bFriendsClose").onclick=()=>{Gr=!1,Ot.closeSheets()},document.addEventListener("visibilitychange",Mf),addEventListener("pagehide",()=>{document.hidden||Mf()}),ph()&&mh()&&setTimeout(()=>Eo().catch(()=>{}),1200),_h()}function _h(){Ot.leave?.setPush&&bo()&&Ot.leave.setPush(_f)}var rr=null;function Eo(){return rr||(rr=(async()=>{let n=await gh();Et=n.fb,Tt=n.me,vf(e=>{e&&(Et.onDisconnect(kt("status/"+Tt)).set({s:"off",n:_n(),t:He()}),vs()&&Et.onDisconnect(kt(`rooms/${Ne}/m/${Tt}/s`)).set("lost"),ii())}),await __(),_n()&&Et.update(kt("users/"+Tt),{n:_n(),c:tn.get("code")}),Et.onValue(kt("friends/"+Tt),e=>{me.friends=e.val()||{},M_(),Kn()}),Et.onValue(kt("requests/"+Tt),e=>{let i=e.val()||{},s=Object.keys(i).filter(r=>!me.requests[r]);me.requests=i,Kn(),vh(),s.length&&!document.hidden&&Ot.toast(`${i[s[0]].n||"Someone"} wants to be your friend`,2600)}),Et.onValue(kt("invites/"+Tt),e=>{me.invites=e.val()||{},vh(),Kn(),So()}),Et.onValue(kt("asks/"+Tt),e=>{me.asks=e.val()||{},vh(),So()}),clearInterval(bf),bf=setInterval(b_,x_);let t=Ot.plan();return t&&t.co&&Ot.isFocusing()&&!Ne&&I_(t),!0})(),rr.catch(()=>{rr=null}),rr)}async function __(){let n=tn.get("code",null);if(n){let t=await Et.get(kt("codes/"+n));if(t.val()===Tt)return n;if(!t.exists())return await Et.set(kt("codes/"+n),Tt),n}for(let t=0;t<8;t++){n=Array.from({length:6},()=>wf[Math.floor(Math.random()*wf.length)]).join("");try{return await Et.set(kt("codes/"+n),Tt),tn.set("code",n),n}catch{}}throw new Error("no free code")}function w_(){if(vs()){let n=Ot.plan();return{s:"co",room:Ne,end:Me?.endAt||(n&&n.t1?n.t1+oe.offset:0)}}if(Ot.isFocusing()){let n=Ot.plan();return{s:"focus",end:n&&n.t1?n.t1+oe.offset:0}}return{s:"on"}}function ii(){Et&&oe.connected&&Et.set(kt("status/"+Tt),{...w_(),n:_n(),t:He()}).catch(()=>{})}function b_(){!Et||document.hidden||(Et.update(kt("status/"+Tt),{t:He()}).catch(()=>{}),vs()&&Me?.st==="run"&&Et.update(kt(`rooms/${Ne}/m/${Tt}`),{t:He()}).catch(()=>{}))}function Mf(){Et&&(document.hidden?(vs()&&Me?.st==="run"&&(lr||(lr=Date.now()),tn.set("hid",lr),Vr(`rooms/${Ne}/m/${Tt}`,{s:"away",as:He()})),Vr("status/"+Tt,{s:"off",n:_n(),t:He()},"set")):(vs()&&Lf(),ii(),So()))}function Lf(){let n=lr||tn.get("hid",0);lr=0,tn.set("hid",0);let t=n?Math.max(0,Date.now()-n):0;t&&($n.aw+=t,$n.ax+=1),Et.update(kt(`rooms/${Ne}/m/${Tt}`),{s:"focus",t:He(),aw:$n.aw,ax:$n.ax}).catch(()=>{})}function M_(){for(let n of Object.keys(me.subs))me.friends[n]||(me.subs[n](),delete me.subs[n],delete me.status[n]);for(let n of Object.keys(me.friends))me.subs[n]||(me.subs[n]=Et.onValue(kt("status/"+n),t=>{me.status[n]=t.val(),Kn()},()=>{}))}function Sf(n){let t=me.status[n],e=wn();if(!t||t.s==="off"||e-(t.t||0)>4e4)return{k:"off",txt:"Not in the app"};let i=t.end>e?` \xB7 ${Math.ceil((t.end-e)/6e4)} min left`:"";return t.s==="co"&&t.end>e?{k:"co",txt:"Focusing together"+i,room:t.room}:t.s==="focus"?{k:"focus",txt:"Focusing"+i}:{k:"on",txt:"In the app"}}function vh(){Te("bFriends").classList.toggle("dot",Object.keys(me.requests).length+Object.keys(me.invites).length+Object.keys(me.asks).length>0)}async function Pf(){if(!ph()){Ot.toast("Friends are not set up in this build yet",2200);return}if(Ot.openSheet("sFriends"),Kn(),!Et){Te("coBody").innerHTML='<div class="small big">Connecting\u2026</div>';try{await Eo(),Kn()}catch{Te("coBody").innerHTML='<div class="small big">Could not connect. Friends need the internet.</div>'}}}function Kn(){let n=Te("coBody");if(!n||!Te("sFriends").classList.contains("on")||!Et)return;let t=document.activeElement;if(t&&t.tagName==="INPUT"&&n.contains(t))return;let e=_n(),i=tn.get("code",""),s="";e?(s+=`<div class="corow"><span class="lab">You</span><b class="coname">${gs(e)}</b><button class="hit sm" id="coRename">Rename</button></div>`,s+=`<div class="corow"><span class="lab">Your code</span><b class="cocode">${gs(i)}</b><button class="hit sm" id="coShare">Share</button></div>`,s+=`<div class="corow"><input id="coAdd" maxlength="8" placeholder="A friend's code" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="hit" id="coAddOk">Add</button></div>`):s+='<div class="small big">Pick a name your friends will see.</div><div class="corow"><input id="coName" maxlength="20" placeholder="Your name" autocomplete="off"><button class="hit" id="coNameOk">Save</button></div>';for(let[h,u]of Object.entries(me.requests))s+=`<div class="coreq"><span>${gs(u.n)} wants to be your friend</span><div class="seg"><button class="hit" data-rno="${h}">Decline</button><button class="hit sel" data-ryes="${h}">Accept</button></div></div>`;let r=Object.entries(me.friends).sort((h,u)=>(h[1].n||"").localeCompare(u[1].n||""));s+=`<div class="cohead"><span>Friends</span>${r.length?`<button class="hit sm" id="coEdit">${Gr?"Done":"Edit"}</button>`:""}</div>`,r.length||(s+='<div class="small big">Send your code to a friend, or add theirs. Once you are friends you can focus together with one tap.</div>');let a=Ot.isFocusing()||!!Qe||!e;for(let[h,u]of r){let f=Sf(h),d=me.status[h]?.n||u.n,g;Gr?g=`<button class="hit sm danger" data-rm="${h}">Remove</button>`:f.k==="co"&&S_(f.room)?g=`<button class="hit sm" data-rejoin="${h}" ${a?"disabled":""}>Join again</button>`:f.k==="co"||f.k==="focus"?g=`<button class="hit sm" data-ask="${h}" ${a?"disabled":""}>Ask to join</button>`:g=`<button class="hit sm" data-inv="${h}" ${a?"disabled":""}>Focus together</button>`,s+=`<div class="cofr"><i class="codot ${f.k}"></i><div><b>${gs(d)}</b><span>${gs(f.txt)}</span></div>${g}</div>`}if(wo()){let h=bo();s+=`<div class="corow"><span class="lab">Notifications</span>${h?'<span class="small">On</span>':'<button class="hit sm" id="coPush">Turn on</button>'}</div>`,h||(s+='<div class="small">Invites when the app is closed, and a warning before a tree withers while you are away.</div>')}else/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone&&(s+='<div class="small">Notifications work when Focus Forest is opened from the home screen.</div>');n.innerHTML=s;let o=(h,u)=>{let f=Te(h);f&&(f.onclick=u)};o("coNameOk",()=>Ef(Te("coName").value)),o("coRename",()=>{tn.set("name",""),Kn(),setTimeout(()=>Te("coName")?.focus(),50)}),o("coShare",E_),o("coAddOk",()=>Tf(Te("coAdd").value)),o("coEdit",()=>{Gr=!Gr,Kn()}),o("coPush",async()=>{let h=await yf().catch(()=>"error");_h(),Ot.toast(h==="on"?"Notifications are on":h==="denied"?"Notifications are off for Focus Forest in Settings":h==="unsupported"?"Open Focus Forest from the home screen first":"Could not turn on notifications",2400),Kn()});let l=Te("coAdd");l&&(l.onkeydown=h=>{h.key==="Enter"&&Tf(l.value)});let c=Te("coName");c&&(c.onkeydown=h=>{h.key==="Enter"&&Ef(c.value)}),n.querySelectorAll("[data-ryes]").forEach(h=>h.onclick=()=>If(h.dataset.ryes)),n.querySelectorAll("[data-rno]").forEach(h=>h.onclick=()=>Et.remove(kt(`requests/${Tt}/${h.dataset.rno}`))),n.querySelectorAll("[data-inv]").forEach(h=>h.onclick=()=>A_(h.dataset.inv)),n.querySelectorAll("[data-ask]").forEach(h=>h.onclick=()=>C_(h.dataset.ask)),n.querySelectorAll("[data-rejoin]").forEach(h=>h.onclick=()=>wh(Sf(h.dataset.rejoin).room,me.status[h.dataset.rejoin]?.n)),n.querySelectorAll("[data-rm]").forEach(h=>h.onclick=()=>T_(h.dataset.rm))}var S_=n=>!!n&&(tn.get("rooms",[])||[]).includes(n);function Ef(n){n=String(n||"").trim().slice(0,20),n&&(tn.set("name",n),Et.update(kt("users/"+Tt),{n,c:tn.get("code")}),ii(),Kn())}async function E_(){let n=tn.get("code"),t=`Focus with me in Focus Forest: tap Friends and add my code ${n}`;try{if(navigator.share){await navigator.share({text:t});return}}catch{return}try{await navigator.clipboard.writeText(n),Ot.toast("Code copied")}catch{Ot.toast("Your code: "+n,3e3)}}async function Tf(n){let t=String(n||"").toUpperCase().replace(/[^0-9A-Z]/g,"");if(t.length!==6){Ot.toast("A code has 6 letters and digits");return}if(t===tn.get("code")){Ot.toast("That is your own code");return}let e=await Et.get(kt("codes/"+t)).catch(()=>null),i=e&&e.val();if(!i){Ot.toast("No one has that code");return}if(me.friends[i]){Ot.toast("You are friends already");return}if(me.requests[i]){await If(i);return}let s=(await Et.get(kt("users/"+i)).catch(()=>null))?.val()||{};await Et.set(kt(`friends/${Tt}/${i}`),{n:s.n||"Friend",t:He()}),await Et.set(kt(`requests/${i}/${Tt}`),{n:_n(),t:He()}),Te("coAdd")&&(Te("coAdd").value=""),Ot.toast(`Asked ${s.n||"them"} to be friends`,2200)}async function If(n){let t=me.requests[n]||{};await Et.update(kt("/"),{[`friends/${Tt}/${n}`]:{n:t.n||"Friend",t:He()},[`friends/${n}/${Tt}`]:{n:_n(),t:He()},[`requests/${Tt}/${n}`]:null}),Ot.toast(`You and ${t.n||"your friend"} are friends now`,2200)}async function T_(n){await Et.update(kt("/"),{[`friends/${Tt}/${n}`]:null,[`friends/${n}/${Tt}`]:null}).catch(()=>Et.remove(kt(`friends/${Tt}/${n}`))),Kn()}function A_(n){Qe={mode:"invite",to:n,who:me.status[n]?.n||me.friends[n]?.n||"your friend",lim:Ot.limit()},Ot.openFocusSheet(Qe)}async function C_(n){let t=me.status[n]?.n||me.friends[n]?.n||"your friend";await Et.set(kt(`asks/${n}/${Tt}`),{n:_n(),t:He()}),Ot.closeSheets(),Ot.toast(`Asked ${t} to let you join`,2400)}function So(){if(document.hidden||!Et||(ar&&!(me.invites[ar.f]||me.asks[ar.f])&&xh(),ar))return;let n=wn(),t=a=>n-(a.t||0)<20*6e4,e=Object.entries(me.asks).find(([,a])=>t(a));if(e&&Ot.isFocusing()&&!(Me&&Me.st==="wait")){let[a,o]=e;return Af(a,`${o.n} wants to focus with you`,"",()=>R_(a,o),()=>Et.remove(kt(`asks/${Tt}/${a}`)))}e&&!Ot.isFocusing()&&Et.remove(kt(`asks/${Tt}/${e[0]}`)).catch(()=>{});let i=Object.entries(me.invites).find(([,a])=>t(a));if(!i||Ot.isFocusing()||Qe)return;let[s,r]=i;if(r.type==="accepted"){Et.remove(kt(`invites/${Tt}/${s}`)).catch(()=>{}),Ot.toast(`${r.n} said yes: pick your tree`,2600),wh(r.room,r.n);return}Af(s,`${r.n} invites you to focus together`,`${r.min} min \xB7 ${Rf(r.lim)}`,()=>{Et.remove(kt(`invites/${Tt}/${s}`)).catch(()=>{}),L_(r.room,r.n)},()=>{Et.remove(kt(`invites/${Tt}/${s}`)).catch(()=>{}),Et.update(kt(`rooms/${r.room}/m/${Tt}`),{n:_n(),s:"declined",t:He()}).catch(()=>{})})}function Af(n,t,e,i,s){ar={f:n};let r=Te("coBanner");Te("coBanL1").textContent=t,Te("coBanL2").textContent=e,Te("coBanL2").style.display=e?"":"none",Te("coBanYes").onclick=()=>{xh(),i()},Te("coBanNo").onclick=()=>{xh(),s()},r.classList.add("on")}function xh(){ar=null,Te("coBanner").classList.remove("on"),setTimeout(So,400)}async function R_(n,t){if(Et.remove(kt(`asks/${Tt}/${n}`)).catch(()=>{}),!vs()){let e=Ot.plan();if(!e)return;let i=Et.push(kt("rooms")).key,s=oe.offset,r=(e.t0??Date.now())+s,a=(e.t1??Date.now()+6e4)+s;await Et.set(kt("rooms/"+i),{host:Tt,min:e.min,lim:e.strict||Ot.limit(),st:"run",startAt:r,endAt:a,created:He(),m:{[Tt]:{n:_n(),s:"focus",t:He(),j:r,k:e.kind,sp:Ot.mainSp()??-1,aw:0,ax:0}}}),qr(i,!0),Ot.setCo({room:i,startAt:r,endAt:a}),ii()}await Et.set(kt(`invites/${n}/${Tt}`),{type:"accepted",room:Ne,min:Me?.min||0,lim:Me?.lim||60,n:_n(),t:He()}),Ot.toast(`${t.n} is picking a tree`,2200)}async function L_(n,t){let e=(await Et.get(kt("rooms/"+n)).catch(()=>null))?.val();if(!e||e.st==="cancel"){Ot.toast("That invite was cancelled",2e3);return}if(e.st==="run")return wh(n,t);Qe={mode:"join",room:n,min:e.min,lim:e.lim,who:t||e.m?.[e.host]?.n||"your friend"},Ot.openFocusSheet(Qe)}async function wh(n,t){let e=n&&(await Et.get(kt("rooms/"+n)).catch(()=>null))?.val();if(!e||e.st!=="run"||e.endAt-wn()<9e4){Ot.toast("That focus has ended",2e3);return}Qe={mode:"late",room:n,min:Math.max(1,Math.floor((e.endAt-wn())/6e4)),endAt:e.endAt,lim:e.lim,who:t||e.m?.[e.host]?.n||"your friend"},Ot.openFocusSheet(Qe)}function To(){Qe&&!Ne&&(Qe=null)}async function bh(n){let t=Qe;if(!t)return;Qe=null,$n={aw:0,ax:0};let e={n:_n()||"Friend",s:"ready",t:He(),k:n.kind,j:0,aw:0,ax:0};if(n.strict=t.lim,t.mode==="invite"){let i=Et.push(kt("rooms")).key;await Et.set(kt("rooms/"+i),{host:Tt,min:n.min,lim:t.lim,st:"wait",created:He(),m:{[Tt]:e}}),await Et.set(kt(`invites/${t.to}/${Tt}`),{type:"invite",room:i,min:n.min,lim:t.lim,n:_n(),t:He()}),n.co={room:i,startAt:null,endAt:null,to:t.to},qr(i,!1)}else if(t.mode==="join")await Et.set(kt(`rooms/${t.room}/m/${Tt}`),e),n.co={room:t.room,startAt:null,endAt:null},qr(t.room,!1);else{let i=wn();await Et.set(kt(`rooms/${t.room}/m/${Tt}`),{...e,s:"focus",j:i}),n.co={room:t.room,startAt:i,endAt:t.endAt},qr(t.room,!0)}if(!Ot.start(n)){Nf();return}ii(),Eh()}function qr(n,t){or&&or(),Ne=n,Xr=!0,Me=null;let e=tn.get("rooms",[])||[];e.includes(n)||tn.set("rooms",[...e,n].slice(-20)),t&&Et.onDisconnect(kt(`rooms/${n}/m/${Tt}/s`)).set("lost"),or=Et.onValue(kt("rooms/"+n),i=>P_(i.val())),Mo||(Mo=setInterval(Eh,1e3))}async function Df(){if(!Me||Me.st!=="wait")return;let n=wn()+1500;await Et.update(kt("rooms/"+Ne),{st:"run",startAt:n,endAt:n+Me.min*6e4})}function P_(n){let t=Me;if(Me=n,!t&&n&&n.st==="run"&&ii(),!n||n.st==="cancel"){n&&n.host!==Tt&&Ot.toast("The focus together was cancelled",2400),Ot.isFocusing()&&Ot.plan()?.co?.startAt==null&&Ot.abandon(),Ao();return}let e=Object.entries(n.m||{}).filter(([i])=>i!==Tt);if(n.st==="wait"){let i=e.filter(([,s])=>s.s==="ready");n.host===Tt&&i.length&&e.every(([,s])=>s.s==="ready"||s.s==="declined")&&Df()}else if(n.st==="run"){let i=Ot.plan();if(i&&i.co&&i.co.startAt==null){Et.update(kt(`rooms/${Ne}/m/${Tt}`),{s:"focus",t:He(),j:n.startAt}).catch(()=>{}),Et.onDisconnect(kt(`rooms/${Ne}/m/${Tt}/s`)).set("lost"),i.co.to&&Et.remove(kt(`invites/${i.co.to}/${Tt}`)).catch(()=>{}),Ot.setCo({room:Ne,startAt:n.startAt,endAt:n.endAt});let s=n.startAt-wn();s>300?setTimeout(()=>Ot.toast("Go",900),s):Ot.toast("Together now",1400),ii()}if(t)for(let[s,r]of e){let a=t.m?.[s];a&&a.s!==r.s&&(r.s==="withered"||r.s==="gave")&&Ot.toast(r.s==="withered"?`${r.n}'s plant withered: they left the focus`:`${r.n} gave up and left the focus`,3e3),a&&a.s!==r.s&&r.s==="focus"&&(a.s==="withered"||a.s==="gave")&&Ot.toast(`${r.n} joined again`,2400),!a&&r.s==="focus"&&s!==Tt&&Ot.toast(`${r.n} joined you`,2400)}}Eh()}async function Nf(){let n=Ne,t=Me,e=Ot.plan();n&&(t&&t.host===Tt&&t.st==="wait"?(await Et.update(kt("rooms/"+n),{st:"cancel"}).catch(()=>{}),e?.co?.to&&Et.remove(kt(`invites/${e.co.to}/${Tt}`)).catch(()=>{})):await Et.remove(kt(`rooms/${n}/m/${Tt}`)).catch(()=>{}),Ao())}function Ao(){or&&or(),or=null,Ne&&Et&&Et.onDisconnect(kt(`rooms/${Ne}/m/${Tt}/s`)).cancel().catch(()=>{}),Ne=null,Me=null,Xr=!1,clearInterval(Mo),Mo=null,lr=0,tn.set("hid",0),Te("coCards").innerHTML="",Te("coCards").dataset.h="",Te("darkCo").textContent="",ii()}async function I_(n){let t=await Et.get(kt(`rooms/${n.co.room}/m/${Tt}`)).catch(()=>null),e=t&&t.val();!e||e.s==="withered"||e.s==="gave"||($n={aw:e.aw||0,ax:e.ax||0},qr(n.co.room,n.co.startAt!=null),n.co.startAt!=null&&(!tn.get("hid",0)&&(e.s==="away"||e.s==="lost")&&tn.set("hid",Math.min(Date.now(),(e.as||e.t||wn())-oe.offset)),Lf()),ii())}function Mh(n,t){if(!Et){mh()&&Eo().catch(()=>{});return}n.co&&Ne===n.co.room&&Et.update(kt(`rooms/${Ne}/m/${Tt}`),{sp:t??-1,k:n.kind}).catch(()=>{}),ii()}function Sh(n){Et&&vs()&&Et.update(kt(`rooms/${Ne}/m/${Tt}`),{sp:n}).catch(()=>{})}function D_(n,t){let e=wn();return n.s==="done"?{k:"done",txt:"Done \u2713"}:n.s==="gave"?{k:"gone",txt:"Gave up"}:n.s==="withered"?{k:"gone",txt:"Plant withered"}:n.s==="declined"?{k:"gone",txt:"Not this time"}:n.s==="ready"?{k:"on",txt:"Ready"}:n.s==="away"?{k:"away",txt:`! Left the app ${Hr(e-(n.as||n.t||e))} / ${Hr(t*1e3)}`}:n.s==="lost"||n.s==="focus"&&e-(n.t||0)>y_?{k:"lost",txt:`! No signal for ${Hr(e-(n.t||e))}`}:{k:"focus",txt:"Focusing"}}function Eh(){let n=Te("coCards");if(!Me||!Xr){n.dataset.h&&(n.innerHTML="",n.dataset.h="");return}let t=wn(),e=Me.lim||60,i="",s=[],r=Me.st==="wait";for(let[o,l]of Object.entries(Me.m||{})){if(o===Tt||Me.st==="run"&&(l.s==="withered"||l.s==="gave"||l.s==="declined"))continue;let c=D_(l,e),h=Math.max(Me.startAt||t,l.j||0),u=Me.endAt||t+1,f=r?0:Math.max(0,Math.min(1,(t-h)/Math.max(1,u-h))),d=l.sp!=null&&l.sp>=0?Ot.thumb(l.k===1,l.sp):"";i+=`<div class="cocard ${c.k}"><div class="cothumb">${d?`<img src="${d}" style="transform:scale(${(.35+.65*f).toFixed(3)})">`:""}</div><div class="coinfo"><b>${gs(l.n)}</b><span>${gs(c.txt)}</span><div class="cobar"><i style="width:${(f*100).toFixed(1)}%"></i></div></div></div>`,(c.k==="away"||c.k==="lost")&&s.push(`${l.n}: ${c.txt}`)}if(r){let o=Me.host===Tt,l=!Object.entries(Me.m||{}).some(([h,u])=>h!==Tt&&u.s!=="declined"),c=Object.entries(Me.m||{}).some(([h,u])=>h!==Tt&&u.s==="declined");i+=`<div class="cowait"><span>${o?c&&l?"They said not this time.":"The time starts when your friend has picked a tree.":"The time starts in a moment\u2026"}</span>`+(o?'<button class="hit sm" id="coAlone">Start alone</button>':"")+"</div>"}if(n.dataset.h!==i){n.innerHTML=i,n.dataset.h=i;let o=Te("coAlone");o&&(o.onclick=N_)}let a=s.join("  \xB7  ");Te("darkCo").textContent!==a&&(Te("darkCo").textContent=a)}async function N_(){let n=Ot.plan();n?.co?.to&&Et.remove(kt(`invites/${n.co.to}/${Tt}`)).catch(()=>{}),await Df()}function F_(){if(!Ne||!Xr)return"";let n=Object.entries(Me?.m||{}).filter(([i])=>i!==Tt);Et.update(kt(`rooms/${Ne}/m/${Tt}`),{s:"done",t:He(),aw:$n.aw,ax:$n.ax}).catch(()=>{});let t=n.filter(([,i])=>i.s!=="declined").map(([,i])=>i.s==="gave"?`${i.n} gave up`:i.s==="withered"?`${i.n}'s plant withered`:i.ax?`${i.n} left the app ${i.ax}\xD7 (${Hr(i.aw)} in all)`:`${i.n} stayed all the way \u2713`),e=$n.ax?` You left ${$n.ax}\xD7 (${Hr($n.aw)}).`:"";return setTimeout(Ao,3e3),t.length?` Together: ${t.join(", ")}.${e}`:""}function Ff(n="gave"){if(Ne){if(Me&&Me.st==="wait"&&Me.host===Tt){Nf();return}Et.update(kt(`rooms/${Ne}/m/${Tt}`),{s:n==="withered"?"withered":"gave",t:He()}).catch(()=>{}),Ao()}}var U_=()=>Ff("gave"),k_={get st(){return me},get room(){return Me},get me(){return Tt},connect:Eo};var et=n=>document.getElementById(n),fn=et("stage"),$i=et("gl"),mt={get(n,t){try{let e=localStorage.getItem("ff."+n);return e==null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("ff."+n,JSON.stringify(t))}catch{}}},q={page:"forest",orient:{forest:mt.get("orient.forest","landscape"),focus:mt.get("orient.focus","portrait")},side:mt.get("side","auto"),lastSide:mt.get("lastSide","left"),px:mt.get("pxv",0)>=2?mt.get("px",1):1,sleep:mt.get("sleep","black"),showFps:mt.get("fps",!1),focusMin:mt.get("focusMin",25),totalMs:mt.get("totalMs",0),light:mt.get("light","pixel"),clock:mt.get("clock","live")},Hf=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,z_=/Android/i.test(navigator.userAgent),Ch=2;if(mt.get("v",0)<Ch){for(let n of["world","planted","plants","totalMs","focus"])try{localStorage.removeItem("ff."+n)}catch{}mt.set("v",Ch)}q.totalMs=mt.get("totalMs",0);q.sessions=mt.get("sessions",[]);q.showcase=!1;var st,Ht;function qf(n){document.body.innerHTML='<p style="color:#fff;padding:40px;font:16px sans-serif">'+n+"</p>"}try{Ht=await Qu("ffcore.wasm?v=1796476818")}catch(n){throw qf("Could not load the world generator: "+n.message),n}var O_=[[7,7,2,4660+7*7+7*131]];function B_(){let n=[[7,7,2],[8,7,3],[7,8,1],[6,7,0],[7,6,6],[8,8,7],[6,8,4],[8,6,5],[6,6,0]],t=[];Ht.reset();for(let[e,i,s]of n)for(let r=0;r<8;r++){let a=(s+r)%8;if(!(t.some(o=>o[2]===a)&&r<7&&t.length<8)&&Ht.fits(e,i,a)){let o=4660+e*7+i*131;Ht.add(e,i,a,o),t.push([e,i,a,o]);break}}return t}function Po(n){Ht.reset();for(let[t,e,i,s]of n)Ht.fits(t,e,i)&&Ht.add(t,e,i,s);Ht.bake()}q.world=mt.get("world",null);q.world||(q.world=O_,mt.set("world",q.world));q.plants=mt.get("plants",[]);var Xf=32,Ki=new Map,kh=n=>!!(n.f&Xf),V_=(n,t)=>Ht.tiles().findIndex(e=>e.gx===n&&e.gz===t);function Oo(){Ht.plantsWipe(),Ki.clear();let n=new Map(Ht.tiles().map(t=>[t.gx+","+t.gz,t.i]));for(let t of q.plants){let e=n.get(t.g[0]+","+t.g[1]);if(e==null)continue;let i=Ht.plantAdd({tile:e,area:t.a,pos:t.p,flags:t.f,sp:t.sp,minutes:t.m,seed:t.s,planted:Math.floor((t.t||0)/1e3)});i>=0&&t.w!=null&&t.w<1&&Ki.set(i,t.w)}}function zh(){let n=Ht.tiles(),t=new Map(q.plants.map(e=>[e.g+":"+e.a+":"+e.p+":"+(e.f&2),e.t]));q.plants=Ht.plants().filter(e=>e.grow>=255).map(e=>{let i=n[e.tile],s={g:[i.gx,i.gz],a:e.area,p:e.pos,f:e.flags&127,sp:e.sp,m:e.minutes,s:e.seed};return Ki.has(e.id)&&(s.w=Math.round(Ki.get(e.id)*1e3)/1e3),s.t=t.get(s.g+":"+s.a+":"+s.p+":"+(s.f&2))||Date.now(),s}),mt.set("plants",q.plants)}Po(q.world);try{st=new po($i,Ht),st.setStyle(mt.get("style",6))}catch(n){throw qf("WebGL is not available: "+n.message),n}st.setWorld();st.grown=Ki;Oo();st.syncGarden(Ht.plants());st.setLightStyle(q.light==="soft");function W_(){let n=new Date;return q.clock==="live"?n.getHours()+n.getMinutes()/60+n.getSeconds()/3600:sf(q.clock)}function Oh(){let n=W_();st.hours=n,st.setSky(nf(n))}Oh();function Bh(n){if(q.showcase=n,n){let t=B_();Po(t)}else Po(q.world);st.resetPlants(),Zr.clear(),st.setWorld(),n?(Ht.plantsClear(),st.plantDemo()):(Oo(),st.syncGarden(Ht.plants())),ea()}function Io(){let n=new Map,t=new Map;for(let e of q.plants){if(kh(e))continue;let i=e.f&1?t:n;i.set(e.sp,(i.get(e.sp)||0)+1)}return{t:n,f:t}}function hr(){return q.showcase?200:q.plants.reduce((n,t)=>n+(kh(t)?0:t.f&1?.5:1),0)}function ea(){if(st.life.setHabitat(hr()),q.showcase){et("tileStats").textContent=`Showcase \xB7 ${st.treeCount()} plants (not your forest)`;return}let n=0,t=0,e=0,i=0;for(let r of q.plants)kh(r)?i++:r.f&1?e++:st.species[r.sp].shrub?t++:n++;let s=(r,a)=>`${r} ${a}${r===1?"":"s"}`;et("tileStats").textContent=[s(n,"tree"),t&&s(t,"shrub"),e&&s(e,"flower patch").replace("patchs","patches"),i&&`${i} withered`,`${(q.totalMs/36e5).toFixed(1)} h focused`].filter(Boolean).join(" \xB7 ")}ea();var pn={w:0,h:0,angle:0},ur=0,Uf=0,Do=!1,Yf=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Vh=navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches;function Bo(){let n=innerWidth,t=innerHeight;if(Yf&&Vh&&screen.width&&screen.height){let e=Math.min(screen.width,screen.height),i=Math.max(screen.width,screen.height);n<=t?(n=e,t=i):(n=i,t=e)}return[n,t]}function $f(){let n=getComputedStyle(et("probe")),t={t:parseFloat(n.paddingTop)||0,r:parseFloat(n.paddingRight)||0,b:parseFloat(n.paddingBottom)||0,l:parseFloat(n.paddingLeft)||0},[e,i]=Bo();return Yf&&Vh&&Math.max(e,i)>=812&&t.t+t.b+t.l+t.r===0&&(i>=e?(t.t=62,t.b=34):(t.l=62,t.r=62,t.b=21)),t}function Kf(){return!Do||Math.abs(ur)<4?null:(z_?-ur:ur)>0?"left":"right"}function G_(){return q.side!=="auto"?q.side:Kf()||q.lastSide}function H_(n,t){let[e,i]=Bo();if(!Hf){let o=2.174129353233831,l=40,c,h;return n==="portrait"?(h=Math.min(i-l,(e-l)*o),c=h/o):(c=Math.min(e-l,(i-l)*o),h=c/o),{w:Math.round(c),h:Math.round(h),angle:0,desk:!0}}let s=i>=e;return s===(n==="portrait")?{w:e,h:i,angle:0}:{w:i,h:e,angle:s&&t==="left"?90:-90}}function q_(n,t){let[e,i]=Bo(),s=pn;fn.classList.toggle("desk",!!n.desk),fn.style.width=n.w+"px",fn.style.height=n.h+"px",fn.style.left=(e-n.w)/2+"px",fn.style.top=(i-n.h)/2+"px",fn.classList.toggle("port",n.h>=n.w),fn.classList.toggle("land",n.w>n.h);let r=n.desk?{t:14,r:0,b:6,l:0}:$f(),a=r;n.angle===90?a={t:r.r,r:r.b,b:r.l,l:r.t}:n.angle===-90&&(a={t:r.l,r:r.t,b:r.r,l:r.b});for(let c of["t","r","b","l"])fn.style.setProperty("--sa-"+c,a[c]+"px");let o=`rotate(${n.angle}deg)`;if(t&&s.w&&(s.angle!==n.angle||s.w!==n.w)){let c=s.angle,h=Math.abs(c)===90,u=h?n.h:n.w,f=h?n.w:n.h,d=Math.min(e/u,i/f,1);fn.classList.remove("anim"),fn.style.transform=`rotate(${c}deg) scale(${d})`,fn.getBoundingClientRect(),fn.classList.add("anim"),fn.style.transform=o}else fn.classList.remove("anim"),fn.style.transform=o;let l=et("dark");l.style.width=e+"px",l.style.height=i+"px",pn=n,st.resize(n.w,n.h,q.px),st.minDist=q.page==="focus"?1.5:2}function Zn(n){let t=q.orient[q.page],e=t==="landscape"?G_():q.lastSide;t==="landscape"&&(q.lastSide=e,mt.set("lastSide",e)),q_(H_(t,e),n)}addEventListener("resize",()=>Zn(!1));addEventListener("orientationchange",()=>setTimeout(()=>Zn(!1),300));window.visualViewport?.addEventListener("resize",()=>Zn(!1));for(let n of[250,800,2e3])setTimeout(()=>Zn(!1),n);document.querySelectorAll("[data-rot]").forEach(n=>{n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 4-5M21 15a9 9 0 0 1-4 5"/><path d="M3 4v5h5M21 20v-5h-5" /></svg>',n.addEventListener("click",()=>{let t=n.dataset.rot;q.orient[t]=q.orient[t]==="portrait"?"landscape":"portrait",mt.set("orient."+t,q.orient[t]),Zn(!0)})});var cr=0;function X_(n){if(q.side!=="auto"||q.orient[q.page]!=="landscape"||pn.angle===0){cr=0;return}let t=Kf(),e=pn.angle===90?"left":"right";t&&t!==e?cr?n-cr>600&&(cr=0,Zn(!0)):cr=n:cr=0}async function Zf(){try{return typeof DeviceMotionEvent<"u"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(addEventListener("devicemotion",n=>{let t=n.accelerationIncludingGravity;!t||t.x==null||(ur=ur*.7+t.x*.3,Uf=Uf*.7+t.y*.3,Do=!0)}),!0)}catch{return!1}}var kf=!1;addEventListener("pointerup",()=>{!kf&&Hf&&(kf=!0,Zf().then(dn))},{once:!1});var mn=new Map,Ye=null;function $r(n,t){let e=pn.angle*Math.PI/180,i=Math.cos(e),s=Math.sin(e);return[n*i+t*s,-n*s+t*i]}function Wh(){let n=0,t=0;for(let e of mn.values())n+=e.x,t+=e.y;return[n/mn.size,t/mn.size]}function Jf(){let n=[...mn.values()];return Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y)}$i.addEventListener("pointerdown",n=>{$i.setPointerCapture(n.pointerId),mn.set(n.pointerId,{x:n.clientX,y:n.clientY}),mn.size===1&&(Ye={start:performance.now(),moved:0,sx:n.clientX,sy:n.clientY}),mn.size===2&&(Ye.moved=99,Ye.c=Wh(),Ye.span=Jf())});$i.addEventListener("pointermove",n=>{let t=mn.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,!!Ye){if(Ye.moved=Math.max(Ye.moved,Math.hypot(n.clientX-Ye.sx,n.clientY-Ye.sy)),mn.size===1)if(n.pointerType==="mouse"&&(n.buttons&2||n.shiftKey)){let[s,r]=$r(e,i);st.turn(s,r)}else if(q.page==="forest"){let[s,r]=$r(e,i);st.pan(s,r,pn.h),Rh()}else{let[s,r]=$r(e,i);st.turn(s,r*.5)}else if(mn.size===2){let s=Wh(),r=Jf(),[a,o]=$r(s[0]-Ye.c[0],s[1]-Ye.c[1]);st.turn(a,o),r>10&&Ye.span>10&&st.zoom(Ye.span/r),Ye.c=s,Ye.span=r,Rh()}}});function jf(n){mn.has(n.pointerId)&&(mn.delete(n.pointerId),mn.size===1&&Ye&&(Ye.c=Wh()),mn.size===0&&Ye&&(Ye.moved<8&&performance.now()-Ye.start<350&&$_(),Ye=null))}$i.addEventListener("pointerup",jf);$i.addEventListener("pointercancel",jf);$i.addEventListener("contextmenu",n=>n.preventDefault());$i.addEventListener("wheel",n=>{n.preventDefault(),st.zoom(Math.exp(n.deltaY*.0012))},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("dblclick",n=>n.preventDefault());var Y_=setTimeout(Rh,8e3);function Rh(){let n=et("hint");n&&(n.style.opacity=0),clearTimeout(Y_)}var Lh=!1;et("bView").onclick=()=>{Lh=!0,et("forest").classList.add("hide-ui"),Pn("Tap anywhere to show buttons",1600)};function $_(){Lh&&(Lh=!1,et("forest").classList.remove("hide-ui"))}document.querySelectorAll("[data-soon]").forEach(n=>n.onclick=()=>Pn(n.dataset.soon+" comes in a later version"));var zf;function Pn(n,t=1400){let e=et("toast");e.textContent=n,e.classList.add("on"),clearTimeout(zf),zf=setTimeout(()=>e.classList.remove("on"),t)}function si(n){Jn(),et(n).classList.add("on"),et("scrim").classList.add("on")}function Jn(){document.querySelectorAll(".sheet.on").forEach(n=>n.classList.remove("on")),et("scrim").classList.remove("on")}et("scrim").addEventListener("click",()=>{et("sFocus").classList.contains("on")&&To()});et("scrim").onclick=()=>{et("sDone").classList.contains("on")||Jn()};function kn(n,t,e,i){n.innerHTML="";for(let[s,r]of t){let a=document.createElement("button");a.className="hit"+(s===e?" sel":""),a.textContent=r,a.onclick=()=>{i(s)},n.appendChild(a)}}function dn(){kn(et("segSide"),[["auto","Auto"],["left","Left"],["right","Right"]],q.side,u=>{q.side=u,mt.set("side",u),u!=="auto"&&(q.lastSide=u),Zn(!0),dn()}),kn(et("segPx"),[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],q.px,u=>{q.px=u,mt.set("px",u),mt.set("pxv",2),st.resize(pn.w,pn.h,q.px),dn()}),kn(et("segSleep"),[["black","Black"],["dim","Dim"]],q.sleep,u=>{q.sleep=u,mt.set("sleep",u),dn()}),kn(et("segLight"),[["pixel","Pixel"],["soft","Soft"]],q.light,u=>{q.light=u,mt.set("light",u),st.setLightStyle(u==="soft"),dn()}),kn(et("segClock"),[["live","Live"],["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]],q.clock,u=>{q.clock=u,mt.set("clock",u),Oh(),dn()}),kn(et("segWorld"),[[!1,"Mine"],[!0,"Showcase"]],q.showcase,u=>{$||(Bh(u),dn())});let n=hr(),t=Ur(n),e=Math.floor(n*2)/2;et("lifeNote").textContent=q.showcase?"The showcase has every kind of animal.":n<3?`Birds start to visit once 3 trees grow here (you have ${e}).`:nh?t<co.length?`${t?t+" deer live here":"Birds visit"}; the ${t?"next deer comes":"first deer comes"} at ${co[t]} trees (you have ${e}; a flower patch counts half).`:`${t} deer live in your forest.`:"Birds visit your forest.";let i=Go,s=mt.get("lastBackup",0);et("restoreAsk").style.display=i?"":"none",i&&(et("restoreText").textContent=`Replace your forest with this copy from ${String(i.saved||"").slice(0,10)}: ${i.plants.length} plants on ${i.world.length} tiles, ${((i.totalMs||0)/36e5).toFixed(1)} h focused?`),et("backupNote").textContent=s?`Last copy saved ${new Date(s).toLocaleDateString()}.`:"Your forest lives on this phone. Save a copy now and then (Files or iCloud Drive).";let r=be.level();kn(et("segLeave"),[["strict","Strict 20 s"],["standard","Standard 60 s"],["flexible","Flexible 3 min"],["custom","Custom"]],r,u=>{be.setLevel(u),dn()}),et("leaveCustom").style.display=r==="custom"?"":"none",et("leaveCustomV").textContent=Ln(be.custom()),et("leaveNote").textContent=`While you focus, the clock keeps going if you leave the app, but your plant only grows while the app is open. Away longer than ${Ln(be.userLimit())} at once and it withers. `+(be.pushReady()?`At ${Ln(be.userLimit()*.75)} a notification warns you.`:"A warning notification at 75% needs notifications on (coming with Friends).")+" A focus that has started keeps its limit.",kn(et("segFps"),[[!1,"Hide"],[!0,"Show"]],q.showFps,u=>{q.showFps=u,st.measure=u,mt.set("fps",u),et("fps").style.display=u?"block":"none",dn()}),et("bTilt").textContent=Do?"On":"Enable";let[a,o]=st.size||[0,0],l=$f(),[c,h]=Bo();et("menuInfo").textContent=`Test build \xB7 scene ${a}\xD7${o} px \xB7 pixel ${q.px} pt \xB7 ${Vh?"home screen":"browser"} \xB7 view ${c}\xD7${h} (inner ${innerWidth}\xD7${innerHeight}, screen ${screen.width}\xD7${screen.height}) \xB7 safe ${l.t}/${l.r}/${l.b}/${l.l}`+(Do?` \xB7 tilt x ${ur.toFixed(1)}`:"")}et("bTilt").onclick=()=>Zf().then(dn);et("bLeaveMinus").onclick=()=>{be.setCustom(be.custom()-Or),dn()};et("bLeavePlus").onclick=()=>{be.setCustom(be.custom()+Or),dn()};et("bMenu").onclick=()=>{dn(),si("sMenu")};et("bMenuClose").onclick=Jn;et("fps").style.display=q.showFps?"block":"none";st.measure=q.showFps;var K_=[1,5,10,15,20,25,30,40,50,60,90,120],Jr=[["Tropical","Temperate","Boreal"],["Tropical","Temperate","Alpine"]],Of=["Common","Uncommon","Rare"];q.grow=mt.get("grow","tree");q.clim=null;q.choice=mt.get("choice",{});var Ph=()=>q.grow==="flower"?1:0,Qf=(n,t)=>n?st.flowers.kinds[t].name:st.species[t].name;function td(){let n=st.areaAt(st.goal.tx,st.goal.tz);return n?n.t.biome:1}var Vo=()=>q.clim??td();function ed(){let n=Io(),t=Vo();if(q.grow==="flower")return st.flowers.kinds.filter(i=>i.biome===t&&n.f.has(i.f)).map(i=>i.f);let e=q.focusMin<20;return st.species.filter(i=>i.shrub===e&&i.biomes>>t&1&&n.t.has(i.sp)).map(i=>i.sp)}var No=()=>`${q.grow}:${Vo()}:${q.grow==="tree"&&q.focusMin<20?"s":"t"}`;function nd(){let n=q.choice[No()];return n!=null&&n>=0&&ed().includes(n)?n:-1}function Z_(n,t){let e=st.areaAt(st.goal.tx,st.goal.tz);if(e&&Ht.gardenRoom(e.tile,e.area,n,t))return{...e,here:!0};let i=[];for(let s of st.land.tiles)for(let r=0;r<100;r++){let a=s.gx*32+(r%10+.5)*3.2,o=s.gz*32+(Math.floor(r/10)+.5)*3.2;i.push([Math.hypot(a-st.goal.tx,o-st.goal.tz),s,r])}i.sort((s,r)=>s[0]-r[0]);for(let[,s,r]of i)if(Ht.gardenRoom(s.i,r,n,t))return{tile:s.i,area:r,t:s,here:!1};return null}function J_(n=q.focusMin,t=q.grow==="flower"){if(t){let i=Math.max(1,Math.ceil(n/30));return i>1?`${i} flower patches, one after another`:n<30?"A small flower patch":"A flower patch"}if(n<20)return"A shrub (20 min or more grows a tree)";let e=Math.floor(n/20)-1;return"A tree"+(e>0?` and ${e} shrub${e>1?"s":""} beside it`:"")+(n>=60?", grown big":"")}function Bf(n,t,e,i,s,r){let a=document.createElement("button");if(a.className="kind hit"+(t===s?" sel":""),i){let l=new Image;l.src=i,a.appendChild(l)}else{let l=document.createElement("i");l.textContent="?",a.appendChild(l)}let o=document.createElement("span");o.textContent=e,a.appendChild(o),a.onclick=()=>r(t),n.appendChild(a)}function _i(){let n=et("durs");n.innerHTML="";let t=Qe;if(et("coWith").style.display=t?"":"none",et("leaveText").style.display=t?"none":"",t){t.mode!=="invite"&&(q.focusMin=t.min),et("coWhoText").textContent=t.mode==="invite"?`Together with ${t.who}`:t.mode==="join"?`Together with ${t.who} \xB7 ${t.min} min`:`Joining ${t.who} \xB7 ${t.min} min left`;let o=[[20,"Strict 20 s"],[60,"Standard 60 s"],[180,"Flexible 3 min"]];o.some(l=>l[0]===t.lim)||o.push([t.lim,`Yours ${Ln(t.lim*1e3)}`]),kn(et("coLim"),t.mode==="invite"?o:[[t.lim,be.label(t.lim*1e3)+" (theirs)"]],t.lim,l=>{t.mode==="invite"&&(t.lim=l,_i())})}et("bStart").textContent=t?t.mode==="invite"?"Invite":"Join":"Start";for(let o of t&&t.mode!=="invite"?[t.min]:K_){let l=document.createElement("button");l.className="hit"+(o===q.focusMin?" sel":""),l.textContent=o,l.onclick=()=>{q.focusMin=o,Qe||mt.set("focusMin",o),_i()},n.appendChild(l)}kn(et("segGrow"),[["tree","Trees"],["flower","Flowers"]],q.grow,o=>{q.grow=o,mt.set("grow",o),_i()}),kn(et("segClim"),Jr[Ph()].map((o,l)=>[l,o]),Vo(),o=>{q.clim=o,_i()});let e=q.grow==="flower",i=ed(),s=nd(),r=et("kinds");r.innerHTML="",Bf(r,-1,"Random",null,s,o=>{q.choice[No()]=o,mt.set("choice",q.choice),_i()});for(let o of i)Bf(r,o,Qf(e,o),st.thumb(e?"flower":"tree",o),s,l=>{q.choice[No()]=l,mt.set("choice",q.choice),_i()});et("kindNote").textContent=i.length?s<0?"Random can find new kinds; longer focus makes rare ones likelier.":"":"Random finds new kinds. Kinds you have found can be picked here.";let a=Z_(Ph(),q.focusMin);q.spot=a,et("whatText").textContent=J_(),et("whereText").textContent=a?a.here?`Here, in ${a.t.name}`:`The nearest free ground, in ${a.t.name}`:"No room left for this: add land on the Map",et("bStart").disabled=!a,et("leaveText").textContent=`Away limit: ${be.label(be.userLimit())} (Menu). Your plant grows only while the app is open.`}et("bFocus").onclick=()=>{if(q.showcase){Pn("This is the showcase: switch to Mine in the Menu to plant",2400);return}To(),q.focusMin=mt.get("focusMin",25),q.clim=null,_i(),si("sFocus")};function j_(){q.showcase&&Bh(!1),q.clim=null,(!Qe||Qe.mode==="invite")&&(q.focusMin=mt.get("focusMin",25)),_i(),si("sFocus")}var $=null;function Ih(){return $&&!na()?Math.max(0,Math.min($.total,Date.now()-$.P.t0)):0}var na=()=>!!($&&$.co&&$.co.startAt==null);function ys(n=performance.now()){return $?Math.min($.total,$.P.fg+($.fgFrom!=null?n-$.fgFrom:0)):0}var Dh=null;async function Nh(){try{Dh=await navigator.wakeLock?.request("screen")}catch{}}et("bStart").onclick=()=>{let n=q.spot;if(!n)return;Jn();let t=Date.now(),e={g:[n.t.gx,n.t.gz],a:n.area,kind:Ph(),bio:Vo(),min:q.focusMin,seed:Math.random()*2147483647|0,main:nd(),t0:t,t1:t+q.focusMin*6e4,fg:0,away:null,strict:be.userLimit()/1e3};if(Qe){bh(e);return}Gh(e)};function fr(){!$||$.done||($.P.fg=ys(),$.fgFrom!=null&&($.fgFrom=performance.now()),$.P.away=be.cur?.away??null,$.P.seen=Date.now(),mt.set("focus",$.P))}function Gh(n){let t=V_(n.g[0],n.g[1]);if(t<0)return mt.set("focus",null),!1;if(n.t0==null&&(n.fg=n.acc||0,n.t0=Date.now()-n.fg,n.t1=n.t0+n.min*6e4,delete n.acc),n.strict==null&&(n.strict=be.userLimit()/1e3),n.co&&n.co.startAt!=null&&n.co.local==null){let s=wn()-Date.now();n.t0=n.co.startAt-s,n.t1=n.co.endAt-s,n.co.local=1}if(n.yaw==null){let s=st.areaCentre(t,n.a);n.yaw=st.bestYaw(s.x,s.z,n.kind?2.5:4)}if(!Ht.gardenStart(t,n.a,n.kind,n.bio,n.min,n.seed,n.yaw+Math.PI))return mt.set("focus",null),Pn("No room there any more"),!1;n.main>=0&&Ht.gardenSetMain(n.main),$={P:n,total:n.min*6e4,fgFrom:document.hidden?null:performance.now(),done:!1,saved:{...st.goal},lastSync:-1,co:n.co||null},$.co&&($.co.startAt==null?$.fgFrom=null:$.total=n.t1-n.t0),be.begin({limitMs:n.strict*1e3,what:n.kind===1?"flower":n.min<20?"shrub":"tree"}),Ht.gardenUpdate(n.fg/6e4),st.syncGarden(Ht.plants()),q.page="focus",et("forest").classList.remove("on"),et("focus").classList.add("on"),et("fOf").textContent=`of ${n.min} min`,et("fNote").textContent=id(),et("fRule").textContent=`${be.label(n.strict*1e3)} away limit`,sd(!0),st.occlude=!0,$.lamp=st.night>.35,st.showLamp($.lamp,$.view),Zn(!0),Nh();let e=na()?null:n.away??n.seen??null;e!=null&&Date.now()-e>1500?($.fgFrom=null,be.cur.away=e,document.hidden||rd()):fr(),ia();let i=Fh();return $.sp=i?i.sp:-1,Mh(n,$.sp),!0}function Q_(n){if(!$||$.done)return;let t=wn()-Date.now();$.P.co=$.co={...n,local:1},$.P.t0=n.startAt-t,$.P.t1=n.endAt-t,$.total=$.P.t1-$.P.t0,$.P.fg=0,$.fgFrom=document.hidden?null:performance.now(),be.cur&&(be.cur.limitMs=$.P.strict*1e3),et("fRule").textContent=`${be.label($.P.strict*1e3)} away limit`,document.hidden?qh():fr(),ia()}function Fh(){return Ht.plants().find(n=>n.flags&128&&!(n.flags&4))}function id(){let n=$.P.kind===1,t=n&&Hh()||Fh(),e=t?Qf(n,t.sp):n?"Flowers":"A tree";return n?`${e} coming up here`:`${e} growing here`}function sd(n){let t=Ht.gardenView();$.view=t;let e=st.goal,i=Hh(t);if(t.flower){let s=i?Ht.patchSize(i.sp,i.minutes,i.seed).r:.8,r=i?st.flowers.kinds[i.sp].height:.4;Object.assign(e,{tx:t.x,tz:t.z,dist:2.4+2.2*s+2*r,pitch:.72,lift:.3*r})}else{let s=2.6+1.8*t.h;Object.assign(e,{tx:t.x,tz:t.z,dist:s,pitch:.5,lift:.4*t.h})}n&&(e.yaw=$.P.yaw),st.clearing(t.x,t.z,t.flower?0:.25+.06*t.h)}function Hh(n=Ht.gardenView()){return Ht.plants().find(t=>t.flags&128&&Math.abs(t.x-n.x)<.02&&Math.abs(t.z-n.z)<.02)}var jr=null;function ia(){clearTimeout(jr),!(!$||$.done||document.hidden||na())&&(jr=setTimeout(()=>{$&&!$.done&&Date.now()>=$.P.t1?$h():ia()},Math.max(50,$.P.t1-Date.now()+30)))}document.addEventListener("visibilitychange",()=>{!$||$.done||(document.hidden?qh():rd())});addEventListener("pagehide",()=>{$&&!$.done&&qh()});function qh(){if($.fgFrom!=null&&($.P.fg=ys(),$.fgFrom=null),clearTimeout(jr),$.co&&$.co.startAt==null){fr();return}be.hidden(Date.now()),fr()}function rd(){if(na()){Nh();return}let n=be.shown(Date.now(),$.P.t1);if(n.state==="wither"){e2(n.awayMs);return}if(n.state==="ended"){$h();return}$.fgFrom=performance.now(),n.awayMs>2e3&&Pn(`Away ${Ln(n.awayMs)} \xB7 growth paused meanwhile`,2600),Nh(),fr(),ia()}function t2(n){let t=Ih(),e=Math.min(1,t/$.total),i=Math.floor(t/1e3),s=ys(n);et("fElapsed").textContent=`${String(Math.floor(i/60)).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`,et("fPct").textContent=Math.floor(e*100)+"%",et("fBar").style.width=(e*100).toFixed(1)+"%";let r=t-s;if(et("fGrow").textContent=r>1500?`growing ${Math.floor(s/6e4)}:${String(Math.floor(s/1e3)%60).padStart(2,"0")} \xB7 away ${Ln(r)}`:"",n-$.lastSync>200){$.lastSync=n;let a=$.view&&$.view.x+","+$.view.z;Ht.gardenUpdate(s/6e4),st.syncGarden(Ht.plants());let o=Ht.gardenView();if(o.x+","+o.z!==a){sd(!1),et("fNote").textContent=id(),$.lamp&&st.showLamp(!0,$.view);let l=Hh(o);l&&$.P.kind===1&&Sh(l.sp)}n-($.lastSave||0)>5e3&&($.lastSave=n,fr())}!$.done&&!na()&&Date.now()>=$.P.t1&&$h()}function Xh(n,t){Ht.gardenUpdate(n/6e4);let e=Ht.plants().filter(r=>r.flags&128),i=Math.floor(Date.now()/1e3);Ht.gardenAbandon();let s=[];for(let r of e){let a=Math.min(1,r.grow/254),o=!(r.flags&4)&&!(r.flags&1);if(a<.02&&!o&&!(t&&r===e[0]))continue;let l=Ht.plantAdd({tile:r.tile,area:r.area,pos:r.pos,flags:r.flags&127|(t?Xf:0),sp:r.sp,minutes:r.minutes,seed:r.seed,planted:i});l<0||(a<.999?Ki.set(l,Math.max(.02,a)):Ki.delete(l),s.push({...r,grow:255,flags:r.flags&127}))}return st.syncGarden(Ht.plants()),zh(),s}function Yh(){$.done=!0,clearTimeout(jr),$.fgFrom!=null&&($.P.fg=ys(),$.fgFrom=null),be.end(),vd(),mt.set("focus",null),st.occlude=!1,st.clearing(0,0,0)}function $h(){if(!$||$.done)return;let n=ys();Yh();let t=Io(),e=Ur(hr()),i=hr()>=3,s=Gf().have,r;n>=$.total-3e3?(Ht.gardenUpdate($.P.min+1),r=Ht.plants().filter(m=>m.flags&128),Ht.gardenFinish(Math.floor(Date.now()/1e3)),st.syncGarden(Ht.plants()),zh()):r=Xh(n,!1),q.totalMs+=n,mt.set("totalMs",q.totalMs);let a=r.find(m=>!(m.flags&4));q.sessions.push({t:Date.now(),m:$.P.min,g:Math.round(n/1e3),k:$.P.kind,sp:a?a.sp:-1,ok:1}),mt.set("sessions",q.sessions.slice(-2e3));let o=Zh?.finished?.()||"",l=Io(),c=[];for(let[m]of l.t)t.t.has(m)||c.push(st.species[m].name);for(let[m]of l.f)t.f.has(m)||c.push(st.flowers.kinds[m].name);Object.assign(st.goal,{dist:26,pitch:.85,lift:0}),v2();let h=n2($.P.kind===1,r),f=Ur(hr())>e?e?" Another deer has joined the herd.":" A deer has come to live in your forest.":!i&&hr()>=3?" Birds have started to visit.":"",d=$.total-n,g=Gf().have>s,v=d>3e3?` You were away ${Ln(d)} in all, so it grew for ${Ln(n)}.`:"";setTimeout(()=>{et("doneTitle").textContent=c.length?"A new kind!":"Planted",et("doneText").textContent=`${h} \xB7 ${$.P.min} min.`+v+(c.length?` ${c.join(", ")} ${c.length>1?"are":"is"} new in your album.`:" It now stands in your forest.")+f+(g?" You earned a token (Shop).":"")+o,si("sDone")},2600)}function e2(n){if(!$||$.done)return;let t=ys();Yh();let e=Xh(t,!0),i=e.find(a=>!(a.flags&4));q.sessions.push({t:Date.now(),m:$.P.min,g:Math.round(t/1e3),k:$.P.kind,sp:i?i.sp:-1,ok:0,dead:1}),mt.set("sessions",q.sessions.slice(-2e3)),Zh?.left?.("withered"),et("fNote").textContent=$.P.kind===1?"The flowers withered":"It withered";let s=$.P.kind===1,r=s?(e.length>1,"flowers"):i?st.species[i.sp].name:"tree";setTimeout(()=>{et("doneTitle").textContent=s?"The flowers withered":`The ${r} withered`,et("doneText").textContent=`You were away ${Ln(n)}; the limit is ${Ln($.P.strict*1e3)}. It stays in your forest as it was when it died. A token from the Shop can clear it (1 token per 5 h of focus).`,si("sDone")},900)}function n2(n,t){if(n){let s=[...new Set(t.map(r=>st.flowers.kinds[r.sp].name))];return t.length>1?`${t.length} flower patches (${s.join(", ")})`:`A patch of ${s[0]}`}let e=t.find(s=>!(s.flags&4)),i=t.length-1;return(e?st.species[e.sp].name:"A tree")+(i>0?` with ${i} shrub${i>1?"s":""}`:"")}et("bDone").onclick=()=>{Jn(),Kh()};function Kh(){$=null,Dh?.release?.(),Dh=null,q.page="forest",st.occlude=!1,st.showLamp(!1),st.clearing(0,0,0),et("focus").classList.remove("on"),et("forest").classList.add("on"),st.goal.lift=0,st.goal.dist<30&&(st.goal.dist=40,st.goal.pitch=.6),ea(),Zn(!0)}var Fo=null,ad=0,Qr=et("bGive");Qr.addEventListener("pointerdown",n=>{Qr.setPointerCapture(n.pointerId),ad=performance.now(),Fo=requestAnimationFrame(od)});function od(){let n=(performance.now()-ad)/2e3;if(et("giveFill").style.width=Math.min(100,n*100)+"%",n>=1){Wo(),i2();return}Fo=requestAnimationFrame(od)}function Wo(){cancelAnimationFrame(Fo),Fo=null,et("giveFill").style.width="0"}Qr.addEventListener("pointerup",Wo);Qr.addEventListener("pointercancel",Wo);Qr.addEventListener("pointerleave",Wo);function i2(){if(!$||$.done)return;let n=ys();Yh();let t=Xh(n,!0),e=t.find(i=>!(i.flags&4));q.sessions.push({t:Date.now(),m:$.P.min,g:Math.round(n/1e3),k:$.P.kind,sp:e?e.sp:-1,ok:0,gaveUp:1}),mt.set("sessions",q.sessions.slice(-2e3)),Zh?.gaveUp?.(),Pn($.P.kind===1?"You gave up: the flowers withered":"You gave up: the sapling withered",2600),Kh()}var Zh=Co,Vf=["Lowland","Low hills","Upland","Highland"];q.albumTab="tree";var Kr=[],Uo=0,s2="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function r2(n,t,e,i){Kr.push([n,t,e,i]),Uo||(Uo=requestAnimationFrame(ld))}function ld(){Uo=0;let n=performance.now();for(;Kr.length&&performance.now()-n<12;){let[t,e,i,s]=Kr.shift();t.isConnected&&(t.src=st.thumb(e,i,s))}Kr.length&&(Uo=requestAnimationFrame(ld))}function a2(n){if(n==="flower")return st.flowers.kinds.map(e=>({id:e.f,fl:!0,name:e.name,cn:e.cn,clim:[e.biome],rar:e.rarity})).sort((e,i)=>e.clim[0]-i.clim[0]||e.rar-i.rar);let t=n==="shrub";return st.species.filter(e=>e.shrub===t).map(e=>({id:e.sp,fl:!1,shrub:t,name:e.name,cn:e.cn,clim:[0,1,2].filter(i=>e.biomes>>i&1),rar:e.rarity})).sort((e,i)=>e.clim[0]-i.clim[0]||e.rar-i.rar||e.id-i.id)}function cd(){let n=Io(),t=st.species.length,e=st.flowers.kinds.length;et("albumCount").textContent=`${n.t.size+n.f.size} of ${t+e} found`,kn(et("segAlbum"),[["tree","Trees"],["shrub","Shrubs"],["flower","Flowers"]],q.albumTab,r=>{q.albumTab=r,cd()});let i=et("albumGrid");i.innerHTML="",Kr=[];let s=-1;for(let r of a2(q.albumTab)){if(r.clim[0]!==s){s=r.clim[0];let h=document.createElement("div");h.className="ghead",h.textContent=Jr[r.fl?1:0][s],i.appendChild(h)}let a=(r.fl?n.f:n.t).get(r.id)||0,o=document.createElement("button");o.className="cell hit"+(a?"":" unk");let l=new Image;l.alt="",l.src=s2,o.appendChild(l),r2(l,r.fl?"flower":"tree",r.id,!a);let c=document.createElement("span");if(c.textContent=a?r.name:"?",o.appendChild(c),a){let h=document.createElement("b");h.textContent=a,o.appendChild(h)}o.onclick=()=>o2(r,a),i.appendChild(o)}et("albumDetail").classList.remove("on")}function o2(n,t){let e=et("albumDetail");et("kImg").src=st.thumb(n.fl?"flower":"tree",n.id,!t),et("kName").textContent=t?n.name:"Not found yet",et("kCn").textContent=t?n.cn:"";let i=n.clim.map(s=>Jr[n.fl?1:0][s]).join(" \xB7 ");et("kInfo").textContent=t?`${Of[n.rar]||""} ${n.fl?"flower":n.shrub?"shrub":"tree"} \xB7 ${i}. You have grown ${t}${n.fl?t>1?" patches":" patch":""}.`:`${Of[n.rar]||""} \xB7 ${i}. Grow ${n.fl?"flowers":n.shrub?"shrubs (under 20 min)":"trees (20 min or more)"} with Random in this climate to find it${n.rar?"; longer focus makes it likelier":""}.`,et("kGrow").style.display=t&&!q.showcase?"":"none",et("kGrow").onclick=()=>{q.grow=n.fl?"flower":"tree";let s=td();q.clim=n.clim.includes(s)?s:n.clim[0],!n.fl&&n.shrub&&q.focusMin>=20&&(q.focusMin=15),!n.fl&&!n.shrub&&q.focusMin<20&&(q.focusMin=25),mt.set("focusMin",q.focusMin),mt.set("grow",q.grow),q.choice[No()]=n.id,mt.set("choice",q.choice),_i(),si("sFocus")},e.classList.add("on")}et("kBack").onclick=()=>et("albumDetail").classList.remove("on");et("bAlbum").onclick=()=>{cd(),si("sAlbum")};et("bAlbumClose").onclick=Jn;var Wf=[[3,2],[2,1],[1,1],[0,1],[3,2],[0,1],[3,2],[0,1]],bn=16,Mi=null,zn=!1,xs=-1,Zr=new Map;function l2(n){let t=n.gx+","+n.gz+":"+n.templ+":"+q.plants.length;if(Zr.has(t))return Zr.get(t);let e=32,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=s.createImageData(e,e),a=[[.36,.66,.24],[.4,.64,.28],[.31,.53,.36]][n.biome]||[.4,.64,.28];for(let o=0;o<e;o++)for(let l=0;l<e;l++){let c=n.gx*32+l+.5,h=n.gz*32+o+.5,u=st.groundY(c,h),f=st.surfaceY(c,h),d=st.at(c,h),g;if(f>u+.04){let m=Math.min(1,(f-u)/1.5);g=[.38-.2*m,.62-.22*m,.78-.12*m]}else{let m=Math.max(-1,Math.min(1,(st.groundY(c-1,h-1)-u)*.9)),p=d?Math.max(0,Math.min(1,(d.soil-.1)*2.5+(st.slope(c,h)-.7))):0;g=a.map((x,_)=>(x*(1-p)+[.55,.54,.5][_]*p)*(1+.05*(u-8)*.25)*(1-.28*m))}let v=(o*e+l)*4;r.data[v]=g[0]*255,r.data[v+1]=g[1]*255,r.data[v+2]=g[2]*255,r.data[v+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(20,52,24,.85)";for(let o of Ht.plants())o.tile===n.i&&!(o.flags&1)&&s.fillRect(Math.floor(o.x-n.gx*32),Math.floor(o.z-n.gz*32),1,1);s.fillStyle="rgba(236,140,190,.9)";for(let o of Ht.plants())o.tile===n.i&&o.flags&1&&s.fillRect(Math.floor(o.x-n.gx*32),Math.floor(o.z-n.gz*32),1,1);return Zr.set(t,i),i}var ko=(n,t)=>st.land.tiles.find(e=>e.gx===n&&e.gz===t);function hd(n,t){return n<0||t<0||n>=bn||t>=bn||ko(n,t)?!1:[[1,0],[-1,0],[0,1],[0,-1]].some(([e,i])=>ko(n+e,t+i))}var c2=(n,t)=>[0,1,2,3,4,5,6,7].filter(e=>Ht.fits(n,t,e));function h2(){return Math.floor(pn.w>pn.h?Math.min(pn.h-100,pn.w-330,460):Math.min(pn.w-68,460))}var bi={x0:0,z0:0,n:bn};function u2(){let n=st.land.tiles;if(!n.length)return{x0:0,z0:0,n:bn};let t=Math.min(...n.map(a=>a.gx))-2,e=Math.max(...n.map(a=>a.gx))+2,i=Math.min(...n.map(a=>a.gz))-2,s=Math.max(...n.map(a=>a.gz))+2,r=Math.min(bn,Math.max(7,e-t+1,s-i+1));return t=Math.max(0,Math.min(bn-r,Math.round((t+e+1-r)/2))),i=Math.max(0,Math.min(bn-r,Math.round((i+s+1-r)/2))),{x0:t,z0:i,n:r}}function ud(){bi=u2();let n=et("mapCv"),t=h2(),e=Math.min(3,devicePixelRatio||1),i=t/bi.n;n.style.width=n.style.height=t+"px",n.nextElementSibling.style.height=pn.w>pn.h?t+"px":"",n.width=n.height=Math.round(t*e);let s=n.getContext("2d");s.setTransform(e,0,0,e,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0d1412",s.fillRect(0,0,t,t),s.strokeStyle="rgba(255,255,255,.06)",s.lineWidth=1,s.translate(-bi.x0*i,-bi.z0*i);for(let o=1;o<bn;o++)s.beginPath(),s.moveTo(o*i,0),s.lineTo(o*i,bn*i),s.moveTo(0,o*i),s.lineTo(bn*i,o*i),s.stroke();for(let o of st.land.tiles)s.drawImage(l2(o),o.gx*i,o.gz*i,i,i);if(!q.showcase&&!zn){s.setLineDash([3,3]),s.strokeStyle="rgba(200,240,190,.45)",s.fillStyle="rgba(200,240,190,.7)",s.font=`${Math.round(i*.6)}px -apple-system,sans-serif`,s.textAlign="center",s.textBaseline="middle";for(let o=0;o<bn;o++)for(let l=0;l<bn;l++)hd(l,o)&&(s.strokeRect(l*i+2.5,o*i+2.5,i-5,i-5),s.fillText("+",l*i+i/2,o*i+i/2+1));s.setLineDash([])}let r=st.goal.tx/32*i,a=st.goal.tz/32*i;s.fillStyle="#fff",s.beginPath(),s.arc(r,a,Math.max(2.5,i*.12),0,7),s.fill(),Mi&&(s.strokeStyle="#ffe27a",s.lineWidth=2,s.strokeRect(Mi[0]*i+1,Mi[1]*i+1,i-2,i-2)),fd()}function fd(){let n=et("mapPanel");n.innerHTML="";let t=(l,c,h)=>{let u=document.createElement(l);return c&&(u.className=c),h!=null&&(u.textContent=h),n.appendChild(u),u};if(zn&&t("div","small big","Choose the land for your forest. You can add more land next to it later, on the Map."),!Mi){t("div","small big",q.showcase?"The showcase world. Tap a tile to go there.":"Tap a tile to go there, or a + to add land next to yours.");return}let[e,i]=Mi,s=ko(e,i);if(s&&!zn){t("h4","",s.name);let[l]=Wf[s.templ]||[0],c=Ht.plants().filter(f=>f.tile===s.i),h=c.filter(f=>!(f.flags&1)).length;t("div","small big",`${Vf[l]} \xB7 ${Jr[0][s.biome]} \xB7 ${h} trees and shrubs${c.length-h?`, ${c.length-h} flower patches`:""}`);let u=t("button","primary go hit","Go there");u.onclick=()=>{Jn(),Object.assign(st.goal,{tx:s.gx*32+16,tz:s.gz*32+16,dist:Math.max(st.goal.dist,34),lift:0})};return}let r=zn?[0,1,2,3,4,5,6,7]:c2(e,i);if(!r.length){t("div","small big","No style of land fits here (the neighbours are too high or too low).");return}r.includes(xs)||(xs=r.includes(2)?2:r[0]),t("h4","",zn?"Your first land":"New land here");let a=t("div","styles");for(let l of r){let[c,h]=Wf[l],u=document.createElement("button");u.className="hit"+(l===xs?" sel":""),u.innerHTML="<b></b><span></span>",u.children[0].textContent=Ht.templName(l),u.children[1].textContent=`${Vf[c]} \xB7 ${Jr[0][h]}`,u.onclick=()=>{xs=l,fd()},a.appendChild(u)}let o=t("button","primary go hit",zn?"Start here":"Add this land");o.onclick=()=>f2(e,i,xs)}function f2(n,t,e){let i=Math.random()*65535|0|1,s=zn;s?(q.world=[[n,t,e,i]],zn=!1,mt.set("firstDone",!0)):q.world.push([n,t,e,i]),mt.set("world",q.world),Jn(),d2(!s),Object.assign(st.goal,{tx:n*32+16,tz:t*32+16,dist:44,pitch:.6,lift:0}),Pn(`${Ht.templName(e)} added`,1800)}function d2(n){st.resetPlants(),Zr.clear(),Po(q.world),st.setWorld(n),Oo(),st.syncGarden(Ht.plants()),ea()}et("mapCv").addEventListener("pointerdown",n=>{let t=et("mapCv"),e=t.getBoundingClientRect(),i=t.offsetWidth,[s,r]=$r(n.clientX-(e.left+e.width/2),n.clientY-(e.top+e.height/2)),a=bi.x0+Math.floor((s+i/2)/i*bi.n),o=bi.z0+Math.floor((r+i/2)/i*bi.n);a<0||o<0||a>=bn||o>=bn||zn||(ko(a,o)||!q.showcase&&hd(a,o)?(Mi=[a,o],xs=-1):Mi=null,ud())});function dd(n=!1){if(zn=n,n)Mi=[q.world[0][0],q.world[0][1]];else{let t=st.areaAt(st.goal.tx,st.goal.tz);Mi=t?[t.t.gx,t.t.gz]:null}xs=n?q.world[0][2]:-1,et("mapTitle").textContent=n?"Welcome to Focus Forest":"Map",si("sMap"),ud()}et("bMap").onclick=()=>dd(!1);et("bMapClose").onclick=()=>{zn&&(zn=!1,mt.set("firstDone",!0)),Jn()};function pd(){return{app:"Focus Forest",v:Ch,saved:new Date().toISOString(),world:q.world,plants:q.plants,totalMs:q.totalMs,sessions:q.sessions,choice:q.choice,tokensSpent:mt.get("tokensSpent",0),shopLog:mt.get("shopLog",[])}}async function p2(){let n=`focus-forest-${new Date().toISOString().slice(0,10)}.json`,t=new Blob([JSON.stringify(pd())],{type:"application/json"});try{let i=new File([t],n,{type:"application/json"});if(navigator.canShare?.({files:[i]})){await navigator.share({files:[i]}),mt.set("lastBackup",Date.now()),Pn("Saved a copy");return}}catch(i){if(i.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=n,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3),mt.set("lastBackup",Date.now()),Pn("Saved a copy")}var Go=null;async function m2(n){let t=null;try{t=JSON.parse(await n.text())}catch{}if(!t||t.app!=="Focus Forest"||!Array.isArray(t.world)||!Array.isArray(t.plants)||!t.world.length){Pn("That is not a Focus Forest copy",2200);return}Go=t,dn()}function g2(){let n=Go;n&&(mt.set("before-restore",pd()),mt.set("world",n.world),mt.set("plants",n.plants),mt.set("totalMs",n.totalMs||0),mt.set("sessions",n.sessions||[]),mt.set("choice",n.choice||{}),mt.set("tokensSpent",n.tokensSpent||0),mt.set("shopLog",n.shopLog||[]),mt.set("focus",null),mt.set("firstDone",!0),location.reload())}et("bBackup").onclick=p2;et("bRestore").onclick=()=>et("fileIn").click();et("fileIn").onchange=n=>{let t=n.target.files[0];n.target.value="",t&&m2(t)};et("bRestoreYes").onclick=g2;et("bRestoreNo").onclick=()=>{Go=null,dn()};navigator.storage?.persist?.().catch(()=>{});var dr=!1,md=null;et("bDark").onclick=()=>{dr=!0,et("dark").classList.add("on"),q.sleep==="dim"&&gd()};function gd(){if(!dr)return;let n=et("dimText");n.textContent=Math.floor(Ih()/6e4)+" min",n.style.left=40+Math.random()*(innerWidth-140)+"px",n.style.top=innerHeight*.55+Math.random()*innerHeight*.3+"px",md=setTimeout(gd,6e4-Ih()%6e4+50)}function vd(){dr&&(dr=!1,clearTimeout(md),et("dark").classList.remove("on"),et("dimText").textContent="",Jh())}et("dark").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),vd()});var wi=null;addEventListener("pointerdown",()=>{if(wi)wi.state==="suspended"&&wi.resume();else try{wi=new(window.AudioContext||window.webkitAudioContext)}catch{}},{capture:!0});function v2(){if(!wi)return;let n=wi.currentTime;[[784,0],[988,.18],[1319,.36]].forEach(([t,e])=>{let i=wi.createOscillator(),s=wi.createGain();i.type="sine",i.frequency.value=t,s.gain.setValueAtTime(0,n+e),s.gain.linearRampToValueAtTime(.18,n+e+.02),s.gain.exponentialRampToValueAtTime(.001,n+e+1.2),i.connect(s).connect(wi.destination),i.start(n+e),i.stop(n+e+1.3)})}var ta=performance.now(),Th=0,Ah=ta;var Yr=0,Ro=0,Lo=0,zo=performance.now()+6e3;st.setLightQ(0);var x2=mt.get("guard",!0);function y2(n,t){if(!x2||n<zo||t>.09){Yr=0,Ro=0;return}if(Yr+=t,Ro++,Yr<2)return;let e=Ro/Yr;Yr=0,Ro=0,Lo=e<54?Lo+1:0,Lo>=2&&st.lightQ<3&&(st.setLightQ(st.lightQ+1),Lo=0,zo=n+3e3)}window.addEventListener("resize",()=>{zo=performance.now()+4e3});var Uh=!1;function Jh(){!Uh&&!dr&&!document.hidden&&(Uh=!0,ta=performance.now(),zo=ta+3e3,requestAnimationFrame(xd))}document.addEventListener("visibilitychange",Jh);function xd(n){if(dr||document.hidden){Uh=!1;return}requestAnimationFrame(xd);let t=Math.min(.1,(n-ta)/1e3);if(ta=n,$&&!$.done&&(t2(n),mn.size===0&&(st.goal.yaw+=t*.035)),X_(n),st.update(t,n/1e3),Th++,y2(n,t),n-Ah>500){Oh(),$&&!$.done&&!$.lamp&&st.night>.35&&($.lamp=!0,st.showLamp(!0,$.view));let e=Ht.tileAt(st.cam.tx,st.cam.tz),i=e>=0?st.land.tiles.find(r=>r.i===e):null,s=i?i.name:"";et("tileName").textContent!==s&&(et("tileName").textContent=s),q.showFps&&(et("fps").textContent=`${Math.round(Th*1e3/(n-Ah))} fps \xB7 frame ${(st.gpuMs||0).toFixed(1)} ms of 16.7 \xB7 light ${["full","-1","-2","-3"][st.lightQ]} \xB7 ${st.size[0]}\xD7${st.size[1]}`),Th=0,Ah=n}}Zn(!1);Jh();if("serviceWorker"in navigator&&(location.hostname.endsWith("github.io")||location.search.includes("sw"))){navigator.serviceWorker.register("sw.js").catch(()=>{});let n=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{n=t}),document.addEventListener("visibilitychange",()=>{n&&!document.hidden&&!$&&!document.querySelector(".sheet.on")&&location.reload()})}var yd=ff({S:q,store:mt,scene:st,core:Ht,$:et,openSheet:si,closeSheets:Jn,toast:Pn,restorePlants:Oo,savePlants:zh,refreshStats:ea,busy:()=>!!$&&!$.done}),Gf=()=>yd.tokens();if(!mt.get("firstDone",!1)&&!q.plants.length)setTimeout(()=>dd(!0),500);else{let n=mt.get("focus",null);n&&Gh(n)&&Pn("Your focus goes on",2200)}yh({store:mt,toast:Pn,openSheet:si,closeSheets:Jn,leave:be,isFocusing:()=>!!$&&!$.done,plan:()=>$?$.P:mt.get("focus",null),limit:()=>Math.round(be.userLimit()/1e3),mainSp:()=>$?$.sp:-1,thumb:(n,t)=>{try{return st.thumb(n?"flower":"tree",t)}catch{return""}},openFocusSheet:j_,start:n=>Gh(n),setCo:Q_,abandon:()=>{$&&!$.done&&($.done=!0,clearTimeout(jr),be.end(),Ht.gardenAbandon(),st.syncGarden(Ht.plants()),mt.set("focus",null),Kh())}});window.__co=Co;window.__ff={S:q,scene:st,core:Ht,relayout:Zn,loadWorld:Bh,Group:ps,get F(){return $},MV:()=>bi,skip(n){$&&($.P.t0-=n,$.P.t1-=n,$.P.fg+=n,ia())},Leave:be,shop:()=>yd,get grown(){return Ki}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
