(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Xo="180",Ou=0,Ml=1,Bu=2,Dc=1,Uc=2,hi=3,Ii=0,_n=1,sn=2,Ri=0,Xi=1,Yn=2,yl=3,Sl=4,ku=5,Hi=100,Gu=101,Hu=102,Vu=103,Wu=104,Xu=200,qu=201,Yu=202,ju=203,Ka=204,Za=205,$u=206,Ku=207,Zu=208,Ju=209,Qu=210,eh=211,th=212,nh=213,ih=214,Ja=0,Qa=1,eo=2,Ms=3,to=4,no=5,io=6,so=7,Nc=0,sh=1,rh=2,Ci=0,ah=1,oh=2,lh=3,Fc=4,ch=5,uh=6,hh=7,zc=300,ys=301,Ss=302,ro=303,ao=304,sa=306,js=1e3,wi=1001,oo=1002,Cn=1003,fh=1004,hr=1005,Jn=1006,pa=1007,Wi=1008,ti=1009,Oc=1010,Bc=1011,$s=1012,qo=1013,qi=1014,Qn=1015,ar=1016,Yo=1017,jo=1018,Ks=1020,kc=35902,Gc=35899,Hc=1021,Vc=1022,jn=1023,Zs=1026,Js=1027,$o=1028,Ko=1029,Wc=1030,Zo=1031,Jo=1033,zr=33776,Or=33777,Br=33778,kr=33779,lo=35840,co=35841,uo=35842,ho=35843,fo=36196,po=37492,mo=37496,go=37808,_o=37809,vo=37810,xo=37811,Mo=37812,yo=37813,So=37814,bo=37815,Eo=37816,To=37817,wo=37818,Ao=37819,Ro=37820,Co=37821,Po=36492,Lo=36494,Io=36495,Do=36283,Uo=36284,No=36285,Fo=36286,dh=3200,ph=3201,Xc=0,mh=1,Ti="",Sn="srgb",bs="srgb-linear",Yr="linear",Lt="srgb",Ji=7680,bl=519,gh=512,_h=513,vh=514,qc=515,xh=516,Mh=517,yh=518,Sh=519,zo=35044,bh=35048,El="300 es",ei=2e3,jr=2001;class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tl=1234567;const Xs=Math.PI/180,Qs=180/Math.PI;function pi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Qo(n,e){return(n%e+e)%e}function Eh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Th(n,e,t){return n!==e?(t-n)/(e-n):0}function qs(n,e,t){return(1-t)*n+t*e}function wh(n,e,t,i){return qs(n,e,1-Math.exp(-t*i))}function Ah(n,e=1){return e-Math.abs(Qo(n,e*2)-e)}function Rh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ch(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ph(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lh(n,e){return n+Math.random()*(e-n)}function Ih(n){return n*(.5-Math.random())}function Dh(n){n!==void 0&&(Tl=n);let e=Tl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uh(n){return n*Xs}function Nh(n){return n*Qs}function Fh(n){return(n&n-1)===0&&n!==0}function zh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Oh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bh(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const wl={DEG2RAD:Xs,RAD2DEG:Qs,generateUUID:pi,clamp:ht,euclideanModulo:Qo,mapLinear:Eh,inverseLerp:Th,lerp:qs,damp:wh,pingpong:Ah,smoothstep:Rh,smootherstep:Ch,randInt:Ph,randFloat:Lh,randFloatSpread:Ih,seededRandom:Dh,degToRad:Uh,radToDeg:Nh,isPowerOfTwo:Fh,ceilPowerOfTwo:zh,floorPowerOfTwo:Oh,setQuaternionFromProperEuler:Bh,normalize:At,denormalize:qn};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class or{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-o;const f=l*d+c*p+u*g+h*_,b=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const R=Math.sqrt(E),w=Math.atan2(R,f*b);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}const y=o*b;if(l=l*m+d*y,c=c*m+p*y,u=u*m+g*y,h=h*m+_*y,m===1-o){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new O,Al=new or;class st{constructor(e,t,i,s,r,a,o,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],b=s[1],E=s[4],y=s[7],R=s[2],w=s[5],C=s[8];return r[0]=a*_+o*b+l*R,r[3]=a*m+o*E+l*w,r[6]=a*f+o*y+l*C,r[1]=c*_+u*b+h*R,r[4]=c*m+u*E+h*w,r[7]=c*f+u*y+h*C,r[2]=d*_+p*b+g*R,r[5]=d*m+p*E+g*w,r[8]=d*f+p*y+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ga.makeScale(e,t)),this}rotate(e){return this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ga=new st;function Yc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kh(){const n=$r("canvas");return n.style.display="block",n}const Rl={};function er(n){n in Rl||(Rl[n]=!0,console.warn(n))}function Gh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Cl=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hh(){const n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:e,whitePoint:i,transfer:Yr,toXYZ:Cl,fromXYZ:Pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:Cl,fromXYZ:Pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}const xt=Hh();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qi;class Vh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qi===void 0&&(Qi=$r("canvas")),Qi.width=e.width,Qi.height=e.height;const s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$r("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mi(t[i]/255)*255):t[i]=mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wh=0;class el{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_a(s[a].image)):r.push(_a(s[a]))}else r=_a(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function _a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xh=0;const va=new O;class un extends Ts{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,i=wi,s=wi,r=Jn,a=Wi,o=jn,l=ti,c=un.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=pi(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=zc;un.DEFAULT_ANISOTROPY=1;class Wt{constructor(e=0,t=0,i=0,s=1){Wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(p+1)/2,R=(f+1)/2,w=(u+d)/4,C=(h+_)/4,P=(g+m)/4;return E>y&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=C/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=C/r,s=P/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qh extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new un(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new el(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends qh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class jc extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),dr.subVectors(this.max,Ps),es.subVectors(e.a,Ps),ts.subVectors(e.b,Ps),ns.subVectors(e.c,Ps),_i.subVectors(ts,es),vi.subVectors(ns,ts),Ui.subVectors(es,ns);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Ui.z,Ui.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Ui.z,0,-Ui.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Ui.y,Ui.x,0];return!xa(t,es,ts,ns,dr)||(t=[1,0,0,0,1,0,0,0,1],!xa(t,es,ts,ns,dr))?!1:(pr.crossVectors(_i,vi),t=[pr.x,pr.y,pr.z],xa(t,es,ts,ns,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ai=[new O,new O,new O,new O,new O,new O,new O,new O],Gn=new O,fr=new $i,es=new O,ts=new O,ns=new O,_i=new O,vi=new O,Ui=new O,Ps=new O,dr=new O,pr=new O,Ni=new O;function xa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ni.fromArray(n,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),u=i.dot(Ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const jh=new $i,Ls=new O,Ma=new O;class lr{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):jh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);const t=Ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ls,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(Ma)),this.expandByPoint(Ls.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const oi=new O,ya=new O,mr=new O,xi=new O,Sa=new O,gr=new O,ba=new O;class $h{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ya.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(mr),o=xi.dot(this.direction),l=-xi.dot(mr),c=xi.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ya).addScaledVector(mr,d),p}intersectSphere(e,t){oi.subVectors(e.center,this.origin);const i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,i,s,r){Sa.subVectors(t,e),gr.subVectors(i,e),ba.crossVectors(Sa,gr);let a=this.direction.dot(ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,e);const l=o*this.direction.dot(gr.crossVectors(xi,gr));if(l<0)return null;const c=o*this.direction.dot(Sa.cross(xi));if(c<0||l+c>a)return null;const u=-o*xi.dot(ba);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kh,e,Zh)}lookAt(e,t,i){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Mi.crossVectors(i,Tn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Mi.crossVectors(i,Tn)),Mi.normalize(),_r.crossVectors(Tn,Mi),s[0]=Mi.x,s[4]=_r.x,s[8]=Tn.x,s[1]=Mi.y,s[5]=_r.y,s[9]=Tn.y,s[2]=Mi.z,s[6]=_r.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],b=i[3],E=i[7],y=i[11],R=i[15],w=s[0],C=s[4],P=s[8],v=s[12],M=s[1],L=s[5],G=s[9],q=s[13],Z=s[2],J=s[6],Q=s[10],ie=s[14],Y=s[3],pe=s[7],Se=s[11],Ue=s[15];return r[0]=a*w+o*M+l*Z+c*Y,r[4]=a*C+o*L+l*J+c*pe,r[8]=a*P+o*G+l*Q+c*Se,r[12]=a*v+o*q+l*ie+c*Ue,r[1]=u*w+h*M+d*Z+p*Y,r[5]=u*C+h*L+d*J+p*pe,r[9]=u*P+h*G+d*Q+p*Se,r[13]=u*v+h*q+d*ie+p*Ue,r[2]=g*w+_*M+m*Z+f*Y,r[6]=g*C+_*L+m*J+f*pe,r[10]=g*P+_*G+m*Q+f*Se,r[14]=g*v+_*q+m*ie+f*Ue,r[3]=b*w+E*M+y*Z+R*Y,r[7]=b*C+E*L+y*J+R*pe,r[11]=b*P+E*G+y*Q+R*Se,r[15]=b*v+E*q+y*ie+R*Ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*a*h-i*a*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],b=h*m*c-_*d*c+_*l*p-o*m*p-h*l*f+o*d*f,E=g*d*c-u*m*c-g*l*p+a*m*p+u*l*f-a*d*f,y=u*_*c-g*h*c+g*o*p-a*_*p-u*o*f+a*h*f,R=g*h*l-u*_*l-g*o*d+a*_*d+u*o*m-a*h*m,w=t*b+i*E+s*y+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=b*C,e[1]=(_*d*r-h*m*r-_*s*p+i*m*p+h*s*f-i*d*f)*C,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*f+i*l*f)*C,e[3]=(h*l*r-o*d*r-h*s*c+i*d*c+o*s*p-i*l*p)*C,e[4]=E*C,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*C,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*p+t*l*p)*C,e[8]=y*C,e[9]=(g*h*r-u*_*r-g*i*p+t*_*p+u*i*f-t*h*f)*C,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*f+t*o*f)*C,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*C,e[12]=R*C,e[13]=(u*_*s-g*h*s+g*i*d-t*_*d-u*i*m+t*h*m)*C,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*C,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*d+t*o*d)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,_=a*u,m=a*h,f=o*h,b=l*c,E=l*u,y=l*h,R=i.x,w=i.y,C=i.z;return s[0]=(1-(_+f))*R,s[1]=(p+y)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(d+f))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+E)*C,s[9]=(m-b)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=is.set(s[0],s[1],s[2]).length();const a=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);const c=1/r,u=1/a,h=1/o;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ei,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===jr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ei,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ei)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===jr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const is=new O,Hn=new mt,Kh=new O(0,0,0),Zh=new O(1,1,1),Mi=new O,_r=new O,Tn=new O,Ll=new mt,Il=new or;class ni{constructor(e=0,t=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Il.setFromEuler(this),this.setFromQuaternion(Il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jh=0;const Dl=new O,ss=new or,li=new mt,vr=new O,Is=new O,Qh=new O,ef=new or,Ul=new O(1,0,0),Nl=new O(0,1,0),Fl=new O(0,0,1),zl={type:"added"},tf={type:"removed"},rs={type:"childadded",child:null},Ea={type:"childremoved",child:null};class Xt extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new O,t=new ni,i=new or,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new st}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Ul,e)}rotateY(e){return this.rotateOnAxis(Nl,e)}rotateZ(e){return this.rotateOnAxis(Fl,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ul,e)}translateY(e){return this.translateOnAxis(Nl,e)}translateZ(e){return this.translateOnAxis(Fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vr.copy(e):vr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Is,vr,this.up):li.lookAt(vr,Is,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(li),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tf),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Xt.DEFAULT_UP=new O(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new O,ci=new O,Ta=new O,ui=new O,as=new O,os=new O,Ol=new O,wa=new O,Aa=new O,Ra=new O,Ca=new Wt,Pa=new Wt,La=new Wt;class On{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vn.subVectors(s,t),ci.subVectors(i,t),Ta.subVectors(e,t);const a=Vn.dot(Vn),o=Vn.dot(ci),l=Vn.dot(Ta),c=ci.dot(ci),u=ci.dot(Ta),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ca.setScalar(0),Pa.setScalar(0),La.setScalar(0),Ca.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,i),La.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ca,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),ci.subVectors(e,t),Vn.cross(ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return On.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;as.subVectors(s,i),os.subVectors(r,i),wa.subVectors(e,i);const l=as.dot(wa),c=os.dot(wa);if(l<=0&&c<=0)return t.copy(i);Aa.subVectors(e,s);const u=as.dot(Aa),h=os.dot(Aa);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(as,a);Ra.subVectors(e,r);const p=as.dot(Ra),g=os.dot(Ra);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(os,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Ol.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Ol,o);const f=1/(m+_+d);return a=_*f,o=d*f,t.copy(i).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Ia(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=Qo(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ia(a,r,e+1/3),this.g=Ia(a,r,e),this.b=Ia(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const i=Kc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return xt.workingToColorSpace(on.copy(this),e),Math.round(ht(on.r*255,0,255))*65536+Math.round(ht(on.g*255,0,255))*256+Math.round(ht(on.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(on.copy(this),t);const i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Sn){xt.workingToColorSpace(on.copy(this),e);const t=on.r,i=on.g,s=on.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(xr);const i=qs(yi.h,xr.h,t),s=qs(yi.s,xr.s,t),r=qs(yi.l,xr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new ke;ke.NAMES=Kc;let nf=0;class ws extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Xi,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Za,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Nn extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new O,Mr=new tt;let sf=0;class vn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zo,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zo&&(e.usage=this.usage),e}}class Zc extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jc extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let rf=0;const Dn=new mt,Da=new Xt,ls=new O,wn=new $i,Ds=new $i,nn=new O;class fn extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yc(e)?Jc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(wn.min,Ds.min),wn.expandByPoint(nn),nn.addVectors(wn.max,Ds.max),wn.expandByPoint(nn)):(wn.expandByPoint(Ds.min),wn.expandByPoint(Ds.max))}wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)nn.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(e,c),nn.add(ls)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;const c=new O,u=new O,h=new O,d=new tt,p=new tt,g=new tt,_=new O,m=new O;function f(P,v,M){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(L),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),o[P].add(_),o[v].add(_),o[M].add(_),l[P].add(m),l[v].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,v=b.length;P<v;++P){const M=b[P],L=M.start,G=M.count;for(let q=L,Z=L+G;q<Z;q+=3)f(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const E=new O,y=new O,R=new O,w=new O;function C(P){R.fromBufferAttribute(s,P),w.copy(R);const v=o[P];E.copy(v),E.sub(R.multiplyScalar(R.dot(v))).normalize(),y.crossVectors(w,v);const L=y.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,L)}for(let P=0,v=b.length;P<v;++P){const M=b[P],L=M.start,G=M.count;for(let q=L,Z=L+G;q<Z;q+=3)C(e.getX(q+0)),C(e.getX(q+1)),C(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new vn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bl=new mt,Fi=new $h,yr=new lr,kl=new O,Sr=new O,br=new O,Er=new O,Ua=new O,Tr=new O,Gl=new O,wr=new O;class de extends Xt{constructor(e=new fn,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Ua.fromBufferAttribute(h,e),a?Tr.addScaledVector(Ua,u):Tr.addScaledVector(Ua.sub(t),u))}t.add(Tr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(yr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(yr,kl)===null||Fi.origin.distanceToSquared(kl)>(e.far-e.near)**2))&&(Bl.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Bl),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,R=E;y<R;y+=3){const w=o.getX(y),C=o.getX(y+1),P=o.getX(y+2);s=Ar(this,f,e,i,c,u,h,w,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=Ar(this,a,e,i,c,u,h,b,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,R=E;y<R;y+=3){const w=y,C=y+1,P=y+2;s=Ar(this,f,e,i,c,u,h,w,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=m,E=m+1,y=m+2;s=Ar(this,a,e,i,c,u,h,b,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function af(n,e,t,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;wr.copy(o),wr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:n}}function Ar(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Sr),n.getVertexPosition(l,br),n.getVertexPosition(c,Er);const u=af(n,e,t,i,Sr,br,Er,Gl);if(u){const h=new O;On.getBarycoord(Gl,Sr,br,Er,h),s&&(u.uv=On.getInterpolatedAttribute(s,o,l,c,h,new tt)),r&&(u.uv1=On.getInterpolatedAttribute(r,o,l,c,h,new tt)),a&&(u.normal=On.getInterpolatedAttribute(a,o,l,c,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new O,materialIndex:0};On.getNormal(Sr,br,Er,d.normal),u.face=d,u.barycoord=h}return u}class Kt extends fn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(h,2));function g(_,m,f,b,E,y,R,w,C,P,v){const M=y/C,L=R/P,G=y/2,q=R/2,Z=w/2,J=C+1,Q=P+1;let ie=0,Y=0;const pe=new O;for(let Se=0;Se<Q;Se++){const Ue=Se*L-q;for(let it=0;it<J;it++){const yt=it*M-G;pe[_]=yt*b,pe[m]=Ue*E,pe[f]=Z,c.push(pe.x,pe.y,pe.z),pe[_]=0,pe[m]=0,pe[f]=w>0?1:-1,u.push(pe.x,pe.y,pe.z),h.push(it/C),h.push(1-Se/P),ie+=1}}for(let Se=0;Se<P;Se++)for(let Ue=0;Ue<C;Ue++){const it=d+Ue+J*Se,yt=d+Ue+J*(Se+1),Dt=d+(Ue+1)+J*(Se+1),gt=d+(Ue+1)+J*Se;l.push(it,yt,gt),l.push(yt,Dt,gt),Y+=6}o.addGroup(p,Y,v),p+=Y,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Es(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function gn(n){const e={};for(let t=0;t<n.length;t++){const i=Es(n[t]);for(const s in i)e[s]=i[s]}return e}function of(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const lf={clone:Es,merge:gn};var cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class eu extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new O,Hl=new tt,Vl=new tt;class Fn extends eu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Hl,Vl),t.subVectors(Vl,Hl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cs=-90,us=1;class hf extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(cs,us,e,t);s.layers=this.layers,this.add(s);const r=new Fn(cs,us,e,t);r.layers=this.layers,this.add(r);const a=new Fn(cs,us,e,t);a.layers=this.layers,this.add(a);const o=new Fn(cs,us,e,t);o.layers=this.layers,this.add(o);const l=new Fn(cs,us,e,t);l.layers=this.layers,this.add(l);const c=new Fn(cs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class tu extends un{constructor(e=[],t=ys,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ff extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new tu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Ri});r.uniforms.tEquirect.value=t;const a=new de(s,r),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Jn),new hf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class pt extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const df={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class tl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new tl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pf extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new O;class Kr{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Kr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xn extends ws{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let hs;const Us=new O,fs=new O,ds=new O,ps=new tt,Ns=new tt,nu=new mt,Rr=new O,Fs=new O,Cr=new O,Wl=new tt,Fa=new tt,Xl=new tt;class Wn extends Xt{constructor(e=new Xn){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new fn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mf(t,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new Kr(i,3,0,!1)),hs.setAttribute("uv",new Kr(i,2,3,!1))}this.geometry=hs,this.material=e,this.center=new tt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ds.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Pr(Rr.set(-.5,-.5,0),ds,a,fs,s,r),Pr(Fs.set(.5,-.5,0),ds,a,fs,s,r),Pr(Cr.set(.5,.5,0),ds,a,fs,s,r),Wl.set(0,0),Fa.set(1,0),Xl.set(1,1);let o=e.ray.intersectTriangle(Rr,Fs,Cr,!1,Us);if(o===null&&(Pr(Fs.set(-.5,.5,0),ds,a,fs,s,r),Fa.set(0,1),o=e.ray.intersectTriangle(Rr,Cr,Fs,!1,Us),o===null))return;const l=e.ray.origin.distanceTo(Us);l<e.near||l>e.far||t.push({distance:l,point:Us.clone(),uv:On.getInterpolation(Us,Rr,Fs,Cr,Wl,Fa,Xl,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Pr(n,e,t,i,s,r){ps.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ns.x=r*ps.x-s*ps.y,Ns.y=s*ps.x+r*ps.y):Ns.copy(ps),n.copy(e),n.x+=Ns.x,n.y+=Ns.y,n.applyMatrix4(nu)}class gf extends un{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Cn,u=Cn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ql extends vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new mt,Yl=new mt,Lr=[],jl=new $i,_f=new mt,zs=new de,Os=new lr;class Gr extends de{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_f)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),jl.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(jl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),Os.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(i),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Yl.multiplyMatrices(i,ms),zs.matrixWorld=Yl,zs.raycast(e,Lr);for(let a=0,o=Lr.length;a<o;a++){const l=Lr[a];l.instanceId=r,l.object=this,t.push(l)}Lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gf(new Float32Array(s*this.count),s,this.count,$o,Qn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const za=new O,vf=new O,xf=new st;class ki{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=za.subVectors(i,t).cross(vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(za),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xf.getNormalMatrix(e),s=this.coplanarPoint(za).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new lr,Mf=new tt(.5,.5),Ir=new O;class nl{constructor(e=new ki,t=new ki,i=new ki,s=new ki,r=new ki,a=new ki){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],b=r[12],E=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,f-g,R-b).normalize(),s[1].setComponents(c+a,p+u,f+g,R+b).normalize(),s[2].setComponents(c+o,p+h,f+_,R+E).normalize(),s[3].setComponents(c-o,p-h,f-_,R-E).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,f-m,R-y).normalize();else if(s[4].setComponents(c-l,p-d,f-m,R-y).normalize(),t===ei)s[5].setComponents(c+l,p+d,f+m,R+y).normalize();else if(t===jr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);const t=Mf.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yf extends un{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class iu extends un{constructor(e,t,i=qi,s,r,a,o=Cn,l=Cn,c,u=Zs,h=1){if(u!==Zs&&u!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class su extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zr extends fn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+r,_=s+1,m=new O,f=new O;for(let b=0;b<=g;b++){let E=0,y=0,R=0,w=0;if(b<=i){const v=b/i,M=v*Math.PI/2;y=-u-e*Math.cos(M),R=e*Math.sin(M),w=-e*Math.cos(M),E=v*h}else if(b<=i+r){const v=(b-i)/r;y=-u+v*t,R=e,w=0,E=h+v*d}else{const v=(b-i-r)/i,M=v*Math.PI/2;y=u+e*Math.sin(M),R=e*Math.cos(M),w=e*Math.sin(M),E=h+d+v*h}const C=Math.max(0,Math.min(1,E/p));let P=0;b===0?P=.5/s:b===g&&(P=-.5/s);for(let v=0;v<=s;v++){const M=v/s,L=M*Math.PI*2,G=Math.sin(L),q=Math.cos(L);f.x=-R*q,f.y=y,f.z=R*G,o.push(f.x,f.y,f.z),m.set(-R*q,w,R*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+P,C)}if(b>0){const v=(b-1)*_;for(let M=0;M<s;M++){const L=v+M,G=v+M+1,q=b*_+M,Z=b*_+M+1;a.push(L,G,q),a.push(G,Z,q)}}}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Nt extends fn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const _=[],m=i/2;let f=0;b(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(p,2));function b(){const y=new O,R=new O;let w=0;const C=(t-e)/i;for(let P=0;P<=r;P++){const v=[],M=P/r,L=M*(t-e)+e;for(let G=0;G<=s;G++){const q=G/s,Z=q*l+o,J=Math.sin(Z),Q=Math.cos(Z);R.x=L*J,R.y=-M*i+m,R.z=L*Q,h.push(R.x,R.y,R.z),y.set(J,C,Q).normalize(),d.push(y.x,y.y,y.z),p.push(q,1-M),v.push(g++)}_.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){const M=_[v][P],L=_[v+1][P],G=_[v+1][P+1],q=_[v][P+1];(e>0||v!==0)&&(u.push(M,L,q),w+=3),(t>0||v!==r-1)&&(u.push(L,G,q),w+=3)}c.addGroup(f,w,0),f+=w}function E(y){const R=g,w=new tt,C=new O;let P=0;const v=y===!0?e:t,M=y===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const L=g;for(let G=0;G<=s;G++){const Z=G/s*l+o,J=Math.cos(Z),Q=Math.sin(Z);C.x=v*Q,C.y=m*M,C.z=v*J,h.push(C.x,C.y,C.z),d.push(0,M,0),w.x=J*.5+.5,w.y=Q*.5*M+.5,p.push(w.x,w.y),g++}for(let G=0;G<s;G++){const q=R+G,Z=L+G;y===!0?u.push(Z,Z+1,q):u.push(Z+1,Z,q),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ht extends Nt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ht(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cr extends fn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const E=new O,y=new O,R=new O;for(let w=0;w<t.length;w+=3)p(t[w+0],E),p(t[w+1],y),p(t[w+2],R),l(E,y,R,b)}function l(b,E,y,R){const w=R+1,C=[];for(let P=0;P<=w;P++){C[P]=[];const v=b.clone().lerp(y,P/w),M=E.clone().lerp(y,P/w),L=w-P;for(let G=0;G<=L;G++)G===0&&P===w?C[P][G]=v:C[P][G]=v.clone().lerp(M,G/L)}for(let P=0;P<w;P++)for(let v=0;v<2*(w-P)-1;v++){const M=Math.floor(v/2);v%2===0?(d(C[P][M+1]),d(C[P+1][M]),d(C[P][M])):(d(C[P][M+1]),d(C[P+1][M+1]),d(C[P+1][M]))}}function c(b){const E=new O;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(b),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function u(){const b=new O;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];const y=m(b)/2/Math.PI+.5,R=f(b)/Math.PI+.5;a.push(y,1-R)}g(),h()}function h(){for(let b=0;b<a.length;b+=6){const E=a[b+0],y=a[b+2],R=a[b+4],w=Math.max(E,y,R),C=Math.min(E,y,R);w>.9&&C<.1&&(E<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,E){const y=b*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){const b=new O,E=new O,y=new O,R=new O,w=new tt,C=new tt,P=new tt;for(let v=0,M=0;v<r.length;v+=9,M+=6){b.set(r[v+0],r[v+1],r[v+2]),E.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),w.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),R.copy(b).add(E).add(y).divideScalar(3);const L=m(R);_(w,M+0,b,L),_(C,M+2,E,L),_(P,M+4,y,L)}}function _(b,E,y,R){R<0&&b.x===1&&(a[E]=b.x-1),y.x===0&&y.z===0&&(a[E]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.vertices,e.indices,e.radius,e.details)}}class il extends cr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new il(e.radius,e.detail)}}class Jr extends cr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jr(e.radius,e.detail)}}class Qr extends cr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qr(e.radius,e.detail)}}class fi extends fn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const b=f*d-a;for(let E=0;E<c;E++){const y=E*h-r;g.push(y,-b,0),_.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const E=b+c*f,y=b+c*(f+1),R=b+1+c*(f+1),w=b+1+c*f;p.push(E,y,w),p.push(y,R,w)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class tr extends fn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,p=new O,g=new tt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const f=r+m/i*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let f=0;f<i;f++){const b=f+m,E=b,y=b+i+1,R=b+i+2,w=b+1;o.push(E,y,w),o.push(y,R,w)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $e extends fn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new O,d=new O,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){const b=[],E=f/i;let y=0;f===0&&a===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const w=R/t;h.x=-e*Math.cos(s+w*r)*Math.sin(a+E*o),h.y=e*Math.cos(a+E*o),h.z=e*Math.sin(s+w*r)*Math.sin(a+E*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(w+y,1-E),b.push(c++)}u.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){const E=u[f][b+1],y=u[f][b],R=u[f+1][b],w=u[f+1][b+1];(f!==0||a>0)&&p.push(E,y,w),(f!==i-1||l<Math.PI)&&p.push(y,R,w)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $e(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sl extends fn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new O,h=new O,d=new O;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,b=(s+1)*p+g;a.push(_,m,b),a.push(m,f,b)}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Je extends ws{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sf extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bf extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rl extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ef extends rl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Oa=new mt,$l=new O,Kl=new O;class Tf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),Oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ru extends eu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wf extends Tf{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zl extends rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new wf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Af extends rl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Rf extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Jl(n,e,t,i){const s=Cf(i);switch(t){case Hc:return n*e;case $o:return n*e/s.components*s.byteLength;case Ko:return n*e/s.components*s.byteLength;case Wc:return n*e*2/s.components*s.byteLength;case Zo:return n*e*2/s.components*s.byteLength;case Vc:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case Jo:return n*e*4/s.components*s.byteLength;case zr:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case co:case ho:return Math.max(n,16)*Math.max(e,8)/4;case lo:case uo:return Math.max(n,8)*Math.max(e,8)/2;case fo:case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Co:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Po:case Lo:case Io:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Do:case Uo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case No:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cf(n){switch(n){case ti:case Oc:return{byteLength:1,components:1};case $s:case Bc:case ar:return{byteLength:2,components:1};case Yo:case jo:return{byteLength:2,components:4};case qi:case qo:case Qn:return{byteLength:4,components:1};case kc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);function au(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pf(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ed=`#define PI 3.141592653589793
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
} // validated`,td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nd=`vec3 transformedNormal = objectNormal;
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
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,od="gl_FragColor = linearToOutputTexel( gl_FragColor );",ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vd=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sd=`uniform bool receiveShadow;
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
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Cd=`struct PhysicalMaterial {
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
}`,Pd=`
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Od=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,Yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$d=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,zp=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Op=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,t0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,i0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Lf,alphahash_pars_fragment:If,alphamap_fragment:Df,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:zf,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:kf,begin_vertex:Gf,beginnormal_vertex:Hf,bsdfs:Vf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:$f,color_fragment:Kf,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:Qf,common:ed,cube_uv_reflection_fragment:td,defaultnormal_vertex:nd,displacementmap_pars_vertex:id,displacementmap_vertex:sd,emissivemap_fragment:rd,emissivemap_pars_fragment:ad,colorspace_fragment:od,colorspace_pars_fragment:ld,envmap_fragment:cd,envmap_common_pars_fragment:ud,envmap_pars_fragment:hd,envmap_pars_vertex:fd,envmap_physical_pars_fragment:bd,envmap_vertex:dd,fog_vertex:pd,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:_d,gradientmap_pars_fragment:vd,lightmap_pars_fragment:xd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:yd,lights_pars_begin:Sd,lights_toon_fragment:Ed,lights_toon_pars_fragment:Td,lights_phong_fragment:wd,lights_phong_pars_fragment:Ad,lights_physical_fragment:Rd,lights_physical_pars_fragment:Cd,lights_fragment_begin:Pd,lights_fragment_maps:Ld,lights_fragment_end:Id,logdepthbuf_fragment:Dd,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Nd,logdepthbuf_vertex:Fd,map_fragment:zd,map_pars_fragment:Od,map_particle_fragment:Bd,map_particle_pars_fragment:kd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Hd,morphinstance_vertex:Vd,morphcolor_vertex:Wd,morphnormal_vertex:Xd,morphtarget_pars_vertex:qd,morphtarget_vertex:Yd,normal_fragment_begin:jd,normal_fragment_maps:$d,normal_pars_fragment:Kd,normal_pars_vertex:Zd,normal_vertex:Jd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:ap,project_vertex:op,dithering_fragment:lp,dithering_pars_fragment:cp,roughnessmap_fragment:up,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:dp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:_p,skinning_vertex:vp,skinnormal_vertex:xp,specularmap_fragment:Mp,specularmap_pars_fragment:yp,tonemapping_fragment:Sp,tonemapping_pars_fragment:bp,transmission_fragment:Ep,transmission_pars_fragment:Tp,uv_pars_fragment:wp,uv_pars_vertex:Ap,uv_vertex:Rp,worldpos_vertex:Cp,background_vert:Pp,background_frag:Lp,backgroundCube_vert:Ip,backgroundCube_frag:Dp,cube_vert:Up,cube_frag:Np,depth_vert:Fp,depth_frag:zp,distanceRGBA_vert:Op,distanceRGBA_frag:Bp,equirect_vert:kp,equirect_frag:Gp,linedashed_vert:Hp,linedashed_frag:Vp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:jp,meshmatcap_frag:$p,meshnormal_vert:Kp,meshnormal_frag:Zp,meshphong_vert:Jp,meshphong_frag:Qp,meshphysical_vert:e0,meshphysical_frag:t0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0},ve={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Kn={basic:{uniforms:gn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ke(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ke(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([ve.points,ve.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([ve.common,ve.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([ve.sprite,ve.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:gn([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:gn([ve.lights,ve.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Kn.physical={uniforms:gn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Dr={r:0,b:0,g:0},Oi=new ni,u0=new mt;function h0(n,e,t,i,s,r,a){const o=new ke(0);let l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function _(E){let y=!1;const R=g(E);R===null?f(o,l):R&&R.isColor&&(f(R,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===sa)?(u===void 0&&(u=new de(new Kt(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Es(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Oi.copy(y.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(Oi)),u.material.toneMapped=xt.getTransfer(R.colorSpace)!==Lt,(h!==R||d!==R.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,p=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new de(new fi(2,2),new ii({name:"BackgroundMaterial",uniforms:Es(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=xt.getTransfer(R.colorSpace)!==Lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=R,d=R.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,y){E.getRGB(Dr,Qc(n)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,y,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:_,addToRenderList:m,dispose:b}}function f0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(M,L,G,q,Z){let J=!1;const Q=h(q,G,L);r!==Q&&(r=Q,c(r.object)),J=p(M,q,G,Z),J&&g(M,q,G,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(M,L,G,q),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,L,G){const q=G.wireframe===!0;let Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let J=Z[L.id];J===void 0&&(J={},Z[L.id]=J);let Q=J[q];return Q===void 0&&(Q=d(l()),J[q]=Q),Q}function d(M){const L=[],G=[],q=[];for(let Z=0;Z<t;Z++)L[Z]=0,G[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:q,object:M,attributes:{},index:null}}function p(M,L,G,q){const Z=r.attributes,J=L.attributes;let Q=0;const ie=G.getAttributes();for(const Y in ie)if(ie[Y].location>=0){const Se=Z[Y];let Ue=J[Y];if(Ue===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Ue=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Ue=M.instanceColor)),Se===void 0||Se.attribute!==Ue||Ue&&Se.data!==Ue.data)return!0;Q++}return r.attributesNum!==Q||r.index!==q}function g(M,L,G,q){const Z={},J=L.attributes;let Q=0;const ie=G.getAttributes();for(const Y in ie)if(ie[Y].location>=0){let Se=J[Y];Se===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor));const Ue={};Ue.attribute=Se,Se&&Se.data&&(Ue.data=Se.data),Z[Y]=Ue,Q++}r.attributes=Z,r.attributesNum=Q,r.index=q}function _(){const M=r.newAttributes;for(let L=0,G=M.length;L<G;L++)M[L]=0}function m(M){f(M,0)}function f(M,L){const G=r.newAttributes,q=r.enabledAttributes,Z=r.attributeDivisors;G[M]=1,q[M]===0&&(n.enableVertexAttribArray(M),q[M]=1),Z[M]!==L&&(n.vertexAttribDivisor(M,L),Z[M]=L)}function b(){const M=r.newAttributes,L=r.enabledAttributes;for(let G=0,q=L.length;G<q;G++)L[G]!==M[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function E(M,L,G,q,Z,J,Q){Q===!0?n.vertexAttribIPointer(M,L,G,Z,J):n.vertexAttribPointer(M,L,G,q,Z,J)}function y(M,L,G,q){_();const Z=q.attributes,J=G.getAttributes(),Q=L.defaultAttributeValues;for(const ie in J){const Y=J[ie];if(Y.location>=0){let pe=Z[ie];if(pe===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){const Se=pe.normalized,Ue=pe.itemSize,it=e.get(pe);if(it===void 0)continue;const yt=it.buffer,Dt=it.type,gt=it.bytesPerElement,ee=Dt===n.INT||Dt===n.UNSIGNED_INT||pe.gpuType===qo;if(pe.isInterleavedBufferAttribute){const se=pe.data,be=se.stride,Ye=pe.offset;if(se.isInstancedInterleavedBuffer){for(let Ne=0;Ne<Y.locationSize;Ne++)f(Y.location+Ne,se.meshPerAttribute);M.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ne=0;Ne<Y.locationSize;Ne++)m(Y.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Ne=0;Ne<Y.locationSize;Ne++)E(Y.location+Ne,Ue/Y.locationSize,Dt,Se,be*gt,(Ye+Ue/Y.locationSize*Ne)*gt,ee)}else{if(pe.isInstancedBufferAttribute){for(let se=0;se<Y.locationSize;se++)f(Y.location+se,pe.meshPerAttribute);M.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let se=0;se<Y.locationSize;se++)m(Y.location+se);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let se=0;se<Y.locationSize;se++)E(Y.location+se,Ue/Y.locationSize,Dt,Se,Ue*gt,Ue/Y.locationSize*se*gt,ee)}}else if(Q!==void 0){const Se=Q[ie];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(Y.location,Se);break;case 3:n.vertexAttrib3fv(Y.location,Se);break;case 4:n.vertexAttrib4fv(Y.location,Se);break;default:n.vertexAttrib1fv(Y.location,Se)}}}}b()}function R(){P();for(const M in i){const L=i[M];for(const G in L){const q=L[G];for(const Z in q)u(q[Z].object),delete q[Z];delete L[G]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const G in L){const q=L[G];for(const Z in q)u(q[Z].object),delete q[Z];delete L[G]}delete i[M.id]}function C(M){for(const L in i){const G=i[L];if(G[M.id]===void 0)continue;const q=G[M.id];for(const Z in q)u(q[Z].object),delete q[Z];delete G[M.id]}}function P(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function d0(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==jn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ti&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Qn&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:R,maxSamples:w}}function m0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ki,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const b=r?0:i,E=b*4;let y=f.clippingState||null;l.value=y,y=u(g,d,E,p);for(let R=0;R!==E;++R)y[R]=t[R];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,y=p;E!==_;++E,y+=4)a.copy(h[E]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function g0(n){let e=new WeakMap;function t(a,o){return o===ro?a.mapping=ys:o===ao&&(a.mapping=Ss),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ro||o===ao)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ff(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const vs=4,Ql=[.125,.215,.35,.446,.526,.582],Vi=20,Ba=new ru,ec=new ke;let ka=null,Ga=0,Ha=0,Va=!1;const Gi=(1+Math.sqrt(5))/2,gs=1/Gi,tc=[new O(-Gi,gs,0),new O(Gi,gs,0),new O(-gs,0,Gi),new O(gs,0,Gi),new O(0,Gi,-gs),new O(0,Gi,gs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],_0=new O;class nc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=_0}=r;ka=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,Ga,Ha),this._renderer.xr.enabled=Va,e.scissorTest=!1,Ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:ar,format:jn,colorSpace:bs,depthBuffer:!1},s=ic(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ic(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(r)),this._blurMaterial=x0(r,e,t)}return s}_compileMaterial(e){const t=new de(this._lodPlanes[0],e);this._renderer.compile(t,Ba)}_sceneToCubeUV(e,t,i,s,r){const l=new Fn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(ec),h.toneMapping=Ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new Nn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new de(new Kt,_);let f=!1;const b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,f=!0):(_.color.copy(ec),f=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[E],r.y,r.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[E]));const R=this._cubeSize;Ur(s,y*R,E>2?R:0,R,R),h.setRenderTarget(s),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ys||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ur(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ba)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tc[(s-r-1)%tc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new de(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);const f=[];let b=0;for(let C=0;C<Vi;++C){const P=C/_,v=Math.exp(-P*P/2);f.push(v),C===0?b+=v:C<m&&(b+=2*v)}for(let C=0;C<f.length;C++)f[C]=f[C]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;const y=this._sizeLods[s],R=3*y*(s>E-vs?s-E+vs:0),w=4*(this._cubeSize-y);Ur(t,R,w,3*y,2*y),l.setRenderTarget(t),l.render(h,Ba)}}function v0(n){const e=[],t=[],i=[];let s=n;const r=n-vs+1+Ql.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-vs?l=Ql[a-n+vs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*p),E=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let w=0;w<p;w++){const C=w%3*2/3-1,P=w>2?0:-1,v=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(v,_*g*w),E.set(d,m*g*w);const M=[w,w,w,w,w,w];y.set(M,f*g*w)}const R=new fn;R.setAttribute("position",new vn(b,_)),R.setAttribute("uv",new vn(E,m)),R.setAttribute("faceIndex",new vn(y,f)),e.push(R),s>vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ic(n,e,t){const i=new Yi(n,e,t);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ur(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function x0(n,e,t){const i=new Float32Array(Vi),s=new O(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:al(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function sc(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function rc(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function al(){return`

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
	`}function M0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===ro||l===ao,u=l===ys||l===Ss;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new nc(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new nc(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function y0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function S0(n,e,t,i){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const b=p.array;_=p.version;for(let E=0,y=b.length;E<y;E+=3){const R=b[E+0],w=b[E+1],C=b[E+2];d.push(R,w,w,C,C,R)}}else if(g!==void 0){const b=g.array;_=g.version;for(let E=0,y=b.length/3-1;E<y;E+=3){const R=E+0,w=E+1,C=E+2;d.push(R,w,w,C,C,R)}}else return;const m=new(Yc(d)?Jc:Zc)(d,1);m.version=_;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function b0(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*_[b];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function E0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function T0(n,e,t){const i=new WeakMap,s=new Wt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let M=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,w=1;R>e.maxTextureSize&&(w=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const C=new Float32Array(R*w*4*h),P=new jc(C,R,w,h);P.type=Qn,P.needsUpdate=!0;const v=y*4;for(let L=0;L<h;L++){const G=f[L],q=b[L],Z=E[L],J=R*w*4*L;for(let Q=0;Q<G.count;Q++){const ie=Q*v;g===!0&&(s.fromBufferAttribute(G,Q),C[J+ie+0]=s.x,C[J+ie+1]=s.y,C[J+ie+2]=s.z,C[J+ie+3]=0),_===!0&&(s.fromBufferAttribute(q,Q),C[J+ie+4]=s.x,C[J+ie+5]=s.y,C[J+ie+6]=s.z,C[J+ie+7]=0),m===!0&&(s.fromBufferAttribute(Z,Q),C[J+ie+8]=s.x,C[J+ie+9]=s.y,C[J+ie+10]=s.z,C[J+ie+11]=Z.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new tt(R,w)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function w0(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const ou=new un,ac=new iu(1,1),lu=new jc,cu=new Yh,uu=new tu,oc=[],lc=[],cc=new Float32Array(16),uc=new Float32Array(9),hc=new Float32Array(4);function As(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=oc[s];if(r===void 0&&(r=new Float32Array(s),oc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ra(n,e){let t=lc[e];t===void 0&&(t=new Int32Array(e),lc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function A0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function R0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function C0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function P0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function L0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;hc.set(i),n.uniformMatrix2fv(this.addr,!1,hc),Qt(t,i)}}function I0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;uc.set(i),n.uniformMatrix3fv(this.addr,!1,uc),Qt(t,i)}}function D0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;cc.set(i),n.uniformMatrix4fv(this.addr,!1,cc),Qt(t,i)}}function U0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function F0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function O0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function G0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function H0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ac.compareFunction=qc,r=ac):r=ou,t.setTexture2D(e||r,s)}function V0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cu,s)}function W0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||uu,s)}function X0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lu,s)}function q0(n){switch(n){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return L0;case 35675:return I0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return z0;case 5125:return O0;case 36294:return B0;case 36295:return k0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function Y0(n,e){n.uniform1fv(this.addr,e)}function j0(n,e){const t=As(e,this.size,2);n.uniform2fv(this.addr,t)}function $0(n,e){const t=As(e,this.size,3);n.uniform3fv(this.addr,t)}function K0(n,e){const t=As(e,this.size,4);n.uniform4fv(this.addr,t)}function Z0(n,e){const t=As(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function J0(n,e){const t=As(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Q0(n,e){const t=As(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function em(n,e){n.uniform1iv(this.addr,e)}function tm(n,e){n.uniform2iv(this.addr,e)}function nm(n,e){n.uniform3iv(this.addr,e)}function im(n,e){n.uniform4iv(this.addr,e)}function sm(n,e){n.uniform1uiv(this.addr,e)}function rm(n,e){n.uniform2uiv(this.addr,e)}function am(n,e){n.uniform3uiv(this.addr,e)}function om(n,e){n.uniform4uiv(this.addr,e)}function lm(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ou,r[a])}function cm(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cu,r[a])}function um(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||uu,r[a])}function hm(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lu,r[a])}function fm(n){switch(n){case 5126:return Y0;case 35664:return j0;case 35665:return $0;case 35666:return K0;case 35674:return Z0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return hm}}class dm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q0(t.type)}}class pm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fm(t.type)}}class mm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function fc(n,e){n.seq.push(e),n.map[e.id]=e}function gm(n,e,t){const i=n.name,s=i.length;for(Wa.lastIndex=0;;){const r=Wa.exec(i),a=Wa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fc(t,c===void 0?new dm(o,n,e):new pm(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new mm(o),fc(t,h)),t=h}}}class Hr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);gm(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function dc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const _m=37297;let vm=0;function xm(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const pc=new st;function Mm(n){xt._getMatrix(pc,xt.workingColorSpace,n);const e=`mat3( ${pc.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Yr:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xm(n.getShaderSource(e),o)}else return r}function ym(n,e){const t=Mm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sm(n,e){let t;switch(e){case ah:t="Linear";break;case oh:t="Reinhard";break;case lh:t="Cineon";break;case Fc:t="ACESFilmic";break;case uh:t="AgX";break;case hh:t="Neutral";break;case ch:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nr=new O;function bm(){xt.getLuminanceCoefficients(Nr);const n=Nr.x.toFixed(4),e=Nr.y.toFixed(4),t=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Em(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function Tm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Vs(n){return n!==""}function gc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _c(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(n){return n.replace(Am,Cm)}const Rm=new Map;function Cm(n,e){let t=rt[e];if(t===void 0){const i=Rm.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Oo(t)}const Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vc(n){return n.replace(Pm,Lm)}function Lm(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Im(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ys:case Ss:e="ENVMAP_TYPE_CUBE";break;case sa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Um(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function Nm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nc:e="ENVMAP_BLENDING_MULTIPLY";break;case sh:e="ENVMAP_BLENDING_MIX";break;case rh:e="ENVMAP_BLENDING_ADD";break}return e}function Fm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zm(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Im(t),c=Dm(t),u=Um(t),h=Nm(t),d=Fm(t),p=Em(t),g=Tm(r),_=s.createProgram();let m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(m=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Sm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,ym("linearToOutputTexel",t.outputColorSpace),bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),a=Oo(a),a=gc(a,t),a=_c(a,t),o=Oo(o),o=gc(o,t),o=_c(o,t),a=vc(a),o=vc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=b+m+a,y=b+f+o,R=dc(s,s.VERTEX_SHADER,E),w=dc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,R),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(n.debug.checkShaderErrors){const G=s.getProgramInfoLog(_)||"",q=s.getShaderInfoLog(R)||"",Z=s.getShaderInfoLog(w)||"",J=G.trim(),Q=q.trim(),ie=Z.trim();let Y=!0,pe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,w);else{const Se=mc(s,R,"vertex"),Ue=mc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+J+`
`+Se+`
`+Ue)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Q===""||ie==="")&&(pe=!1);pe&&(L.diagnostics={runnable:Y,programLog:J,vertexShader:{log:Q,prefix:m},fragmentShader:{log:ie,prefix:f}})}s.deleteShader(R),s.deleteShader(w),P=new Hr(s,_),v=wm(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,_m)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let Om=0;class Bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new km(e),t.set(e,i)),i}}class km{constructor(e){this.id=Om++,this.code=e,this.usedTimes=0}}function Gm(n,e,t,i,s,r,a){const o=new $c,l=new Bm,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,L,G,q){const Z=G.fog,J=q.geometry,Q=v.isMeshStandardMaterial?G.environment:null,ie=(v.isMeshStandardMaterial?t:e).get(v.envMap||Q),Y=ie&&ie.mapping===sa?ie.image.height:null,pe=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const Se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ue=Se!==void 0?Se.length:0;let it=0;J.morphAttributes.position!==void 0&&(it=1),J.morphAttributes.normal!==void 0&&(it=2),J.morphAttributes.color!==void 0&&(it=3);let yt,Dt,gt,ee;if(pe){const W=Kn[pe];yt=W.vertexShader,Dt=W.fragmentShader}else yt=v.vertexShader,Dt=v.fragmentShader,l.update(v),gt=l.getVertexShaderID(v),ee=l.getFragmentShaderID(v);const se=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ye=q.isInstancedMesh===!0,Ne=q.isBatchedMesh===!0,lt=!!v.map,en=!!v.matcap,I=!!ie,Ft=!!v.aoMap,Ke=!!v.lightMap,Ve=!!v.bumpMap,Ae=!!v.normalMap,St=!!v.displacementMap,Te=!!v.emissiveMap,nt=!!v.metalnessMap,Bt=!!v.roughnessMap,Rt=v.anisotropy>0,A=v.clearcoat>0,x=v.dispersion>0,H=v.iridescence>0,K=v.sheen>0,ne=v.transmission>0,j=Rt&&!!v.anisotropyMap,Le=A&&!!v.clearcoatMap,ue=A&&!!v.clearcoatNormalMap,we=A&&!!v.clearcoatRoughnessMap,Ie=H&&!!v.iridescenceMap,oe=H&&!!v.iridescenceThicknessMap,xe=K&&!!v.sheenColorMap,We=K&&!!v.sheenRoughnessMap,De=!!v.specularMap,_e=!!v.specularColorMap,Qe=!!v.specularIntensityMap,z=ne&&!!v.transmissionMap,ae=ne&&!!v.thicknessMap,he=!!v.gradientMap,N=!!v.alphaMap,U=v.alphaTest>0,D=!!v.alphaHash,k=!!v.extensions;let $=Ci;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&($=n.toneMapping);const te={shaderID:pe,shaderType:v.type,shaderName:v.name,vertexShader:yt,fragmentShader:Dt,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ne,batchingColor:Ne&&q._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&q.instanceColor!==null,instancingMorph:Ye&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:bs,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:en,envMap:I,envMapMode:I&&ie.mapping,envMapCubeUVHeight:Y,aoMap:Ft,lightMap:Ke,bumpMap:Ve,normalMap:Ae,displacementMap:d&&St,emissiveMap:Te,normalMapObjectSpace:Ae&&v.normalMapType===mh,normalMapTangentSpace:Ae&&v.normalMapType===Xc,metalnessMap:nt,roughnessMap:Bt,anisotropy:Rt,anisotropyMap:j,clearcoat:A,clearcoatMap:Le,clearcoatNormalMap:ue,clearcoatRoughnessMap:we,dispersion:x,iridescence:H,iridescenceMap:Ie,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:xe,sheenRoughnessMap:We,specularMap:De,specularColorMap:_e,specularIntensityMap:Qe,transmission:ne,transmissionMap:z,thicknessMap:ae,gradientMap:he,opaque:v.transparent===!1&&v.blending===Xi&&v.alphaToCoverage===!1,alphaMap:N,alphaTest:U,alphaHash:D,combine:v.combine,mapUv:lt&&_(v.map.channel),aoMapUv:Ft&&_(v.aoMap.channel),lightMapUv:Ke&&_(v.lightMap.channel),bumpMapUv:Ve&&_(v.bumpMap.channel),normalMapUv:Ae&&_(v.normalMap.channel),displacementMapUv:St&&_(v.displacementMap.channel),emissiveMapUv:Te&&_(v.emissiveMap.channel),metalnessMapUv:nt&&_(v.metalnessMap.channel),roughnessMapUv:Bt&&_(v.roughnessMap.channel),anisotropyMapUv:j&&_(v.anisotropyMap.channel),clearcoatMapUv:Le&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(v.sheenRoughnessMap.channel),specularMapUv:De&&_(v.specularMap.channel),specularColorMapUv:_e&&_(v.specularColorMap.channel),specularIntensityMapUv:Qe&&_(v.specularIntensityMap.channel),transmissionMapUv:z&&_(v.transmissionMap.channel),thicknessMapUv:ae&&_(v.thicknessMap.channel),alphaMapUv:N&&_(v.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ae||Rt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!J.attributes.uv&&(lt||N),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:q.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:Te&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:k&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&v.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function f(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(b(M,v),E(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function b(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function E(v,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),v.push(o.mask)}function y(v){const M=g[v.type];let L;if(M){const G=Kn[M];L=lf.clone(G.uniforms)}else L=v.uniforms;return L}function R(v,M){let L;for(let G=0,q=u.length;G<q;G++){const Z=u[G];if(Z.cacheKey===M){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new zm(n,M,v,r),u.push(L)),L}function w(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),v.destroy()}}function C(v){l.remove(v)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:P}}function Hm(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Vm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Mc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function o(h,d,p,g,_,m){const f=a(h,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,_,m){const f=a(h,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||Vm),i.length>1&&i.sort(d||Mc),s.length>1&&s.sort(d||Mc)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Wm(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new yc,n.set(i,[a])):s>=r.length?(a=new yc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ke};break;case"SpotLight":t={position:new O,direction:new O,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function qm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ym=0;function jm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $m(n){const e=new Xm,t=qm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,r=new mt,a=new mt;function o(c){let u=0,h=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,b=0,E=0,y=0,R=0,w=0,C=0;c.sort(jm);for(let v=0,M=c.length;v<M;v++){const L=c[v],G=L.color,q=L.intensity,Z=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=G.r*q,h+=G.g*q,d+=G.b*q;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(L.sh.coefficients[Q],q);C++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ie=L.shadow,Y=t.get(L);Y.shadowIntensity=ie.intensity,Y.shadowBias=ie.bias,Y.shadowNormalBias=ie.normalBias,Y.shadowRadius=ie.radius,Y.shadowMapSize=ie.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=L.shadow.matrix,b++}i.directional[p]=Q,p++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(G).multiplyScalar(q),Q.distance=Z,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,i.spot[_]=Q;const ie=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,ie.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=ie.matrix,L.castShadow){const Y=t.get(L);Y.shadowIntensity=ie.intensity,Y.shadowBias=ie.bias,Y.shadowNormalBias=ie.normalBias,Y.shadowRadius=ie.radius,Y.shadowMapSize=ie.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=J,y++}_++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(G).multiplyScalar(q),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Q,m++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const ie=L.shadow,Y=t.get(L);Y.shadowIntensity=ie.intensity,Y.shadowBias=ie.bias,Y.shadowNormalBias=ie.normalBias,Y.shadowRadius=ie.radius,Y.shadowMapSize=ie.mapSize,Y.shadowCameraNear=ie.camera.near,Y.shadowCameraFar=ie.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=Q,g++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(q),Q.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[f]=Q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==y||P.numSpotMaps!==R||P.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=y,P.numSpotMaps=R,P.numLightProbes=C,i.version=Ym++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const E=c[f];if(E.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(E.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Sc(n){const e=new $m(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Km(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Sc(n),e.set(s,[o])):r>=a.length?(o=new Sc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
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
}`;function Qm(n,e,t){let i=new nl;const s=new tt,r=new tt,a=new Wt,o=new Sf({depthPacking:ph}),l=new bf,c={},u=t.maxTextureSize,h={[Ii]:_n,[_n]:Ii,[sn]:sn},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Zm,fragmentShader:Jm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new de(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let f=this.type;this.render=function(w,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Ri),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const q=f!==hi&&this.type===hi,Z=f===hi&&this.type!==hi;for(let J=0,Q=w.length;J<Q;J++){const ie=w[J],Y=ie.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const pe=Y.getFrameExtents();if(s.multiply(pe),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pe.x),s.x=r.x*pe.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pe.y),s.y=r.y*pe.y,Y.mapSize.y=r.y)),Y.map===null||q===!0||Z===!0){const Ue=this.type!==hi?{minFilter:Cn,magFilter:Cn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Yi(s.x,s.y,Ue),Y.map.texture.name=ie.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const Se=Y.getViewportCount();for(let Ue=0;Ue<Se;Ue++){const it=Y.getViewport(Ue);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),G.viewport(a),Y.updateMatrices(ie,Ue),i=Y.getFrustum(),y(C,P,Y.camera,ie,this.type)}Y.isPointLightShadow!==!0&&this.type===hi&&b(Y,P),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(v,M,L)};function b(w,C){const P=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,P,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,P,p,_,null)}function E(w,C,P,v){let M=null;const L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const G=M.uuid,q=C.uuid;let Z=c[G];Z===void 0&&(Z={},c[G]=Z);let J=Z[q];J===void 0&&(J=M.clone(),Z[q]=J,C.addEventListener("dispose",R)),M=J}if(M.visible=C.visible,M.wireframe=C.wireframe,v===hi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=n.properties.get(M);G.light=P}return M}function y(w,C,P,v,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===hi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const q=e.update(w),Z=w.material;if(Array.isArray(Z)){const J=q.groups;for(let Q=0,ie=J.length;Q<ie;Q++){const Y=J[Q],pe=Z[Y.materialIndex];if(pe&&pe.visible){const Se=E(w,pe,v,M);w.onBeforeShadow(n,w,C,P,q,Se,Y),n.renderBufferDirect(P,null,q,Se,w,Y),w.onAfterShadow(n,w,C,P,q,Se,Y)}}}else if(Z.visible){const J=E(w,Z,v,M);w.onBeforeShadow(n,w,C,P,q,J,null),n.renderBufferDirect(P,null,q,J,w,null),w.onAfterShadow(n,w,C,P,q,J,null)}}const G=w.children;for(let q=0,Z=G.length;q<Z;q++)y(G[q],C,P,v,M)}function R(w){w.target.removeEventListener("dispose",R);for(const P in c){const v=c[P],M=w.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}const eg={[Ja]:Qa,[eo]:io,[to]:so,[Ms]:no,[Qa]:Ja,[io]:eo,[so]:to,[no]:Ms};function tg(n,e){function t(){let z=!1;const ae=new Wt;let he=null;const N=new Wt(0,0,0,0);return{setMask:function(U){he!==U&&!z&&(n.colorMask(U,U,U,U),he=U)},setLocked:function(U){z=U},setClear:function(U,D,k,$,te){te===!0&&(U*=$,D*=$,k*=$),ae.set(U,D,k,$),N.equals(ae)===!1&&(n.clearColor(U,D,k,$),N.copy(ae))},reset:function(){z=!1,he=null,N.set(-1,0,0,0)}}}function i(){let z=!1,ae=!1,he=null,N=null,U=null;return{setReversed:function(D){if(ae!==D){const k=e.get("EXT_clip_control");D?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),ae=D;const $=U;U=null,this.setClear($)}},getReversed:function(){return ae},setTest:function(D){D?se(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(D){he!==D&&!z&&(n.depthMask(D),he=D)},setFunc:function(D){if(ae&&(D=eg[D]),N!==D){switch(D){case Ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case eo:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case to:n.depthFunc(n.EQUAL);break;case no:n.depthFunc(n.GEQUAL);break;case io:n.depthFunc(n.GREATER);break;case so:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}N=D}},setLocked:function(D){z=D},setClear:function(D){U!==D&&(ae&&(D=1-D),n.clearDepth(D),U=D)},reset:function(){z=!1,he=null,N=null,U=null,ae=!1}}}function s(){let z=!1,ae=null,he=null,N=null,U=null,D=null,k=null,$=null,te=null;return{setTest:function(W){z||(W?se(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(W){ae!==W&&!z&&(n.stencilMask(W),ae=W)},setFunc:function(W,fe,le){(he!==W||N!==fe||U!==le)&&(n.stencilFunc(W,fe,le),he=W,N=fe,U=le)},setOp:function(W,fe,le){(D!==W||k!==fe||$!==le)&&(n.stencilOp(W,fe,le),D=W,k=fe,$=le)},setLocked:function(W){z=W},setClear:function(W){te!==W&&(n.clearStencil(W),te=W)},reset:function(){z=!1,ae=null,he=null,N=null,U=null,D=null,k=null,$=null,te=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,E=null,y=null,R=null,w=null,C=new ke(0,0,0),P=0,v=!1,M=null,L=null,G=null,q=null,Z=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ie=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Q=ie>=1):Y.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Q=ie>=2);let pe=null,Se={};const Ue=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),yt=new Wt().fromArray(Ue),Dt=new Wt().fromArray(it);function gt(z,ae,he,N){const U=new Uint8Array(4),D=n.createTexture();n.bindTexture(z,D),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let k=0;k<he;k++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,N,0,n.RGBA,n.UNSIGNED_BYTE,U):n.texImage2D(ae+k,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,U);return D}const ee={};ee[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Ms),Ve(!1),Ae(Ml),se(n.CULL_FACE),Ft(Ri);function se(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function be(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function Ye(z,ae){return h[z]!==ae?(n.bindFramebuffer(z,ae),h[z]=ae,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ae),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ne(z,ae){let he=p,N=!1;if(z){he=d.get(ae),he===void 0&&(he=[],d.set(ae,he));const U=z.textures;if(he.length!==U.length||he[0]!==n.COLOR_ATTACHMENT0){for(let D=0,k=U.length;D<k;D++)he[D]=n.COLOR_ATTACHMENT0+D;he.length=U.length,N=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,N=!0);N&&n.drawBuffers(he)}function lt(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const en={[Hi]:n.FUNC_ADD,[Gu]:n.FUNC_SUBTRACT,[Hu]:n.FUNC_REVERSE_SUBTRACT};en[Vu]=n.MIN,en[Wu]=n.MAX;const I={[Xu]:n.ZERO,[qu]:n.ONE,[Yu]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[Qu]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[$u]:n.DST_ALPHA,[ju]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[Ku]:n.ONE_MINUS_DST_ALPHA,[eh]:n.CONSTANT_COLOR,[th]:n.ONE_MINUS_CONSTANT_COLOR,[nh]:n.CONSTANT_ALPHA,[ih]:n.ONE_MINUS_CONSTANT_ALPHA};function Ft(z,ae,he,N,U,D,k,$,te,W){if(z===Ri){_===!0&&(be(n.BLEND),_=!1);return}if(_===!1&&(se(n.BLEND),_=!0),z!==ku){if(z!==m||W!==v){if((f!==Hi||y!==Hi)&&(n.blendEquation(n.FUNC_ADD),f=Hi,y=Hi),W)switch(z){case Xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yn:n.blendFunc(n.ONE,n.ONE);break;case yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,E=null,R=null,w=null,C.set(0,0,0),P=0,m=z,v=W}return}U=U||ae,D=D||he,k=k||N,(ae!==f||U!==y)&&(n.blendEquationSeparate(en[ae],en[U]),f=ae,y=U),(he!==b||N!==E||D!==R||k!==w)&&(n.blendFuncSeparate(I[he],I[N],I[D],I[k]),b=he,E=N,R=D,w=k),($.equals(C)===!1||te!==P)&&(n.blendColor($.r,$.g,$.b,te),C.copy($),P=te),m=z,v=!1}function Ke(z,ae){z.side===sn?be(n.CULL_FACE):se(n.CULL_FACE);let he=z.side===_n;ae&&(he=!he),Ve(he),z.blending===Xi&&z.transparent===!1?Ft(Ri):Ft(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const N=z.stencilWrite;o.setTest(N),N&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function Ae(z){z!==Ou?(se(n.CULL_FACE),z!==L&&(z===Ml?n.cullFace(n.BACK):z===Bu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),L=z}function St(z){z!==G&&(Q&&n.lineWidth(z),G=z)}function Te(z,ae,he){z?(se(n.POLYGON_OFFSET_FILL),(q!==ae||Z!==he)&&(n.polygonOffset(ae,he),q=ae,Z=he)):be(n.POLYGON_OFFSET_FILL)}function nt(z){z?se(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Bt(z){z===void 0&&(z=n.TEXTURE0+J-1),pe!==z&&(n.activeTexture(z),pe=z)}function Rt(z,ae,he){he===void 0&&(pe===null?he=n.TEXTURE0+J-1:he=pe);let N=Se[he];N===void 0&&(N={type:void 0,texture:void 0},Se[he]=N),(N.type!==z||N.texture!==ae)&&(pe!==he&&(n.activeTexture(he),pe=he),n.bindTexture(z,ae||ee[z]),N.type=z,N.texture=ae)}function A(){const z=Se[pe];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(z){yt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),yt.copy(z))}function We(z){Dt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Dt.copy(z))}function De(z,ae){let he=c.get(ae);he===void 0&&(he=new WeakMap,c.set(ae,he));let N=he.get(z);N===void 0&&(N=n.getUniformBlockIndex(ae,z.name),he.set(z,N))}function _e(z,ae){const N=c.get(ae).get(z);l.get(ae)!==N&&(n.uniformBlockBinding(ae,N,z.__bindingPointIndex),l.set(ae,N))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pe=null,Se={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,b=null,E=null,y=null,R=null,w=null,C=new ke(0,0,0),P=0,v=!1,M=null,L=null,G=null,q=null,Z=null,yt.set(0,0,n.canvas.width,n.canvas.height),Dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:be,bindFramebuffer:Ye,drawBuffers:Ne,useProgram:lt,setBlending:Ft,setMaterial:Ke,setFlipSided:Ve,setCullFace:Ae,setLineWidth:St,setPolygonOffset:Te,setScissorTest:nt,activeTexture:Bt,bindTexture:Rt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:H,texImage2D:Ie,texImage3D:oe,updateUBOMapping:De,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:we,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:j,compressedTexSubImage3D:Le,scissor:xe,viewport:We,reset:Qe}}function ng(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):$r("canvas")}function _(A,x,H){let K=1;const ne=Rt(A);if((ne.width>H||ne.height>H)&&(K=H/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(K*ne.width),Le=Math.floor(K*ne.height);h===void 0&&(h=g(j,Le));const ue=x?g(j,Le):h;return ue.width=j,ue.height=Le,ue.getContext("2d").drawImage(A,0,0,j,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Le+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,x,H,K,ne=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=x;if(x===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),x===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),x===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),x===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),x===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),x===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),x===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),x===n.RGBA){const Le=ne?Yr:xt.getTransfer(K);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Le===Lt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(A,x){let H;return A?x===null||x===qi||x===Ks?H=n.DEPTH24_STENCIL8:x===Qn?H=n.DEPTH32F_STENCIL8:x===$s&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===qi||x===Ks?H=n.DEPTH_COMPONENT24:x===Qn?H=n.DEPTH_COMPONENT32F:x===$s&&(H=n.DEPTH_COMPONENT16),H}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Cn&&A.minFilter!==Jn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){const x=A.target;x.removeEventListener("dispose",w),P(x),x.isVideoTexture&&u.delete(x)}function C(A){const x=A.target;x.removeEventListener("dispose",C),M(x)}function P(A){const x=i.get(A);if(x.__webglInit===void 0)return;const H=A.source,K=d.get(H);if(K){const ne=K[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&v(A),Object.keys(K).length===0&&d.delete(H)}i.remove(A)}function v(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const H=A.source,K=d.get(H);delete K[x.__cacheKey],a.memory.textures--}function M(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ne=0;ne<x.__webglFramebuffer[K].length;ne++)n.deleteFramebuffer(x.__webglFramebuffer[K][ne]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const H=A.textures;for(let K=0,ne=H.length;K<ne;K++){const j=i.get(H[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(H[K])}i.remove(A)}let L=0;function G(){L=0}function q(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function Z(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function J(A,x){const H=i.get(A);if(A.isVideoTexture&&nt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(H,A,x);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+x)}function Q(A,x){const H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ee(H,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+x)}function ie(A,x){const H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ee(H,A,x);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+x)}function Y(A,x){const H=i.get(A);if(A.version>0&&H.__version!==A.version){se(H,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+x)}const pe={[js]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},Se={[Cn]:n.NEAREST,[fh]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[pa]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},Ue={[gh]:n.NEVER,[Sh]:n.ALWAYS,[_h]:n.LESS,[qc]:n.LEQUAL,[vh]:n.EQUAL,[yh]:n.GEQUAL,[xh]:n.GREATER,[Mh]:n.NOTEQUAL};function it(A,x){if(x.type===Qn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Jn||x.magFilter===pa||x.magFilter===hr||x.magFilter===Wi||x.minFilter===Jn||x.minFilter===pa||x.minFilter===hr||x.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,pe[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,pe[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,pe[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Se[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Se[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ue[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Cn||x.minFilter!==hr&&x.minFilter!==Wi||x.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function yt(A,x){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));const K=x.source;let ne=d.get(K);ne===void 0&&(ne={},d.set(K,ne));const j=Z(x);if(j!==A.__cacheKey){ne[j]===void 0&&(ne[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[j].usedTimes++;const Le=ne[A.__cacheKey];Le!==void 0&&(ne[A.__cacheKey].usedTimes--,Le.usedTimes===0&&v(x)),A.__cacheKey=j,A.__webglTexture=ne[j].texture}return H}function Dt(A,x,H){return Math.floor(Math.floor(A/H)/x)}function gt(A,x,H,K){const j=A.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,H,K,x.data);else{j.sort((oe,xe)=>oe.start-xe.start);let Le=0;for(let oe=1;oe<j.length;oe++){const xe=j[Le],We=j[oe],De=xe.start+xe.count,_e=Dt(We.start,x.width,4),Qe=Dt(xe.start,x.width,4);We.start<=De+1&&_e===Qe&&Dt(We.start+We.count-1,x.width,4)===_e?xe.count=Math.max(xe.count,We.start+We.count-xe.start):(++Le,j[Le]=We)}j.length=Le+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let oe=0,xe=j.length;oe<xe;oe++){const We=j[oe],De=Math.floor(We.start/4),_e=Math.ceil(We.count/4),Qe=De%x.width,z=Math.floor(De/x.width),ae=_e,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,Qe,z,ae,he,H,K,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function ee(A,x,H){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);const ne=yt(A,x),j=x.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+H);const Le=i.get(j);if(j.version!==Le.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);const ue=xt.getPrimaries(xt.workingColorSpace),we=x.colorSpace===Ti?null:xt.getPrimaries(x.colorSpace),Ie=x.colorSpace===Ti||ue===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let oe=_(x.image,!1,s.maxTextureSize);oe=Bt(x,oe);const xe=r.convert(x.format,x.colorSpace),We=r.convert(x.type);let De=E(x.internalFormat,xe,We,x.colorSpace,x.isVideoTexture);it(K,x);let _e;const Qe=x.mipmaps,z=x.isVideoTexture!==!0,ae=Le.__version===void 0||ne===!0,he=j.dataReady,N=R(x,oe);if(x.isDepthTexture)De=y(x.format===Js,x.type),ae&&(z?t.texStorage2D(n.TEXTURE_2D,1,De,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,De,oe.width,oe.height,0,xe,We,null));else if(x.isDataTexture)if(Qe.length>0){z&&ae&&t.texStorage2D(n.TEXTURE_2D,N,De,Qe[0].width,Qe[0].height);for(let U=0,D=Qe.length;U<D;U++)_e=Qe[U],z?he&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,_e.width,_e.height,xe,We,_e.data):t.texImage2D(n.TEXTURE_2D,U,De,_e.width,_e.height,0,xe,We,_e.data);x.generateMipmaps=!1}else z?(ae&&t.texStorage2D(n.TEXTURE_2D,N,De,oe.width,oe.height),he&&gt(x,oe,xe,We)):t.texImage2D(n.TEXTURE_2D,0,De,oe.width,oe.height,0,xe,We,oe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){z&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,N,De,Qe[0].width,Qe[0].height,oe.depth);for(let U=0,D=Qe.length;U<D;U++)if(_e=Qe[U],x.format!==jn)if(xe!==null)if(z){if(he)if(x.layerUpdates.size>0){const k=Jl(_e.width,_e.height,x.format,x.type);for(const $ of x.layerUpdates){const te=_e.data.subarray($*k/_e.data.BYTES_PER_ELEMENT,($+1)*k/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,$,_e.width,_e.height,1,xe,te)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,_e.width,_e.height,oe.depth,xe,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,U,De,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,_e.width,_e.height,oe.depth,xe,We,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,U,De,_e.width,_e.height,oe.depth,0,xe,We,_e.data)}else{z&&ae&&t.texStorage2D(n.TEXTURE_2D,N,De,Qe[0].width,Qe[0].height);for(let U=0,D=Qe.length;U<D;U++)_e=Qe[U],x.format!==jn?xe!==null?z?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,U,0,0,_e.width,_e.height,xe,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,U,De,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?he&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,_e.width,_e.height,xe,We,_e.data):t.texImage2D(n.TEXTURE_2D,U,De,_e.width,_e.height,0,xe,We,_e.data)}else if(x.isDataArrayTexture)if(z){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,N,De,oe.width,oe.height,oe.depth),he)if(x.layerUpdates.size>0){const U=Jl(oe.width,oe.height,x.format,x.type);for(const D of x.layerUpdates){const k=oe.data.subarray(D*U/oe.data.BYTES_PER_ELEMENT,(D+1)*U/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,D,oe.width,oe.height,1,xe,We,k)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,We,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,oe.width,oe.height,oe.depth,0,xe,We,oe.data);else if(x.isData3DTexture)z?(ae&&t.texStorage3D(n.TEXTURE_3D,N,De,oe.width,oe.height,oe.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,We,oe.data)):t.texImage3D(n.TEXTURE_3D,0,De,oe.width,oe.height,oe.depth,0,xe,We,oe.data);else if(x.isFramebufferTexture){if(ae)if(z)t.texStorage2D(n.TEXTURE_2D,N,De,oe.width,oe.height);else{let U=oe.width,D=oe.height;for(let k=0;k<N;k++)t.texImage2D(n.TEXTURE_2D,k,De,U,D,0,xe,We,null),U>>=1,D>>=1}}else if(Qe.length>0){if(z&&ae){const U=Rt(Qe[0]);t.texStorage2D(n.TEXTURE_2D,N,De,U.width,U.height)}for(let U=0,D=Qe.length;U<D;U++)_e=Qe[U],z?he&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,xe,We,_e):t.texImage2D(n.TEXTURE_2D,U,De,xe,We,_e);x.generateMipmaps=!1}else if(z){if(ae){const U=Rt(oe);t.texStorage2D(n.TEXTURE_2D,N,De,U.width,U.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,We,oe)}else t.texImage2D(n.TEXTURE_2D,0,De,xe,We,oe);m(x)&&f(K),Le.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function se(A,x,H){if(x.image.length!==6)return;const K=yt(A,x),ne=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);const j=i.get(ne);if(ne.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+H);const Le=xt.getPrimaries(xt.workingColorSpace),ue=x.colorSpace===Ti?null:xt.getPrimaries(x.colorSpace),we=x.colorSpace===Ti||Le===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ie=x.isCompressedTexture||x.image[0].isCompressedTexture,oe=x.image[0]&&x.image[0].isDataTexture,xe=[];for(let D=0;D<6;D++)!Ie&&!oe?xe[D]=_(x.image[D],!0,s.maxCubemapSize):xe[D]=oe?x.image[D].image:x.image[D],xe[D]=Bt(x,xe[D]);const We=xe[0],De=r.convert(x.format,x.colorSpace),_e=r.convert(x.type),Qe=E(x.internalFormat,De,_e,x.colorSpace),z=x.isVideoTexture!==!0,ae=j.__version===void 0||K===!0,he=ne.dataReady;let N=R(x,We);it(n.TEXTURE_CUBE_MAP,x);let U;if(Ie){z&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,N,Qe,We.width,We.height);for(let D=0;D<6;D++){U=xe[D].mipmaps;for(let k=0;k<U.length;k++){const $=U[k];x.format!==jn?De!==null?z?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,0,0,$.width,$.height,De,$.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,Qe,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,0,0,$.width,$.height,De,_e,$.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k,Qe,$.width,$.height,0,De,_e,$.data)}}}else{if(U=x.mipmaps,z&&ae){U.length>0&&N++;const D=Rt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,N,Qe,D.width,D.height)}for(let D=0;D<6;D++)if(oe){z?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,xe[D].width,xe[D].height,De,_e,xe[D].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Qe,xe[D].width,xe[D].height,0,De,_e,xe[D].data);for(let k=0;k<U.length;k++){const te=U[k].image[D].image;z?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,0,0,te.width,te.height,De,_e,te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,Qe,te.width,te.height,0,De,_e,te.data)}}else{z?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,De,_e,xe[D]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Qe,De,_e,xe[D]);for(let k=0;k<U.length;k++){const $=U[k];z?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,0,0,De,_e,$.image[D]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,k+1,Qe,De,_e,$.image[D])}}}m(x)&&f(n.TEXTURE_CUBE_MAP),j.__version=ne.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function be(A,x,H,K,ne,j){const Le=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),we=E(H.internalFormat,Le,ue,H.colorSpace),Ie=i.get(x),oe=i.get(H);if(oe.__renderTarget=x,!Ie.__hasExternalTextures){const xe=Math.max(1,x.width>>j),We=Math.max(1,x.height>>j);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,we,xe,We,x.depth,0,Le,ue,null):t.texImage2D(ne,j,we,xe,We,0,Le,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Te(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ne,oe.__webglTexture,0,St(x)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ne,oe.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(A,x,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const K=x.depthTexture,ne=K&&K.isDepthTexture?K.type:null,j=y(x.stencilBuffer,ne),Le=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=St(x);Te(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,j,x.width,x.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,j,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,j,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,A)}else{const K=x.textures;for(let ne=0;ne<K.length;ne++){const j=K[ne],Le=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),we=E(j.internalFormat,Le,ue,j.colorSpace),Ie=St(x);H&&Te(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,we,x.width,x.height):Te(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,we,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,we,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);const ne=K.__webglTexture,j=St(x);if(x.depthTexture.format===Zs)Te(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(x.depthTexture.format===Js)Te(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function lt(A){const x=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?Ne(x.__webglFramebuffer[0],A):Ne(x.__webglFramebuffer,A)}else if(H){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),Ye(x.__webglDepthbuffer[K],A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ye(x.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function en(A,x,H){const K=i.get(A);x!==void 0&&be(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&lt(A)}function I(A){const x=A.texture,H=i.get(A),K=i.get(x);A.addEventListener("dispose",C);const ne=A.textures,j=A.isWebGLCubeRenderTarget===!0,Le=ne.length>1;if(Le||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let we=0;we<x.mipmaps.length;we++)H.__webglFramebuffer[ue][we]=n.createFramebuffer()}else H.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<x.mipmaps.length;ue++)H.__webglFramebuffer[ue]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ue=0,we=ne.length;ue<we;ue++){const Ie=i.get(ne[ue]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Te(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){const we=ne[ue];H.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const Ie=r.convert(we.format,we.colorSpace),oe=r.convert(we.type),xe=E(we.internalFormat,Ie,oe,we.colorSpace,A.isXRRenderTarget===!0),We=St(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),it(n.TEXTURE_CUBE_MAP,x);for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)be(H.__webglFramebuffer[ue][we],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we);else be(H.__webglFramebuffer[ue],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(x)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ue=0,we=ne.length;ue<we;ue++){const Ie=ne[ue],oe=i.get(Ie);let xe=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),it(xe,Ie),be(H.__webglFramebuffer,A,Ie,n.COLOR_ATTACHMENT0+ue,xe,0),m(Ie)&&f(xe)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),it(ue,x),x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)be(H.__webglFramebuffer[we],A,x,n.COLOR_ATTACHMENT0,ue,we);else be(H.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,ue,0);m(x)&&f(ue),t.unbindTexture()}A.depthBuffer&&lt(A)}function Ft(A){const x=A.textures;for(let H=0,K=x.length;H<K;H++){const ne=x[H];if(m(ne)){const j=b(A),Le=i.get(ne).__webglTexture;t.bindTexture(j,Le),f(j),t.unbindTexture()}}}const Ke=[],Ve=[];function Ae(A){if(A.samples>0){if(Te(A)===!1){const x=A.textures,H=A.width,K=A.height;let ne=n.COLOR_BUFFER_BIT;const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(A),ue=x.length>1;if(ue)for(let Ie=0;Ie<x.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);const we=A.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ie=0;Ie<x.length;Ie++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);const oe=i.get(x[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,ne,n.NEAREST),l===!0&&(Ke.length=0,Ve.length=0,Ke.push(n.COLOR_ATTACHMENT0+Ie),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ke.push(j),Ve.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ie=0;Ie<x.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);const oe=i.get(x[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function St(A){return Math.min(s.maxSamples,A.samples)}function Te(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function nt(A){const x=a.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Bt(A,x){const H=A.colorSpace,K=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==bs&&H!==Ti&&(xt.getTransfer(H)===Lt?(K!==jn||ne!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),x}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=Q,this.setTexture3D=ie,this.setTextureCube=Y,this.rebindTextures=en,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Te}function ig(n,e){function t(i,s=Ti){let r;const a=xt.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Yo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oc)return n.BYTE;if(i===Bc)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===qo)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===ar)return n.HALF_FLOAT;if(i===Hc)return n.ALPHA;if(i===Vc)return n.RGB;if(i===jn)return n.RGBA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===Js)return n.DEPTH_STENCIL;if(i===$o)return n.RED;if(i===Ko)return n.RED_INTEGER;if(i===Wc)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===Jo)return n.RGBA_INTEGER;if(i===zr||i===Or||i===Br||i===kr)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===co||i===uo||i===ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===po||i===mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fo||i===po)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===go||i===_o||i===vo||i===xo||i===Mo||i===yo||i===So||i===bo||i===Eo||i===To||i===wo||i===Ao||i===Ro||i===Co)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===go)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_o)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===So)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ro)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Co)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Po||i===Lo||i===Io)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Po)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Do||i===Uo||i===No||i===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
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

}`;class ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ii({vertexShader:sg,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class og extends Ts{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new ag,f={},b=t.getContextAttributes();let E=null,y=null;const R=[],w=[],C=new tt;let P=null;const v=new Fn;v.viewport=new Wt;const M=new Fn;M.viewport=new Wt;const L=[v,M],G=new Rf;let q=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let se=R[ee];return se===void 0&&(se=new Na,R[ee]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ee){let se=R[ee];return se===void 0&&(se=new Na,R[ee]=se),se.getGripSpace()},this.getHand=function(ee){let se=R[ee];return se===void 0&&(se=new Na,R[ee]=se),se.getHandSpace()};function J(ee){const se=w.indexOf(ee.inputSource);if(se===-1)return;const be=R[se];be!==void 0&&(be.update(ee.inputSource,ee.frame,c||a),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<R.length;ee++){const se=w[ee];se!==null&&(w[ee]=null,R[ee].disconnect(se))}q=null,Z=null,m.reset();for(const ee in f)delete f[ee];e.setRenderTarget(E),p=null,d=null,h=null,s=null,y=null,gt.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ye=null,Ne=null;b.depth&&(Ne=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=b.stencil?Js:Zs,Ye=b.stencil?Ks:qi);const lt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Yi(d.textureWidth,d.textureHeight,{format:jn,type:ti,depthTexture:new iu(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const be={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Yi(p.framebufferWidth,p.framebufferHeight,{format:jn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(ee){for(let se=0;se<ee.removed.length;se++){const be=ee.removed[se],Ye=w.indexOf(be);Ye>=0&&(w[Ye]=null,R[Ye].disconnect(be))}for(let se=0;se<ee.added.length;se++){const be=ee.added[se];let Ye=w.indexOf(be);if(Ye===-1){for(let lt=0;lt<R.length;lt++)if(lt>=w.length){w.push(be),Ye=lt;break}else if(w[lt]===null){w[lt]=be,Ye=lt;break}if(Ye===-1)break}const Ne=R[Ye];Ne&&Ne.connect(be)}}const Y=new O,pe=new O;function Se(ee,se,be){Y.setFromMatrixPosition(se.matrixWorld),pe.setFromMatrixPosition(be.matrixWorld);const Ye=Y.distanceTo(pe),Ne=se.projectionMatrix.elements,lt=be.projectionMatrix.elements,en=Ne[14]/(Ne[10]-1),I=Ne[14]/(Ne[10]+1),Ft=(Ne[9]+1)/Ne[5],Ke=(Ne[9]-1)/Ne[5],Ve=(Ne[8]-1)/Ne[0],Ae=(lt[8]+1)/lt[0],St=en*Ve,Te=en*Ae,nt=Ye/(-Ve+Ae),Bt=nt*-Ve;if(se.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Bt),ee.translateZ(nt),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Ne[10]===-1)ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Rt=en+nt,A=I+nt,x=St-Bt,H=Te+(Ye-Bt),K=Ft*I/A*Rt,ne=Ke*I/A*Rt;ee.projectionMatrix.makePerspective(x,H,K,ne,Rt,A),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Ue(ee,se){se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let se=ee.near,be=ee.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(be=m.depthFar)),G.near=M.near=v.near=se,G.far=M.far=v.far=be,(q!==G.near||Z!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),q=G.near,Z=G.far),G.layers.mask=ee.layers.mask|6,v.layers.mask=G.layers.mask&3,M.layers.mask=G.layers.mask&5;const Ye=ee.parent,Ne=G.cameras;Ue(G,Ye);for(let lt=0;lt<Ne.length;lt++)Ue(Ne[lt],Ye);Ne.length===2?Se(G,v,M):G.projectionMatrix.copy(v.projectionMatrix),it(ee,G,Ye)};function it(ee,se,be){be===null?ee.matrix.copy(se.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Qs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(ee){return f[ee]};let yt=null;function Dt(ee,se){if(u=se.getViewerPose(c||a),g=se,u!==null){const be=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ye=!1;be.length!==G.cameras.length&&(G.cameras.length=0,Ye=!0);for(let I=0;I<be.length;I++){const Ft=be[I];let Ke=null;if(p!==null)Ke=p.getViewport(Ft);else{const Ae=h.getViewSubImage(d,Ft);Ke=Ae.viewport,I===0&&(e.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(y))}let Ve=L[I];Ve===void 0&&(Ve=new Fn,Ve.layers.enable(I),Ve.viewport=new Wt,L[I]=Ve),Ve.matrix.fromArray(Ft.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ft.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),I===0&&(G.matrix.copy(Ve.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ye===!0&&G.cameras.push(Ve)}const Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const I=h.getDepthInformation(be[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Ne&&Ne.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let I=0;I<be.length;I++){const Ft=be[I].camera;if(Ft){let Ke=f[Ft];Ke||(Ke=new su,f[Ft]=Ke);const Ve=h.getCameraImage(Ft);Ke.sourceTexture=Ve}}}}for(let be=0;be<R.length;be++){const Ye=w[be],Ne=R[be];Ye!==null&&Ne!==void 0&&Ne.update(Ye,se,c||a)}yt&&yt(ee,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const gt=new au;gt.setAnimationLoop(Dt),this.setAnimationLoop=function(ee){yt=ee},this.dispose=function(){}}}const Bi=new ni,lg=new mt;function cg(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Qc(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,E,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===_n&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===_n&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=e.get(f),E=b.envMap,y=b.envMapRotation;E&&(m.envMap.value=E,Bi.copy(y),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Bi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===_n&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ug(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,E){const y=E.program;i.uniformBlockBinding(b,y)}function c(b,E){let y=s[b.id];y===void 0&&(g(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",m));const R=E.program;i.updateUBOMapping(b,R);const w=e.render.frame;r[b.id]!==w&&(d(b),r[b.id]=w)}function u(b){const E=h();b.__bindingPointIndex=E;const y=n.createBuffer(),R=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const E=s[b.id],y=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,C=y.length;w<C;w++){const P=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,M=P.length;v<M;v++){const L=P[v];if(p(L,w,v,R)===!0){const G=L.__offset,q=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let J=0;J<q.length;J++){const Q=q[J],ie=_(Q);typeof Q=="number"||typeof Q=="boolean"?(L.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,G+Z,L.__data)):Q.isMatrix3?(L.__data[0]=Q.elements[0],L.__data[1]=Q.elements[1],L.__data[2]=Q.elements[2],L.__data[3]=0,L.__data[4]=Q.elements[3],L.__data[5]=Q.elements[4],L.__data[6]=Q.elements[5],L.__data[7]=0,L.__data[8]=Q.elements[6],L.__data[9]=Q.elements[7],L.__data[10]=Q.elements[8],L.__data[11]=0):(Q.toArray(L.__data,Z),Z+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,E,y,R){const w=b.value,C=E+"_"+y;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{const P=R[C];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return R[C]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(b){const E=b.uniforms;let y=0;const R=16;for(let C=0,P=E.length;C<P;C++){const v=Array.isArray(E[C])?E[C]:[E[C]];for(let M=0,L=v.length;M<L;M++){const G=v[M],q=Array.isArray(G.value)?G.value:[G.value];for(let Z=0,J=q.length;Z<J;Z++){const Q=q[Z],ie=_(Q),Y=y%R,pe=Y%ie.boundary,Se=Y+pe;y+=pe,Se!==0&&R-Se<ie.storage&&(y+=R-Se),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ie.storage}}}const w=y%R;return w>0&&(y+=R-w),b.__size=y,b.__cache={},this}function _(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){const E=b.target;E.removeEventListener("dispose",m);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class hg{constructor(e={}){const{canvas:t=kh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=Sn;let w=0,C=0,P=null,v=-1,M=null;const L=new Wt,G=new Wt;let q=null;const Z=new ke(0);let J=0,Q=t.width,ie=t.height,Y=1,pe=null,Se=null;const Ue=new Wt(0,0,Q,ie),it=new Wt(0,0,Q,ie);let yt=!1;const Dt=new nl;let gt=!1,ee=!1;const se=new mt,be=new O,Ye=new Wt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function en(){return P===null?Y:1}let I=i;function Ft(S,F){return t.getContext(S,F)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xo}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",U,!1),I===null){const F="webgl2";if(I=Ft(F,S),I===null)throw Ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ke,Ve,Ae,St,Te,nt,Bt,Rt,A,x,H,K,ne,j,Le,ue,we,Ie,oe,xe,We,De,_e,Qe;function z(){Ke=new y0(I),Ke.init(),De=new ig(I,Ke),Ve=new p0(I,Ke,e,De),Ae=new tg(I,Ke),Ve.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),St=new E0(I),Te=new Hm,nt=new ng(I,Ke,Ae,Te,Ve,De,St),Bt=new g0(y),Rt=new M0(y),A=new Pf(I),_e=new f0(I,A),x=new S0(I,A,St,_e),H=new w0(I,x,A,St),oe=new T0(I,Ve,nt),ue=new m0(Te),K=new Gm(y,Bt,Rt,Ke,Ve,_e,ue),ne=new cg(y,Te),j=new Wm,Le=new Km(Ke),Ie=new h0(y,Bt,Rt,Ae,H,p,l),we=new Qm(y,H,Ve),Qe=new ug(I,St,Ve,Ae),xe=new d0(I,Ke,St),We=new b0(I,Ke,St),St.programs=K.programs,y.capabilities=Ve,y.extensions=Ke,y.properties=Te,y.renderLists=j,y.shadowMap=we,y.state=Ae,y.info=St}z();const ae=new og(y,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Ke.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ke.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(Q,ie,!1))},this.getSize=function(S){return S.set(Q,ie)},this.setSize=function(S,F,V=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=S,ie=F,t.width=Math.floor(S*Y),t.height=Math.floor(F*Y),V===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Q*Y,ie*Y).floor()},this.setDrawingBufferSize=function(S,F,V){Q=S,ie=F,Y=V,t.width=Math.floor(S*V),t.height=Math.floor(F*V),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Ue)},this.setViewport=function(S,F,V,X){S.isVector4?Ue.set(S.x,S.y,S.z,S.w):Ue.set(S,F,V,X),Ae.viewport(L.copy(Ue).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy(it)},this.setScissor=function(S,F,V,X){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,F,V,X),Ae.scissor(G.copy(it).multiplyScalar(Y).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){Ae.setScissorTest(yt=S)},this.setOpaqueSort=function(S){pe=S},this.setTransparentSort=function(S){Se=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,V=!0){let X=0;if(S){let B=!1;if(P!==null){const re=P.texture.format;B=re===Jo||re===Zo||re===Ko}if(B){const re=P.texture.type,ye=re===ti||re===qi||re===$s||re===Ks||re===Yo||re===jo,Pe=Ie.getClearColor(),Ee=Ie.getClearAlpha(),qe=Pe.r,je=Pe.g,Be=Pe.b;ye?(g[0]=qe,g[1]=je,g[2]=Be,g[3]=Ee,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=qe,_[1]=je,_[2]=Be,_[3]=Ee,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}F&&(X|=I.DEPTH_BUFFER_BIT),V&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Ie.dispose(),j.dispose(),Le.dispose(),Te.dispose(),Bt.dispose(),Rt.dispose(),H.dispose(),_e.dispose(),Qe.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",le),ae.removeEventListener("sessionend",ge),Me.stop()};function he(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=St.autoReset,F=we.enabled,V=we.autoUpdate,X=we.needsUpdate,B=we.type;z(),St.autoReset=S,we.enabled=F,we.autoUpdate=V,we.needsUpdate=X,we.type=B}function U(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function D(S){const F=S.target;F.removeEventListener("dispose",D),k(F)}function k(S){$(S),Te.remove(S)}function $(S){const F=Te.get(S).programs;F!==void 0&&(F.forEach(function(V){K.releaseProgram(V)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,V,X,B,re){F===null&&(F=Ne);const ye=B.isMesh&&B.matrixWorld.determinant()<0,Pe=Ce(S,F,V,X,B);Ae.setMaterial(X,ye);let Ee=V.index,qe=1;if(X.wireframe===!0){if(Ee=x.getWireframeAttribute(V),Ee===void 0)return;qe=2}const je=V.drawRange,Be=V.attributes.position;let ut=je.start*qe,Pt=(je.start+je.count)*qe;re!==null&&(ut=Math.max(ut,re.start*qe),Pt=Math.min(Pt,(re.start+re.count)*qe)),Ee!==null?(ut=Math.max(ut,0),Pt=Math.min(Pt,Ee.count)):Be!=null&&(ut=Math.max(ut,0),Pt=Math.min(Pt,Be.count));const Vt=Pt-ut;if(Vt<0||Vt===1/0)return;_e.setup(B,X,Pe,V,Ee);let zt,Ut=xe;if(Ee!==null&&(zt=A.get(Ee),Ut=We,Ut.setIndex(zt)),B.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*en()),Ut.setMode(I.LINES)):Ut.setMode(I.TRIANGLES);else if(B.isLine){let He=X.linewidth;He===void 0&&(He=1),Ae.setLineWidth(He*en()),B.isLineSegments?Ut.setMode(I.LINES):B.isLineLoop?Ut.setMode(I.LINE_LOOP):Ut.setMode(I.LINE_STRIP)}else B.isPoints?Ut.setMode(I.POINTS):B.isSprite&&Ut.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))Ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const He=B._multiDrawStarts,kt=B._multiDrawCounts,vt=B._multiDrawCount,bn=Ee?A.get(Ee).bytesPerElement:1,Zi=Te.get(X).currentProgram.getUniforms();for(let En=0;En<vt;En++)Zi.setValue(I,"_gl_DrawID",En),Ut.render(He[En]/bn,kt[En])}else if(B.isInstancedMesh)Ut.renderInstances(ut,Vt,B.count);else if(V.isInstancedBufferGeometry){const He=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,kt=Math.min(V.instanceCount,He);Ut.renderInstances(ut,Vt,kt)}else Ut.render(ut,Vt)};function te(S,F,V){S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=_n,S.needsUpdate=!0,Ct(S,F,V),S.side=Ii,S.needsUpdate=!0,Ct(S,F,V),S.side=sn):Ct(S,F,V)}this.compile=function(S,F,V=null){V===null&&(V=S),f=Le.get(V),f.init(F),E.push(f),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==V&&S.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const X=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const re=B.material;if(re)if(Array.isArray(re))for(let ye=0;ye<re.length;ye++){const Pe=re[ye];te(Pe,V,B),X.add(Pe)}else te(re,V,B),X.add(re)}),f=E.pop(),X},this.compileAsync=function(S,F,V=null){const X=this.compile(S,F,V);return new Promise(B=>{function re(){if(X.forEach(function(ye){Te.get(ye).currentProgram.isReady()&&X.delete(ye)}),X.size===0){B(S);return}setTimeout(re,10)}Ke.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let W=null;function fe(S){W&&W(S)}function le(){Me.stop()}function ge(){Me.start()}const Me=new au;Me.setAnimationLoop(fe),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(S){W=S,ae.setAnimationLoop(S),S===null?Me.stop():Me.start()},ae.addEventListener("sessionstart",le),ae.addEventListener("sessionend",ge),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,F,P),f=Le.get(S,E.length),f.init(F),E.push(f),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Dt.setFromProjectionMatrix(se,ei,F.reversedDepth),ee=this.localClippingEnabled,gt=ue.init(this.clippingPlanes,ee),m=j.get(S,b.length),m.init(),b.push(m),ae.enabled===!0&&ae.isPresenting===!0){const re=y.xr.getDepthSensingMesh();re!==null&&Oe(re,F,-1/0,y.sortObjects)}Oe(S,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(pe,Se),lt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,lt&&Ie.addToRenderList(m,S),this.info.render.frame++,gt===!0&&ue.beginShadows();const V=f.state.shadowsArray;we.render(V,S,F),gt===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(f.setupLights(),F.isArrayCamera){const re=F.cameras;if(B.length>0)for(let ye=0,Pe=re.length;ye<Pe;ye++){const Ee=re[ye];ct(X,B,S,Ee)}lt&&Ie.render(S);for(let ye=0,Pe=re.length;ye<Pe;ye++){const Ee=re[ye];et(m,S,Ee,Ee.viewport)}}else B.length>0&&ct(X,B,S,F),lt&&Ie.render(S),et(m,S,F);P!==null&&C===0&&(nt.updateMultisampleRenderTarget(P),nt.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(y,S,F),_e.resetDefaultState(),v=-1,M=null,E.pop(),E.length>0?(f=E[E.length-1],gt===!0&&ue.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Oe(S,F,V,X){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Dt.intersectsSprite(S)){X&&Ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(se);const ye=H.update(S),Pe=S.material;Pe.visible&&m.push(S,ye,Pe,V,Ye.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Dt.intersectsObject(S))){const ye=H.update(S),Pe=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ye.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ye.copy(ye.boundingSphere.center)),Ye.applyMatrix4(S.matrixWorld).applyMatrix4(se)),Array.isArray(Pe)){const Ee=ye.groups;for(let qe=0,je=Ee.length;qe<je;qe++){const Be=Ee[qe],ut=Pe[Be.materialIndex];ut&&ut.visible&&m.push(S,ye,ut,V,Ye.z,Be)}}else Pe.visible&&m.push(S,ye,Pe,V,Ye.z,null)}}const re=S.children;for(let ye=0,Pe=re.length;ye<Pe;ye++)Oe(re[ye],F,V,X)}function et(S,F,V,X){const B=S.opaque,re=S.transmissive,ye=S.transparent;f.setupLightsView(V),gt===!0&&ue.setGlobalState(y.clippingPlanes,V),X&&Ae.viewport(L.copy(X)),B.length>0&&me(B,F,V),re.length>0&&me(re,F,V),ye.length>0&&me(ye,F,V),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function ct(S,F,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Yi(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?ar:ti,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const re=f.state.transmissionRenderTarget[X.id],ye=X.viewport||L;re.setSize(ye.z*y.transmissionResolutionScale,ye.w*y.transmissionResolutionScale);const Pe=y.getRenderTarget(),Ee=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(re),y.getClearColor(Z),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Ie.render(V);const je=y.toneMapping;y.toneMapping=Ci;const Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),gt===!0&&ue.setGlobalState(y.clippingPlanes,X),me(S,V,X),nt.updateMultisampleRenderTarget(re),nt.updateRenderTargetMipmap(re),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Pt=0,Vt=F.length;Pt<Vt;Pt++){const zt=F[Pt],Ut=zt.object,He=zt.geometry,kt=zt.material,vt=zt.group;if(kt.side===sn&&Ut.layers.test(X.layers)){const bn=kt.side;kt.side=_n,kt.needsUpdate=!0,Xe(Ut,V,X,He,kt,vt),kt.side=bn,kt.needsUpdate=!0,ut=!0}}ut===!0&&(nt.updateMultisampleRenderTarget(re),nt.updateRenderTargetMipmap(re))}y.setRenderTarget(Pe,Ee,qe),y.setClearColor(Z,J),Be!==void 0&&(X.viewport=Be),y.toneMapping=je}function me(S,F,V){const X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,re=S.length;B<re;B++){const ye=S[B],Pe=ye.object,Ee=ye.geometry,qe=ye.group;let je=ye.material;je.allowOverride===!0&&X!==null&&(je=X),Pe.layers.test(V.layers)&&Xe(Pe,F,V,Ee,je,qe)}}function Xe(S,F,V,X,B,re){S.onBeforeRender(y,F,V,X,B,re),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(y,F,V,X,S,re),B.transparent===!0&&B.side===sn&&B.forceSinglePass===!1?(B.side=_n,B.needsUpdate=!0,y.renderBufferDirect(V,F,X,B,S,re),B.side=Ii,B.needsUpdate=!0,y.renderBufferDirect(V,F,X,B,S,re),B.side=sn):y.renderBufferDirect(V,F,X,B,S,re),S.onAfterRender(y,F,V,X,B,re)}function Ct(S,F,V){F.isScene!==!0&&(F=Ne);const X=Te.get(S),B=f.state.lights,re=f.state.shadowsArray,ye=B.state.version,Pe=K.getParameters(S,B.state,re,F,V),Ee=K.getProgramCacheKey(Pe);let qe=X.programs;X.environment=S.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(S.isMeshStandardMaterial?Rt:Bt).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,qe===void 0&&(S.addEventListener("dispose",D),qe=new Map,X.programs=qe);let je=qe.get(Ee);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===ye)return bt(S,Pe),je}else Pe.uniforms=K.getUniforms(S),S.onBeforeCompile(Pe,y),je=K.acquireProgram(Pe,Ee),qe.set(Ee,je),X.uniforms=Pe.uniforms;const Be=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Be.clippingPlanes=ue.uniform),bt(S,Pe),X.needsLights=Re(S),X.lightsStateVersion=ye,X.needsLights&&(Be.ambientLightColor.value=B.state.ambient,Be.lightProbe.value=B.state.probe,Be.directionalLights.value=B.state.directional,Be.directionalLightShadows.value=B.state.directionalShadow,Be.spotLights.value=B.state.spot,Be.spotLightShadows.value=B.state.spotShadow,Be.rectAreaLights.value=B.state.rectArea,Be.ltc_1.value=B.state.rectAreaLTC1,Be.ltc_2.value=B.state.rectAreaLTC2,Be.pointLights.value=B.state.point,Be.pointLightShadows.value=B.state.pointShadow,Be.hemisphereLights.value=B.state.hemi,Be.directionalShadowMap.value=B.state.directionalShadowMap,Be.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Be.spotShadowMap.value=B.state.spotShadowMap,Be.spotLightMatrix.value=B.state.spotLightMatrix,Be.spotLightMap.value=B.state.spotLightMap,Be.pointShadowMap.value=B.state.pointShadowMap,Be.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=je,X.uniformsList=null,je}function Mt(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Hr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function bt(S,F){const V=Te.get(S);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Ce(S,F,V,X,B){F.isScene!==!0&&(F=Ne),nt.resetTextureUnits();const re=F.fog,ye=X.isMeshStandardMaterial?F.environment:null,Pe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bs,Ee=(X.isMeshStandardMaterial?Rt:Bt).get(X.envMap||ye),qe=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,je=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Be=!!V.morphAttributes.position,ut=!!V.morphAttributes.normal,Pt=!!V.morphAttributes.color;let Vt=Ci;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Vt=y.toneMapping);const zt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ut=zt!==void 0?zt.length:0,He=Te.get(X),kt=f.state.lights;if(gt===!0&&(ee===!0||S!==M)){const dn=S===M&&X.id===v;ue.setState(X,S,dn)}let vt=!1;X.version===He.__version?(He.needsLights&&He.lightsStateVersion!==kt.state.version||He.outputColorSpace!==Pe||B.isBatchedMesh&&He.batching===!1||!B.isBatchedMesh&&He.batching===!0||B.isBatchedMesh&&He.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&He.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&He.instancing===!1||!B.isInstancedMesh&&He.instancing===!0||B.isSkinnedMesh&&He.skinning===!1||!B.isSkinnedMesh&&He.skinning===!0||B.isInstancedMesh&&He.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&He.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&He.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&He.instancingMorph===!1&&B.morphTexture!==null||He.envMap!==Ee||X.fog===!0&&He.fog!==re||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ue.numPlanes||He.numIntersection!==ue.numIntersection)||He.vertexAlphas!==qe||He.vertexTangents!==je||He.morphTargets!==Be||He.morphNormals!==ut||He.morphColors!==Pt||He.toneMapping!==Vt||He.morphTargetsCount!==Ut)&&(vt=!0):(vt=!0,He.__version=X.version);let bn=He.currentProgram;vt===!0&&(bn=Ct(X,F,B));let Zi=!1,En=!1,Cs=!1;const Gt=bn.getUniforms(),Ln=He.uniforms;if(Ae.useProgram(bn.program)&&(Zi=!0,En=!0,Cs=!0),X.id!==v&&(v=X.id,En=!0),Zi||M!==S){Ae.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Gt.setValue(I,"projectionMatrix",S.projectionMatrix),Gt.setValue(I,"viewMatrix",S.matrixWorldInverse);const Mn=Gt.map.cameraPosition;Mn!==void 0&&Mn.setValue(I,be.setFromMatrixPosition(S.matrixWorld)),Ve.logarithmicDepthBuffer&&Gt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Gt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,En=!0,Cs=!0)}if(B.isSkinnedMesh){Gt.setOptional(I,B,"bindMatrix"),Gt.setOptional(I,B,"bindMatrixInverse");const dn=B.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Gt.setValue(I,"boneTexture",dn.boneTexture,nt))}B.isBatchedMesh&&(Gt.setOptional(I,B,"batchingTexture"),Gt.setValue(I,"batchingTexture",B._matricesTexture,nt),Gt.setOptional(I,B,"batchingIdTexture"),Gt.setValue(I,"batchingIdTexture",B._indirectTexture,nt),Gt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Gt.setValue(I,"batchingColorTexture",B._colorsTexture,nt));const In=V.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&oe.update(B,V,bn),(En||He.receiveShadow!==B.receiveShadow)&&(He.receiveShadow=B.receiveShadow,Gt.setValue(I,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ln.envMap.value=Ee,Ln.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),En&&(Gt.setValue(I,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Ze(Ln,Cs),re&&X.fog===!0&&ne.refreshFogUniforms(Ln,re),ne.refreshMaterialUniforms(Ln,X,Y,ie,f.state.transmissionRenderTarget[S.id]),Hr.upload(I,Mt(He),Ln,nt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hr.upload(I,Mt(He),Ln,nt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Gt.setValue(I,"center",B.center),Gt.setValue(I,"modelViewMatrix",B.modelViewMatrix),Gt.setValue(I,"normalMatrix",B.normalMatrix),Gt.setValue(I,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const dn=X.uniformsGroups;for(let Mn=0,da=dn.length;Mn<da;Mn++){const Di=dn[Mn];Qe.update(Di,bn),Qe.bind(Di,bn)}}return bn}function Ze(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Re(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,F,V){const X=Te.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Te.get(S.texture).__webglTexture=F,Te.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const V=Te.get(S);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const ze=I.createFramebuffer();this.setRenderTarget=function(S,F=0,V=0){P=S,w=F,C=V;let X=!0,B=null,re=!1,ye=!1;if(S){const Ee=Te.get(S);if(Ee.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Ee.__webglFramebuffer===void 0)nt.setupRenderTarget(S);else if(Ee.__hasExternalTextures)nt.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Be=S.depthTexture;if(Ee.__boundDepthTexture!==Be){if(Be!==null&&Te.has(Be)&&(S.width!==Be.image.width||S.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(S)}}const qe=S.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ye=!0);const je=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(je[F])?B=je[F][V]:B=je[F],re=!0):S.samples>0&&nt.useMultisampledRTT(S)===!1?B=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(je)?B=je[V]:B=je,L.copy(S.viewport),G.copy(S.scissor),q=S.scissorTest}else L.copy(Ue).multiplyScalar(Y).floor(),G.copy(it).multiplyScalar(Y).floor(),q=yt;if(V!==0&&(B=ze),Ae.bindFramebuffer(I.FRAMEBUFFER,B)&&X&&Ae.drawBuffers(S,B),Ae.viewport(L),Ae.scissor(G),Ae.setScissorTest(q),re){const Ee=Te.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,V)}else if(ye){const Ee=F;for(let qe=0;qe<S.textures.length;qe++){const je=Te.get(S.textures[qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qe,je.__webglTexture,V,Ee)}}else if(S!==null&&V!==0){const Ee=Te.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,V)}v=-1},this.readRenderTargetPixels=function(S,F,V,X,B,re,ye,Pe=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){Ae.bindFramebuffer(I.FRAMEBUFFER,Ee);try{const qe=S.textures[Pe],je=qe.format,Be=qe.type;if(!Ve.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-X&&V>=0&&V<=S.height-B&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe),I.readPixels(F,V,X,B,De.convert(je),De.convert(Be),re))}finally{const qe=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(S,F,V,X,B,re,ye,Pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee)if(F>=0&&F<=S.width-X&&V>=0&&V<=S.height-B){Ae.bindFramebuffer(I.FRAMEBUFFER,Ee);const qe=S.textures[Pe],je=qe.format,Be=qe.type;if(!Ve.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ut),I.bufferData(I.PIXEL_PACK_BUFFER,re.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe),I.readPixels(F,V,X,B,De.convert(je),De.convert(Be),0);const Pt=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,Pt);const Vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Gh(I,Vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ut),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,re),I.deleteBuffer(ut),I.deleteSync(Vt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,V=0){const X=Math.pow(2,-V),B=Math.floor(S.image.width*X),re=Math.floor(S.image.height*X),ye=F!==null?F.x:0,Pe=F!==null?F.y:0;nt.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ye,Pe,B,re),Ae.unbindTexture()};const Et=I.createFramebuffer(),tn=I.createFramebuffer();this.copyTextureToTexture=function(S,F,V=null,X=null,B=0,re=null){re===null&&(B!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=B,B=0):re=0);let ye,Pe,Ee,qe,je,Be,ut,Pt,Vt;const zt=S.isCompressedTexture?S.mipmaps[re]:S.image;if(V!==null)ye=V.max.x-V.min.x,Pe=V.max.y-V.min.y,Ee=V.isBox3?V.max.z-V.min.z:1,qe=V.min.x,je=V.min.y,Be=V.isBox3?V.min.z:0;else{const In=Math.pow(2,-B);ye=Math.floor(zt.width*In),Pe=Math.floor(zt.height*In),S.isDataArrayTexture?Ee=zt.depth:S.isData3DTexture?Ee=Math.floor(zt.depth*In):Ee=1,qe=0,je=0,Be=0}X!==null?(ut=X.x,Pt=X.y,Vt=X.z):(ut=0,Pt=0,Vt=0);const Ut=De.convert(F.format),He=De.convert(F.type);let kt;F.isData3DTexture?(nt.setTexture3D(F,0),kt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(nt.setTexture2DArray(F,0),kt=I.TEXTURE_2D_ARRAY):(nt.setTexture2D(F,0),kt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const vt=I.getParameter(I.UNPACK_ROW_LENGTH),bn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Zi=I.getParameter(I.UNPACK_SKIP_PIXELS),En=I.getParameter(I.UNPACK_SKIP_ROWS),Cs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,zt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Be);const Gt=S.isDataArrayTexture||S.isData3DTexture,Ln=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const In=Te.get(S),dn=Te.get(F),Mn=Te.get(In.__renderTarget),da=Te.get(dn.__renderTarget);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,da.__webglFramebuffer);for(let Di=0;Di<Ee;Di++)Gt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,B,Be+Di),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(F).__webglTexture,re,Vt+Di)),I.blitFramebuffer(qe,je,ye,Pe,ut,Pt,ye,Pe,I.DEPTH_BUFFER_BIT,I.NEAREST);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Te.has(S)){const In=Te.get(S),dn=Te.get(F);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,Et),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,tn);for(let Mn=0;Mn<Ee;Mn++)Gt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,In.__webglTexture,B,Be+Mn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,In.__webglTexture,B),Ln?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dn.__webglTexture,re,Vt+Mn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dn.__webglTexture,re),B!==0?I.blitFramebuffer(qe,je,ye,Pe,ut,Pt,ye,Pe,I.COLOR_BUFFER_BIT,I.NEAREST):Ln?I.copyTexSubImage3D(kt,re,ut,Pt,Vt+Mn,qe,je,ye,Pe):I.copyTexSubImage2D(kt,re,ut,Pt,qe,je,ye,Pe);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ln?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(kt,re,ut,Pt,Vt,ye,Pe,Ee,Ut,He,zt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(kt,re,ut,Pt,Vt,ye,Pe,Ee,Ut,zt.data):I.texSubImage3D(kt,re,ut,Pt,Vt,ye,Pe,Ee,Ut,He,zt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,re,ut,Pt,ye,Pe,Ut,He,zt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,re,ut,Pt,zt.width,zt.height,Ut,zt.data):I.texSubImage2D(I.TEXTURE_2D,re,ut,Pt,ye,Pe,Ut,He,zt);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zi),I.pixelStorei(I.UNPACK_SKIP_ROWS,En),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Cs),re===0&&F.generateMipmaps&&I.generateMipmap(kt),Ae.unbindTexture()},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&nt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?nt.setTextureCube(S,0):S.isData3DTexture?nt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?nt.setTexture2DArray(S,0):nt.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){w=0,C=0,P=null,Ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const xn={x:0,z:-3},ur=260.5,Pi=[{x0:-5.4,x1:5.4,z0:-10,z1:24,y:0,kind:"ground",theme:"jungle"},{x0:-5.2,x1:5.2,z0:28.4,z1:48,y:0,kind:"ground",theme:"ruins"},{x0:-2.25,x1:2.25,z0:48,z1:60,y:0,kind:"bridge"},{x0:-5.4,x1:5.4,z0:60,z1:84,y:0,kind:"ground",theme:"ruins"},{x0:-5,x1:5,z0:88.8,z1:108,y:0,kind:"ground",theme:"temple"},{x0:-5.4,x1:5.4,z0:112.5,z1:132,y:0,kind:"ground",theme:"temple"},{x0:-2.3,x1:2.3,z0:132,z1:144,y:0,kind:"bridge"},{x0:-5.4,x1:5.4,z0:144,z1:166,y:0,kind:"ground",theme:"temple"},{x0:-5,x1:5,z0:170.6,z1:188,y:0,kind:"ground",theme:"ridge"},{x0:-5.4,x1:5.4,z0:192.5,z1:212,y:0,kind:"ground",theme:"ridge"},{x0:-5,x1:5,z0:216.5,z1:232,y:0,kind:"ground",theme:"ridge"},{x0:-2.35,x1:2.35,z0:232,z1:243,y:0,kind:"bridge"},{x0:-5.6,x1:5.6,z0:243,z1:268,y:0,kind:"ground",theme:"finish"}],fg=[];for(let n=0;n<Pi.length-1;n++){const e=Pi[n],t=Pi[n+1];t.z0-e.z1>.1&&fg.push({z0:e.z1,z1:t.z0})}const ea=[{z:66,x:-4.25,spawnZ:63.6},{z:120,x:4.25,spawnZ:117.6},{z:150,x:-4.25,spawnZ:147.6},{z:176,x:4.1,spawnZ:173.6},{z:221,x:-4.4,spawnZ:218.6}],ta=[{start:-3,end:88,name:"JUNGLE RUINS",tag:"SECTOR 1 OF 3",blurb:"Where the wild things run"},{start:88,end:168,name:"TEMPLE FALLS",tag:"SECTOR 2 OF 3",blurb:"Mind the river and the ruins"},{start:168,end:ur,name:"SUNSET RIDGE",tag:"SECTOR 3 OF 3",blurb:"One last dash into the golden hour"}],ol=[];function _t(n,e,t="wood",i=0){ol.push({x:n,z:e,type:t,level:i})}function ri(n,e,t="wood"){for(const i of e)_t(i,n,t)}function kn(n,e,t=2,i="wood"){for(let s=0;s<t;s++)_t(n,e,i,s)}ri(6,[-1.2,0,1.2]);_t(-3.5,11);_t(3.2,13,"bounce");_t(-1.2,16);kn(0,16,2);_t(1.2,16);_t(-3.7,19.5);_t(1.6,19.5,"tnt");_t(-3.5,39);ri(42,[-1.2,0,1.2]);_t(0,44,"mask");_t(-3.6,45.8);_t(3.6,45.8);_t(0,52,"tnt");kn(-1.25,56,2);kn(1.25,56,2);ri(79.2,[-2.34,-1.17,0,1.17,2.34]);_t(3.8,81.4,"bounce");_t(-3.9,81.4,"iron");_t(-2.7,81.4,"tnt");ri(93,[-1.17,0,1.17]);_t(3.5,98);ri(103.3,[-1.17,0,1.17]);_t(0,105.6,"tnt");_t(3.8,106.8);kn(-1.25,116.5,2);kn(1.25,116.5,2);_t(3.7,124.5);_t(-3.6,128,"bounce");_t(0,136,"tnt");kn(-1.3,140,2);kn(1.3,140,2);ri(155,[-1.17,0,1.17]);_t(-3.3,158,"tnt");_t(3,157,"mask");_t(3.6,153.5,"iron");_t(2.35,153.5,"tnt");ri(182.5,[-1.75,-.58,.58,1.75]);_t(3.5,184.5,"bounce");_t(-3.7,183.4,"iron");_t(-2.725,183.4,"tnt");kn(-1.25,201,2);kn(0,201,2);kn(1.25,201,2);_t(3.35,203,"tnt");ri(224.8,[-1.17,0,1.17]);_t(-3.4,225.6,"bounce");_t(3.6,227.2,"iron");_t(2.4,227.2,"tnt");ri(236.5,[-1.17,0,1.17]);kn(-3.65,247.5,2);kn(3.65,247.5,2);ri(254,[-1.17,0,1.17]);const dg=[{type:"crab",x:0,z:36,min:-2.8,max:2.8,speed:2.2,dir:1},{type:"boar",x:0,z:72,min:69,max:76.5,speed:2.2,dir:1},{type:"crab",x:0,z:101,min:-3.3,max:3.3,speed:2.8,dir:-1},{type:"boar",x:0,z:125.5,min:123,max:130,speed:2,dir:1},{type:"crab",x:0,z:158.5,min:-2.5,max:2.5,speed:3,dir:1},{type:"boar",x:-.9,z:163.6,min:161.2,max:164.8,speed:2.2,dir:-1},{type:"crab",x:0,z:197,min:-3.8,max:3.8,speed:2.8,dir:1},{type:"crab",x:1,z:207.5,min:-2.5,max:3.8,speed:3.1,dir:-1},{type:"boar",x:0,z:228.6,min:226.6,max:230.4,speed:2.4,dir:1}],nr=[];function ft(n,e,t,i,s,r=1.08){for(let a=0;a<s;a++){const o=s===1?.5:a/(s-1);nr.push({x:n+(t-n)*o,y:r,z:e+(i-e)*o})}}function Ki(n,e,t,i,s=1.65,r=1.08){for(let a=0;a<i;a++){const o=a/(i-1);nr.push({x:n,y:r+Math.sin(Math.PI*o)*s,z:e+(t-e)*o})}}ft(0,.6,0,4.4,4);ft(-3.3,7.2,-3.3,10.2,3);ft(3.4,8.2,3.4,11.2,3);Ki(0,21.5,30.4,8,1.72);ft(3.3,30.8,3.3,34.2,3);ft(-3.6,31.2,-3.6,35.4,4);ft(0,38.4,0,40.2,2);ft(-1.75,49.2,-1.75,51.8,3);ft(1.75,49.2,1.75,51.8,3);ft(0,57.6,0,59.2,2);ft(0,61,0,64.4,4);ft(-3.5,68.2,-3.5,71.4,3);ft(3.5,68.2,3.5,71.4,3);ft(0,74,0,77,3);Ki(0,83.2,85.2,2,.3);Ki(0,87.6,90.1,2,.35);ft(-2.8,90.3,-2.8,92.6,3);ft(3.4,90.2,3.4,94.4,4);Ki(0,107.2,113.4,6,1.68);ft(0,121.3,0,124.1,3);ft(-1.75,133.2,-1.75,137.2,3);ft(1.75,133.2,1.75,137.2,3);ft(0,142.2,0,143.2,1);ft(0,145.2,0,147,2);ft(-3.6,150.5,-3.6,154,3);ft(-2.6,160.6,-2.6,162.6,2);Ki(0,165.2,171.4,6,1.68);ft(0,172,0,174.2,2);ft(3.4,177.8,3.4,180.8,3);ft(0,185.8,0,187.2,1);Ki(0,187.1,193.5,6,1.68);ft(-4,194.6,-4,198.4,4);ft(3.2,196.4,3.2,199.4,3);ft(0,204.8,0,206.6,2);Ki(0,211.1,217.6,6,1.68);ft(0,218,0,220.2,2);ft(-4.4,222.4,-4.4,225,3);ft(-1.75,233.2,-1.75,235.2,2);ft(1.75,233.2,1.75,235.2,2);ft(0,238.2,0,242.2,4);ft(0,244,0,247,3);ft(0,249,0,252.4,4);ft(0,256.6,0,259.8,4);const hu=[{x:3.2,y:4.1,z:13,name:"EMERALD GEM",color:3532452,css:"#3df0ad"},{x:0,y:2.82,z:86.45,name:"SAPPHIRE GEM",color:4762111,css:"#5bb6ff"},{x:3.5,y:4.1,z:184.5,name:"RUBY GEM",color:16732271,css:"#ff5d7c"}],pg=[{x:3.9,z:130.6,y:1.25},{x:-3.6,z:178.5,y:1.25}],aa=nr.length,ll=ol.length,ji=hu.length;function fu(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new fn;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=bc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][d]);const g=bc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function bc(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new vn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<t;g++){const _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const Bs=new O;function Un(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Bs.copy(e),Bs[i]=0,Bs.normalize();const c=.5*a/(a+o),u=1-Bs.angleTo(n)/l;return Math.sign(Bs[t])===1?u*c:o/(a+o)+c+c*(1-u)}class dt extends Kt{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new O,c=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new O,m=.5/a;for(let f=0,b=0;f<h.length;f+=3,b+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[b+0]=Un(_,c,"z","y",r,i),p[b+1]=1-Un(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[b+0]=1-Un(_,c,"z","y",r,i),p[b+1]=1-Un(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[b+0]=1-Un(_,c,"x","z",r,e),p[b+1]=Un(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[b+0]=1-Un(_,c,"x","z",r,e),p[b+1]=1-Un(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[b+0]=1-Un(_,c,"x","y",r,e),p[b+1]=1-Un(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[b+0]=Un(_,c,"x","y",r,e),p[b+1]=1-Un(_,c,"y","x",r,t);break}}static fromJSON(e){return new dt(e.width,e.height,e.depth,e.segments,e.radius)}}function Bn(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function rn(n,e,t,{repeat:i=!0,aniso:s=4}={}){const r=document.createElement("canvas");r.width=n,r.height=e;const a=r.getContext("2d");t(a,n,e);const o=new yf(r);return o.colorSpace=Sn,i&&(o.wrapS=o.wrapT=js),o.anisotropy=s,o}function cl(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function Xa(n,e,t,i,s="grass"){return rn(256,256,(r,a,o)=>{const l=Bn(n);r.fillStyle=e,r.fillRect(0,0,a,o);for(let c=0;c<210;c++){r.fillStyle=t[Math.floor(l()*t.length)],r.globalAlpha=.22+l()*.35;const u=l()*a,h=l()*o,d=8+l()*28;r.beginPath(),r.ellipse(u,h,d,d*(.4+l()*.5),l()*Math.PI,0,Math.PI*2),r.fill()}if(r.globalAlpha=1,s==="grass"||s==="ridge")for(let c=0;c<520;c++){const u=l()*a,h=l()*o;r.strokeStyle=i[Math.floor(l()*i.length)],r.globalAlpha=.25+l()*.45,r.lineWidth=1+l(),r.beginPath(),r.moveTo(u,h),r.quadraticCurveTo(u+(l()-.5)*7,h-4-l()*7,u+(l()-.5)*10,h-6-l()*8),r.stroke()}else for(let c=0;c<26;c++){const u=l()*a,h=l()*o;r.fillStyle="rgba(70,130,70,0.28)",r.beginPath(),r.ellipse(u,h,8+l()*22,5+l()*12,l()*3,0,Math.PI*6),r.fill()}r.globalAlpha=1})}function qa(n,e,t,i,s,r="rgba(80,140,68,0.4)"){return rn(256,256,(a,o,l)=>{const c=Bn(n);a.fillStyle=e,a.fillRect(0,0,o,l);const u=4,h=4,d=l/u;for(let p=0;p<u;p++){const g=p%2?o/h/2:0;for(let _=-1;_<=h;_++){const m=o/h,f=_*m+g,b=p*d;a.fillStyle=c()>.5?i:s,cl(a,f+3,b+3,m-6,d-6,7),a.fill(),a.strokeStyle=t,a.lineWidth=4,a.stroke(),a.globalAlpha=.25;for(let E=0;E<4;E++)a.fillStyle=c()>.5?"#fff3d4":"#4b3a2a",a.beginPath(),a.arc(f+8+c()*(m-16),b+8+c()*(d-16),1+c()*4,0,Math.PI*2),a.fill();a.globalAlpha=1}}for(let p=0;p<15;p++)a.fillStyle=r,a.beginPath(),a.ellipse(c()*o,c()*l,10+c()*26,4+c()*10,c()*3,0,Math.PI*2),a.fill();a.strokeStyle="rgba(55,36,24,0.45)",a.lineWidth=1.5;for(let p=0;p<7;p++){let g=c()*o,_=c()*l;a.beginPath(),a.moveTo(g,_);for(let m=0;m<4;m++)g+=(c()-.5)*30,_+=(c()-.5)*30,a.lineTo(g,_);a.stroke()}})}function mg(){return rn(256,256,(n,e,t)=>{const i=Bn(904),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#7d4b2c"),s.addColorStop(.45,"#663b24"),s.addColorStop(1,"#3d2a2d"),n.fillStyle=s,n.fillRect(0,0,e,t);for(let r=0;r<9;r++){const a=25+r*27+i()*10;n.strokeStyle=r%2?"rgba(255,190,120,0.16)":"rgba(30,16,10,0.28)",n.lineWidth=4+i()*7,n.beginPath(),n.moveTo(0,a);for(let o=0;o<=e;o+=16)n.lineTo(o,a+Math.sin(o*.04+r)*7+(i()-.5)*5);n.stroke()}for(let r=0;r<42;r++){const a=i()*e,o=30+i()*(t-50),l=5+i()*15;n.fillStyle=`rgba(${90+i()*50|0},${78+i()*40|0},${76+i()*40|0},0.7)`,n.beginPath(),n.ellipse(a,o,l,l*(.5+i()*.4),i()*3,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,220,170,0.16)",n.beginPath(),n.ellipse(a-l*.2,o-l*.2,l*.45,l*.2,0,0,Math.PI*2),n.fill()}for(let r=0;r<38;r++){const a=i()*e,o=12+i()*34;n.fillStyle=r%3?"rgba(52,101,44,0.85)":"rgba(112,160,62,0.75)",n.beginPath(),n.ellipse(a,2+o*.25,9+i()*9,o*.55,0,0,Math.PI*2),n.fill()}})}function gg(){return rn(256,256,(n,e,t)=>{const i=Bn(311);n.fillStyle="#8f5a2f",n.fillRect(0,0,e,t);const s=6,r=t/s;for(let a=0;a<s;a++){const o=a*r;n.fillStyle=a%2?"#a56d3a":"#98602f",n.fillRect(0,o+2,e,r-4),n.fillStyle="rgba(52,28,14,0.65)",n.fillRect(0,o,e,3);for(let l=0;l<7;l++){n.strokeStyle="rgba(78,43,20,0.28)",n.lineWidth=1+i();const c=o+8+i()*(r-16);n.beginPath(),n.moveTo(0,c);for(let u=0;u<=e;u+=24)n.lineTo(u,c+Math.sin(u*.04+l)*2.5);n.stroke()}for(const l of[8,e-8])n.fillStyle="#3d2a1d",n.beginPath(),n.arc(l,o+r/2+(i()-.5)*8,3,0,Math.PI*2),n.fill();n.fillStyle="rgba(255,206,140,0.15)",n.fillRect(0,o+4,e,3)}})}function _g(){return rn(128,256,(n,e,t)=>{const i=Bn(12);n.fillStyle="#7c5b37",n.fillRect(0,0,e,t);const s=8,r=t/s;for(let a=0;a<s;a++){const o=a*r,l=n.createLinearGradient(0,o,0,o+r);l.addColorStop(0,"#a78455"),l.addColorStop(.6,"#87633d"),l.addColorStop(1,"#5b3e27"),n.fillStyle=l,n.fillRect(0,o,e,r),n.strokeStyle="rgba(40,25,15,0.7)",n.lineWidth=4,n.beginPath(),n.moveTo(0,o+3),n.quadraticCurveTo(e/2,o+10,e,o+3),n.stroke(),n.strokeStyle="rgba(255,220,160,0.18)",n.lineWidth=2,n.beginPath(),n.moveTo(0,o+8),n.quadraticCurveTo(e/2,o+15,e,o+8),n.stroke();for(let c=0;c<4;c++)n.fillStyle="rgba(45,28,14,0.25)",n.fillRect(i()*e,o+10+i()*(r-16),2+i()*14,1.5)}})}function oa(n,e,t,i,s,r){n.fillStyle=i,n.fillRect(0,0,e,t);for(let a=0;a<4;a++){const o=18+a*56,l=n.createLinearGradient(o,0,o+52,0);l.addColorStop(0,r),l.addColorStop(.5,i),l.addColorStop(1,s),n.fillStyle=l,n.fillRect(o,18,52,t-36),n.strokeStyle="rgba(45,22,10,0.5)",n.lineWidth=3,n.beginPath(),n.moveTo(o,22),n.lineTo(o,t-22),n.stroke()}for(let a=0;a<26;a++){n.strokeStyle="rgba(50,25,10,0.18)",n.lineWidth=1.5;const o=20+a*37%(e-40),l=30+a*53%(t-60);n.beginPath(),n.moveTo(o,l),n.lineTo(o+14+a%5*5,l+a%3-1),n.stroke()}}function Rs(n,e,t,i="#5e3216",s="#e0a55e"){n.fillStyle=i;const r=20;n.fillRect(0,0,e,r),n.fillRect(0,t-r,e,r),n.fillRect(0,0,r,t),n.fillRect(e-r,0,r,t),n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(0,r-4,e,5),n.fillRect(0,t-r-1,e,4),n.fillRect(r-4,0,5,t),n.fillRect(e-r-1,0,4,t),n.strokeStyle=s,n.lineWidth=3,n.strokeRect(r-7,r-7,e-2*(r-7),t-2*(r-7)),n.fillStyle="rgba(255,235,200,0.18)",n.fillRect(5,5,e-10,4);for(const[a,o]of[[11,11],[e-11,11],[11,t-11],[e-11,t-11]])n.fillStyle="#2f1b0e",n.beginPath(),n.arc(a,o,5,0,Math.PI*2),n.fill(),n.fillStyle="#f3c789",n.beginPath(),n.arc(a-1.5,o-1.5,1.7,0,Math.PI*2),n.fill()}function vg(n=42){return rn(256,256,(e,t,i)=>{oa(e,t,i,"#c07a37","#965621","#d8974e"),e.save(),e.lineCap="round",e.strokeStyle="#7c431d",e.lineWidth=24,e.beginPath(),e.moveTo(26,26),e.lineTo(t-26,i-26),e.moveTo(t-26,26),e.lineTo(26,i-26),e.stroke(),e.strokeStyle="rgba(238,177,101,0.55)",e.lineWidth=6,e.beginPath(),e.moveTo(32,20),e.lineTo(t-20,i-32),e.moveTo(t-32,20),e.lineTo(20,i-32),e.stroke(),e.restore(),Rs(e,t,i),e.fillStyle="#8a4a20",e.beginPath(),e.arc(t/2,i/2,30,0,Math.PI*2),e.fill(),e.strokeStyle="#efba78",e.lineWidth=5,e.stroke(),e.fillStyle="#f2c07e",e.beginPath(),e.arc(t/2,i/2,8,0,Math.PI*2),e.fill()})}function xg(){return rn(256,256,(n,e,t)=>{const i=Bn(77);n.fillStyle="#a96831",n.fillRect(0,0,e,t);for(let s=0;s<4;s++){n.fillStyle=s%2?"#bd7a3d":"#b06d34",n.fillRect(20,20+s*54,e-40,50),n.fillStyle="rgba(45,22,10,0.45)",n.fillRect(20,20+s*54,e-40,3);for(let r=0;r<5;r++){n.strokeStyle="rgba(60,32,12,0.2)",n.lineWidth=1.4;const a=28+s*54+i()*36;n.beginPath(),n.moveTo(24,a),n.lineTo(e-24,a+(i()-.5)*5),n.stroke()}}Rs(n,e,t,"#63361a")})}function Mg(){return rn(256,256,(n,e,t)=>{oa(n,e,t,"#c3362b","#8e1d1c","#df5040"),Rs(n,e,t,"#511713","#ffb16a");for(const i of[32,t-52]){n.save(),n.beginPath(),n.rect(28,i,e-56,20),n.clip(),n.fillStyle="#ffcf45",n.fillRect(28,i,e-56,20),n.fillStyle="#2a1511";for(let s=0;s<e+40;s+=28)n.beginPath(),n.moveTo(s,i+20),n.lineTo(s+14,i),n.lineTo(s+28,i),n.lineTo(s+14,i+20),n.closePath(),n.fill();n.restore()}n.fillStyle="#fff1cf",cl(n,40,72,e-80,112,16),n.fill(),n.strokeStyle="#4a1a14",n.lineWidth=7,n.stroke(),n.fillStyle="#b3261d",n.font='900 78px "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("TNT",e/2,127),n.strokeStyle="#3e2618",n.lineWidth=9,n.lineCap="round",n.beginPath(),n.moveTo(e/2,72),n.quadraticCurveTo(e/2+26,42,e/2+44,50),n.stroke(),n.fillStyle="#ffd24a",n.beginPath(),n.arc(e/2+46,50,10,0,Math.PI*2),n.fill(),n.fillStyle="#ff7b1f",n.beginPath(),n.arc(e/2+46,50,5,0,Math.PI*2),n.fill()})}function yg(){return rn(256,256,(n,e,t)=>{oa(n,e,t,"#ee8f26","#b95d16","#ffb54c"),Rs(n,e,t,"#6c3811","#ffe08a"),n.fillStyle="#1e7d5b",n.beginPath(),n.arc(e/2,t/2,82,0,Math.PI*2),n.fill(),n.strokeStyle="#0d4a35",n.lineWidth=10,n.stroke(),n.fillStyle="#f7ffe2",n.beginPath(),n.moveTo(e/2,62),n.lineTo(e/2+50,122),n.lineTo(e/2+20,122),n.lineTo(e/2+20,188),n.lineTo(e/2-20,188),n.lineTo(e/2-20,122),n.lineTo(e/2-50,122),n.closePath(),n.fill(),n.strokeStyle="#9dffca",n.lineWidth=7,n.lineJoin="round",n.beginPath(),n.moveTo(72,210),n.lineTo(e/2,182),n.lineTo(e-72,210),n.stroke(),n.beginPath(),n.moveTo(72,60),n.lineTo(e/2,36),n.lineTo(e-72,60),n.stroke()})}function Sg(){return rn(256,256,(n,e,t)=>{oa(n,e,t,"#5e3c9c","#3f2674","#8360c7"),Rs(n,e,t,"#2a184f","#d4b3ff"),["#ffcf3a","#ff7a3c","#4fe0c0","#ffcf3a"].forEach((s,r)=>{n.save(),n.translate(e/2+(r-1.5)*30,56),n.rotate((r-1.5)*.24),n.fillStyle=s,n.beginPath(),n.ellipse(0,-6,13,38,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(20,10,40,0.25)",n.fillRect(-2,-36,4,50),n.restore()}),n.fillStyle="#ffd15a",n.beginPath(),n.ellipse(e/2,142,66,76,0,0,Math.PI*2),n.fill(),n.strokeStyle="#8a4a16",n.lineWidth=8,n.stroke(),n.fillStyle="#fff5d2",n.beginPath(),n.ellipse(e/2-26,130,15,19,.15,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(e/2+26,130,15,19,-.15,0,Math.PI*2),n.fill(),n.fillStyle="#1d1328",n.beginPath(),n.arc(e/2-25,132,7,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(e/2+25,132,7,0,Math.PI*2),n.fill(),n.fillStyle="#8a4a16",n.fillRect(e/2-8,138,16,24),n.fillStyle="#3b1730",cl(n,e/2-30,172,60,22,9),n.fill(),n.fillStyle="#fff5d2",n.fillRect(e/2-24,172,48,6)})}function bg(){return rn(256,256,(n,e,t)=>{const i=Bn(606),s=n.createLinearGradient(0,0,e,t);s.addColorStop(0,"#98a6b5"),s.addColorStop(.4,"#67748a"),s.addColorStop(1,"#3f4a5e"),n.fillStyle=s,n.fillRect(0,0,e,t),n.strokeStyle="#2e3546",n.lineWidth=10,n.strokeRect(12,12,e-24,t-24),n.strokeStyle="rgba(220,238,255,0.55)",n.lineWidth=3,n.strokeRect(24,24,e-48,t-48),n.strokeStyle="#333c50",n.lineWidth=26,n.beginPath(),n.moveTo(34,34),n.lineTo(e-34,t-34),n.moveTo(e-34,34),n.lineTo(34,t-34),n.stroke(),n.strokeStyle="rgba(200,225,255,0.3)",n.lineWidth=6,n.beginPath(),n.moveTo(42,30),n.lineTo(e-30,t-42),n.moveTo(e-42,30),n.lineTo(30,t-42),n.stroke();for(let r=0;r<7;r++)for(const[a,o]of[[38+r*30,38],[38+r*30,t-38]])n.fillStyle="#2c3445",n.beginPath(),n.arc(a,o,6,0,Math.PI*2),n.fill(),n.fillStyle="#d8e7ff",n.beginPath(),n.arc(a-2,o-2,2.2,0,Math.PI*2),n.fill();n.fillStyle="#4b566c",n.beginPath(),n.arc(e/2,t/2,46,0,Math.PI*2),n.fill(),n.strokeStyle="#c2d4ec",n.lineWidth=5,n.stroke(),n.fillStyle="#1f2635",n.beginPath(),n.arc(e/2,t/2-4,13,0,Math.PI*2),n.fill(),n.fillRect(e/2-6,t/2,12,24);for(let r=0;r<10;r++){n.strokeStyle="rgba(255,255,255,0.22)",n.lineWidth=1.5;const a=30+i()*(e-60),o=30+i()*(t-60);n.beginPath(),n.moveTo(a,o),n.lineTo(a+14+i()*20,o-6+i()*12),n.stroke()}})}function Fr(n,e,t=null){return rn(256,256,(i,s,r)=>{const a=Bn(1337);i.fillStyle=e,i.fillRect(0,0,s,r);for(let o=0;o<4;o++){i.fillStyle=o%2?n:e,i.fillRect(24,24+o*54,s-48,50),i.fillStyle="rgba(0,0,0,0.3)",i.fillRect(24,24+o*54,s-48,3);for(let l=0;l<3;l++){i.strokeStyle="rgba(0,0,0,0.16)",i.lineWidth=1.5;const c=32+o*54+a()*32;i.beginPath(),i.moveTo(30,c),i.lineTo(s-30,c+(a()-.5)*4),i.stroke()}}Rs(i,s,r,"rgba(25,12,8,0.78)","rgba(255,230,190,0.5)"),t==="up"?(i.fillStyle="rgba(255,250,220,0.92)",i.beginPath(),i.moveTo(s/2,70),i.lineTo(s/2+46,128),i.lineTo(s/2+18,128),i.lineTo(s/2+18,184),i.lineTo(s/2-18,184),i.lineTo(s/2-18,128),i.lineTo(s/2-46,128),i.closePath(),i.fill()):t==="tnt"?(i.fillStyle="rgba(255,240,200,0.92)",i.beginPath(),i.arc(s/2,r/2,36,0,Math.PI*2),i.fill(),i.fillStyle="#a5261d",i.font="900 40px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("!",s/2,r/2+2)):t==="mask"&&(i.fillStyle="#ffd15a",i.beginPath(),i.ellipse(s/2,r/2,48,54,0,0,Math.PI*2),i.fill(),i.fillStyle="#2a184f",i.beginPath(),i.arc(s/2-18,r/2-8,8,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(s/2+18,r/2-8,8,0,Math.PI*2),i.fill(),i.fillRect(s/2-20,r/2+16,40,8))})}function Eg(){return rn(512,160,(n,e,t)=>{const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#ffd45c"),i.addColorStop(.5,"#ff9f2e"),i.addColorStop(1,"#e8561c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#4b2410",n.lineWidth=14,n.strokeRect(7,7,e-14,t-14),n.strokeStyle="#ffe6a0",n.lineWidth=4,n.strokeRect(22,22,e-44,t-44),n.fillStyle="rgba(75,36,16,0.55)";for(let s=40;s<e-30;s+=34)n.beginPath(),n.moveTo(s,22),n.lineTo(s+17,40),n.lineTo(s+34,22),n.closePath(),n.fill(),n.beginPath(),n.moveTo(s,t-22),n.lineTo(s+17,t-40),n.lineTo(s+34,t-22),n.closePath(),n.fill();n.fillStyle="#3b1b0d",n.font='400 92px "Luckiest Guy", "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("FINISH",e/2,t/2+4),n.fillStyle="#fff3c9",n.fillText("FINISH",e/2,t/2)},{repeat:!1})}function Tg(){return rn(64,256,(n,e,t)=>{const i=Bn(8),s=n.createLinearGradient(0,0,e,0);s.addColorStop(0,"#8fe4ff"),s.addColorStop(.5,"#e5fbff"),s.addColorStop(1,"#6fd0f3"),n.fillStyle=s,n.fillRect(0,0,e,t);for(let r=0;r<46;r++){const a=i()*e,o=i()*t,l=30+i()*80;n.strokeStyle=i()>.45?"rgba(255,255,255,0.75)":"rgba(62,168,220,0.55)",n.lineWidth=1.5+i()*3,n.beginPath(),n.moveTo(a,o),n.lineTo(a+(i()-.5)*4,o+l),n.stroke()}})}function Ya(n,e,t=null){return rn(256,256,(i,s,r)=>{const a=i.createRadialGradient(s/2,r/2,0,s/2,r/2,s/2);t?(a.addColorStop(0,n),a.addColorStop(.45,t),a.addColorStop(1,e)):(a.addColorStop(0,n),a.addColorStop(.55,n),a.addColorStop(1,e)),i.clearRect(0,0,s,r),i.fillStyle=a,i.fillRect(0,0,s,r)},{repeat:!1})}function wg(){return rn(512,256,(n,e,t)=>{const i=Bn(5150);n.clearRect(0,0,e,t);for(let s=0;s<26;s++){const r=70+i()*(e-140),a=90+i()*90,o=34+i()*54,l=n.createRadialGradient(r,a-o*.2,0,r,a,o);l.addColorStop(0,"rgba(255,238,220,0.85)"),l.addColorStop(.55,"rgba(255,186,160,0.5)"),l.addColorStop(1,"rgba(255,150,140,0)"),n.fillStyle=l,n.beginPath(),n.arc(r,a,o,0,Math.PI*2),n.fill()}},{repeat:!1})}function Ag(){return rn(64,64,(n,e,t)=>{n.clearRect(0,0,e,t);const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,240,190,0.9)"),i.addColorStop(1,"rgba(255,160,60,0)"),n.fillStyle=i,n.beginPath(),n.arc(e/2,t/2,e/2,0,Math.PI*2),n.fill()},{repeat:!1})}function Rg(){const n=Xa(11,"#4f983d",["#3f8236","#62a944","#78b74b","#356f31","#8dbb52"],["#8fd35c","#2f6a2c","#c4e26e"]),e=qa(21,"#b88f5c","#6c4f34","#caa26e","#b98d5a","rgba(86,140,66,0.45)"),t=qa(33,"#7f8977","#424b46","#96a08d","#7c887a","rgba(58,120,72,0.5)"),i=Xa(44,"#b78a3e",["#c69d4e","#a77731","#d4ae5d","#8f6c35","#789447"],["#f0d37a","#8a6b2d","#e8c36c"],"ridge"),s=qa(55,"#b98443","#6a4428","#d7a257","#c68d46","rgba(240,180,80,0.45)"),r=mg(),a=gg(),o=_g();return{grass:n,ruins:e,temple:t,ridge:i,finish:s,dirt:r,planks:a,trunk:o,crateWoodSide:vg(),crateWoodTop:xg(),crateTntSide:Mg(),crateTntTop:Fr("#d64a3c","#bc2e26","tnt"),crateBounceSide:yg(),crateBounceTop:Fr("#ffa535","#eb8620","up"),crateMaskSide:Sg(),crateMaskTop:Fr("#7450b5","#5c3a9b","mask"),crateIronSide:bg(),crateIronTop:Fr("#77859a","#5d6a80"),banner:Eg(),waterfall:Tg(),cloud:wg(),sun:Ya("rgba(255,250,225,1)","rgba(255,150,70,0)","rgba(255,216,130,0.95)"),glow:Ya("rgba(255,215,130,0.95)","rgba(255,110,30,0)","rgba(255,160,60,0.55)"),gemGlow:Ya("rgba(255,255,255,0.95)","rgba(120,220,255,0)","rgba(160,240,255,0.5)"),spark:Ag(),stoneLight:Xa(77,"#a8b0a0",["#8d978c","#bcc3b0","#7c887d"],["#d9dfca","#68756d"],"stone"),leaf:null}}const An=Math.PI*2;function ks(n){const e=n.map(t=>t.index?t.toNonIndexed():t);return fu(e,!1)}function yn(n,e=1,t=1){const i=n.clone();return i.needsUpdate=!0,i.wrapS=i.wrapT=js,i.repeat.set(e,t),i}function Ot(n,e=!0,t=!1){return n.castShadow=e,n.receiveShadow=t,n}function Cg(n){const e=Rg(),t=Bn(20261220);n.fog=new tl(15964781,46,248);const i=new Ef(16767411,2841161,1.25);n.add(i);const s=new Af(16762784,.18);n.add(s);const r=new Zl(16765858,2.7);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.left=-19,r.shadow.camera.right=19,r.shadow.camera.top=21,r.shadow.camera.bottom=-19,r.shadow.camera.near=1,r.shadow.camera.far=80,r.shadow.bias=-6e-4,r.shadow.normalBias=.045,r.shadow.radius=2.4,n.add(r),n.add(r.target);const a=new Zl(10475775,.42);a.position.set(8,10,22),n.add(a);const o=new ii({side:_n,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{uTop:{value:new ke("#203f6d")},uMid:{value:new ke("#b45470")},uHorizon:{value:new ke("#ffb066")},uGlow:{value:new ke("#ffd27a")},uSunDir:{value:new O(-.13,.12,.98).normalize()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uSunDir;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.2, h));
        col = mix(col, uTop, smoothstep(0.13, 0.72, h));
        // hazy underworld so the ocean melts into the horizon
        vec3 low = mix(vec3(0.86, 0.52, 0.42), uHorizon, 0.4);
        col = mix(low, col, smoothstep(-0.14, 0.01, h));
        // wide sunset glow around the low sun
        float sd = max(0.0, dot(d, normalize(uSunDir)));
        col += uGlow * (pow(sd, 6.0) * 0.24 + pow(sd, 40.0) * 0.32);
        // high wispy bands
        float band = sin(d.x * 6.0 + d.z * 3.0 + 1.3) * 0.5 + 0.5;
        float wisps = smoothstep(0.62, 0.92, band) * smoothstep(0.08, 0.24, h) * (1.0 - smoothstep(0.3, 0.55, h));
        col = mix(col, vec3(1.0, 0.68, 0.62), wisps * 0.22);
        col += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
        gl_FragColor = vec4(col, 1.0);
      }`}),l=new de(new $e(470,36,20),o);l.renderOrder=-100,l.frustumCulled=!1,n.add(l);const c=new Wn(new Xn({map:e.sun,color:16774358,transparent:!0,opacity:.95,depthWrite:!1,depthTest:!0,fog:!1,blending:Yn}));c.position.set(-42,45,356),c.scale.set(95,95,1),n.add(c);const u=new Xn({map:e.cloud,color:16767428,transparent:!0,opacity:.75,depthWrite:!1,fog:!1}),h=new Xn({map:e.cloud,color:16758434,transparent:!0,opacity:.58,depthWrite:!1,fog:!1}),d=[];[[-70,46,310,126,52,.3],[-118,27,260,100,40,.18],[38,68,365,140,54,.22],[118,42,302,110,44,.26],[-20,82,400,125,46,.16],[80,24,242,86,34,.14],[-150,60,190,120,46,.12],[165,72,210,130,48,.1],[-40,92,420,160,58,.1]].forEach(([N,U,D,k,$,te],W)=>{const fe=new Wn(W%2?h:u);fe.position.set(N,U,D),fe.scale.set(k,$,1),n.add(fe),d.push({sprite:fe,baseX:N,ph:te,amp:5+W%3*2.5})});const g=new ii({uniforms:{uTime:{value:0},uDeep:{value:new ke("#0c5a78")},uLagoon:{value:new ke("#1ca2a2")},uShallow:{value:new ke("#4fd2be")},uGold:{value:new ke("#ffc27a")},uFogColor:{value:n.fog.color},uFogNear:{value:n.fog.near},uFogFar:{value:n.fog.far}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec3 p = position;
        float w = sin(p.x * 0.17 + uTime * 0.85) * 0.5 + sin(p.y * 0.23 - uTime * 1.05 + p.x * 0.05) * 0.5;
        p.z += w * 0.16;
        vWave = w;
        vec4 world = modelMatrix * vec4(p, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uLagoon; uniform vec3 uShallow; uniform vec3 uGold;
      uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar;
      varying vec3 vWorld; varying float vWave;
      void main() {
        float t = uTime;
        float r1 = sin(vWorld.x * 0.55 + t * 0.8 + sin(vWorld.z * 0.21 + t * 0.35) * 1.8) * 0.5 + 0.5;
        float r2 = sin(vWorld.z * 0.82 - t * 1.15 + vWorld.x * 0.27) * 0.5 + 0.5;
        float lagoon = 1.0 - smoothstep(16.0, 68.0, abs(vWorld.x));
        vec3 col = mix(uDeep, uLagoon, lagoon * 0.9);
        col = mix(col, uShallow, smoothstep(0.42, 0.95, r1 * 0.55 + r2 * 0.45) * (0.25 + lagoon * 0.5));
        // warm sun path on the water
        float lane = exp(-pow((vWorld.x + 28.0 + sin(vWorld.z * 0.06 + 1.0) * 12.0) / 30.0, 2.0));
        col = mix(col, uGold, lane * 0.22 * smoothstep(0.55, 1.0, r2));
        float glint = pow(max(0.0, r1 * r2), 9.0);
        col += uGold * glint * (0.32 + lane * 1.5);
        float foam = smoothstep(0.86, 0.985, sin(vWorld.x * 0.9 + vWorld.z * 0.22 + t) * 0.5 + 0.5) * smoothstep(0.72, 0.97, vWave * 0.5 + 0.5);
        col += vec3(0.92, 0.98, 1.0) * foam * 0.22;
        float dist = length(vWorld - cameraPosition);
        col = mix(col, uFogColor, smoothstep(uFogNear, uFogFar, dist));
        gl_FragColor = vec4(col, 1.0);
      }`}),_=new de(new fi(880,760,76,64),g);_.rotation.x=-Math.PI/2,_.position.set(0,-2.62,190),_.renderOrder=-5,n.add(_);const m=new Je({map:yn(e.planks,1,1),color:13605482,roughness:.86}),f=new Je({color:6109989,roughness:.9}),b=new Je({color:13082731,roughness:.95}),E=new Je({map:yn(e.stoneLight,2,2),color:14208957,roughness:.96}),y=new Je({map:yn(e.stoneLight,2,2),color:10331546,roughness:.98});new Je({map:yn(e.stoneLight,1,1),color:13154725,roughness:1,flatShading:!0});const R=new Je({color:16762442,metalness:.45,roughness:.34,emissive:6042112,emissiveIntensity:.35});new Je({color:12946246,roughness:.95});const w=new Je({map:yn(e.trunk,1,3),color:15123868,roughness:.92}),C=new Je({color:5978914,roughness:.85}),P=[16740193,16765535,16747464].map(N=>new Je({color:N,roughness:.7})),v={jungle:{tex:e.grass,edge:6178864,tint:16777215,side:10189650},ruins:{tex:e.ruins,edge:7625534,tint:16774888,side:10520418},temple:{tex:e.temple,edge:5200467,tint:16054510,side:8095098},ridge:{tex:e.ridge,edge:7624494,tint:16773853,side:11701588},finish:{tex:e.finish,edge:7162669,tint:16777215,side:11832149}};function M(N,U=8){const D=Bn(N),k=[],$=[],te=[],W=[],fe=new ke("#2c7233"),le=new ke("#63ad45"),ge=new ke("#b2cf62");for(let Oe=0;Oe<U;Oe++){const et=Oe/U*An+(D()-.5)*.34,ct=3.15+D()*.95,me=1.75+D()*.7,Xe=.8+D()*.35,Ct=(D()-.5)*.3,Mt=Math.cos(et),bt=Math.sin(et),Ce=6,Ze=k.length/3;for(let Re=0;Re<=Ce;Re++){const ze=Re/Ce,Et=.14+ct*ze,tn=Xe*Math.sin(ze*Math.PI*.62)-me*ze*ze,S=.1+.56*Math.pow(Math.sin(Math.min(1,ze*1.06)*Math.PI),.56)*(1-.25*ze);for(const F of[-1,0,1]){const V=F*S*.5,X=tn+(F===0?.09:-Math.abs(V)*.18)+Ct*V;k.push(Mt*Et-bt*V,X,bt*Et+Mt*V),te.push(ze,F*.5+.5);const B=ze<.5?fe.clone().lerp(le,ze*2):le.clone().lerp(ge,(ze-.5)*2);F===0&&B.multiplyScalar(1.08),$.push(B.r,B.g,B.b)}if(Re<Ce)for(let F=0;F<2;F++){const V=Ze+Re*3+F,X=V+1,B=V+3,re=V+4;W.push(V,B,X,X,B,re)}}}const Me=new fn;return Me.setAttribute("position",new It(k,3)),Me.setAttribute("color",new It($,3)),Me.setAttribute("uv",new It(te,2)),Me.setIndex(W),Me.computeVertexNormals(),Me}const L=[M(101,8),M(202,9),M(303,7)],G=new Je({vertexColors:!0,roughness:.82,side:sn}),q=new Je({vertexColors:!0,roughness:.86,side:sn,color:13099192});function Z(N,U,D){const k=new Nt(.2,.37,N,8,8,!1),$=k.attributes.position;for(let te=0;te<$.count;te++){const W=$.getY(te)+N/2,fe=W/N;$.setY(te,W),$.setX(te,$.getX(te)+U*fe*fe+Math.sin(fe*5+D)*.06),$.setZ(te,$.getZ(te)+Math.sin(fe*3.2+D)*.12)}return k.computeVertexNormals(),k}const J=[Z(5.4,1.15,.2),Z(6.2,.85,1.4),Z(4.8,1.5,2.7),Z(7,1.1,3.6)],Q=[[1.15,5.4],[.85,6.2],[1.5,4.8],[1.1,7]],ie=[];for(const[N,U,D]of[[.28,-.25,.08],[-.24,-.3,.2],[.02,-.34,-.28],[-.05,-.2,.3]]){const k=new $e(.2,8,6);k.applyMatrix4(new mt().makeTranslation(N,U,D)),ie.push(k)}const Y=ks(ie),pe=[];function Se(N,U,D,k=1,$=0,te=Math.floor(t()*4)){const W=new pt,fe=te%4,[le,ge]=Q[fe],Me=Ot(new de(J[fe],w),!0,!1),Oe=Ot(new de(L[fe%3],fe===3?q:G),!0,!1);Oe.position.set(le,ge,0),Oe.rotation.y=t()*An,Oe.scale.setScalar(.92+t()*.24);const et=new de(Y,C);return et.position.set(le*.96,ge-.22,0),W.add(Me,Oe,et),W.position.set(N,D,U),W.scale.setScalar(k),W.rotation.y=$,n.add(W),pe.push({grp:W,phase:t()*An,baseRot:$,baseScale:k}),W}const Ue=[],it=[],yt=[],Dt=[],gt=[7320904,5939775,9094229,5082683,10733917],ee=[3967807,5020226,6072650,3308090,6986301],se=[10129284,8813168,11576209,8091762,10784114];function be(N,U,D,k=1){Ue.push({x:N,y:U,z:D,s:k*(.75+t()*.6),ry:t()*An,color:gt[Math.floor(t()*gt.length)]})}function Ye(N,U,D,k=1){it.push({x:N,y:U,z:D,s:k*(.7+t()*.45),ry:t()*An,color:ee[Math.floor(t()*ee.length)]})}function Ne(N,U,D,k=1,$=.25){yt.push({x:N,y:U-$*k,z:D,s:k*(.6+t()*.7),ry:t()*An,rx:(t()-.5)*.4,color:se[Math.floor(t()*se.length)]})}function lt(N,U,D){Dt.push({x:N,y:U,z:D,s:.7+t()*.6,color:P[Math.floor(t()*P.length)],ry:t()*An})}function en(N,U){const D=v[N.theme]||v.jungle,k=N.x1-N.x0,$=N.z1-N.z0,te=(N.x0+N.x1)/2,W=(N.z0+N.z1)/2,fe=yn(D.tex,k/4.2,$/4.2),le=new Je({map:fe,color:D.tint,roughness:.92}),ge=new Je({color:D.edge,roughness:.95}),Me=new de(new Kt(k,.36,$),[ge,ge,le,ge,ge,ge]);Me.position.set(te,-.18,W),Me.receiveShadow=!0,n.add(Me);const Oe=yn(e.dirt,Math.max(1.5,k/4.6),1.15),et=new Je({map:Oe,color:D.side,roughness:1}),ct=new de(new Kt(k*.95,3.3,$-.12),et);ct.position.set(te,-.36-1.65,W),n.add(ct);const me=new de(new Kt(k*1.04,.55,$*.985),new Je({color:6244924,roughness:1}));me.position.set(te,-1.05,W),me.scale.set(.97,1,.96),n.add(me);const Xe=$,Ct=Math.max(4,Math.floor(Xe/.95));for(let Ce=0;Ce<Ct;Ce++){const Re=(Ce%2?1:-1)>0?N.x1-.22-t()*.5:N.x0+.22+t()*.5,ze=N.z0+.6+t()*(Xe-1.2);be(Re,0,ze,.8+t()*.5),t()>.72&&lt(Re*.985,.13,ze+.3+t()*.4)}const Mt=Math.max(2,Math.floor(Xe/5.5));for(let Ce=0;Ce<Mt;Ce++){const Re=(Ce%2?1:-1)>0?N.x1-.38:N.x0+.38,ze=N.z0+2.4+t()*(Xe-4.8);N.z0<-5&&Math.abs(ze)<5||Ye(Re,0,ze,.72+t()*.35)}const bt=Math.max(2,Math.floor(Xe/7));for(let Ce=0;Ce<bt;Ce++){const Re=(Ce%2?1:-1)>0?N.x1-.12:N.x0+.12,ze=N.z0+1.8+t()*(Xe-3.6);Ne(Re,.12,ze,.62+t()*.42,.35)}for(const Ce of[-1,1])for(let Ze=0;Ze<4;Ze++)be(Ce*(2.2+t()*2.6),0,N.z0+.28+t()*.25,.7),be(Ce*(2.2+t()*2.6),0,N.z1-.28-t()*.25,.7)}function I(N){const U=N.x1-N.x0,D=N.z1-N.z0,k=0,$=(N.z0+N.z1)/2,te=U+.72,W=yn(e.planks,2,D/2.15),fe=new Je({map:W,color:16769208,roughness:.84}),le=new Je({color:7292198,roughness:.9}),ge=new de(new Kt(te,.28,D+.55),[le,le,fe,le,le,le]);ge.position.set(k,-.14,$),ge.receiveShadow=!0,n.add(ge);const Me=[],Oe=(me,Xe,Ct,Mt)=>{me.applyMatrix4(new mt().makeTranslation(Xe,Ct,Mt)),Me.push(me)},et=U+.41;for(const me of[-1,1]){const Xe=me*et,Ct=new Kt(.13,.12,D+.72);Oe(Ct,Xe,1.03,$);const Mt=new Kt(.08,.08,D+.72);Oe(Mt,Xe,.58,$);const bt=Math.max(3,Math.round(D/2.1));for(let Ze=0;Ze<=bt;Ze++){const Re=N.z0+.15+Ze/bt*(D-.3);Oe(new Nt(.085,.11,1.22,7),Xe,.5,Re);const ze=new $e(.125,8,6);Oe(ze,Xe,1.14,Re)}for(const Ze of[N.z0+D*.22,N.z1-D*.22])Oe(new Nt(.16,.2,4,8),me*(U-.1),-1.95,Ze),Oe(new Nt(.1,.12,3,6),me*(et-.02),-1.05,Ze);const Ce=new Kt(.11,.11,3.9);Ce.applyMatrix4(new mt().makeRotationX(.7)),Ce.applyMatrix4(new mt().makeTranslation(me*(U-.1),-1.9,N.z0+D*.22+1.45)),Me.push(Ce)}const ct=Ot(new de(ks(Me),m),!0,!1);n.add(ct)}Pi.forEach((N,U)=>{N.kind==="bridge"?I(N):en(N)});const Ft=[[-15.5,1,6.4,-1.15,3,"jungle"],[16.5,10,7.1,-1.1,3,"jungle"],[-17,22,6,-1.35,2,"jungle"],[16.2,36,6.8,-1.05,3,"jungle"],[-17.6,46,6.6,-1.2,2,"ruins"],[17.5,59,7,-.95,3,"ruins"],[-18,71,6.9,-1.2,3,"ruins"],[18,82,6.4,-1.3,2,"jungle"],[-17.2,95,7,-.95,3,"temple"],[20.5,107,8.7,-.72,0,"temple","temple"],[-19,122,7.4,-1.15,3,"temple"],[18.8,130,6.6,-1.3,2,"temple"],[-18.4,146,6.8,-1.05,3,"temple"],[19,157,7.6,-.95,3,"temple"],[-19.5,166,6.5,-1.3,2,"ruins"],[18,177,7,-1,3,"ridge"],[-18,194,7.3,-1.15,3,"ridge"],[20,205,7.4,-1,3,"ridge"],[-19.5,221,6.9,-1.25,2,"ridge"],[19,236,7.2,-1.1,3,"ridge"],[-17.5,249,7.4,-.95,3,"ridge"],[18.5,263,7.2,-1.15,3,"finish"],[-22,280,7.6,-1,3,"ridge"],[23,284,8,-1.2,3,"finish"]],Ke=new Nn({color:14875647,transparent:!0,opacity:.3,depthWrite:!1,side:sn}),Ve=new Je({map:yn(e.stoneLight,3,1),color:14467211,roughness:1});function Ae(N,U,D,k,$,te,W){const fe=new pt,le=t()*10,ge=new Nt(D*.93,D*1.12,4.8,13,4),Me=ge.attributes.position;for(let Re=0;Re<Me.count;Re++){const ze=Me.getX(Re),Et=Me.getY(Re),tn=Me.getZ(Re),S=Math.atan2(tn,ze),F=(Et+2.4)/4.8,V=1+.07*Math.sin(S*3+le)+.045*Math.sin(S*5+F*5+le*2);Me.setX(Re,ze*V),Me.setZ(Re,tn*V),F>.9&&Me.setY(Re,Et+Math.sin(S*4+le)*.12)}ge.computeVertexNormals();const Oe=yn(e.dirt,2.2,1.25),et=new Je({map:Oe,color:te==="temple"?9213066:10845534,roughness:1}),ct=new de(ge,et);ct.position.set(N,k-.3-2.4,U),n.add(ct);const me=v[te]||v.jungle,Xe=yn(me.tex,D/2.1,D/2.1),Ct=new Je({map:Xe,color:me.tint,roughness:.94}),Mt=new de(new Nt(D*.91,D*.955,.44,13,1),[Ve,Ct,Ve]);Mt.position.set(N,k-.22,U),Mt.receiveShadow=!0,n.add(Mt);const bt=new de(new tr(D*.98,D*1.19,30),Ke);bt.rotation.x=-Math.PI/2,bt.position.set(N,-2.57,U),bt.renderOrder=2,n.add(bt);const Ce=2+Math.floor(t()*2);for(let Re=0;Re<Ce;Re++){const ze=t()*An,Et=D*(.48+t()*.36);Ne(N+Math.cos(ze)*Et,k+.02,U+Math.sin(ze)*Et,.9+t()*.8,.3)}for(let Re=0;Re<5;Re++){const ze=t()*An,Et=D*(.3+t()*.5);Ye(N+Math.cos(ze)*Et,k,U+Math.sin(ze)*Et,.95+t()*.55)}for(let Re=0;Re<9;Re++){const ze=t()*An,Et=D*(.2+t()*.68);be(N+Math.cos(ze)*Et,k,U+Math.sin(ze)*Et,1.1+t()*.6)}const Ze=[];for(let Re=0;Re<$;Re++){let ze,Et,tn,S,F,V=0;do{F=!0,ze=Re/$*An+t()*1.2,Et=D*(.25+t()*.42),tn=N+Math.cos(ze)*Et,S=U+Math.sin(ze)*Et,W==="temple"&&tn>N-D*.68&&Math.abs(S-U)<D*.62&&(F=!1);for(const X of Ze)Math.hypot(tn-X[0],S-X[1])<1.5&&(F=!1)}while(!F&&++V<12);Ze.push([tn,S]),Se(tn,S,k+.02,.82+t()*.36,t()*An,Math.floor(t()*4))}return n.add(fe),W==="temple"&&nt(N,U,k),fe}const St=[],Te=[];function nt(N,U,D){const k=new pt,$=(Ce,Ze,Re,ze,Et,tn,S=E)=>{const F=new de(new Kt(Ce,Ze,Re),S);return F.position.set(ze,Et,tn),F.castShadow=!1,F.receiveShadow=!0,k.add(F),F};$(12.4,1.15,12.6,N+.3,D+.575,U,y),$(9.8,1.3,9.8,N+.55,D+1.15+.65,U,E),$(7,1.45,7.2,N+.75,D+2.45+.725,U,y),$(4.3,1.65,4.7,N+.9,D+3.9+.825,U,E),$(5,.28,5.4,N+.9,D+5.65,U,y);for(let Ce=0;Ce<5;Ce++)$(1.25,.38,1.6,N-5.6-Ce*.44,D+.2+Ce*.24,U-3.8,E);const te=new pt,W=$(.32,1.15,1.75,0,0,0,E);k.remove(W),te.add(W);for(const Ce of[-1,1]){const Ze=new de(new dt(.3,.22,.72,2,.08),y);Ze.position.set(-.2,.26,Ce*.38),Ze.rotation.x=Ce*-.18,te.add(Ze);const Re=new de(new $e(.16,10,8),R);Re.position.set(-.24,.08,Ce*.36),Re.scale.set(.55,.8,1.25),te.add(Re)}const fe=new de(new dt(.42,.58,.28,2,.08),E);fe.position.set(-.3,-.05,0),te.add(fe);const le=new de(new dt(.22,.2,1,2,.06),f);le.position.set(-.24,-.38,0),te.add(le),te.position.set(N+.75-3.5-.04,D+3.18,U),k.add(te);for(let Ce=-2;Ce<=2;Ce++){const Ze=new de(new Ht(.28,1.5,5),Ce%2?R:new Je({color:2923663,roughness:.6}));Ze.position.set(N+.9+Ce*.5,D+6.55,U-1.1),Ze.rotation.z=-Ce*.16,k.add(Ze)}const ge=D+2.38,Me=-2.66,Oe=ge-Me,et=yn(e.waterfall,1,Oe/2.1),ct=new Nn({map:et,transparent:!0,opacity:.9,side:sn,depthWrite:!1,fog:!0});St.push(ct);const me=new de(new fi(2.5,Oe),ct);me.rotation.y=-Math.PI/2,me.position.set(N+.55-4.9-.12,(ge+Me)/2,U),k.add(me);const Xe=yn(e.waterfall,1,Oe/2.4),Ct=new Nn({map:Xe,transparent:!0,opacity:.5,side:sn,depthWrite:!1});St.push(Ct);const Mt=new de(new fi(1.1,Oe-.25),Ct);Mt.rotation.y=-Math.PI/2,Mt.position.set(N+.55-4.9-.05,(ge+Me)/2-.1,U+.7),k.add(Mt),$(.75,.5,2.3,N+.55-4.9-.1,ge+.05,U,y);const bt=new Xn({map:e.cloud,color:15924223,transparent:!0,opacity:.72,depthWrite:!1});for(let Ce=0;Ce<3;Ce++){const Ze=new Wn(bt.clone());Ze.position.set(N-5-Ce*.25,-1.8+Ce*.35,U-1.2+Ce*1.15),Ze.scale.set(5.2+Ce,2.6+Ce*.3,1),Ze.material.opacity=.55-Ce*.1,k.add(Ze),Te.push({sp:Ze,baseScale:Ze.scale.clone(),phase:Ce*1.7})}Le(N+.9-2.2,U-2.2,D+5.4,.62,k,.6),Le(N+.9+2.2,U-2.2,D+5.4,.62,k,.6),n.add(k)}const Bt=[],Rt=new Jr(.24,0),A=new Nn({color:16753446,fog:!1}),x=new Nn({color:16773280,fog:!1}),H=new Xn({map:e.glow,color:16757850,transparent:!0,opacity:.8,depthWrite:!1,blending:Yn,fog:!1}),K=new Nt(.06,.085,1,6),ne=new Nt(.27,.13,.3,8),j=new sl(.25,.045,6,12);function Le(N,U,D,k=1,$=n,te=3){const W=new pt,fe=Ot(new de(K,f),!0,!1);fe.scale.set(k,te*k,k),fe.position.y=te*k/2;const le=new de(new Nt(.09,.11,.16,7),b);le.scale.setScalar(k),le.position.y=te*k*.55;const ge=Ot(new de(ne,y),!0,!1);ge.scale.setScalar(k),ge.position.y=te*k+.1*k;const Me=new de(j,R);Me.rotation.x=Math.PI/2,Me.scale.setScalar(k),Me.position.y=te*k+.25*k;const Oe=new de(Rt,A);Oe.scale.setScalar(k),Oe.position.set(0,te*k+.52*k,0),Oe.castShadow=!1;const et=new de(Rt,x);et.scale.setScalar(k*.55),et.position.set(0,te*k+.43*k,0);const ct=new Wn(H);return ct.scale.set(2*k,2*k,1),ct.position.set(0,te*k+.48*k,0),W.add(fe,le,ge,Me,Oe,et,ct),W.position.set(N,D,U),$.add(W),Bt.push({mesh:Oe,core:et,glow:ct,s:k,phase:t()*An,baseY:0}),W}[[-6.25,-2.5,-2,1.05],[6.25,18.6,-1.8,1.05],[-6.3,31.5,-1.9,1],[6.3,44.3,-1.9,1],[-6.4,62.5,-1.8,1.05],[6.4,76.5,-1.8,1.05],[-6,91,-1.9,1],[6,105.8,-1.9,1],[-6.35,114.3,-1.8,1.05],[6.35,129.6,-1.8,1.05],[-6.35,146.8,-1.8,1],[6.35,161,-1.8,1],[-5.95,173,-1.8,1],[5.95,185.8,-1.8,1],[-6.35,195,-1.8,1.05],[6.35,210,-1.8,1.05],[-5.95,219.3,-1.8,1],[5.95,229.8,-1.8,1],[-6.6,245.5,-1.8,1.08],[6.6,267,-1.8,1.08]].forEach(([N,U,D,k])=>Le(N,U,D,k));const we=[];new Je({color:3944744,roughness:.6});function Ie(){const N=new Je({color:10181170,roughness:.86}),U=new Je({color:12999730,roughness:.8}),D=[new Je({color:16759603,roughness:.7}),new Je({color:2472109,roughness:.7}),new Je({color:16736126,roughness:.7})];ea.forEach((k,$)=>{const te=new pt;te.position.set(k.x,0,k.z);const W=new de(new Nt(.62,.78,.36,10),y);W.position.y=.18,W.castShadow=!0,W.receiveShadow=!0,te.add(W);const fe=Ot(new de(new Nt(.22,.28,2.15,8),N),!0,!1);fe.position.y=1.25,te.add(fe);const le=new pt;le.position.y=2.35;const ge=Ot(new de(new dt(.76,.78,.62,4,.16),U),!0,!1);le.add(ge);const Me=new Je({color:2893344,roughness:.45,emissive:0,emissiveIntensity:0});for(const Re of[-1,1]){const ze=Ot(new de(new dt(.32,.13,.22,2,.05),N),!0,!1);ze.position.set(Re*.2,.2,.29),ze.rotation.z=Re*.22,le.add(ze);const Et=new de(new $e(.125,12,10),Me);Et.position.set(Re*.19,.04,.3),Et.scale.set(1.1,.85,.5),le.add(Et)}const Oe=Ot(new de(new dt(.17,.3,.26,2,.05),N),!0,!1);Oe.position.set(0,-.06,.35),le.add(Oe);const et=Ot(new de(new dt(.4,.14,.14,2,.04),f),!0,!1);et.position.set(0,-.26,.32),le.add(et);for(const Re of[-1,1]){const ze=Ot(new de(new Nt(.16,.16,.1,10),R),!0,!1);ze.rotation.z=Math.PI/2,ze.position.set(Re*.47,.04,0),le.add(ze)}for(let Re=-2;Re<=2;Re++){const ze=Ot(new de(new Ht(.12,.62+(2-Math.abs(Re))*.13,6),D[(Re+2)%3]),!0,!1);ze.position.set(Re*.17,.55+(2-Math.abs(Re))*.05,-.02),ze.rotation.z=-Re*.26,le.add(ze)}te.add(le);const ct=Ot(new de(ne,y),!0,!1);ct.scale.setScalar(.95),ct.position.y=3.15,te.add(ct);const me=new de(Rt,A);me.scale.setScalar(.9),me.position.y=3.55,me.visible=!1,te.add(me);const Xe=new de(Rt,x);Xe.scale.setScalar(.48),Xe.position.y=3.47,Xe.visible=!1,te.add(Xe);const Ct=H.clone(),Mt=new Wn(Ct);Mt.scale.set(2.3,2.3,1),Mt.position.y=3.52,Mt.visible=!1,te.add(Mt);const bt=new pt;bt.position.y=.405;const Ce=new Nn({color:16762218,transparent:!0,opacity:.28,side:sn,depthWrite:!1,blending:Yn}),Ze=new de(new tr(.84,1.04,30),Ce);Ze.rotation.x=-Math.PI/2,bt.add(Ze),te.add(bt),n.add(te),we.push({group:te,head:le,eyeMat:Me,flame:me,core:Xe,glow:Mt,glowMat:Ct,ringMat:Ce,ring:Ze,ringPivot:bt,active:!1,pos:k,index:$,pulse:0})})}Ie();function oe(N,U){const D=we[N];D&&(D.active=U,U?(D.eyeMat.color.setHex(11074559),D.eyeMat.emissive.setHex(3729151),D.eyeMat.emissiveIntensity=2.2,D.ringMat.color.setHex(8320511),D.ringMat.opacity=.9,D.flame.visible=!0,D.core.visible=!0,D.glow.visible=!0,D.pulse=1):(D.eyeMat.color.setHex(2893344),D.eyeMat.emissive.setHex(0),D.eyeMat.emissiveIntensity=0,D.ringMat.color.setHex(16762218),D.ringMat.opacity=.28,D.flame.visible=!1,D.core.visible=!1,D.glow.visible=!1,D.pulse=0))}let xe;function We(){const N=ur,U=new pt,D=4.05;for(const ge of[-1,1]){const Me=ge*D,Oe=Ot(new de(new dt(1.65,.65,1.65,3,.1),y),!0,!0);Oe.position.set(Me,.325,N),U.add(Oe);const et=Ot(new de(new dt(1.12,3.65,1.1,4,.12),E),!0,!1);et.position.set(Me,2.4,N),U.add(et);const ct=new pt;ct.position.set(Me,2.55,N-.58);for(const ze of[-1,1]){const Et=Ot(new de(new dt(.46,.17,.24,2,.06),R),!0,!1);Et.position.set(ze*.27,.32,0),Et.rotation.z=ze*.2,ct.add(Et);const tn=Ot(new de(new $e(.15,12,10),R),!0,!1);tn.position.set(ze*.25,.1,.03),tn.scale.set(1.1,.85,.55),ct.add(tn)}const me=Ot(new de(new dt(.25,.5,.36,2,.07),y),!0,!1);me.position.set(0,-.05,.1),ct.add(me);const Xe=Ot(new de(new dt(.62,.22,.2,2,.06),f),!0,!1);Xe.position.set(0,-.45,.06),ct.add(Xe),U.add(ct);const Ct=Ot(new de(new dt(1.5,.34,1.5,3,.08),y),!0,!1);Ct.position.set(Me,4.38,N),U.add(Ct);const Mt=Ot(new de(ne,R),!0,!1);Mt.scale.setScalar(1.25),Mt.position.set(Me,4.85,N),U.add(Mt);const bt=new de(Rt,A);bt.scale.setScalar(1.7),bt.position.set(Me,5.45,N),U.add(bt);const Ce=new de(Rt,x);Ce.scale.setScalar(.9),Ce.position.set(Me,5.3,N),U.add(Ce);const Ze=new Wn(H);Ze.scale.set(4.6,4.6,1),Ze.position.set(Me,5.35,N),U.add(Ze),Bt.push({mesh:bt,core:Ce,glow:Ze,s:1.7,phase:ge*1.3,baseY:0});const Re=Ot(new de(new Nt(.36,.5,.8,8),y),!0,!0);Re.position.set(ge*5.45,.4,N-.4),U.add(Re),Se(ge*(D+1.55),N-1.9,0,.92,ge*1.2+.4,ge>0?0:2)}const k=Ot(new de(new dt(10,.72,.86,4,.1),y),!0,!1);k.position.set(0,5.95,N),U.add(k);const $=Ot(new de(new dt(9.3,.16,.98,2,.05),R),!0,!1);$.position.set(0,6.33,N),U.add($);const te=yn(e.banner,1,1);te.wrapS=te.wrapT=wi;const W=new Je({map:te,roughness:.72,side:sn,emissive:16777215,emissiveMap:te,emissiveIntensity:.24}),fe=new de(new fi(5.5,1.72),W);fe.position.set(0,4.98,N-.03),fe.rotation.y=Math.PI,U.add(fe);for(const ge of[-2.3,2.3])for(const Me of[3.95,5.5]){const Oe=new de(new $e(.1,8,6),R);Oe.position.set(ge,Me,N-.08),U.add(Oe)}const le=Ot(new de(new Ht(1.3,1.4,4),R),!0,!1);le.rotation.y=Math.PI/4,le.position.set(0,7.1,N),U.add(le);for(const ge of[-1,1]){const Me=new de(new $e(.28,12,10),new Je({color:16773570,emissive:16756800,emissiveIntensity:.6,roughness:.3}));Me.position.set(ge*1.32,6.7,N-.05),U.add(Me)}n.add(U),xe=U}We();function De(N,U){const D=new Ht(50,70,12,6);D.translate(0,35,0);const k=D.attributes.position;for(let le=0;le<k.count;le++){const ge=k.getX(le),Me=k.getY(le),Oe=k.getZ(le),et=Math.atan2(Oe,ge),ct=1+.09*Math.sin(et*3+Me*.07)+.05*Math.sin(et*6+1.4);k.setX(le,ge*ct+1.5*Math.sin(Me*.11)),k.setZ(le,Oe*ct)}D.computeVertexNormals();const $=new de(D,new Je({color:3890264,roughness:1,flatShading:!0}));$.position.set(N,-2.7,U),n.add($);const te=new Wn(new Xn({map:e.glow,color:16742960,transparent:!0,opacity:.95,depthWrite:!1,blending:Yn}));te.position.set(N,65.3,U-2),te.scale.set(38,24,1),n.add(te);const W=new Nn({color:16743212,fog:!1});for(let le=0;le<5;le++){const ge=-Math.PI/2+(le-2)*.2+.04,Me=new de(new fi(.7+le%2*.4,11+le%3*4),W),Oe=20+le%3*5;Me.position.set(N+Math.cos(ge)*Oe,46-le%2*8,U+Math.sin(ge)*Oe-.5),Me.lookAt(N+Math.cos(ge)*Oe*2,44,U-70),n.add(Me)}const fe=new Xn({map:e.cloud,color:14067360,transparent:!0,opacity:.48,depthWrite:!1,fog:!1});for(let le=0;le<4;le++){const ge=new Wn(fe.clone());ge.position.set(N+3+le*4,72+le*7,U+2),ge.scale.set(26+le*8,16+le*4,1),ge.material.opacity=.42-le*.07,n.add(ge)}}De(27,348);const _e=new Je({color:3363151,roughness:1,flatShading:!0}),Qe=new Je({color:3885666,roughness:1,flatShading:!0});[[-105,72,160,60,40],[112,62,140,56,36],[-130,94,250,75,46],[120,90,280,80,48],[-75,50,305,55,36],[84,46,325,52,34],[-140,70,360,82,50],[150,80,380,88,52]].forEach(([N,U,D,k,$],te)=>{const W=new Ht(k,U,7,2);W.translate(0,U/2,0);const fe=W.attributes.position;for(let ge=0;ge<fe.count;ge++){const Me=fe.getY(ge),Oe=Math.atan2(fe.getZ(ge),fe.getX(ge)),et=1+.12*Math.sin(Oe*3+te);fe.setX(ge,fe.getX(ge)*et),fe.setZ(ge,fe.getZ(ge)*et+Math.sin(Me*.08+te)*$*.2)}W.computeVertexNormals();const le=new de(W,te%2?Qe:_e);le.position.set(N,-2.7,D),n.add(le)}),[[-43,20,13,-1.2,2],[46,30,14,-1.4,2],[-48,82,15,-1.1,2],[49,96,14,-1.3,2],[-50,155,15,-1.2,2],[51,172,15,-1,2],[-49,236,15,-1.3,2],[50,258,16,-1.1,2]].forEach(([N,U,D,k,$])=>Ae(N,U,D,k,$,U<88?"jungle":U<168?"temple":"ridge")),Ft.forEach(([N,U,D,k,$,te,W])=>Ae(N,U,D,k,$,te,W));function z(){const N=[];for(let me=0;me<5;me++){const Xe=new Ht(.055,.5+me%3*.1,4),Ct=new mt().makeRotationZ((me-2)*.23);Ct.premultiply(new mt().makeTranslation((me-2)*.085,.25+me%2*.06,(me%3-1)*.07)),Xe.applyMatrix4(Ct),N.push(Xe)}const U=ks(N),D=new Je({color:16777215,roughness:.92}),k=new Gr(U,D,Ue.length),$=new Xt,te=new ke;Ue.forEach((me,Xe)=>{$.position.set(me.x,me.y,me.z),$.rotation.set(0,me.ry,0),$.scale.set(me.s,me.s,me.s),$.updateMatrix(),k.setMatrixAt(Xe,$.matrix),te.setHex(me.color),te.offsetHSL(0,0,(t()-.5)*.06),k.setColorAt(Xe,te)}),k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0,k.receiveShadow=!0,k.frustumCulled=!1,n.add(k);const W=[];for(const[me,Xe,Ct,Mt]of[[0,.42,0,.52],[.44,.3,.14,.4],[-.4,.32,-.1,.42],[.1,.34,-.42,.38],[-.12,.58,.1,.36]]){const bt=new Jr(Mt,1);bt.applyMatrix4(new mt().makeTranslation(me,Xe,Ct)),W.push(bt)}const fe=ks(W),le=new Je({color:16777215,roughness:.86,flatShading:!0}),ge=new Gr(fe,le,it.length);it.forEach((me,Xe)=>{$.position.set(me.x,me.y,me.z),$.rotation.set(0,me.ry,0),$.scale.setScalar(me.s),$.updateMatrix(),ge.setMatrixAt(Xe,$.matrix),te.setHex(me.color),te.offsetHSL((t()-.5)*.02,0,(t()-.5)*.08),ge.setColorAt(Xe,te)}),ge.instanceMatrix.needsUpdate=!0,ge.instanceColor.needsUpdate=!0,ge.castShadow=!0,ge.receiveShadow=!0,ge.frustumCulled=!1,n.add(ge);const Me=new il(.72,0),Oe=new Je({color:16777215,roughness:1,flatShading:!0}),et=new Gr(Me,Oe,yt.length);yt.forEach((me,Xe)=>{$.position.set(me.x,me.y,me.z),$.rotation.set(me.rx,me.ry,me.rx*.5),$.scale.set(me.s,me.s*.78,me.s),$.updateMatrix(),et.setMatrixAt(Xe,$.matrix),te.setHex(me.color),et.setColorAt(Xe,te)}),et.instanceMatrix.needsUpdate=!0,et.instanceColor.needsUpdate=!0,et.castShadow=!0,et.receiveShadow=!0,et.frustumCulled=!1,n.add(et);const ct=ks([new $e(.07,6,5).applyMatrix4(new mt().makeTranslation(0,.3,0)),new Ht(.045,.32,5).applyMatrix4(new mt().makeTranslation(0,.14,0))]);Dt.forEach(me=>{const Xe=new de(ct,me.color);Xe.position.set(me.x,me.y-.1,me.z),Xe.scale.setScalar(me.s),Xe.rotation.y=me.ry,n.add(Xe)})}z();const ae=[],he=new Nn({color:3876918,fog:!1});for(let N=0;N<6;N++){const U=new pt,D=new Kt(.75,.035,.16),k=new de(D,he);k.position.x=-.38;const $=new de(D,he);$.position.x=.38;const te=new de(new Kt(.18,.1,.42),he);U.add(k,$,te),U.scale.setScalar(.9+N%3*.25),n.add(U),ae.push({g:U,l:k,r:$,cx:(N%2?1:-1)*(12+N*2),cz:30+N*35,rad:12+N*2.2,h:15+N%3*3,speed:.17+N%3*.04,phase:N*1.3})}return{textures:e,sunLight:r,hemi:i,sky:l,sunSprite:c,waterMat:g,waterfallMats:St,mistSprites:Te,flames:Bt,clouds:d,checkpoints:we,finishGate:xe,palms:pe,foamMat:Ke,scene:n,setCheckpointActive:oe,update(N,U,D,k){g.uniforms.uTime.value=U,l.position.copy(D.position);const $=k?.x??0,te=k?.z??0;r.target.position.set($*.5,0,te+5),r.position.set($*.5-12,20,te+5-9),r.target.updateMatrixWorld();for(const W of Bt){if(!W.mesh.parent?.visible)continue;const fe=1+Math.sin(U*11+W.phase)*.16+Math.sin(U*17.3+W.phase*2.1)*.08;W.mesh.scale.set(W.s*(.92+(fe-1)*.4),W.s*fe,W.s*(.92+(fe-1)*.4)),W.mesh.rotation.y=U*1.5+W.phase,W.core.scale.setScalar(W.s*.55*(.9+Math.sin(U*14+W.phase)*.12));const le=2*W.s*(.9+Math.sin(U*7.5+W.phase)*.1);W.glow.scale.set(le,le,1)}for(let W=0;W<St.length;W++){const fe=St[W].map;fe&&(fe.offset.y=U*(.5+W*.22)%1)}Te.forEach(W=>{const fe=1+Math.sin(U*1.8+W.phase)*.08;W.sp.scale.set(W.baseScale.x*fe,W.baseScale.y*(2-fe)*.85,1),W.sp.material.opacity=.46+Math.sin(U*1.4+W.phase)*.1});for(const W of we)if(W.ringPivot.rotation.z+=N*(W.active?1.15:.28),W.active){const fe=1+Math.sin(U*2.6)*.12;if(W.ring.scale.set(fe,fe,1),W.pulse>0){W.pulse=Math.max(0,W.pulse-N*1.1);const Me=1+W.pulse*.9;W.ring.scale.set(Me,Me,1)}const le=1+Math.sin(U*12+W.index)*.15;W.flame.scale.set(.9*le,.9*le,.9*le);const ge=2.2*(.9+Math.sin(U*8+W.index)*.1);W.glow.scale.set(ge,ge,1)}for(const W of d)W.sprite.position.x=W.baseX+Math.sin(U*.035+W.ph)*W.amp;for(let W=0;W<pe.length;W++){const fe=pe[W];fe.grp.rotation.z=Math.sin(U*.9+fe.phase)*.025,fe.grp.rotation.x=Math.cos(U*.7+fe.phase*1.3)*.018}Ke.opacity=.25+Math.sin(U*1.7)*.06;for(const W of ae){const fe=U*W.speed+W.phase;W.g.position.set(W.cx+Math.cos(fe)*W.rad,W.h+Math.sin(fe*2.1)*1.2,W.cz+Math.sin(fe)*W.rad*.55),W.g.rotation.y=-fe+Math.PI/2;const le=Math.sin(U*7+W.phase)*.55;W.l.rotation.z=-le,W.r.rotation.z=le}}}}const Pg=Math.PI*2;function jt(n,e={}){return new Je({color:n,roughness:.72,metalness:0,...e})}function ot(n,e,t=0,i=0,s=0){const r=new de(n,e);return r.position.set(t,i,s),r.castShadow=!0,r.receiveShadow=!1,r}function ln(n,e,t,i){return n+(e-n)*(1-Math.exp(-i*t))}class Lg{constructor(){this.group=new pt,this.group.name="Rusty the bandicoot",this.rig=new pt,this.group.add(this.rig);const e={fur:jt(16022303,{roughness:.68}),furDark:jt(12144914,{roughness:.72}),furLight:jt(16753212,{roughness:.66}),cream:jt(16768942,{roughness:.7}),jeans:jt(3106764,{roughness:.82}),jeansLight:jt(5211876,{roughness:.8}),shoe:jt(14890541,{roughness:.55}),shoeDark:jt(10820892,{roughness:.6}),sole:jt(16773592,{roughness:.65}),eyeWhite:jt(16777215,{roughness:.25}),iris:jt(4169020,{roughness:.3,emissive:1195278,emissiveIntensity:.35}),pupil:jt(1380365,{roughness:.2}),nose:jt(1906194,{roughness:.3}),mouth:jt(4986136,{roughness:.65}),tongue:jt(15887738,{roughness:.6}),tooth:jt(16775920,{roughness:.35}),brow:jt(8469265,{roughness:.75}),earInner:jt(15898738,{roughness:.72}),freckle:jt(13590045,{roughness:.7})};this.materials=e;const t=P=>{const v=new pt;v.position.set(.2*P,.6,0),v.add(ot(new Nt(.14,.175,.3,12),e.jeans,0,-.14,0)),v.add(ot(new Nt(.185,.18,.075,12),e.jeansLight,0,-.3,0));const M=ot(new dt(.3,.22,.46,3,.09),e.shoe,0,-.44,.09);v.add(M),v.add(ot(new dt(.305,.075,.49,2,.035),e.sole,0,-.55,.09)),v.add(ot(new dt(.25,.14,.16,3,.06),e.sole,0,-.455,.295)),v.add(ot(new dt(.16,.08,.22,2,.03),e.shoeDark,0,-.35,.14));for(let L=0;L<2;L++)v.add(ot(new dt(.2,.028,.035,2,.012),e.sole,0,-.375,.1+L*.07));return v};this.legL=t(-1),this.legR=t(1),this.rig.add(this.legL,this.legR),this.body=new pt,this.rig.add(this.body),this.pelvis=ot(new dt(.68,.3,.46,4,.13),e.jeans,0,.65,0),this.body.add(this.pelvis),this.body.add(ot(new dt(.1,.12,.2,2,.03),e.jeansLight,-.33,.64,0)),this.body.add(ot(new dt(.1,.12,.2,2,.03),e.jeansLight,.33,.64,0));const i=ot(new $e(1,24,18),e.fur,0,.98,.01);i.scale.set(.43,.43,.34),this.body.add(i);const s=ot(new $e(1,22,16),e.cream,0,.95,.22);s.scale.set(.285,.33,.2),this.body.add(s);const r=ot(new Ht(.06,.16,6),e.cream,-.06,1.25,.28);r.rotation.z=.25;const a=ot(new Ht(.07,.18,6),e.cream,.03,1.26,.3);a.rotation.z=-.12,this.body.add(r,a);const o=P=>{const v=new pt;v.position.set(.43*P,1.14,.02),v.add(ot(new Zr(.108,.24,5,12),e.fur,0,-.17,0)),v.add(ot(new $e(.132,14,10),e.cream,0,-.4,.025));for(let M=-1;M<=1;M++){const L=ot(new Zr(.042,.055,3,7),e.cream,M*.075,-.495,.045+(M===0?.02:0));L.rotation.x=-.25,v.add(L)}return v.rotation.z=.2*P,v};this.armL=o(-1),this.armR=o(1),this.body.add(this.armL,this.armR),this.head=new pt,this.head.position.set(0,1.42,.02),this.body.add(this.head);const l=ot(new $e(1,28,22),e.fur,0,.1,.03);l.scale.set(.5,.455,.43),this.head.add(l);const c=ot(new $e(1,20,14),e.furLight,0,.27,.03);c.scale.set(.37,.28,.3),this.head.add(c);const u=ot(new $e(1,24,18),e.cream,0,0,.4);u.scale.set(.36,.25,.265),this.head.add(u);const h=ot(new $e(1,18,12),e.cream,0,-.15,.37);h.scale.set(.26,.14,.2),this.head.add(h);const d=ot(new $e(1,16,12),e.nose,0,.085,.655);d.scale.set(.135,.1,.11),this.head.add(d);const p=ot(new $e(1,8,6),e.eyeWhite,-.04,.12,.735);p.scale.set(.035,.022,.018),p.castShadow=!1,this.head.add(p);const g=new $e(1,20,12),_=ot(g,e.mouth,0,-.1,.615);_.scale.set(.18,.085,.055),this.head.add(_);const m=ot(new $e(1,8,6),e.mouth,-.175,-.07,.6);m.scale.set(.04,.035,.035),m.castShadow=!1;const f=m.clone();f.position.x=.175,this.head.add(m,f);const b=ot(new $e(1,12,8),e.tongue,0,-.132,.635);b.scale.set(.095,.038,.035),b.castShadow=!1,this.head.add(b);const E=ot(new dt(.21,.048,.035,3,.017),e.tooth,0,-.058,.647);E.castShadow=!1,this.head.add(E);const y=ot(new Kt(.018,.052,.04),e.mouth,.03,-.058,.65);y.castShadow=!1,this.head.add(y);const R=new $e(.024,8,6);for(const P of[-1,1])for(let v=0;v<3;v++){const M=ot(R,e.freckle,P*(.195+v*.045),.035+v%2*.04,.605-v*.026);M.castShadow=!1,this.head.add(M)}this.eyes=[];for(const P of[-1,1]){const v=new pt;v.position.set(.165*P,.2,.425);const M=ot(new $e(1,18,14),e.eyeWhite,0,0,0);M.scale.set(.145,.185,.105),M.castShadow=!1;const L=ot(new $e(1,16,12),e.iris,-.012*P,-.005,.072);L.scale.set(.082,.108,.045),L.castShadow=!1;const G=ot(new $e(1,12,10),e.pupil,-.016*P,-.005,.103);G.scale.set(.045,.072,.026),G.castShadow=!1;const q=ot(new $e(1,8,6),e.eyeWhite,-.04*P-.015,.042,.122);q.scale.set(.026,.032,.014),q.castShadow=!1,v.add(M,L,G,q),this.head.add(v),this.eyes.push(v)}this.browL=ot(new dt(.235,.07,.085,3,.032),e.brow,-.17,.435,.44),this.browL.rotation.z=-.22,this.browL.rotation.y=.22,this.browR=ot(new dt(.235,.07,.085,3,.032),e.brow,.17,.435,.44),this.browR.rotation.z=.22,this.browR.rotation.y=-.22,this.head.add(this.browL,this.browR),this.ears=[];const w=new Ht(.18,.62,10),C=new Ht(.105,.43,8);for(const P of[-1,1]){const v=new pt;v.position.set(.31*P,.42,-.01),v.rotation.set(-.12,0,.42*P);const M=ot(w,e.fur,0,.27,0);M.scale.z=.58;const L=ot(C,e.earInner,0,.23,.075);L.scale.z=.42,L.castShadow=!1,v.add(M,L),this.head.add(v),this.ears.push(v)}for(let P=0;P<3;P++){const v=ot(new Ht(.082,.25-P*.03,7),e.furDark,(P-1)*.085,.55-Math.abs(P-1)*.02,.12);v.rotation.z=(P-1)*-.3,v.rotation.x=-.32,this.head.add(v)}for(const P of[-1,1])for(let v=0;v<2;v++){const M=ot(new Ht(.055,.19,5),e.fur,P*.47,.02-v*.085,.14);M.rotation.z=P*(1.15+v*.25),this.head.add(M)}this.t=0,this.phase=0,this.blink=0,this.nextBlink=2+Math.random()*2,this.blinkAmt=1,this.squash=1,this.earTwitch=0,this.nextEar=3+Math.random()*3,this.earKick=0,this.cur={legLx:0,legRx:0,legLz:0,legRz:0,armLx:0,armRx:0,armLz:.2,armRz:-.2,bodyY:0,rigRotX:0,rigRotZ:0,headX:0,headY:0,headZ:0}}land(e=1){this.squash=Math.min(this.squash,1-.16*Math.min(1,e))}update(e,t="idle",i={}){const s=this.cur;this.t+=e;const r=this.t,a=i.speedFactor??0,o=i.vy??0;this.nextBlink-=e,this.nextBlink<=0&&(this.nextBlink=2.2+Math.random()*2.8,this.blink=.13),this.blink>0&&(this.blink-=e);const l=this.blink>0||t==="hurt"||t==="dead"?.1:t==="victory"?.65:1;this.blinkAmt=ln(this.blinkAmt,l,e,26);for(const w of this.eyes)w.scale.y=this.blinkAmt;this.nextEar-=e,this.nextEar<=0&&(this.nextEar=2.5+Math.random()*4,this.earKick=.3),this.earKick>0&&(this.earKick-=e);const c=Math.sin(r*32)*Math.max(0,this.earKick)*.35;let u={legLx:0,legRx:0,legLz:0,legRz:0,armLx:0,armRx:0,armLz:.22,armRz:-.22,bodyY:0,rigRotX:0,rigRotZ:0,headX:0,headY:0,headZ:0},h=0,d=1,p=16,g=0;if(t==="idle"||t==="menu"){const w=Math.sin(r*2.2);u.bodyY=.012+w*.012,u.armLx=.06+w*.04,u.armRx=.06+w*.04,u.armLz=.24+w*.025,u.armRz=-.24-w*.025,u.headZ=Math.sin(r*1.1)*.035,u.headY=Math.sin(r*.65)*.12,u.headX=-.02+w*.02,u.rigRotZ=Math.sin(r*1.1)*.018}else if(t==="run"){const w=Math.min(1.3,Math.max(.25,a));this.phase+=e*(8.2+5.2*w);const C=Math.sin(this.phase),P=Math.min(1.2,w);u.legLx=C*.95*P,u.legRx=-C*.95*P,u.armLx=-C*.85*P,u.armRx=C*.85*P,u.armLz=.32,u.armRz=-.32,h=Math.abs(Math.cos(this.phase))*.055*P,u.rigRotX=.12*P,u.bodyY=.03+Math.abs(C)*.025,u.headX=-.09*P,u.headZ=Math.sin(this.phase*.5)*.045,u.headY=Math.sin(r*1.6)*.05,u.legLz=.03,u.legRz=-.03}else if(t==="air"){const w=o>1.5;u.legLx=w?-.72:-.3,u.legRx=w?.5:.28,u.legLz=-.08,u.legRz=.08,u.armLx=w?-2.15:-1.55,u.armRx=w?-2.15:-1.55,u.armLz=.62,u.armRz=-.62,u.rigRotX=w?-.06:.13,u.headX=w?.12:-.1,u.bodyY=.03,d=w?1.06:1.02}else if(t==="spin"){const w=i.spinProgress??0;g=w*Pg*2,u.armLx=-.15,u.armRx=-.15,u.armLz=1.42,u.armRz=-1.42,u.legLx=.18,u.legRx=-.18,u.legLz=-.14,u.legRz=.14,u.rigRotX=.06,u.headX=-.04,u.headY=0,u.bodyY=.05+Math.sin(w*Math.PI)*.04,h=Math.sin(w*Math.PI)*.12,p=28}else if(t==="hurt"||t==="dead")u.legLx=.35,u.legRx=-.35,u.armLx=-2.3,u.armRx=-2.3,u.armLz=.75,u.armRz=-.75,u.rigRotX=-.38,u.headX=-.25,u.headZ=t==="dead"?.3:-.15,d=.92,h=t==="dead"?.15:0,p=22;else if(t==="victory"){const w=Math.abs(Math.sin(r*5.4)),C=Math.sin(r*10.8);h=t==="face"?0:w*.36,u.armLx=-2.7,u.armRx=-2.7,u.armLz=.48+C*.16,u.armRz=-.48+C*.16,u.legLx=t==="face"?-.1:w>.5?-.42:.1,u.legRx=t==="face"?.1:w>.5?.42:-.1,u.legLz=-.12,u.legRz=.12,u.headX=.12,u.headZ=.08+C*.04,u.headY=C*.12,u.rigRotZ=C*.05,p=14}s.legLx=ln(s.legLx,u.legLx,e,p),s.legRx=ln(s.legRx,u.legRx,e,p),s.legLz=ln(s.legLz,u.legLz,e,p),s.legRz=ln(s.legRz,u.legRz,e,p),s.armLx=ln(s.armLx,u.armLx,e,p),s.armRx=ln(s.armRx,u.armRx,e,p),s.armLz=ln(s.armLz,u.armLz,e,p),s.armRz=ln(s.armRz,u.armRz,e,p),s.bodyY=ln(s.bodyY,u.bodyY,e,p),s.rigRotX=ln(s.rigRotX,u.rigRotX,e,18),s.rigRotZ=ln(s.rigRotZ,u.rigRotZ,e,18),s.headX=ln(s.headX,u.headX,e,16),s.headY=ln(s.headY,u.headY,e,16),s.headZ=ln(s.headZ,u.headZ,e,16),this.legL.rotation.x=s.legLx,this.legR.rotation.x=s.legRx,this.legL.rotation.z=s.legLz,this.legR.rotation.z=s.legRz,this.armL.rotation.x=s.armLx,this.armR.rotation.x=s.armRx,this.armL.rotation.z=s.armLz,this.armR.rotation.z=s.armRz,this.body.position.y=s.bodyY,this.body.rotation.x=s.rigRotX*.35,this.head.rotation.x=s.headX,this.head.rotation.y=s.headY,this.head.rotation.z=s.headZ,this.rig.position.y=h-.02,this.rig.rotation.x=s.rigRotX,this.rig.rotation.z=s.rigRotZ,this.rig.rotation.y=Ig(g,t),this.squash=ln(this.squash,d,e,12);const _=this.squash,m=1/Math.sqrt(Math.max(.6,_));this.rig.scale.set(m,_,m);const f=.42,b=this.ears[0],E=this.ears[1];let y=0;t==="run"&&(y=Math.sin(this.phase*2+.6)*.08),t==="air"&&(y=o>0?-.18:.12),t==="spin"&&(y=.1),b.rotation.z=f+y*.6+c,E.rotation.z=-f-y*.6-c*.8,b.rotation.x=-.12-y*.5,E.rotation.x=-.12-y*.5;const R=t==="spin"?1.6:t==="run"?1.25:1;this.browL.rotation.z=-.22*R,this.browR.rotation.z=.22*R,this.browL.position.y=.435+(t==="victory"?.03:0),this.browR.position.y=.435+(t==="victory"?.03:0)}}function Ig(n,e){return e==="spin"?n:(Math.abs(n)<.001,0)}const Dg=new Set(["Space"]),Ug=new Set(["KeyF","KeyX","ShiftLeft","ShiftRight","KeyJ"]),Ng=new Set(["Escape","KeyP"]),Fg=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyF","KeyX","KeyJ","ShiftLeft","ShiftRight"]);class zg{constructor({onPause:e,onGesture:t}={}){this.onPause=e,this.onGesture=t,this.enabled=!1,this.keys=new Set,this.jumpEdge=!1,this.spinEdge=!1,this.touch={x:0,fwd:0,jump:!1},this.joyPointer=null,this.jumpPointers=new Set,this.spinPointers=new Set,this.joystick=document.getElementById("joystick"),this.knob=document.getElementById("joystick-knob"),this.btnJump=document.getElementById("btn-jump"),this.btnSpin=document.getElementById("btn-spin"),window.addEventListener("keydown",i=>this._keydown(i)),window.addEventListener("keyup",i=>this._keyup(i)),window.addEventListener("blur",()=>this.reset()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),window.addEventListener("pointerdown",()=>this.onGesture?.(),{capture:!0,passive:!0}),this._bindJoystick(),this._bindActionButton(this.btnJump,"jump"),this._bindActionButton(this.btnSpin,"spin"),window.addEventListener("contextmenu",i=>{i.target?.closest?.(".touch-controls")&&i.preventDefault()})}_keydown(e){if(this.onGesture?.(),Ng.has(e.code)){e.repeat||(e.preventDefault(),this.onPause?.());return}this.enabled&&(Fg.has(e.code)&&e.preventDefault(),!e.repeat&&(Dg.has(e.code)&&(this.jumpEdge=!0),Ug.has(e.code)&&(this.spinEdge=!0),this.keys.add(e.code)))}_keyup(e){this.keys.delete(e.code)}_bindJoystick(){if(!this.joystick)return;const e=i=>{const s=this.joystick.getBoundingClientRect(),r=s.left+s.width/2,a=s.top+s.height/2,o=s.width*.31;let l=i.clientX-r,c=i.clientY-a;const u=Math.hypot(l,c);u>o&&(l=l/u*o,c=c/u*o),this.knob&&(this.knob.style.transform=`translate(calc(-50% + ${l}px), calc(-50% + ${c}px))`);const h=l/o,d=c/o,p=Math.min(1,Math.hypot(h,d)),g=.16;if(p<g){this.touch.x=0,this.touch.fwd=0;return}const _=(p-g)/(1-g)/p;this.touch.x=h*_,this.touch.fwd=-d*_},t=i=>{this.joyPointer===i.pointerId&&(this.joyPointer=null,this.touch.x=0,this.touch.fwd=0,this.knob&&(this.knob.style.transform="translate(-50%, -50%)"))};this.joystick.addEventListener("pointerdown",i=>{if(this.enabled){i.preventDefault(),this.onGesture?.(),this.joyPointer=i.pointerId;try{this.joystick.setPointerCapture(i.pointerId)}catch{}this.joystick.classList.add("active"),e(i)}}),this.joystick.addEventListener("pointermove",i=>{this.joyPointer===i.pointerId&&(i.preventDefault(),e(i))}),this.joystick.addEventListener("pointerup",i=>{t(i),this.joystick.classList.remove("active")}),this.joystick.addEventListener("pointercancel",i=>{t(i),this.joystick.classList.remove("active")}),this.joystick.addEventListener("lostpointercapture",i=>{t(i),this.joystick.classList.remove("active")})}_bindActionButton(e,t){if(!e)return;const i=t==="jump"?this.jumpPointers:this.spinPointers;e.addEventListener("pointerdown",r=>{if(this.enabled){r.preventDefault(),this.onGesture?.(),i.add(r.pointerId);try{e.setPointerCapture(r.pointerId)}catch{}e.classList.add("pressed"),t==="jump"?(this.touch.jump=!0,this.jumpEdge=!0):this.spinEdge=!0}});const s=r=>{i.has(r.pointerId)&&(i.delete(r.pointerId),i.size===0&&(e.classList.remove("pressed"),t==="jump"&&(this.touch.jump=!1)))};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("lostpointercapture",s)}get axes(){let e=0,t=0;const i=this.keys;(i.has("KeyA")||i.has("ArrowLeft"))&&(e-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(e+=1),(i.has("KeyW")||i.has("ArrowUp"))&&(t+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(t-=1),e+=this.touch.x,t+=this.touch.fwd;const s=Math.hypot(e,t);return s>1&&(e/=s,t/=s),{x:e,fwd:t}}get jumpHeld(){return this.keys.has("Space")||this.touch.jump}consumeJump(){const e=this.jumpEdge;return this.jumpEdge=!1,e}consumeSpin(){const e=this.spinEdge;return this.spinEdge=!1,e}reset(){this.keys.clear(),this.jumpEdge=!1,this.spinEdge=!1,this.touch.x=0,this.touch.fwd=0,this.touch.jump=!1,this.joyPointer=null,this.jumpPointers.clear(),this.spinPointers.clear(),this.knob&&(this.knob.style.transform="translate(-50%, -50%)"),this.joystick?.classList.remove("active"),this.btnJump?.classList.remove("pressed"),this.btnSpin?.classList.remove("pressed")}}const Og={C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11},du=n=>440*Math.pow(2,(n-69)/12),pu=n=>{const e=/^([A-G]#?)(-?\d)$/.exec(n);return Og[e[1]]+(Number(e[2])+1)*12},bi=n=>du(pu(n)),Ec=[{root:"C2",notes:["C4","E4","G4"]},{root:"A1",notes:["A3","C4","E4"]},{root:"F1",notes:["F3","A3","C4"]},{root:"G1",notes:["G3","B3","D4"]},{root:"C2",notes:["C4","E4","G4"]},{root:"A1",notes:["A3","C4","E4"]},{root:"F1",notes:["F3","A3","C4"]},{root:"G1",notes:["G3","B3","D4"]}],Tc=[["E5","-","G5","-","C6","-","B5","A5","G5","-","E5","-","G5","-","A5","-"],["C6","-","A5","-","E5","-","G5","A5","-","G5","E5","-","D5","-","C5","-"],["A5","-","C6","-","A5","-","G5","F5","-","A5","-","C6","D6","-","C6","-"],["D6","-","B5","-","D6","-","G5","A5","B5","-","A5","-","G5","-","D5","-"],["E5","-","G5","-","C6","D6","E6","-","D6","C6","-","G5","-","A5","C6","-"],["A5","-","E5","-","A5","B5","C6","-","B5","A5","-","E5","-","G5","A5","-"],["F5","-","A5","-","C6","-","D6","C6","A5","-","F5","-","G5","A5","C6","-"],["D6","-","B5","-","G5","A5","B5","D6","-","C6","B5","-","G5","-","-","-"]],wc={0:0,3:0,6:7,8:0,11:0,14:7},Bg=[2,6,10,14],kg=[0,8,10],Gg=[3,6,11,14];class Hg{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.noise=null,this.timer=null,this.musicWanted=!1,this.step=0,this.nextStepTime=0,this.muted=!1;try{this.muted=localStorage.getItem("wildrun_muted")==="1"}catch{}this.duck=1,this.bpm=116}get stepDur(){return 60/this.bpm/4}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=.3,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.64,this.sfxBus.connect(this.master);const t=Math.floor(this.ctx.sampleRate*1.2),i=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=i.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;this.noise=i}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e;try{localStorage.setItem("wildrun_muted",e?"1":"0")}catch{}this.master&&this.master.gain.setTargetAtTime(e?0:.85,this.ctx.currentTime,.02)}setDuck(e){this.duck=e,this.musicBus&&this.musicBus.gain.setTargetAtTime(.3*e,this.ctx.currentTime,.2)}_ok(){return this.ctx&&this.ctx.state==="running"}startMusic(){this.musicWanted||(this.musicWanted=!0,this.ctx&&(this.nextStepTime=this.ctx.currentTime+.12,this.timer||(this.timer=setInterval(()=>this._schedule(),55))))}stopMusic(){this.musicWanted=!1,this.timer&&(clearInterval(this.timer),this.timer=null)}_schedule(){if(!this.musicWanted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;for(this.nextStepTime<e-.25&&(this.nextStepTime=e+.08);this.nextStepTime<e+.16;)this._playStep(this.step,this.nextStepTime),this.step=(this.step+1)%128,this.nextStepTime+=this.stepDur}_playStep(e,t){const i=Math.floor(e/16),s=e%16,r=Ec[i%Ec.length],o=Tc[i%Tc.length][s];if(o&&o!=="-"){const l=bi(o);this._marimba(l,t,.38,.105),s%4===2&&this._tone({type:"sine",freq:l*2,when:t,dur:.14,gain:.022,bus:this.musicBus})}if(wc[s]!==void 0){const l=pu(r.root)+wc[s],c=du(l);this._tone({type:"triangle",freq:c,when:t,dur:.26,gain:.16,bus:this.musicBus,attack:.012,cutoff:420}),this._tone({type:"sine",freq:c*.5,when:t,dur:.3,gain:.1,bus:this.musicBus,attack:.02})}if(Bg.includes(s)&&r.notes.forEach((l,c)=>{this._tone({type:"triangle",freq:bi(l),when:t+c*.012,dur:.13,gain:.034,bus:this.musicBus,attack:.006,cutoff:1900})}),s%2===0){const l=s%4===2?.05:.026;this._noise({when:t,dur:.045,gain:l,freq:6200,q:.7,type:"highpass",bus:this.musicBus})}if(kg.includes(s)&&this._tone({type:"sine",freq:132,freqEnd:46,when:t,dur:.2,gain:.26,bus:this.musicBus,attack:.004}),Gg.includes(s)){const l=s===6||s===14;this._tone({type:"sine",freq:l?305:215,freqEnd:l?235:165,when:t,dur:.11,gain:.085,bus:this.musicBus,attack:.003})}}_marimba(e,t,i,s){if(!this.ctx)return;const r=this.ctx,a=r.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(s,t+.008),a.gain.exponentialRampToValueAtTime(1e-4,t+i),a.connect(this.musicBus);const o=r.createOscillator();o.type="sine",o.frequency.value=e;const l=r.createOscillator();l.type="triangle",l.frequency.value=e*2;const c=r.createOscillator();c.type="sine",c.frequency.value=e*4;const u=r.createGain();u.gain.value=.22;const h=r.createGain();h.gain.value=.1,o.connect(a),l.connect(u),u.connect(a),c.connect(h),h.connect(a);const d=t+i+.03;for(const p of[o,l,c])p.start(t),p.stop(d)}_tone({type:e="sine",freq:t,freqEnd:i,when:s=0,dur:r=.2,gain:a=.2,bus:o=this.sfxBus,attack:l=.006,cutoff:c,q:u=.8}){if(!this._ok())return;const h=this.ctx,d=h.currentTime+s,p=h.createOscillator();p.type=e,p.frequency.setValueAtTime(Math.max(20,t),d),i&&p.frequency.exponentialRampToValueAtTime(Math.max(20,i),d+r);const g=h.createGain();g.gain.setValueAtTime(1e-4,d),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),d+l),g.gain.exponentialRampToValueAtTime(1e-4,d+r);let _=p;if(c){const m=h.createBiquadFilter();m.type="lowpass",m.frequency.value=c,m.Q.value=u,p.connect(m),_=m}_.connect(g),g.connect(o),p.start(d),p.stop(d+r+.04)}_noise({when:e=0,dur:t=.2,gain:i=.2,freq:s=1200,freqEnd:r,q:a=.8,type:o="bandpass",bus:l=this.sfxBus,attack:c=.005,offset:u=0}){if(!this._ok()||!this.noise)return;const h=this.ctx,d=h.currentTime+e,p=h.createBufferSource();p.buffer=this.noise,p.loop=!0;const g=h.createBiquadFilter();g.type=o,g.Q.value=a,g.frequency.setValueAtTime(s,d),r&&g.frequency.exponentialRampToValueAtTime(r,d+t);const _=h.createGain();_.gain.setValueAtTime(1e-4,d),_.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),d+c),_.gain.exponentialRampToValueAtTime(1e-4,d+t),p.connect(g),g.connect(_),_.connect(l),p.start(d,u%1),p.stop(d+t+.05)}_arp(e,{when:t=0,gap:i=.07,dur:s=.25,gain:r=.14,type:a="triangle"}={}){e.forEach((o,l)=>{const c=typeof o=="number"?o:bi(o);this._tone({type:a,freq:c,when:t+l*i,dur:s,gain:r,attack:.005})})}uiClick(){this._tone({type:"triangle",freq:620,freqEnd:880,dur:.08,gain:.12})}jump(){this._tone({type:"triangle",freq:270,freqEnd:640,dur:.19,gain:.2,attack:.008}),this._tone({type:"sine",freq:540,freqEnd:1180,dur:.14,gain:.07}),this._noise({dur:.1,gain:.06,freq:1800,type:"highpass"})}land(e=1){const t=Math.min(1,Math.max(.35,e));this._tone({type:"sine",freq:120,freqEnd:52,dur:.13,gain:.2*t,attack:.004}),this._noise({dur:.09,gain:.11*t,freq:420,type:"lowpass"})}bounce(){this._tone({type:"sine",freq:190,freqEnd:720,dur:.28,gain:.24,attack:.01}),this._tone({type:"triangle",freq:380,freqEnd:1440,dur:.22,gain:.07,when:.03}),this._noise({dur:.18,gain:.06,freq:1300,freqEnd:3200,type:"bandpass"})}spin(){this._noise({dur:.32,gain:.26,freq:420,freqEnd:2600,q:1.4,type:"bandpass",attack:.02}),this._tone({type:"triangle",freq:180,freqEnd:520,dur:.26,gain:.07}),this._noise({when:.2,dur:.2,gain:.14,freq:2200,freqEnd:500,q:1.1,type:"bandpass"})}crate(){this._tone({type:"square",freq:165,freqEnd:78,dur:.13,gain:.13,cutoff:780}),this._noise({dur:.16,gain:.3,freq:1250,freqEnd:420,q:.7,type:"bandpass"}),this._tone({type:"triangle",freq:310,freqEnd:190,dur:.08,gain:.09,when:.015})}iron(){this._tone({type:"square",freq:880,freqEnd:760,dur:.18,gain:.08,cutoff:3200}),this._tone({type:"triangle",freq:1420,freqEnd:1280,dur:.26,gain:.09}),this._noise({dur:.08,gain:.1,freq:3800,type:"highpass"})}fuse(){this._tone({type:"square",freq:1050,dur:.07,gain:.06,cutoff:2400})}mango(e=1){const t=660*Math.pow(2,Math.min(9,e)/12);this._tone({type:"sine",freq:t,freqEnd:t*1.5,dur:.09,gain:.13,attack:.004}),this._tone({type:"triangle",freq:t*2,dur:.06,gain:.035})}gem(){this._arp(["C6","E6","G6","C7","E7"],{gap:.055,dur:.34,gain:.14}),this._tone({type:"sine",freq:bi("C7"),dur:.7,gain:.06,when:.18}),this._noise({when:.02,dur:.5,gain:.07,freq:3500,freqEnd:6500,type:"bandpass",attack:.08})}mask(){this._arp(["G4","C5","E5","G5"],{gap:.065,dur:.4,gain:.13,type:"triangle"}),this._tone({type:"sine",freq:bi("E5"),dur:.6,gain:.08,when:.08}),this._noise({when:0,dur:.4,gain:.05,freq:500,freqEnd:1800,type:"bandpass",attack:.1})}checkpoint(){this._arp(["G5","C6","E6","G6"],{gap:.085,dur:.38,gain:.12}),this._noise({dur:.35,gain:.05,freq:600,freqEnd:2200,type:"bandpass",attack:.05})}oneUp(){this._arp(["C5","E5","G5","C6","E6","G6","C7"],{gap:.075,dur:.28,gain:.14})}hurt(){this._tone({type:"sawtooth",freq:420,freqEnd:115,dur:.34,gain:.16,cutoff:1400}),this._tone({type:"square",freq:180,freqEnd:70,dur:.24,gain:.09,cutoff:600}),this._noise({dur:.2,gain:.16,freq:900,freqEnd:300,type:"bandpass"})}splash(){this._noise({dur:.5,gain:.25,freq:1400,freqEnd:360,q:.6,type:"lowpass",attack:.025}),this._noise({when:.03,dur:.3,gain:.11,freq:2600,freqEnd:1300,type:"bandpass"})}enemyPop(){this._tone({type:"triangle",freq:330,freqEnd:84,dur:.2,gain:.2,attack:.004}),this._noise({dur:.16,gain:.2,freq:1100,freqEnd:320,type:"bandpass"}),this._tone({type:"sine",freq:720,freqEnd:360,dur:.12,gain:.08,when:.02})}explosion(){this._noise({dur:.85,gain:.55,freq:1800,freqEnd:110,q:.5,type:"lowpass",attack:.004}),this._tone({type:"sine",freq:120,freqEnd:34,dur:.65,gain:.4,attack:.004}),this._tone({type:"sawtooth",freq:80,freqEnd:38,dur:.4,gain:.12,cutoff:380}),this._noise({when:.09,dur:.5,gain:.16,freq:600,freqEnd:180,type:"bandpass"})}death(){this._arp(["E5","C5","A4","F4","D4"],{gap:.095,dur:.3,gain:.14,type:"triangle"}),this._tone({type:"sine",freq:180,freqEnd:55,dur:.55,gain:.18,when:.3})}victory(){this._arp(["C5","E5","G5","C6","E6","G6","C7"],{gap:.11,dur:.42,gain:.16}),["C4","E4","G4","C5"].forEach(e=>this._tone({type:"triangle",freq:bi(e),dur:1.5,gain:.07,when:.75,attack:.05})),this._noise({when:.7,dur:1.3,gain:.09,freq:4200,freqEnd:7e3,q:.7,type:"bandpass",attack:.1}),this._arp(["C6","G6","C7","E7"],{gap:.07,dur:.4,gain:.08,when:1.2})}gameOver(){this._arp(["G4","F4","E4","C4"],{gap:.19,dur:.5,gain:.15,type:"triangle"}),this._tone({type:"sine",freq:bi("C3"),dur:1.2,gain:.13,when:.6,attack:.03}),this._tone({type:"sine",freq:bi("G2"),dur:1.2,gain:.12,when:.6,attack:.03})}}const mn=Math.PI*2;function $t(n,e={}){return new Je({color:n,roughness:.72,metalness:0,...e})}function at(n,e,t=0,i=0,s=0,r=!0){const a=new de(n,e);return a.position.set(t,i,s),a.castShadow=r,a.receiveShadow=!1,a}const Ys=1.05,cn=Ys/2,hn=Ys,ir={wood:{side:"crateWoodSide",top:"crateWoodTop",roughness:.86,metalness:0,debris:12154941},tnt:{side:"crateTntSide",top:"crateTntTop",roughness:.72,metalness:0,debris:14240571},bounce:{side:"crateBounceSide",top:"crateBounceTop",roughness:.72,metalness:0,debris:16753973},mask:{side:"crateMaskSide",top:"crateMaskTop",roughness:.7,metalness:0,debris:8017339},iron:{side:"crateIronSide",top:"crateIronTop",roughness:.34,metalness:.62,debris:10398911}};function Vg(n){return(ir[n]||ir.wood).debris}function Wg(n){const e=new Kt(Ys*.98,Ys*.98,Ys*.98),t={};for(const[i,s]of Object.entries(ir)){const r=n[s.side],a=n[s.top],o=[];for(let l=0;l<6;l++){const c=l===2?a:r;o.push(new Je({map:c,roughness:s.roughness,metalness:s.metalness}))}t[i]=o}return{textures:n,geo:e,shared:t}}function Xg(n,e){const t=ir[n]||ir.wood;let i;n==="tnt"?i=e.shared.tnt.map(a=>{const o=a.clone();return o.emissive=new ke(16721408),o.emissiveIntensity=0,o.emissiveMap=a.map,o.toneMapped=!0,o}):i=e.shared[n]||e.shared.wood;const s=new pt,r=new de(e.geo,i);return r.position.y=cn,r.castShadow=!0,r.receiveShadow=!0,s.add(r),{group:s,body:r,mats:i,cfg:t}}const Tt={crabShell:$t(15290667,{roughness:.46}),crabLight:$t(16746568,{roughness:.48}),crabBelly:$t(16767396,{roughness:.62}),crabDark:$t(9317400,{roughness:.62}),white:$t(16775920,{roughness:.26}),pupil:$t(1708044,{roughness:.25}),mouth:$t(3938064,{roughness:.6}),boarFur:$t(6043686,{roughness:.86}),boarMid:$t(8277555,{roughness:.84}),boarDark:$t(3350554,{roughness:.9}),boarSnout:$t(13864315,{roughness:.6}),tusk:$t(16773586,{roughness:.34}),hoof:$t(2299409,{roughness:.58})};function qg(){const n=new pt,e={legs:[],claws:[],eyes:[]},t=at(new $e(1,22,16),Tt.crabShell,0,.58,0);t.scale.set(.66,.44,.58),n.add(t);const i=at(new $e(1,16,12),Tt.crabBelly,0,.44,.03);i.scale.set(.5,.24,.47),n.add(i);for(const[r,a,o,l]of[[-.24,.9,.02,.13],[.18,.94,-.08,.16],[.04,.88,.26,.11],[-.12,.82,-.28,.1]]){const c=at(new $e(l,10,8),Tt.crabLight,r,a,o);c.scale.y=.6,n.add(c)}for(const r of[-1,1]){const a=at(new Nt(.05,.065,.36,8),Tt.crabShell,r*.22,.93,.32);a.rotation.x=.25,a.rotation.z=r*.14,n.add(a);const o=new pt;o.position.set(r*.25,1.14,.38),o.add(at(new $e(.145,14,12),Tt.white,0,0,0));const l=at(new $e(.075,10,8),Tt.pupil,r*.02,.01,.105,!1);l.scale.z=.7,o.add(l);const c=at(new $e(.025,6,5),Tt.white,r*.02-.03,.05,.16,!1);o.add(c),n.add(o),e.eyes.push(o);const u=new pt;u.position.set(r*.54,.6,.24);const h=at(new Nt(.085,.1,.3,8),Tt.crabShell,0,-.02,.12);h.rotation.x=Math.PI/2,u.add(h);const d=at(new $e(1,14,10),Tt.crabLight,0,.02,.36);d.scale.set(.23,.17,.3),u.add(d);const p=at(new Ht(.075,.26,6),Tt.crabBelly,r*.02,.1,.6);p.rotation.x=Math.PI/2-.32,u.add(p);const g=at(new Ht(.07,.23,6),Tt.crabBelly,r*.02,-.06,.6);g.rotation.x=Math.PI/2+.34,u.add(g),n.add(u),e.claws.push(u);for(let _=0;_<3;_++){const m=-.24+_*.24,f=new pt;f.position.set(r*.42,.47,m);const b=at(new Nt(.048,.034,.52,6),Tt.crabDark,r*.19,-.13,0);b.rotation.z=r*1.02,f.add(b),n.add(f),e.legs.push({leg:f,side:r,i:_})}}const s=at(new dt(.3,.1,.1,2,.04),Tt.mouth,0,.37,.5,!1);return n.add(s),{group:n,parts:e}}function Yg(){const n=new pt,e={legs:[],ears:[]},t=at(new $e(1,22,16),Tt.boarFur,0,.95,-.06);t.scale.set(.56,.55,.84),n.add(t);const i=at(new $e(1,18,12),Tt.boarMid,0,1.24,-.2);i.scale.set(.46,.35,.56),n.add(i);const s=new pt;s.position.set(0,1.02,.66);const r=at(new $e(1,18,14),Tt.boarFur,0,0,0);r.scale.set(.44,.42,.46),s.add(r);const a=at(new $e(1,14,10),Tt.boarMid,0,-.08,.1);a.scale.set(.4,.3,.34),s.add(a);const o=at(new Nt(.2,.23,.28,12),Tt.boarSnout,0,-.1,.44);o.rotation.x=Math.PI/2,s.add(o);const l=at(new Nt(.17,.2,.08,12),Tt.boarMid,0,-.1,.6);l.rotation.x=Math.PI/2,s.add(l);for(const h of[-1,1]){const d=at(new $e(.04,8,6),Tt.pupil,h*.075,-.075,.65,!1);d.scale.z=.5,s.add(d);const p=at(new Ht(.055,.3,7),Tt.tusk,h*.23,-.12,.46);p.rotation.x=-.42,p.rotation.z=-h*.32,s.add(p);const g=at(new $e(.07,10,8),Tt.white,h*.25,.12,.36,!1);g.scale.set(1,1,.7),s.add(g),s.add(at(new $e(.036,8,6),Tt.pupil,h*.25,.12,.405,!1));const _=at(new dt(.22,.065,.12,2,.03),Tt.boarDark,h*.23,.245,.34,!1);_.rotation.z=h*.34,s.add(_);const m=new pt;m.position.set(h*.3,.36,-.02);const f=at(new Ht(.13,.3,6),Tt.boarDark,0,.08,0);f.rotation.z=-h*.35,f.rotation.x=-.2,m.add(f);const b=at(new Ht(.07,.2,6),Tt.boarSnout,0,.07,.04,!1);b.rotation.z=-h*.35,b.rotation.x=-.2,m.add(b),s.add(m),e.ears.push(m)}n.add(s),e.head=s;for(let h=0;h<6;h++){const d=h/5,p=at(new Ht(.12-d*.025,.34+(h===1?.1:0),5),Tt.boarDark,0,1.47+Math.sin(d*2.6)*.1,.28-d*.74);p.rotation.x=-.35,n.add(p)}[[-.31,.46],[.31,.46],[-.31,-.42],[.31,-.42]].forEach(([h,d],p)=>{const g=new pt;g.position.set(h,.56,d),g.add(at(new Nt(.13,.105,.46,8),Tt.boarFur,0,-.22,0));const _=at(new Nt(.115,.13,.16,8),Tt.hoof,0,-.5,0);g.add(_),n.add(g),e.legs.push({leg:g,i:p})});const u=at(new Ht(.07,.34,6),Tt.boarDark,0,1.06,-.9);return u.rotation.x=-2.2,u.rotation.z=.5,n.add(u),{group:n,parts:e}}function jg(n){const e=n==="crab"?qg():Yg();return e.group.name=n==="crab"?"Crab":"Boar",e}function Ac(n,e){const t=new ke(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new vn(s,3)),n}function ja(n){const e=n.index?n.toNonIndexed():n;return e!==n&&n.dispose?.(),e}function $g(){const n=ja(new $e(.215,16,12));n.scale(.94,1.24,.94),n.rotateZ(-.28),n.translate(0,0,0);const e=n.attributes.position,t=new Float32Array(e.count*3),i=new ke(16767055),s=new ke(16753187),r=new ke(15754266),a=new ke;for(let c=0;c<e.count;c++){const u=e.getY(c),h=e.getX(c),d=wl.clamp((u+.27)/.54,0,1);d>.5?a.copy(s).lerp(i,(d-.5)*2):a.copy(r).lerp(s,d*2),a.lerp(new ke(16734778),wl.clamp(h*.7,0,.35)),t[c*3]=a.r,t[c*3+1]=a.g,t[c*3+2]=a.b}n.setAttribute("color",new vn(t,3)),n.deleteAttribute("uv");const o=ja(new $e(1,8,6));o.scale(.115,.028,.055),o.rotateZ(-.48),o.translate(.085,.275,0),Ac(o,5553469),o.deleteAttribute("uv");const l=ja(new Nt(.017,.024,.09,5));return l.translate(-.015,.285,0),Ac(l,5978654),l.deleteAttribute("uv"),fu([n,o,l],!1)}function Kg(n,e){const t=$g(),i=new Je({vertexColors:!0,roughness:.3,metalness:.04,emissive:9056768,emissiveIntensity:.34}),s=new Gr(t,i,e);s.instanceMatrix.setUsage(bh),s.castShadow=!0,s.receiveShadow=!1,s.frustumCulled=!1,s.name="Mangoes",n.add(s);const r=new Xt;function a(o,l){for(let c=0;c<l.length;c++){const u=l[c];u.active?(r.position.set(u.x,u.y+Math.sin(o*2.5+u.phase)*.13,u.z),r.rotation.set(.16,o*2.2+u.phase,.1),r.scale.setScalar(1)):(r.position.set(u.x,-50,u.z),r.rotation.set(0,0,0),r.scale.setScalar(1e-4)),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0}return{mesh:s,update:a}}function Zg(n,e){const t=new pt,i=new Wn(new Xn({map:e.gemGlow,color:n,transparent:!0,opacity:.62,blending:Yn,depthWrite:!1}));i.scale.set(2.4,2.4,1),t.add(i);const s=new Je({color:n,emissive:n,emissiveIntensity:.62,roughness:.12,metalness:.28,flatShading:!0,transparent:!0,opacity:.96}),r=new de(new Qr(.4,0),s);r.scale.set(.9,1.3,.9),r.castShadow=!0,t.add(r);const a=new Nn({color:16777215,transparent:!0,opacity:.42,blending:Yn,depthWrite:!1}),o=new de(new Qr(.2,0),a);return o.scale.set(.9,1.3,.9),r.add(o),o.scale.set(.85,.85,.85),{group:t,mesh:r,inner:o,glow:i,mat:s}}function Jg(n){const e=new pt,t=new Wn(new Xn({map:n.glow,color:16766044,transparent:!0,opacity:.5,blending:Yn,depthWrite:!1}));t.scale.set(2.1,2.1,1),e.add(t);const i=$t(6110118,{roughness:.36,metalness:.08}),s=$t(16763215,{roughness:.3,metalness:.35,emissive:5911040,emissiveIntensity:.3}),r=$t(1708072,{roughness:.4}),a=$t(16775388,{roughness:.3}),o=at(new dt(.62,.72,.26,3,.1),i,0,0,0);e.add(o),[16763196,3528381,16739932,16763196].forEach((c,u)=>{const h=at(new Ht(.075,.4,6),$t(c,{roughness:.55}),(u-1.5)*.15,.5,-.06);h.rotation.z=-(u-1.5)*.28,e.add(h)}),e.add(at(new dt(.54,.12,.1,2,.045),s,0,.2,.13)),e.add(at(new dt(.13,.27,.12,2,.045),s,0,-.02,.15));for(const c of[-1,1]){const u=at(new $e(.145,12,10),r,c*.17,.03,.1,!1);u.scale.set(1.15,.95,.45),e.add(u);const h=at(new $e(.062,10,8),a,c*.17,.03,.155,!1);h.scale.z=.55,e.add(h),e.add(at(new $e(.034,8,6),$t(8320511,{emissive:2865103,emissiveIntensity:.8,roughness:.2}),c*.17,.03,.185,!1));const d=at(new Nt(.11,.11,.09,10),s,c*.37,.02,0);d.rotation.z=Math.PI/2,e.add(d)}return e.add(at(new dt(.38,.14,.1,2,.045),r,0,-.22,.13)),e.add(at(new dt(.26,.055,.08,2,.02),a,0,-.19,.17,!1)),{group:e,glow:t}}new Xt;class Qg{constructor(e,t){this.scene=e,this.T=t,this.debris=[],this.sprites=[],this.rings=[],this.debrisPool=[],this.spritePool=[],this.ringPool=[],this.boxGeo=new Kt(1,1,1),this.ringGeo=new tr(.8,1,44),this.matCache=new Map,this.seed=987654321}_rand(){return this.seed=this.seed*16807%2147483647,(this.seed-1)/2147483646}_rr(e,t){return e+(t-e)*this._rand()}_debrisMat(e){return this.matCache.has(e)||this.matCache.set(e,new Je({color:e,roughness:.82,metalness:.05})),this.matCache.get(e)}debrisBurst(e,t,{count:i=9,speed:s=4.5,up:r=5.5,size:a=.22,life:o=.9,floor:l=.05}={}){for(let c=0;c<i;c++){let u=this.debrisPool.pop();if(!u){const g=new de(this.boxGeo,this._debrisMat(t));g.castShadow=!0,this.scene.add(g),u={mesh:g}}const h=a*this._rr(.55,1.25);u.sx=h*this._rr(.7,1.4),u.sy=h*this._rr(.55,.95),u.sz=h*this._rr(.7,1.3),u.mesh.material=this._debrisMat(t),u.mesh.visible=!0,u.mesh.position.set(e.x+this._rr(-.3,.3),e.y+this._rr(-.25,.35),e.z+this._rr(-.3,.3)),u.mesh.scale.set(u.sx,u.sy,u.sz),u.mesh.rotation.set(this._rr(0,mn),this._rr(0,mn),this._rr(0,mn));const d=this._rr(0,mn),p=s*this._rr(.35,1);u.vx=Math.cos(d)*p,u.vz=Math.sin(d)*p,u.vy=r*this._rr(.45,1),u.rx=this._rr(-9,9),u.ry=this._rr(-9,9),u.rz=this._rr(-9,9),u.life=o*this._rr(.75,1.2),u.max=u.life,u.grav=22,u.floor=l,this.debris.push(u)}}_sprite({x:e,y:t,z:i,map:s,color:r=16777215,additive:a=!0,vx:o=0,vy:l=0,vz:c=0,s0:u=1,s1:h=2,o0:d=.9,o1:p=0,life:g=.5,drag:_=1.2,gravity:m=0,rot:f=0,rotV:b=0}){let E=this.spritePool.pop();if(!E){const R=new Xn({transparent:!0,depthWrite:!1}),w=new Wn(R);this.scene.add(w),E={sprite:w}}const y=E.sprite.material;return y.map=s,y.color.set(r),y.blending=a?Yn:Xi,y.needsUpdate=!0,E.sprite.visible=!0,E.sprite.position.set(e,t,i),E.sprite.scale.set(u,u,1),E.sprite.material.rotation=f,E.vx=o,E.vy=l,E.vz=c,E.s0=u,E.s1=h,E.o0=d,E.o1=p,E.life=g,E.max=g,E.drag=_,E.grav=m,E.rotV=b,this.sprites.push(E),E}ring(e,t=16769162,{r0:i=.5,r1:s=2.6,life:r=.42}={}){let a=this.ringPool.pop();if(!a){const o=new Nn({transparent:!0,depthWrite:!1,side:sn,blending:Yn,fog:!1}),l=new de(this.ringGeo,o);l.rotation.x=-Math.PI/2,this.scene.add(l),a={mesh:l}}a.mesh.material.color.set(t),a.mesh.material.opacity=.85,a.mesh.visible=!0,a.mesh.position.set(e.x,e.y,e.z),a.mesh.scale.set(i,i,1),a.life=r,a.max=r,a.r0=i,a.r1=s,this.rings.push(a)}smash(e,t){this.debrisBurst(e,t,{count:10,speed:4.6,up:5.8,size:.22,life:.85}),this._sprite({x:e.x,y:e.y,z:e.z,map:this.T.cloud,color:15781800,additive:!1,vy:.7,s0:.8,s1:2.1,o0:.4,o1:0,life:.42,drag:2.2,rot:this._rr(0,mn)})}ironClang(e){this.sparkle(e,14674687,6,2.6,.3)}spinRing(e,t=16773552){this.ring(e,t,{r0:.55,r1:2.25,life:.3});for(let i=0;i<5;i++){const s=i/5*mn;this._sprite({x:e.x+Math.cos(s)*.5,y:e.y+.55,z:e.z+Math.sin(s)*.5,map:this.T.spark,color:16773312,vx:Math.cos(s)*3.2,vz:Math.sin(s)*3.2,vy:.7,s0:.55,s1:.05,o0:.9,o1:0,life:.32,drag:2})}}fuseSpark(e){this._sprite({x:e.x,y:e.y,z:e.z,map:this.T.spark,color:16765514,vx:this._rr(-.8,.8),vy:this._rr(1,2.4),vz:this._rr(-.8,.8),s0:.5,s1:.05,o0:1,o1:0,life:.3,drag:1.5,gravity:2}),this._sprite({x:e.x,y:e.y,z:e.z,map:this.T.glow,color:16742954,s0:.9,s1:.2,o0:.8,o1:0,life:.16})}explosion(e){this.ring({x:e.x,y:.07,z:e.z},16764778,{r0:.6,r1:5.2,life:.55}),this.ring({x:e.x,y:.07+.04,z:e.z},16742950,{r0:.3,r1:3.4,life:.4}),this._sprite({x:e.x,y:e.y+.2,z:e.z,map:this.T.glow,color:16770728,s0:1.6,s1:8.5,o0:1,o1:0,life:.28,rot:this._rr(0,mn)}),this._sprite({x:e.x,y:e.y+.2,z:e.z,map:this.T.spark,color:16753210,s0:.8,s1:6.5,o0:1,o1:0,life:.22,rot:this._rr(0,mn)});for(let s=0;s<9;s++){const r=s/9*mn+this._rr(-.4,.4),a=this._rr(.8,2.6);this._sprite({x:e.x+Math.cos(r)*.35,y:e.y+this._rr(.1,.7),z:e.z+Math.sin(r)*.35,map:this.T.cloud,color:s%2?6968652:9270630,additive:!1,vx:Math.cos(r)*a,vy:this._rr(.8,2.2),vz:Math.sin(r)*a,s0:1.2,s1:this._rr(3,4.4),o0:.66,o1:0,life:this._rr(.7,1.15),drag:1.6,rot:this._rr(0,mn),rotV:this._rr(-.8,.8)})}const i=[16769130,16753210,16738858,16774344];for(let s=0;s<20;s++){const r=this._rr(0,mn),a=this._rr(-.15,.95),o=this._rr(4.5,9.5);this._sprite({x:e.x,y:e.y+.1,z:e.z,map:this.T.spark,color:i[s%i.length],vx:Math.cos(r)*o*Math.cos(a),vy:o*Math.abs(Math.sin(a))+1.5,vz:Math.sin(r)*o*Math.cos(a),s0:this._rr(.5,.85),s1:.04,o0:1,o1:0,life:this._rr(.45,.8),drag:1.8,gravity:9})}this.debrisBurst({x:e.x,y:e.y+.1,z:e.z},3811876,{count:14,speed:8.5,up:8.5,size:.24,life:1.05,floor:.05}),this.debrisBurst({x:e.x,y:e.y+.1,z:e.z},16747061,{count:8,speed:6.5,up:6.5,size:.18,life:.8,floor:.05})}sparkle(e,t=16766042,i=10,s=2.8,r=.5){for(let a=0;a<i;a++){const o=this._rr(0,mn),l=this._rr(-.3,1),c=s*this._rr(.35,1);this._sprite({x:e.x,y:e.y,z:e.z,map:this.T.spark,color:t,vx:Math.cos(o)*c*Math.cos(l),vy:Math.sin(l)*c+.5,vz:Math.sin(o)*c*Math.cos(l),s0:this._rr(.3,.6),s1:.03,o0:1,o1:0,life:r*this._rr(.7,1.15),drag:2.2,gravity:2.5})}this._sprite({x:e.x,y:e.y,z:e.z,map:this.T.glow,color:t,s0:.5,s1:2,o0:.7,o1:0,life:Math.min(.35,r*.7)})}splash(e){this.ring({x:e.x,y:e.y,z:e.z},12578815,{r0:.4,r1:2.4,life:.6});for(let t=0;t<14;t++){const i=this._rr(0,mn),s=this._rr(1,3.4);this._sprite({x:e.x,y:e.y+.05,z:e.z,map:this.T.cloud,color:t%3?14284543:9428213,additive:!1,vx:Math.cos(i)*s,vy:this._rr(2.2,5.2),vz:Math.sin(i)*s,s0:.4,s1:this._rr(1,1.8),o0:.75,o1:0,life:this._rr(.45,.8),drag:1.2,gravity:13})}for(let t=0;t<8;t++){const i=this._rr(0,mn),s=this._rr(1.8,4.2);this._sprite({x:e.x,y:e.y+.1,z:e.z,map:this.T.spark,color:13497343,vx:Math.cos(i)*s,vy:this._rr(3.2,6.2),vz:Math.sin(i)*s,s0:.4,s1:.03,o0:.9,o1:0,life:this._rr(.4,.7),drag:.6,gravity:16})}}poof(e,t=16769192){this._sprite({x:e.x,y:e.y,z:e.z,map:this.T.cloud,color:t,additive:!1,s0:.7,s1:2,o0:.5,o1:0,life:.4,rot:this._rr(0,mn)})}update(e){for(let t=this.debris.length-1;t>=0;t--){const i=this.debris[t];if(i.life-=e,i.life<=0){i.mesh.visible=!1,this.debris.splice(t,1),this.debrisPool.push(i);continue}i.vy-=i.grav*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.mesh.position.z+=i.vz*e,i.floor!==null&&i.mesh.position.y<i.floor+.08&&i.vy<0&&(i.mesh.position.y=i.floor+.08,i.vy*=-.34,i.vx*=.68,i.vz*=.68,i.rx*=.6,i.ry*=.6,i.rz*=.6),i.mesh.rotation.x+=i.rx*e,i.mesh.rotation.y+=i.ry*e,i.mesh.rotation.z+=i.rz*e;const s=Math.min(1,i.life/.18);i.mesh.scale.set(i.sx*s,i.sy*s,i.sz*s)}for(let t=this.sprites.length-1;t>=0;t--){const i=this.sprites[t];if(i.life-=e,i.life<=0){i.sprite.visible=!1,this.sprites.splice(t,1),this.spritePool.push(i);continue}const s=1-i.life/i.max,r=1-(1-s)*(1-s),a=Math.exp(-i.drag*e);i.vx*=a,i.vz*=a,i.vy=i.vy*a-i.grav*e,i.sprite.position.x+=i.vx*e,i.sprite.position.y+=i.vy*e,i.sprite.position.z+=i.vz*e;const o=i.s0+(i.s1-i.s0)*r;i.sprite.scale.set(o,o,1),i.sprite.material.opacity=Math.max(0,i.o0+(i.o1-i.o0)*s),i.rotV&&(i.sprite.material.rotation+=i.rotV*e)}for(let t=this.rings.length-1;t>=0;t--){const i=this.rings[t];if(i.life-=e,i.life<=0){i.mesh.visible=!1,this.rings.splice(t,1),this.ringPool.push(i);continue}const s=1-i.life/i.max,r=1-Math.pow(1-s,2.4),a=i.r0+(i.r1-i.r0)*r;i.mesh.scale.set(a,a,1),i.mesh.material.opacity=.85*Math.pow(1-s,1.4)}}}const ul=34,e_=1.15,Bo=7.8,t_=66,n_=40,i_=13.2,s_=14.8,r_=18.4,mu=.34,ko=.11,a_=.13,Go=.42,o_=.26,Rc=1.5,Ho=2.8,l_=3.05,c_=3,gu="wildrun_best_v1",Vr=Math.PI*2,Ge=n=>document.getElementById(n),ce={canvas:Ge("game-canvas"),menu:Ge("menu"),hud:Ge("hud"),loading:Ge("loading"),fatal:Ge("fatal"),modalHowto:Ge("modal-howto"),modalPause:Ge("modal-pause"),overlayGameover:Ge("overlay-gameover"),overlayVictory:Ge("overlay-victory"),btnPlay:Ge("btn-play"),btnHowto:Ge("btn-howto"),btnHowtoX:Ge("btn-howto-x"),btnHowtoOk:Ge("btn-howto-ok"),btnPause:Ge("btn-pause"),btnPauseResume:Ge("btn-pause-resume"),btnPauseRestart:Ge("btn-pause-restart"),btnPauseTitle:Ge("btn-pause-title"),btnGameoverRetry:Ge("btn-gameover-retry"),btnGameoverTitle:Ge("btn-gameover-title"),btnVictoryAgain:Ge("btn-victory-again"),btnVictoryTitle:Ge("btn-victory-title"),btnSound:Ge("btn-sound"),btnMenuSound:Ge("btn-menu-sound"),hudLives:Ge("hud-lives"),hudMango:Ge("hud-mango"),hudMangoTotal:Ge("hud-mango-total"),hudMangoStat:Ge("hud-mango-stat"),hudScore:Ge("hud-score"),hudTime:Ge("hud-time"),hudZone:Ge("hud-zone"),hudPercent:Ge("hud-percent"),hudProgress:Ge("hud-progress"),hudProgressDot:Ge("hud-progress-dot"),hudMasks:Ge("hud-masks"),hudGems:Ge("hud-gems"),zoneBanner:Ge("zone-banner"),zoneTag:Ge("zone-banner-tag"),zoneName:Ge("zone-banner-name"),zoneBlurb:Ge("zone-banner-blurb"),toasts:Ge("toasts"),popups:Ge("popups"),fade:Ge("fade"),wipe:Ge("wipe"),bestText:Ge("best-text"),desktopHints:Ge("desktop-hints"),gameoverStats:Ge("gameover-stats"),victoryBadge:Ge("victory-badge"),victoryRank:Ge("victory-rank"),victoryTitle:Ge("victory-title"),victorySub:Ge("victory-sub"),victoryStats:Ge("victory-stats"),confetti:Ge("confetti")},u_=Array.from(document.querySelectorAll("#hud-masks .mask-slot")),h_=Array.from(document.querySelectorAll("#hud-gems .gem-slot")),_u=Array.from(document.querySelectorAll(".js-sound"));let $n,Zn,Zt,Ai,di,Fe,Yt,wt,Cc,vu;const Gs=new O,Ei=new O;new O;const _s=new O,T={state:"loading",frame:0,loadingHidden:!1,envTime:0,player:{x:xn.x,y:0,z:xn.z,vx:0,vy:0,vz:0,grounded:!0,coyote:0,jumpBuf:0,facingY:0},run:null,crates:[],enemies:[],gems:[],maskPickups:[],mangoStates:[],spinTimer:0,spinCooldown:0,spinId:0,invuln:0,dyingTimer:0,deadCause:"hit",deathProgress:0,fadeDelay:0,fadeOffTimer:-1,cameraShake:0,zoneBannerTimer:0,victoryTime:0,combo:0,comboTimer:0,comboTier:0,best:null,heroFace:0,howtoOpen:!1,rank:null,newBest:!1,camPos:new O,camLook:new O};let Vo=0,Hs=0;const Wr=1/60,f_=-2.3,Li=(n,e,t)=>Math.max(e,Math.min(t,n));function Pc(n,e,t){const i=e-n;return Math.abs(i)<=t?e:n+Math.sign(i)*t}function xu(n,e){let t=(e-n)%Vr;return t>Math.PI&&(t-=Vr),t<-Math.PI&&(t+=Vr),t}function la(n){const e=Math.max(0,Math.floor(n||0));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function sr(n){return Number(n||0).toLocaleString("en-US")}function hl(){return{lives:c_,masks:0,mangoes:0,gems:[!1,!1,!1],gemsCount:0,score:0,time:0,bonus:0,cratesBroken:0,enemiesDefeated:0,nextLifeAt:100,checkpoint:{x:xn.x,z:xn.z},checkpointIdx:-1,zone:0,bestCombo:0}}function fl(n,e,t){if(!n)return;n.classList.remove(e),n.offsetWidth,n.classList.add(e);const i="_pulse_"+e;clearTimeout(n[i]),n[i]=setTimeout(()=>n.classList.remove(e),t)}function Pn(n,e,t=""){if(!ce.popups||(Gs.set(e.x,e.y,e.z).project(Zt),Gs.z>1||Gs.z<-1))return;const i=(Gs.x*.5+.5)*window.innerWidth,s=(-Gs.y*.5+.5)*window.innerHeight;if(i<-80||i>window.innerWidth+80||s<-40||s>window.innerHeight+40)return;const r=document.createElement("div");for(r.className="popup"+(t?" "+t:""),r.style.left=`${i.toFixed(1)}px`,r.style.top=`${s.toFixed(1)}px`,r.textContent=n,ce.popups.appendChild(r);ce.popups.children.length>24;)ce.popups.firstElementChild.remove();setTimeout(()=>r.remove(),1150)}function si(n,e,t,i="#ffb22e"){for(;ce.toasts.children.length>=3;)ce.toasts.firstElementChild.remove();const s=document.createElement("div");s.className="toast",s.style.setProperty("--accent",i),s.innerHTML=`<span class="toast-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${n}"/></svg></span><div class="toast-copy"><b></b><span></span></div>`,s.querySelector(".toast-copy b").textContent=e,s.querySelector(".toast-copy span").textContent=t,ce.toasts.appendChild(s),setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),340)},3300)}function Mu(){if(ce.toasts)for(;ce.toasts.firstElementChild;)ce.toasts.firstElementChild.remove()}function ca(n=-1){u_.forEach((e,t)=>{e.classList.toggle("is-on",t<T.run.masks),t===n&&fl(e,"bump",480)})}function yu(n=-1){h_.forEach((e,t)=>{e.classList.toggle("is-on",!!T.run.gems[t]),t===n&&fl(e,"bump",580)})}function gi(){const n=T.run,e=String(n.lives);ce.hudLives.textContent!==e&&(ce.hudLives.textContent=e);const t=String(n.mangoes);ce.hudMango.textContent!==t&&(ce.hudMango.textContent=t);const i=`${sr(n.score)} PTS`;ce.hudScore.textContent!==i&&(ce.hudScore.textContent=i);const s=la(n.time);ce.hudTime.textContent!==s&&(ce.hudTime.textContent=s);const r=Li((T.player.z-xn.z)/(ur-xn.z),0,1),a=(r*100).toFixed(1)+"%";ce.hudProgress.style.width!==a&&(ce.hudProgress.style.width=a,ce.hudProgressDot.style.left=a,ce.hudPercent.textContent=Math.round(r*100)+"%")}function Su(){gi(),ca(),yu(),ce.hudMangoTotal.textContent=String(aa)}function d_(){try{const n=localStorage.getItem(gu);if(!n)return null;const e=JSON.parse(n);if(e&&typeof e.score=="number")return e}catch{}return null}function ua(){if(!ce.bestText)return;if(!T.best){ce.bestText.textContent="No runs yet — be the first legend!";return}const n=T.best;ce.bestText.textContent=`${n.label||"ISLAND RUN"} · ${sr(n.score)} pts · ${la(n.time||0)}`}function p_(n){const e=T.run,t={score:e.score,time:e.time,label:n,mangoes:e.mangoes,gems:e.gemsCount};if(!T.best||t.score>(T.best.score||0)){T.best=t;try{localStorage.setItem(gu,JSON.stringify(t))}catch{}}ua()}function zn(n,e,t="",i=!1){return`<div class="stat-tile${i?" accent":""}"><span class="t-cap">${n}</span><b>${e}</b>${t?`<small>${t}</small>`:""}</div>`}function m_(){Cc=Wg(Ai.textures),T.crates=ol.map((n,e)=>{const t=Xg(n.type,Cc),i=(n.level||0)*hn;return t.group.position.set(n.x,i,n.z),Zn.add(t.group),{def:n,type:n.type,index:e,x:n.x,z:n.z,baseBy:i,by:i,vy:0,alive:!0,group:t.group,body:t.body,mats:t.mats,state:"idle",fuse:0,fuseSfx:0,spring:0,lastSpin:-1}}),T.enemies=dg.map((n,e)=>{const t=jg(n.type),i=n.dir||1,s=n.type==="crab"?i>0?Math.PI/2:-Math.PI/2:i>0?0:Math.PI;return t.group.position.set(n.x,0,n.z),t.group.rotation.y=s,Zn.add(t.group),{def:n,kind:n.type,index:e,x:n.x,z:n.z,dir:i,face:s,alive:!0,group:t.group,parts:t.parts,anim:e*1.37}}),vu=Kg(Zn,nr.length),T.mangoStates=nr.map((n,e)=>({...n,active:!0,phase:e*.618%Vr})),T.gems=hu.map((n,e)=>{const t=Zg(n.color,Ai.textures);return t.group.position.set(n.x,n.y,n.z),Zn.add(t.group),{def:n,index:e,group:t.group,mesh:t.mesh,glow:t.glow,phase:e*1.7,taken:!1}}),T.maskPickups=pg.map((n,e)=>{const t=Jg(Ai.textures);return t.group.position.set(n.x,n.y,n.z),Zn.add(t.group),{def:n,index:e,group:t.group,glow:t.glow,phase:e*2.1,taken:!1}}),wt=new Qg(Zn,Ai.textures)}function bu(n,e){if(n.type==="tnt")for(const t of n.mats)t.emissiveIntensity=e}function dl(){for(const n of T.crates)n.alive=!0,n.state="idle",n.fuse=0,n.fuseSfx=0,n.vy=0,n.by=n.baseBy,n.spring=0,n.lastSpin=-1,n.group.visible=!0,n.group.position.set(n.x,n.by,n.z),n.group.scale.set(1,1,1),bu(n,0);for(const n of T.enemies)n.alive=!0,n.x=n.def.x,n.z=n.def.z,n.dir=n.def.dir||1,n.face=n.kind==="crab"?n.dir>0?Math.PI/2:-Math.PI/2:n.dir>0?0:Math.PI,n.group.visible=!0,n.group.position.set(n.x,0,n.z),n.group.rotation.set(0,n.face,0),n.group.scale.set(1,1,1);for(const n of T.mangoStates)n.active=!0;for(const n of T.gems)n.taken=!1,n.group.visible=!0,n.group.position.set(n.def.x,n.def.y,n.def.z),n.group.rotation.set(0,0,0),n.group.scale.set(1,1,1);for(const n of T.maskPickups)n.taken=!1,n.group.visible=!0,n.group.position.set(n.def.x,n.def.y,n.def.z),n.group.rotation.set(0,0,0);for(let n=0;n<ea.length;n++)Ai.setCheckpointActive(n,!1)}function g_(n){const e=T.envTime;vu.update(e,T.mangoStates);for(const t of T.gems)t.taken||(t.group.position.y=t.def.y+Math.sin(e*2.1+t.phase)*.16,t.group.rotation.y=e*1.7+t.phase,t.mesh.rotation.y=e*.9);for(const t of T.maskPickups)t.taken||(t.group.position.y=t.def.y+Math.sin(e*2.2+t.phase)*.14,t.group.rotation.y=Math.sin(e*1.3+t.phase)*.55)}function Eu(){for(const n of _u)n.classList.toggle("muted",Fe.muted),n.setAttribute("aria-label",Fe.muted?"Unmute sound":"Mute sound"),n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${Fe.muted?"i-mute":"i-sound"}"/></svg>`}function __(){Fe.unlock(),Fe.setMuted(!Fe.muted),Eu(),Fe.muted||Fe.uiClick()}function v_(){Fe.unlock(),Fe.ctx&&!Fe.musicWanted&&(T.state==="menu"||T.state==="playing"||T.state==="paused")&&Fe.startMusic()}function Rn(n,e,t=!0){n&&n.addEventListener("click",i=>{i.preventDefault(),Fe.unlock(),t&&Fe.uiClick(),e();const s=document.activeElement;s&&s!==document.body&&typeof s.blur=="function"&&s.blur()})}function pl(n,e){for(let t=0;t<Pi.length;t++){const i=Pi[t];if(n>=i.x0-.14&&n<=i.x1+.14&&e>=i.z0-.13&&e<=i.z1+.13)return i.y}return null}function Lc(n,e,t){let i=null;const s=pl(n,e);s!==null&&(i={y:s,crate:null});for(const r of T.crates)if(r.alive&&Math.abs(n-r.x)<=cn+.2&&Math.abs(e-r.z)<=cn+.2){const a=r.by+hn;a<=t+.17&&(i===null||a>i.y)&&(i={y:a,crate:r})}return i}function x_(){const n=T.player;for(const e of T.crates){if(!e.alive)continue;const t=e.by+hn,i=e.by;if(n.y>=t-.16||n.y+1.55<=i+.02)continue;const s=n.x-e.x,r=n.z-e.z,a=cn+mu;if(Math.abs(s)<a&&Math.abs(r)<a){const o=a-Math.abs(s),l=a-Math.abs(r);o<l?(n.x+=(s>=0?1:-1)*o,n.vx*Math.sign(s)<0&&(n.vx=0)):(n.z+=(r>=0?1:-1)*l,n.vz*Math.sign(r)<0&&(n.vz=0))}}}function M_(n){let e=null;const t=pl(n.x,n.z);t!==null&&(e=t);for(const i of T.crates)if(!(i===n||!i.alive)&&Math.abs(n.x-i.x)<=cn*1.25&&Math.abs(n.z-i.z)<=cn*1.25){const s=i.by+hn;s<=n.by+.08&&(e===null||s>e)&&(e=s)}return e}function Ic(n,e){const t=T.player;if(n.crate){const i=n.crate;if(i.type==="bounce"){const s=Yt.jumpHeld;t.vy=s?r_:s_,t.grounded=!1,t.coyote=0,t.jumpBuf=0,i.spring=1,Fe.bounce(),wt.ring({x:i.x,y:i.by+hn+.04,z:i.z},8847316,{r0:.4,r1:2.2,life:.38}),wt.sparkle({x:i.x,y:i.by+hn+.15,z:i.z},9306080,6,2.2,.35),s&&Pn("SUPER BOUNCE!",{x:i.x,y:i.by+hn+.8,z:i.z},"big");return}i.type==="tnt"&&ha(i)}if(e>5.5){const i=Math.min(1,e/22);Fe.land(i),di.land(.5+i*.6)}}function ml(n,e=null){T.run.score+=n,e&&Pn(e.label||`+${n}`,e,e.cls||""),gi()}function y_(n,e,t){return T.run.masks<3?(T.run.masks++,ca(T.run.masks-1),Fe.mask(),Pn("MASK +1",{x:n,y:e+.55,z:t},"mask"),!0):(T.run.score+=250,Fe.mask(),Pn("+250",{x:n,y:e+.5,z:t},"mask"),!1)}function Tu(n,e="spin"){if(!n.alive)return;if(n.type==="tnt"){ha(n);return}n.alive=!1,n.state="dead",n.group.visible=!1,n.vy=0,T.run.cratesBroken++;const t=n.type==="iron"?150:n.type==="bounce"?60:50;ml(t,{x:n.x,y:n.by+hn+.2,z:n.z,label:`+${t}`}),n.type==="iron"?(Fe.crate(),Fe.iron()):Fe.crate(),wt.smash({x:n.x,y:n.by+cn,z:n.z},Vg(n.type)),n.type==="iron"&&wt.ironClang({x:n.x,y:n.by+cn,z:n.z}),n.type==="mask"&&(wt.sparkle({x:n.x,y:n.by+hn+.15,z:n.z},16766570,10,2.6,.5),y_(n.x,n.by+hn,n.z))}function ha(n,e=Ho){if(!(!n.alive||n.type!=="tnt")){if(n.state==="burning"){n.fuse=Math.min(n.fuse,e);return}n.state==="idle"&&(n.state="burning",n.fuse=e,n.fuseSfx=.04,Fe.fuse(),wt.fuseSpark({x:n.x+.06,y:n.by+hn+.12,z:n.z}),e>1.5&&si("i-star","TNT LIT!","Run — it blows in 3 seconds!","#ff8a5a"))}}function S_(n){if(!n.alive)return;n.alive=!1,n.state="dead",n.group.visible=!1,n.vy=0,T.run.cratesBroken++,ml(100,{x:n.x,y:n.by+hn+.5,z:n.z,label:"+100",cls:"tnt"});const e=n.x,t=n.by+cn,i=n.z;Fe.explosion(),wt.explosion({x:e,y:t,z:i}),T.cameraShake=Math.max(T.cameraShake,.7);const s=l_;for(const r of T.crates){if(r===n||!r.alive)continue;const a=Li(e,r.x-cn,r.x+cn),o=Li(t,r.by,r.by+hn),l=Li(i,r.z-cn,r.z+cn),c=a-e,u=o-t,h=l-i;c*c+u*u+h*h>s*s||(r.type==="tnt"?ha(r,.6):Tu(r,"blast"))}for(const r of T.enemies){if(!r.alive)continue;const a=r.x-e,o=r.z-i;a*a+o*o<=(s+.35)*(s+.35)&&na(r,"blast")}if(T.state==="playing"){const r=T.player,a=Math.hypot(r.x-e,r.z-i),o=r.y+.8-t;a<2.55&&Math.abs(o)<2.4&&Au(e,i)}}function gl(n){for(const e of T.crates){if(!e.alive)continue;if(e.type==="tnt"&&e.state==="burning"){e.fuse-=n,e.fuseSfx-=n;const a=Ho-e.fuse,o=.4+.6*(.5+.5*Math.sin(a*24));if(bu(e,o*1.5),e.fuseSfx<=0&&(e.fuseSfx=.27,Fe.fuse(),wt.fuseSpark({x:e.x+.08,y:e.by+hn+.12,z:e.z})),e.fuse<=0){S_(e);continue}}const t=M_(e);if(t!==null&&e.by<=t+.002&&e.vy<=0)e.by=t,e.vy=0;else if(e.vy-=ul*.85*n,e.by+=e.vy*n,t!==null&&e.by<=t&&(e.by=t,e.vy=0),e.by<-2.5){e.alive=!1,e.state="dead",e.group.visible=!1;continue}e.spring>0&&(e.spring=Math.max(0,e.spring-n*4.6));let i=1,s=1,r=1;if(e.type==="bounce"&&e.spring>0&&(i=1+.17*e.spring,s=1-.32*e.spring,r=i),e.type==="tnt"&&e.state==="burning"){const a=1+Math.sin((Ho-e.fuse)*28)*.035;i*=a,s*=a,r*=a}e.group.scale.set(i,s,r),e.group.position.set(e.x,e.by,e.z)}}function b_(){const n=T.player,e=n.x,t=n.z,i=n.y-.35,s=n.y+2.05;for(const r of T.crates){if(!r.alive||r.lastSpin===T.spinId)continue;const a=Math.max(Math.abs(e-r.x)-cn,0),o=Math.max(Math.abs(t-r.z)-cn,0);Math.hypot(a,o)>Rc||r.by+hn<i||r.by>s||(r.lastSpin=T.spinId,r.type==="iron"?(Fe.iron(),wt.ironClang({x:r.x,y:r.by+cn,z:r.z}),T.cameraShake=Math.max(T.cameraShake,.16),Pn("CLANG!",{x:r.x,y:r.by+hn+.25,z:r.z},"iron")):r.type==="tnt"?ha(r):Tu(r,"spin"))}for(const r of T.enemies){if(!r.alive)continue;const a=r.x-e,o=r.z-t;Math.hypot(a,o)<=Rc+.22&&r.group.position.y+1.45>=i&&r.group.position.y<=s&&na(r,"spin")}}function na(n,e="spin"){if(!n.alive)return;n.alive=!1,n.group.visible=!1,T.run.enemiesDefeated++;const t=n.kind==="crab"?100:150;ml(t,{x:n.x,y:1.45,z:n.z,label:`+${t}`,cls:"enemy"}),Fe.enemyPop(),wt.poof({x:n.x,y:.95,z:n.z},n.kind==="crab"?16762010:14201484),wt.sparkle({x:n.x,y:.85,z:n.z},n.kind==="crab"?16754282:16765066,9,2.8,.45)}function E_(){const n=T.player,e=T.run,t=n.y+.95;for(const i of T.mangoStates){if(!i.active)continue;const s=i.z-n.z;if(Math.abs(s)>.95)continue;const r=i.x-n.x;if(r*r+s*s>.82*.82||Math.abs(i.y-t)>1.25)continue;i.active=!1,e.mangoes++,T.combo++,T.comboTimer=1.25,T.combo>e.bestCombo&&(e.bestCombo=T.combo);const a=10+Math.min(9,T.combo-1)*2;e.score+=a,Fe.mango(Math.min(12,T.combo)),wt.sparkle({x:i.x,y:i.y,z:i.z},16765274,4,1.8,.34),Pn(T.combo>=4?`+${a} x${T.combo}`:`+${a}`,{x:i.x,y:i.y+.45,z:i.z}),fl(ce.hudMangoStat,"pop",300);const o=Math.floor(T.combo/10);if(o>T.comboTier&&T.combo>=10){T.comboTier=o;const l=50*o;e.score+=l,si("i-mango",`MANGO FEVER x${T.combo}!`,`Streak bonus +${l} points`,"#ffb22e")}e.mangoes>=e.nextLifeAt&&(e.nextLifeAt+=100,e.lives++,Fe.oneUp(),Pn("1-UP!",{x:i.x,y:i.y+.9,z:i.z},"oneup"),si("i-hero","1-UP!","100 mangoes — extra life earned","#9cf3a8"))}}function T_(){const n=T.player,e=T.run,t=n.y+.95;for(const i of T.gems){if(i.taken)continue;const s=i.def.x-n.x,r=i.def.z-n.z;s*s+r*r>1.15*1.15||Math.abs(i.def.y-t)>1.35||(i.taken=!0,i.group.visible=!1,e.gems[i.index]=!0,e.gemsCount=e.gems.filter(Boolean).length,e.score+=500,Fe.gem(),wt.sparkle({x:i.def.x,y:i.def.y,z:i.def.z},i.def.color,22,4.2,.75),wt.ring({x:i.def.x,y:i.def.y-.12,z:i.def.z},i.def.color,{r0:.4,r1:2.8,life:.5}),Pn("+500",{x:i.def.x,y:i.def.y+.6,z:i.def.z},"gem"),si("i-gem",`${i.def.name}!`,`+500 points · ${e.gemsCount} of ${ji} idol gems`,i.def.css),yu(i.index),e.gemsCount===ji&&(e.score+=1e3,si("i-trophy","IDOL COMPLETE!","All three gems recovered — +1,000 bonus","#ffe08a"),Fe.oneUp()))}}function w_(){const n=T.player,e=T.run,t=n.y+.95;for(const i of T.maskPickups){if(i.taken)continue;const s=i.def.x-n.x,r=i.def.z-n.z;s*s+r*r>1.1*1.1||Math.abs(i.def.y-t)>1.5||(i.taken=!0,i.group.visible=!1,e.masks<3?(e.masks++,ca(e.masks-1),Fe.mask(),si("i-mask","TIKI MASK!","It will absorb the next hit","#ffd45a"),Pn("MASK +1",{x:i.def.x,y:i.def.y+.75,z:i.def.z},"mask"),wt.sparkle({x:i.def.x,y:i.def.y,z:i.def.z},16766042,16,3.2,.6)):(e.score+=250,Fe.mask(),Pn("+250",{x:i.def.x,y:i.def.y+.75,z:i.def.z},"mask"),si("i-mask","MASK STASH FULL","Converted into +250 bonus points","#ffd45a")))}}function _l(n,e){const t=T.player,i=T.envTime;for(const s of T.enemies){if(!s.alive)continue;const r=s.def,a=r.speed||2.2;s.kind==="crab"?(s.x+=s.dir*a*n,s.x>=r.max?(s.x=r.max,s.dir=-1):s.x<=r.min&&(s.x=r.min,s.dir=1),s.z=r.z,s.face=s.dir>0?Math.PI/2:-Math.PI/2):(s.z+=s.dir*a*n,s.z>=r.max?(s.z=r.max,s.dir=-1):s.z<=r.min&&(s.z=r.min,s.dir=1),s.x=r.x,s.face=s.dir>0?0:Math.PI),s.group.rotation.y+=xu(s.group.rotation.y,s.face)*(1-Math.exp(-9*n));const o=i*9+s.anim;if(s.kind==="crab"){s.group.position.set(s.x,Math.abs(Math.sin(o*.85))*.07,s.z),s.group.rotation.z=Math.sin(o*.85)*.045;for(const l of s.parts.legs)l.leg.rotation.x=Math.sin(o*1.2+l.i*2.1+l.side)*.28;s.parts.claws[0].rotation.x=-.12+Math.sin(o*.8)*.22,s.parts.claws[1].rotation.x=-.12-Math.sin(o*.8+.6)*.22,s.parts.claws[0].rotation.z=.1+Math.sin(o*.8+.5)*.1,s.parts.claws[1].rotation.z=-.1-Math.sin(o*.8)*.1}else{s.group.position.set(s.x,Math.abs(Math.sin(o))*.06,s.z),s.group.rotation.z=Math.sin(o)*.03;for(const l of s.parts.legs){const c=(l.i%2?Math.PI:0)+(l.i>1?Math.PI:0);l.leg.rotation.x=Math.sin(o+c)*.5}s.parts.head&&(s.parts.head.rotation.x=Math.sin(o)*.04)}if(e&&T.state==="playing"){const l=s.kind==="crab"?.68:.8,c=s.kind==="crab"?1.02:1.4,u=t.x-s.x,h=t.z-s.z;Math.hypot(u,h)<l+.3&&(T.spinTimer>0?na(s,"spin"):t.vy<-1.2&&t.y>c-.6?(na(s,"stomp"),t.vy=10.6,t.grounded=!1,t.coyote=0,Fe.bounce()):Au(s.x,s.z))}}}function A_(n){for(let e=ta.length-1;e>=0;e--)if(n>=ta[e].start)return e;return 0}function wu(n,e=!1){if(!e&&T.run.zone===n)return;T.run.zone=n;const t=ta[n]||ta[0];ce.zoneTag.textContent=t.tag,ce.zoneName.textContent=t.name,ce.zoneBlurb.textContent=t.blurb,ce.hudZone.textContent=t.name,ce.zoneBanner.classList.add("show"),T.zoneBannerTimer=3.4,e||Fe.checkpoint()}function R_(){const n=T.player.z;for(let e=T.run.checkpointIdx+1;e<ea.length;e++){const t=ea[e];if(n<t.z)break;T.run.checkpointIdx=e,T.run.checkpoint={x:t.x,z:t.spawnZ},Ai.setCheckpointActive(e,!0),Fe.checkpoint(),wt.sparkle({x:t.x,y:3.25,z:t.z},8320511,16,3.2,.65),wt.ring({x:t.x,y:.45,z:t.z},8320511,{r0:.5,r1:2.7,life:.55}),si("i-mask","CHECKPOINT LIT","The tiki totem now remembers you","#7ef5ff")}}function vl(n){const e=T.player;di.group.position.set(e.x,e.y,e.z);let t;if(T.state==="menu"?t="menu":T.state==="victory"?t="victory":T.state==="dying"||T.state==="gameover"?t="dead":T.spinTimer>0?t="spin":e.grounded?Math.hypot(e.vx,e.vz)>.7?t="run":t="idle":t="air",T.state!=="paused"){let s=T.heroFace,r=12;T.state==="menu"?(s=Math.atan2(Zt.position.x-e.x,Zt.position.z-e.z),r=3.4):T.state==="victory"?(s=0,r=7):T.state==="playing"&&Math.hypot(e.vx,e.vz)>.8&&(s=Math.atan2(e.vx,e.vz)),T.heroFace+=xu(T.heroFace,s)*(1-Math.exp(-r*n)),di.group.rotation.y=T.heroFace;const a=Math.min(1.3,Math.hypot(e.vx,e.vz)/Bo),o=T.spinTimer>0?1-T.spinTimer/Go:0;di.update(n,t,{speedFactor:a,vy:e.vy,spinProgress:o})}const i=T.state==="playing"&&T.invuln>0&&Math.floor(T.invuln*16)%2===0;di.group.visible=!i}function fa(n,e){const t=T.player;t.x=n,t.z=e,t.y=0,t.vx=0,t.vy=0,t.vz=0,t.grounded=!0,t.coyote=ko,t.jumpBuf=0,T.heroFace=0,T.spinTimer=0,T.spinCooldown=0,T.spinId++}function C_(){const n=T.player,e=xn.z-4.4;n.z<e&&(n.z=e,n.vz<0&&(n.vz=0));for(let t=0;t<Pi.length;t++){const i=Pi[t];if(n.z>=i.z0-.06&&n.z<=i.z1+.06){const s=mu*.62,r=i.x0+s,a=i.x1-s;n.x<r?(n.x=r,n.vx<0&&(n.vx=0)):n.x>a&&(n.x=a,n.vx>0&&(n.vx=0))}}}function $a(){const n=T.player;n.vy=i_,n.grounded=!1,n.coyote=0,n.jumpBuf=0,Fe.jump(),wt.ring({x:n.x,y:n.y+.05,z:n.z},16771520,{r0:.18,r1:.95,life:.24})}function P_(n){const e=T.player;if(e.jumpBuf>0&&(e.jumpBuf=Math.max(0,e.jumpBuf-n)),e.grounded?(e.coyote=ko,e.jumpBuf>0&&$a()):e.coyote>0&&(e.coyote=Math.max(0,e.coyote-n)),e.grounded){const t=Lc(e.x,e.z,e.y+.12);t?(e.y=t.y,e.vy=0):(e.grounded=!1,e.coyote=ko)}if(!e.grounded){e.jumpBuf>0&&e.coyote>0&&$a();const t=e.y;if(e.vy-=ul*(e.vy<0?e_:1)*n,e.y+=e.vy*n,e.vy<=0){const i=Lc(e.x,e.z,t);if(i&&e.y<=i.y&&t>=i.y-.02){e.y=i.y;const s=-e.vy;e.vy=0,i.crate&&i.crate.type==="bounce"?(Ic(i,s),e.coyote=0):(e.grounded=!0,e.coyote=0,Ic(i,s),e.jumpBuf>0&&$a())}}}}function L_(){if(T.state!=="playing"||T.spinTimer>0||T.spinCooldown>0)return;const n=T.player;T.spinTimer=Go,T.spinCooldown=Go+o_,T.spinId++,Fe.spin(),wt.spinRing({x:n.x,y:n.y+.18,z:n.z},16773552)}function Au(n,e){if(T.state!=="playing"||T.invuln>0)return;const t=T.player,i=T.run;let s=t.x-n,r=t.z-e,a=Math.hypot(s,r);if(a<.001&&(s=0,r=-1,a=1),s/=a,r/=a,i.masks>0){i.masks--,ca(),T.invuln=1.8,Fe.hurt(),Fe.mask(),T.cameraShake=Math.max(T.cameraShake,.42),Pn("MASK BROKEN!",{x:t.x,y:t.y+1.7,z:t.z},"mask"),wt.sparkle({x:t.x,y:t.y+1,z:t.z},16766042,18,3.2,.6),wt.ring({x:t.x,y:t.y+.9,z:t.z},16766042,{r0:.4,r1:2.2,life:.4}),si("i-mask","MASK SAVED YOU!",i.masks>0?`${i.masks} mask${i.masks===1?"":"s"} left`:"No masks left — dodge the next hit!","#ffd45a"),t.vx=s*6.5,t.vz=r*6.5,t.vy=5.4,t.grounded=!1,t.coyote=0;return}Ru("hit",s,r)}function Ru(n,e=0,t=0){if(T.state!=="playing")return;const i=T.player,s=T.run;T.state="dying",T.deadCause=n,T.dyingTimer=0,T.deathProgress=0,T.spinTimer=0,T.combo=0,T.comboTimer=0,T.comboTier=0,s.lives=Math.max(0,s.lives-1),Yt.reset(),ce.fade.classList.remove("show"),gi(),n==="fall"?(i.vx=0,i.vz=0,i.vy=-3.4,Fe.splash(),Fe.death(),T.cameraShake=Math.max(T.cameraShake,.3)):(i.vx=e*7.4,i.vz=t*7.4,i.vy=8.6,i.grounded=!1,i.coyote=0,T.cameraShake=Math.max(T.cameraShake,.55),wt.poof({x:i.x,y:i.y+.95,z:i.z},16767400),wt.sparkle({x:i.x,y:i.y+1,z:i.z},16757370,10,2.8,.45),Fe.hurt(),Fe.death(),Pn("OUCH!",{x:i.x,y:i.y+1.9,z:i.z},"tnt"),di.land(.9))}function I_(){const n=T.player;wt.splash({x:n.x,y:-2.46,z:n.z}),Ru("fall")}function D_(){const n=T.run.checkpoint;fa(n.x,n.z),T.invuln=2.2,T.cameraShake=0,T.dyingTimer=0,T.deathProgress=0,T.combo=0,T.comboTimer=0,T.comboTier=0,T.state="playing",Yt.reset(),Yt.enabled=!0,ce.fade.classList.remove("show"),rr(),wt.sparkle({x:n.x,y:1.1,z:n.z},9434111,14,2.6,.55),wt.ring({x:n.x,y:.06,z:n.z},9434111,{r0:.4,r1:2.3,life:.5}),Fe.checkpoint();const e=T.run.lives;si("i-hero","BACK IN THE RUN!",`${e} ${e===1?"life":"lives"} left — go get that sunset!`,"#9cf3a8"),gi()}function U_(n){const e=T.player;if(T.dyingTimer+=n,T.deathProgress=Math.min(1,T.dyingTimer/1.3),T.deadCause==="fall")e.vy=-3.4,e.y+=e.vy*n;else{e.vy-=ul*.9*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.vx*=Math.exp(-1.6*n),e.vz*=Math.exp(-1.6*n);const t=pl(e.x,e.z);t!==null&&e.y<=t&&e.vy<0&&(e.y=t,e.vy<-6&&di.land(.5),e.vy=0,e.vx=0,e.vz=0),e.y<-6&&(e.y=-6)}gl(n),_l(n,!1),T.dyingTimer>=.7&&ce.fade.classList.add("show"),T.dyingTimer>=1.14&&(T.run.lives>0?D_():G_())}function N_(){if(T.state!=="playing")return;const n=T.run,e=T.player,t=T.best?T.best.score:0;T.state="victory",e.y=0,e.vx=0,e.vy=0,e.vz=0,e.grounded=!0,T.spinTimer=0,T.spinCooldown=0,T.invuln=0,T.combo=0,T.comboTimer=0,T.comboTier=0,T.victoryTime=0,T.cameraShake=0,T.zoneBannerTimer=0,ce.zoneBanner.classList.remove("show"),Yt.reset(),Yt.enabled=!1;const i=2500,s=Math.max(0,Math.round((300-n.time)*10)),r=n.lives*250;n.bonus=i+s+r,n.score+=n.bonus;const a=n.mangoes/Math.max(1,aa),o=n.cratesBroken/Math.max(1,ll);let l="BRONZE RUNNER",c="bronze";n.gemsCount===ji&&a>=.72&&o>=.68?(l="PLATINUM IDOL",c="platinum"):n.gemsCount===ji||a>=.5&&o>=.45||n.score>=13e3?(l="GOLDEN IDOL",c="gold"):(n.gemsCount>=2||a>=.32||o>=.28||n.score>=8e3)&&(l="SILVER SPINNER",c="silver"),T.rank={title:l,cls:c},T.newBest=n.score>t,p_(l),Fe.victory(),wt.sparkle({x:e.x,y:e.y+1.1,z:e.z},16769162,28,4.6,.9),wt.ring({x:e.x,y:e.y+.05,z:e.z},16769162,{r0:.5,r1:3.4,life:.7}),Pn("FINISH!",{x:e.x,y:e.y+2.1,z:e.z},"big"),gi(),ua()}function F_(){if(!ce.confetti)return;const n=["#ffd35c","#ff7a18","#23c9c0","#ff4f7a","#8fe060","#fff2d8","#8a7bff"];let e="";for(let t=0;t<64;t++){const i=(Math.random()*100).toFixed(1),s=(3.4+Math.random()*2.8).toFixed(2),r=(Math.random()*3).toFixed(2),a=Math.round((Math.random()-.5)*240),o=n[t%n.length],l=t%3===0?" round":"",c=t%4===0?"width:8px;height:15px;":"";e+=`<span class="confetti-piece${l}" style="left:${i}%;background:${o};--dur:${s}s;--delay:-${r}s;--drift:${a}px;${c}"></span>`}ce.confetti.innerHTML=e}function z_(){const n=T.run,e=T.rank||{title:"GOLDEN IDOL",cls:"gold"};ce.victoryBadge.className=`rank-badge ${e.cls}`,ce.victoryRank.textContent=e.title,ce.victorySub.textContent=(T.newBest?"New best score! ":"")+(n.gemsCount===ji?"Every idol gem recovered and the sunset gate cleared. What a legendary run!":"Rusty sticks the landing as the sun dips below the volcano. What a run!"),ce.victoryStats.innerHTML=[zn("SCORE",sr(n.score),`+${sr(n.bonus)} finish bonus`,!0),zn("TIME",la(n.time)),zn("MANGOES",`${n.mangoes}/${aa}`),zn("CRATES",`${n.cratesBroken}/${ll}`),zn("GEMS",`${n.gemsCount}/${ji}`),zn("BEST COMBO",`x${n.bestCombo}`)].join(""),F_(),ce.overlayVictory.classList.remove("hidden"),Fe.setDuck(.35)}function O_(n){const e=T.player,t=T.run;t.time+=n,T.invuln>0&&(T.invuln=Math.max(0,T.invuln-n)),T.spinCooldown>0&&(T.spinCooldown=Math.max(0,T.spinCooldown-n)),T.comboTimer>0&&(T.comboTimer-=n,T.comboTimer<=0&&(T.combo=0,T.comboTier=0)),T.zoneBannerTimer>0&&(T.zoneBannerTimer-=n,T.zoneBannerTimer<=0&&ce.zoneBanner.classList.remove("show")),Yt.consumeJump()&&(e.jumpBuf=a_),Yt.consumeSpin()&&L_();const i=Yt.axes,s=-i.x*Bo,r=i.fwd*Bo,a=e.grounded?t_:n_;if(e.vx=Pc(e.vx,s,a*n),e.vz=Pc(e.vz,r,a*n),e.x+=e.vx*n,e.z+=e.vz*n,C_(),T.spinTimer>0&&(b_(),T.spinTimer-=n,T.spinTimer<0&&(T.spinTimer=0)),P_(n),x_(),_l(n,!0),T.state!=="playing"){gi();return}if(gl(n),T.state!=="playing"){gi();return}E_(),T_(),w_(),R_();const o=A_(e.z);if(o!==t.zone&&wu(o),e.z>=ur){N_();return}if(e.y<f_){I_();return}gi()}function Cu(){ce.modalPause.classList.add("hidden"),ce.overlayGameover.classList.add("hidden"),ce.overlayVictory.classList.add("hidden"),ce.modalHowto.classList.add("hidden"),ce.confetti&&(ce.confetti.innerHTML=""),T.howtoOpen=!1}function Ws(){Cu(),Mu(),ce.zoneBanner.classList.remove("show"),ce.fade.classList.remove("show"),T.run=hl(),dl(),fa(xn.x,xn.z),T.invuln=0,T.cameraShake=0,T.zoneBannerTimer=0,T.victoryTime=0,T.combo=0,T.comboTimer=0,T.comboTier=0,T.rank=null,T.newBest=!1,ce.menu.classList.add("hidden"),ce.hud.classList.remove("hidden"),T.state="playing",Yt.reset(),Yt.enabled=!0,rr(),wu(0,!0),Su(),Fe.unlock(),Fe.startMusic(),Fe.setDuck(1)}function ia(){T.state==="playing"&&(T.state="paused",Yt.enabled=!1,Yt.reset(),ce.modalPause.classList.remove("hidden"),Fe.setDuck(.22))}function xl(){T.state==="paused"&&(ce.modalPause.classList.add("hidden"),T.state="playing",Yt.reset(),Yt.enabled=!0,Fe.unlock(),Fe.setDuck(1))}function Xr(){Cu(),Mu(),ce.zoneBanner.classList.remove("show"),ce.fade.classList.remove("show"),T.run=hl(),dl(),fa(xn.x,xn.z),T.invuln=0,T.cameraShake=0,T.combo=0,T.comboTimer=0,T.comboTier=0,T.victoryTime=0,T.zoneBannerTimer=0,T.rank=null,T.newBest=!1,ce.hud.classList.add("hidden"),ce.menu.classList.remove("hidden"),T.state="menu",Yt.reset(),Yt.enabled=!1,Fe.ctx&&(Fe.startMusic(),Fe.setDuck(1)),ua(),rr(),vl(.016)}function B_(){if(T.howtoOpen){qr();return}T.state==="playing"?ia():T.state==="paused"&&xl()}function k_(){T.howtoOpen=!0,ce.modalHowto.classList.remove("hidden")}function qr(){T.howtoOpen=!1,ce.modalHowto.classList.add("hidden")}function G_(){T.state="gameover",Yt.enabled=!1,Yt.reset(),ce.fade.classList.remove("show");const n=T.run;gi(),Fe.setDuck(.35),Fe.gameOver();const e=Math.round(Li((T.player.z-xn.z)/(ur-xn.z),0,1)*100);ce.gameoverStats.innerHTML=[zn("SCORE",sr(n.score),"",!0),zn("DISTANCE",`${e}%`,"to the sunset gate"),zn("MANGOES",`${n.mangoes}/${aa}`),zn("CRATES",`${n.cratesBroken}/${ll}`),zn("GEMS",`${n.gemsCount}/${ji}`),zn("TIME",la(n.time))].join(""),ce.overlayGameover.classList.remove("hidden")}function H_(n){return n>=1.55?50:n>=1.2?54:n>=.9?60:n>=.65?66:72}function Wo(){const n=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);$n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),$n.setSize(n,e,!1),Zt.aspect=n/e,Zt.fov=H_(Zt.aspect),Zt.updateProjectionMatrix()}function Pu(n,e){const t=T.player,i=Li((1.15-Zt.aspect)/.6,0,1),s=8.4+i*1.5,r=4.25+i*.9,a=Li(t.y,-.2,8);n.set(t.x,r+a*.55,t.z-s),e.set(t.x,1.2+a*.45,t.z+4.4+i*.8)}function Lu(n,e){const t=Zt.aspect,i=T.envTime;t<.92?(n.set(.3+Math.sin(i*.25)*.3,1.15+Math.sin(i*.4)*.06,-8.2+Math.cos(i*.25)*.2),e.set(.1,-2.55,3.5)):(n.set(.65+Math.sin(i*.22)*.35,2.35+Math.sin(i*.34)*.1,-9.1),e.set(2.9,.72,3))}function Iu(n,e){const t=T.player;Zt.aspect<.92?(n.set(t.x+.95,t.y+1.9,t.z+5.8),e.set(t.x+.45,t.y-.2,t.z+.4)):(n.set(t.x+1.55,t.y+1.95,t.z+5.2),e.set(t.x-1.5,t.y+1.15,t.z+.1))}function Du(){const n=T.cameraShake;if(n>.001){const e=T.envTime;Zt.position.set(T.camPos.x+(Math.sin(e*61)*.55+Math.sin(e*37+1.3)*.45)*n*.36,T.camPos.y+(Math.sin(e*53+.7)*.55+Math.sin(e*43+2.1)*.45)*n*.3,T.camPos.z+Math.sin(e*47+.3)*n*.2)}else Zt.position.copy(T.camPos);Zt.lookAt(T.camLook),Zt.updateMatrixWorld(),Zt.matrixWorldInverse.copy(Zt.matrixWorld).invert()}function rr(){T.state==="menu"?Lu(T.camPos,T.camLook):T.state==="victory"?Iu(T.camPos,T.camLook):Pu(T.camPos,T.camLook),Du()}function Uu(n){T.cameraShake>0&&(T.cameraShake=Math.max(0,T.cameraShake-n*2));const e=T.state;if(e==="menu"){Lu(Ei,_s);const t=1-Math.exp(-3.2*n);T.camPos.lerp(Ei,t),T.camLook.lerp(_s,t)}else if(e==="victory"){Iu(Ei,_s);const t=1-Math.exp(-2.9*n);T.camPos.lerp(Ei,t),T.camLook.lerp(_s,t)}else{Pu(Ei,_s);const t=1-Math.exp(-11*n),i=1-Math.exp(-6.5*n),s=1-Math.exp(-9*n);T.camPos.x+=(Ei.x-T.camPos.x)*t,T.camPos.z+=(Ei.z-T.camPos.z)*t,T.camPos.y+=(Ei.y-T.camPos.y)*i,T.camLook.lerp(_s,s)}Du()}function Nu(n){T.state==="playing"?O_(n):T.state==="dying"?U_(n):T.state==="victory"?(T.victoryTime+=n,T.victoryTime>=1.05&&ce.overlayVictory.classList.contains("hidden")&&z_()):T.state==="menu"&&(gl(n),_l(n,!1))}function Fu(n){Ai.update(n,T.envTime,Zt,{x:T.player.x,z:T.player.z}),g_(),wt.update(n),Uu(n),vl(n)}function zu(n){requestAnimationFrame(zu);const e=Li((n-Vo)/1e3,0,.1);if(Vo=n,T.envTime+=e,T.frame++,T.state!=="paused"){Hs+=e;let t=0;for(;Hs>=Wr&&t<5;)Nu(Wr),Hs-=Wr,t++;t>=5&&(Hs=0)}else Hs=0;Fu(e),$n.render(Zn,Zt)}function V_(){Rn(ce.btnPlay,()=>Ws()),Rn(ce.btnHowto,()=>k_()),Rn(ce.btnHowtoX,()=>qr()),Rn(ce.btnHowtoOk,()=>qr()),ce.modalHowto&&ce.modalHowto.addEventListener("click",n=>{n.target===ce.modalHowto&&qr()}),Rn(ce.btnPause,()=>{T.state==="playing"&&ia()}),Rn(ce.btnPauseResume,()=>xl()),Rn(ce.btnPauseRestart,()=>Ws()),Rn(ce.btnPauseTitle,()=>Xr()),Rn(ce.btnGameoverRetry,()=>Ws()),Rn(ce.btnGameoverTitle,()=>Xr()),Rn(ce.btnVictoryAgain,()=>Ws()),Rn(ce.btnVictoryTitle,()=>Xr());for(const n of _u)Rn(n,__,!1);window.addEventListener("resize",Wo),window.addEventListener("orientationchange",()=>setTimeout(Wo,140)),document.addEventListener("visibilitychange",()=>{document.hidden&&T.state==="playing"&&ia()})}function W_(){try{$n=new hg({canvas:ce.canvas,antialias:!0,powerPreference:"high-performance"})}catch(n){console.error("WebGL init failed",n),ce.loading.classList.add("done"),ce.fatal.classList.remove("hidden");return}$n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),$n.shadowMap.enabled=!0,$n.shadowMap.type=Uc,$n.outputColorSpace=Sn,$n.toneMapping=Fc,$n.toneMappingExposure=1.08,Zn=new pf,Zt=new Fn(50,1,.1,1400),Wo(),Ai=Cg(Zn),di=new Lg,Zn.add(di.group),m_(),Fe=new Hg,Yt=new zg({onPause:B_,onGesture:v_}),T.run=hl(),T.best=d_(),T.state="menu",V_(),Eu(),ua(),Su(),dl(),fa(xn.x,xn.z),rr(),T.heroFace=Math.atan2(T.camPos.x-T.player.x,T.camPos.z-T.player.z),vl(.016),Uu(.016),window.__wildRun={G:T,get state(){return T.state},startRun:Ws,goTitle:Xr,pauseGame:ia,resumeGame:xl,teleport(n,e,t=0){const i=T.player;i.x=n,i.z=e,i.y=t,i.vx=0,i.vy=0,i.vz=0,i.grounded=!0,rr()},simulate(n,e=Wr){const t=Math.max(1,Math.ceil(n/e));for(let i=0;i<t;i++)T.envTime+=e,Nu(e);Fu(e)}},Vo=performance.now(),requestAnimationFrame(zu),requestAnimationFrame(()=>ce.loading.classList.add("done"))}W_();
