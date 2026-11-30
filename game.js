var Fv=0,Dd=1,kv=2;var Ya=1,zv=2,Wn=3,Wr=0,Kt=1,Ye=2,_r=0,Za=1,jt=2,Nd=3,Hd=4,Gv=5;var sa=100,Vv=101,Wv=102,Xv=103,jv=104,qv=200,$v=201,Yv=202,Zv=203,xh=204,yh=205,Kv=206,Jv=207,Qv=208,ex=209,tx=210,ix=211,rx=212,ax=213,nx=214,_h=0,Mh=1,Eh=2,en=3,bh=4,Sh=5,Th=6,wh=7,mc=0,sx=1,ox=2,er=0,jp=1,qp=2,$p=3,Co=4,Yp=5,Zp=6,Kp=7;var Jp=300,da=301,tn=302,Nl=303,Hl=304,Io=306,rn=1e3,yr=1001,Rh=1002,ni=1003,lx=1004;var Ps=1005;var di=1006,Ol=1007;var ha=1008;var Pi=1009,Qp=1010,em=1011,Zn=1012,fc=1013,rr=1014,Xi=1015,Er=1016,gc=1017,vc=1018,Kn=1020,tm=35902,im=35899,rm=1021,am=1022,ji=1023,br=1026,ca=1027,xc=1028,yc=1029,pa=1030,_c=1031;var Mc=1033,uo=33776,po=33777,mo=33778,fo=33779,Ah=35840,Ch=35841,Ih=35842,Ph=35843,Lh=36196,Dh=37492,Nh=37496,Hh=37488,Oh=37489,yo=37490,Uh=37491,Bh=37808,Fh=37809,kh=37810,zh=37811,Gh=37812,Vh=37813,Wh=37814,Xh=37815,jh=37816,qh=37817,$h=37818,Yh=37819,Zh=37820,Kh=37821,Jh=36492,Qh=36494,ec=36495,tc=36283,ic=36284,_o=36285,rc=36286;var Mo=2300,ac=2301,Ul=2302,Od=2303,Ud=2400,Bd=2401,Fd=2402;var hx=3200;var Eo=0,cx=1,Gr="",Mi="srgb",bo="srgb-linear",So="linear",xt="srgb";var Aa=7680;var kd=519,ux=512,dx=513,px=514,Ec=515,mx=516,fx=517,bc=518,gx=519,nc=35044;var zd="300 es",qi=2e3,Jn=2001;function vx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function xx(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function To(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function yx(){let t=To("canvas");return t.style.display="block",t}var Gd={},an=null;function wo(...t){let e="THREE."+t.shift();an?an("log",e,...t):console.log(e,...t)}function nm(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let i=t[1];i&&i.isStackTrace?t[0]+=" "+i.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ke(...t){t=nm(t);let e="THREE."+t.shift();if(an)an("warn",e,...t);else{let i=t[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...t)}}function ze(...t){t=nm(t);let e="THREE."+t.shift();if(an)an("error",e,...t);else{let i=t[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...t)}}function Ka(...t){let e=t.join(" ");e in Gd||(Gd[e]=!0,ke(...t))}function _x(t,e,i){return new Promise(function(r,a){function n(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Mx={[_h]:Mh,[Eh]:Th,[bh]:wh,[en]:Sh,[Mh]:_h,[Th]:Eh,[wh]:bh,[Sh]:en},va=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,Ja=Math.PI/180,Qn=180/Math.PI;function tr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ci[t&255]+ci[t>>8&255]+ci[t>>16&255]+ci[t>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[i&63|128]+ci[i>>8&255]+"-"+ci[i>>16&255]+ci[i>>24&255]+ci[r&255]+ci[r>>8&255]+ci[r>>16&255]+ci[r>>24&255]).toLowerCase()}function nt(t,e,i){return Math.max(e,Math.min(i,t))}function Sc(t,e){return(t%e+e)%e}function Ex(t,e,i,r,a){return r+(t-e)*(a-r)/(i-e)}function bx(t,e,i){return t!==e?(i-t)/(e-t):0}function qn(t,e,i){return(1-i)*t+i*e}function Sx(t,e,i,r){return qn(t,e,1-Math.exp(-i*r))}function Tx(t,e=1){return e-Math.abs(Sc(t,e*2)-e)}function wx(t,e,i){return t<=e?0:t>=i?1:(t=(t-e)/(i-e),t*t*(3-2*t))}function Rx(t,e,i){return t<=e?0:t>=i?1:(t=(t-e)/(i-e),t*t*t*(t*(t*6-15)+10))}function Ax(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Cx(t,e){return t+Math.random()*(e-t)}function Ix(t){return t*(.5-Math.random())}function Px(t){t!==void 0&&(Vd=t);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lx(t){return t*Ja}function Dx(t){return t*Qn}function Nx(t){return(t&t-1)===0&&t!==0}function Hx(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Ox(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Ux(t,e,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((e+r)/2),c=s((e+r)/2),u=n((e-r)/2),d=s((e-r)/2),p=n((r-e)/2),g=s((r-e)/2);switch(a){case"XYX":t.set(o*c,l*u,l*d,o*h);break;case"YZY":t.set(l*d,o*c,l*u,o*h);break;case"ZXZ":t.set(l*u,l*d,o*c,o*h);break;case"XZX":t.set(o*c,l*g,l*p,o*h);break;case"YXY":t.set(l*p,o*c,l*g,o*h);break;case"ZYZ":t.set(l*g,l*p,o*c,o*h);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Wi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function yt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Et={DEG2RAD:Ja,RAD2DEG:Qn,generateUUID:tr,clamp:nt,euclideanModulo:Sc,mapLinear:Ex,inverseLerp:bx,lerp:qn,damp:Sx,pingpong:Tx,smoothstep:wx,smootherstep:Rx,randInt:Ax,randFloat:Cx,randFloatSpread:Ix,seededRandom:Px,degToRad:Lx,radToDeg:Dx,isPowerOfTwo:Nx,ceilPowerOfTwo:Hx,floorPowerOfTwo:Ox,setQuaternionFromProperEuler:Ux,normalize:yt,denormalize:Wi},te=class sm{static{sm.prototype.isVector2=!0}constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,r=this.y,a=e.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=nt(this.x,e.x,i.x),this.y=nt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=nt(this.x,e,i),this.y=nt(this.y,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(nt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-e.x,s=this.y-e.y;return this.x=n*r-s*a+e.x,this.y=n*a+s*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sr=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],g=a[n+3];if(c!==g||o!==u||l!==d||h!==p){let v=o*u+l*d+h*p+c*g;v<0&&(u=-u,d=-d,p=-p,g=-g,v=-v);let f=1-s;if(v<.9995){let m=Math.acos(v),M=Math.sin(m);f=Math.sin(f*m)/M,s=Math.sin(s*m)/M,o=o*f+u*s,l=l*f+d*s,h=h*f+p*s,c=c*f+g*s}else{o=o*f+u*s,l=l*f+d*s,h=h*f+p*s,c=c*f+g*s;let m=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=m,l*=m,h*=m,c*=m}}t[e]=o,t[e+1]=l,t[e+2]=h,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return t[e]=s*p+h*c+o*d-l*u,t[e+1]=o*p+h*u+l*c-s*d,t[e+2]=l*p+h*d+s*u-o*c,t[e+3]=h*p-s*c-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,a=t._z,n=t._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],h=e[6],c=e[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,s=e._x,o=e._y,l=e._z,h=e._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,s=this.dot(t);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-e;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,e=Math.sin(e*l)/h,this._x=this._x*o+i*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class om{static{om.prototype.isVector3=!0}constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Wd.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=e.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(e){let i=this.x,r=this.y,a=this.z,n=e.x,s=e.y,o=e.z,l=e.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=nt(this.x,e.x,i.x),this.y=nt(this.y,e.y,i.y),this.z=nt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=nt(this.x,e,i),this.y=nt(this.y,e,i),this.z=nt(this.z,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let r=e.x,a=e.y,n=e.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(nt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return i*i+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){let a=Math.sin(i)*e;return this.x=a*Math.sin(r),this.y=Math.cos(i)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new C,Wd=new Sr,et=class lm{static{lm.prototype.isMatrix3=!0}constructor(e,i,r,a,n,s,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,h)}set(e,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=e,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],g=r[8],v=a[0],f=a[3],m=a[6],M=a[1],x=a[4],y=a[7],w=a[2],S=a[5],A=a[8];return n[0]=s*v+o*M+l*w,n[3]=s*f+o*x+l*S,n[6]=s*m+o*y+l*A,n[1]=h*v+c*M+u*w,n[4]=h*f+c*x+u*S,n[7]=h*m+c*y+u*A,n[2]=d*v+p*M+g*w,n[5]=d*f+p*x+g*S,n[8]=d*m+p*y+g*A,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,g=i*u+r*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(a*h-c*r)*v,e[2]=(o*r-a*s)*v,e[3]=d*v,e[4]=(c*i-a*l)*v,e[5]=(a*n-o*i)*v,e[6]=p*v,e[7]=(r*l-h*i)*v,e[8]=(s*i-r*n)*v,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+e,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(e,i){return Ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,i)),this}rotate(e){return Ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,i){return Ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new et,Xd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bx(){let t={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===xt&&(a.r=Mr(a.r),a.g=Mr(a.g),a.b=Mr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===xt&&(a.r=Qa(a.r),a.g=Qa(a.g),a.b=Qa(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Gr?So:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return Ka("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return Ka("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(a,n)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[bo]:{primaries:e,whitePoint:r,transfer:So,toXYZ:Xd,fromXYZ:jd,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:r,transfer:xt,toXYZ:Xd,fromXYZ:jd,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),t}var ct=Bx();function Mr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Qa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ca,Fx=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ca===void 0&&(Ca=To("canvas")),Ca.width=t.width,Ca.height=t.height;let r=Ca.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ca}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Mr(a[n]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mr(e[i]/255)*255):e[i]=Mr(e[i]);return{data:e,width:t.width,height:t.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kx=0,Tc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(kl(r[n].image)):a.push(kl(r[n]))}else a=kl(r);i.url=a}return e||(t.images[this.uuid]=i),i}};function kl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Fx.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var zx=0,zl=new C,Oi=class go extends va{constructor(e=go.DEFAULT_IMAGE,i=go.DEFAULT_MAPPING,r=yr,a=yr,n=di,s=ha,o=ji,l=Pi,h=go.DEFAULT_ANISOTROPY,c=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=tr(),this.name="",this.source=new Tc(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let i in e){let r=e[i];if(r===void 0){ke(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ke(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=Jp;Oi.DEFAULT_ANISOTROPY=1;var Nt=class hm{static{hm.prototype.isVector4=!0}constructor(e=0,i=0,r=0,a=1){this.x=e,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,a){return this.x=e,this.y=i,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=this.w,s=e.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,a,n,s=e.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(o+1)/2,M=(u+1)/2,x=(v+1)/2,y=(l+c)/4,w=(h+p)/4,S=(d+g)/4;return m>M&&m>x?m<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(m),a=y/r,n=w/r):M>x?M<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(M),r=y/a,n=S/a):x<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(x),r=w/n,a=S/n),this.set(r,a,n,i),this}let f=Math.sqrt((g-d)*(g-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(h-p)/f,this.z=(c-l)/f,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=nt(this.x,e.x,i.x),this.y=nt(this.y,e.y,i.y),this.z=nt(this.z,e.z,i.z),this.w=nt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=nt(this.x,e,i),this.y=nt(this.y,e,i),this.z=nt(this.z,e,i),this.w=nt(this.w,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gx=class extends va{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Nt(0,0,t,e),this.scissorTest=!1,this.viewport=new Nt(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:i.depth},a=new Oi(r),n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Tc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class extends Gx{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},cm=class extends Oi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vx=class extends Oi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var st=class sc{static{sc.prototype.isMatrix4=!0}constructor(e,i,r,a,n,s,o,l,h,c,u,d,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,h,c,u,d,p,g,v,f)}set(e,i,r,a,n,s,o,l,h,c,u,d,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){let i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let i=this.elements,r=e.elements,a=1/Ia.setFromMatrixColumn(e,0).length(),n=1/Ia.setFromMatrixColumn(e,1).length(),s=1/Ia.setFromMatrixColumn(e,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,r=e.x,a=e.y,n=e.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(e.order==="XYZ"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+g*h,i[5]=d-v*h,i[9]=-o*l,i[2]=v-d*h,i[6]=g+p*h,i[10]=s*l}else if(e.order==="YXZ"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d+v*o,i[4]=g*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-g,i[6]=v+d*o,i[10]=s*l}else if(e.order==="ZXY"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d-v*o,i[4]=-s*u,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(e.order==="ZYX"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=g*h-p,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=p*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=v-d*u,i[8]=g*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+g,i[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=s*c,i[9]=p*u-g,i[2]=g*u-p,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wx,e,Xx)}lookAt(e,i,r){let a=this.elements;return Ci.subVectors(e,i),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Or.crossVectors(r,Ci),Or.lengthSq()===0&&(Math.abs(r.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Or.crossVectors(r,Ci)),Or.normalize(),Ls.crossVectors(Ci,Or),a[0]=Or.x,a[4]=Ls.x,a[8]=Ci.x,a[1]=Or.y,a[5]=Ls.y,a[9]=Ci.y,a[2]=Or.z,a[6]=Ls.z,a[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],g=r[2],v=r[6],f=r[10],m=r[14],M=r[3],x=r[7],y=r[11],w=r[15],S=a[0],A=a[4],_=a[8],b=a[12],D=a[1],I=a[5],B=a[9],q=a[13],G=a[2],W=a[6],$=a[10],z=a[14],ee=a[3],Q=a[7],ie=a[11],pe=a[15];return n[0]=s*S+o*D+l*G+h*ee,n[4]=s*A+o*I+l*W+h*Q,n[8]=s*_+o*B+l*$+h*ie,n[12]=s*b+o*q+l*z+h*pe,n[1]=c*S+u*D+d*G+p*ee,n[5]=c*A+u*I+d*W+p*Q,n[9]=c*_+u*B+d*$+p*ie,n[13]=c*b+u*q+d*z+p*pe,n[2]=g*S+v*D+f*G+m*ee,n[6]=g*A+v*I+f*W+m*Q,n[10]=g*_+v*B+f*$+m*ie,n[14]=g*b+v*q+f*z+m*pe,n[3]=M*S+x*D+y*G+w*ee,n[7]=M*A+x*I+y*W+w*Q,n[11]=M*_+x*B+y*$+w*ie,n[15]=M*b+x*q+y*z+w*pe,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[12],s=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15],M=l*p-h*d,x=o*p-h*u,y=o*d-l*u,w=s*p-h*c,S=s*d-l*c,A=s*u-o*c;return i*(v*M-f*x+m*y)-r*(g*M-f*w+m*S)+a*(g*x-v*w+m*A)-n*(g*y-v*S+f*A)}determinantAffine(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=i,a[14]=r),this}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],M=i*o-r*s,x=i*l-a*s,y=i*h-n*s,w=r*l-a*o,S=r*h-n*o,A=a*h-n*l,_=c*v-u*g,b=c*f-d*g,D=c*m-p*g,I=u*f-d*v,B=u*m-p*v,q=d*m-p*f,G=M*q-x*B+y*I+w*D-S*b+A*_;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return e[0]=(o*q-l*B+h*I)*W,e[1]=(a*B-r*q-n*I)*W,e[2]=(v*A-f*S+m*w)*W,e[3]=(d*S-u*A-p*w)*W,e[4]=(l*D-s*q-h*b)*W,e[5]=(i*q-a*D+n*b)*W,e[6]=(f*y-g*A-m*x)*W,e[7]=(c*A-d*y+p*x)*W,e[8]=(s*B-o*D+h*_)*W,e[9]=(r*D-i*B-n*_)*W,e[10]=(g*S-v*y+m*M)*W,e[11]=(u*y-c*S-p*M)*W,e[12]=(o*b-s*I-l*_)*W,e[13]=(i*I-r*b+a*_)*W,e[14]=(v*x-g*w-f*M)*W,e[15]=(c*w-u*x+d*M)*W,this}scale(e){let i=this.elements,r=e.x,a=e.y,n=e.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=e.x,o=e.y,l=e.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,a,n,s){return this.set(1,r,n,0,e,1,s,0,i,a,1,0,0,0,0,1),this}compose(e,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,g=n*u,v=s*c,f=s*u,m=o*u,M=l*h,x=l*c,y=l*u,w=r.x,S=r.y,A=r.z;return a[0]=(1-(v+m))*w,a[1]=(p+y)*w,a[2]=(g-x)*w,a[3]=0,a[4]=(p-y)*S,a[5]=(1-(d+m))*S,a[6]=(f+M)*S,a[7]=0,a[8]=(g+x)*A,a[9]=(f-M)*A,a[10]=(1-(d+v))*A,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,i,r){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Ia.set(a[0],a[1],a[2]).length(),o=Ia.set(a[4],a[5],a[6]).length(),l=Ia.set(a[8],a[9],a[10]).length();n<0&&(s=-s),zi.copy(this);let h=1/s,c=1/o,u=1/l;return zi.elements[0]*=h,zi.elements[1]*=h,zi.elements[2]*=h,zi.elements[4]*=c,zi.elements[5]*=c,zi.elements[6]*=c,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,i.setFromRotationMatrix(zi),r.x=s,r.y=o,r.z=l,this}makePerspective(e,i,r,a,n,s,o=qi,l=!1){let h=this.elements,c=2*n/(i-e),u=2*n/(r-a),d=(i+e)/(i-e),p=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===qi)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===Jn)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,r,a,n,s,o=qi,l=!1){let h=this.elements,c=2/(i-e),u=2/(r-a),d=-(i+e)/(i-e),p=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===qi)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===Jn)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}},Ia=new C,zi=new st,Wx=new C(0,0,0),Xx=new C(1,1,1),Or=new C,Ls=new C,Ci=new C,qd=new st,$d=new Sr,ma=class um{constructor(e=0,i=0,r=0,a=um.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,a=this._order){return this._x=e,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){let a=e.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qd,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ma.DEFAULT_ORDER="XYZ";var dm=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jx=0,Yd=new C,Pa=new Sr,mr=new st,Ds=new C,Dn=new C,qx=new C,$x=new Sr,Zd=new C(1,0,0),Kd=new C(0,1,0),Jd=new C(0,0,1),Qd={type:"added"},Yx={type:"removed"},La={type:"childadded",child:null},Gl={type:"childremoved",child:null},oi=class vo extends va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vo.DEFAULT_UP.clone();let e=new C,i=new ma,r=new Sr,a=new C(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new st},normalMatrix:{value:new et}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=vo.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Pa.setFromAxisAngle(e,i),this.quaternion.multiply(Pa),this}rotateOnWorldAxis(e,i){return Pa.setFromAxisAngle(e,i),this.quaternion.premultiply(Pa),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,i){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Ds.copy(e):Ds.set(e,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(Dn,Ds,this.up):mr.lookAt(Ds,Dn,this.up),this.quaternion.setFromRotationMatrix(mr),a&&(mr.extractRotation(a.matrixWorld),Pa.setFromRotationMatrix(mr),this.quaternion.premultiply(Pa.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),La.child=e,this.dispatchEvent(La),La.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Yx),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),La.child=e,this.dispatchEvent(La),La.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(e,i);if(n!==void 0)return n}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,e,qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,$x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let i=e.x,r=e.y,a=e.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(e){let i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(e.shapes,u)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(e.materials,this.material[l]));a.material=o}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(e.animations,l))}}if(i){let o=s(e.geometries),l=s(e.materials),h=s(e.textures),c=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){let a=e.children[r];this.add(a.clone())}return this}};oi.DEFAULT_UP=new C(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zx={type:"move"},Vl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){n=!0;for(let g of t.hand.values()){let v=e.getJointPose(g,i),f=this._getHandJoint(l,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));s!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Zx)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Wl(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}var Ze=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ct.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ct.workingColorSpace){return this.r=t,this.g=e,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ct.workingColorSpace){if(t=Sc(t,1),e=nt(e,0,1),i=nt(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,n=2*i-a;this.r=Wl(n,a,t+1/3),this.g=Wl(n,a,t),this.b=Wl(n,a,t-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(t,e=Mi){function i(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:ke("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(a,16),e);ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){let i=pm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}copyLinearToSRGB(t){return this.r=Qa(t.r),this.g=Qa(t.g),this.b=Qa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return ct.workingToColorSpace(ui.copy(this),t),Math.round(nt(ui.r*255,0,255))*65536+Math.round(nt(ui.g*255,0,255))*256+Math.round(nt(ui.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ct.workingColorSpace){ct.workingToColorSpace(ui.copy(this),e);let i=ui.r,r=ui.g,a=ui.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return t.h=o,t.s=l,t.l=h,t}getRGB(t,e=ct.workingColorSpace){return ct.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=Mi){ct.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,r=ui.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ur),this.setHSL(Ur.h+t,Ur.s+e,Ur.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ur),t.getHSL(Ns);let i=qn(Ur.h,Ns.h,e),r=qn(Ur.s,Ns.s,e),a=qn(Ur.l,Ns.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new Ze;Ze.NAMES=pm;var mm=class fm{constructor(e,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=i,this.far=r}clone(){return new fm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Po=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ma,this.environmentIntensity=1,this.environmentRotation=new ma,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new C,fr=new C,Xl=new C,gr=new C,Da=new C,Na=new C,ep=new C,jl=new C,ql=new C,$l=new C,Yl=new Nt,Zl=new Nt,Kl=new Nt,oa=class qa{constructor(e=new C,i=new C,r=new C){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,a){a.subVectors(r,i),Gi.subVectors(e,i),a.cross(Gi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,i,r,a,n){Gi.subVectors(a,i),fr.subVectors(r,i),Xl.subVectors(e,i);let s=Gi.dot(Gi),o=Gi.dot(fr),l=Gi.dot(Xl),h=fr.dot(fr),c=fr.dot(Xl),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-p-g,g,p)}static containsPoint(e,i,r,a){return this.getBarycoord(e,i,r,a,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,i,r,a,n,s,o,l){return this.getBarycoord(e,i,r,a,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,gr.x),l.addScaledVector(s,gr.y),l.addScaledVector(o,gr.z),l)}static getInterpolatedAttribute(e,i,r,a,n,s){return Yl.setScalar(0),Zl.setScalar(0),Kl.setScalar(0),Yl.fromBufferAttribute(e,i),Zl.fromBufferAttribute(e,r),Kl.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Yl,n.x),s.addScaledVector(Zl,n.y),s.addScaledVector(Kl,n.z),s}static isFrontFacing(e,i,r,a){return Gi.subVectors(r,i),fr.subVectors(e,i),Gi.cross(fr).dot(a)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,a){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,i,r,a){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),Gi.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return qa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,a,n){return qa.getInterpolation(e,this.a,this.b,this.c,i,r,a,n)}containsPoint(e){return qa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let r=this.a,a=this.b,n=this.c,s,o;Da.subVectors(a,r),Na.subVectors(n,r),jl.subVectors(e,r);let l=Da.dot(jl),h=Na.dot(jl);if(l<=0&&h<=0)return i.copy(r);ql.subVectors(e,a);let c=Da.dot(ql),u=Na.dot(ql);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(Da,s);$l.subVectors(e,n);let p=Da.dot($l),g=Na.dot($l);if(g>=0&&p<=g)return i.copy(n);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(Na,o);let f=c*g-p*u;if(f<=0&&u-c>=0&&p-g>=0)return ep.subVectors(n,a),o=(u-c)/(u-c+(p-g)),i.copy(a).addScaledVector(ep,o);let m=1/(f+v+d);return s=v*m,o=d*m,i.copy(r).addScaledVector(Da,s).addScaledVector(Na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tr=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)t.isMesh===!0?t.getVertexPosition(n,Vi):Vi.fromBufferAttribute(a,n),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}let r=t.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nn),Os.subVectors(this.max,Nn),Ha.subVectors(t.a,Nn),Oa.subVectors(t.b,Nn),Ua.subVectors(t.c,Nn),Br.subVectors(Oa,Ha),Fr.subVectors(Ua,Oa),ta.subVectors(Ha,Ua);let e=[0,-Br.z,Br.y,0,-Fr.z,Fr.y,0,-ta.z,ta.y,Br.z,0,-Br.x,Fr.z,0,-Fr.x,ta.z,0,-ta.x,-Br.y,Br.x,0,-Fr.y,Fr.x,0,-ta.y,ta.x,0];return!Jl(e,Ha,Oa,Ua,Os)||(e=[1,0,0,0,1,0,0,0,1],!Jl(e,Ha,Oa,Ua,Os))?!1:(Us.crossVectors(Br,Fr),e=[Us.x,Us.y,Us.z],Jl(e,Ha,Oa,Ua,Os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vr=[new C,new C,new C,new C,new C,new C,new C,new C],Vi=new C,Hs=new Tr,Ha=new C,Oa=new C,Ua=new C,Br=new C,Fr=new C,ta=new C,Nn=new C,Os=new C,Us=new C,ia=new C;function Jl(t,e,i,r,a){for(let n=0,s=t.length-3;n<=s;n+=3){ia.fromArray(t,n);let o=a.x*Math.abs(ia.x)+a.y*Math.abs(ia.y)+a.z*Math.abs(ia.z),l=e.dot(ia),h=i.dot(ia),c=r.dot(ia);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var GT=Kx();function Kx(){let t=new ArrayBuffer(4),e=new Float32Array(t),i=new Uint32Array(t),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}var $t=new C,Bs=new te,Jx=0,si=class extends va{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nc,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$t.fromBufferAttribute(this,e),$t.applyMatrix3(t),this.setXYZ(e,$t.x,$t.y,$t.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$t.fromBufferAttribute(this,e),$t.applyMatrix4(t),this.setXYZ(e,$t.x,$t.y,$t.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$t.fromBufferAttribute(this,e),$t.applyNormalMatrix(t),this.setXYZ(e,$t.x,$t.y,$t.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$t.fromBufferAttribute(this,e),$t.transformDirection(t),this.setXYZ(e,$t.x,$t.y,$t.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yt(e,this.array),i=yt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=yt(e,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=yt(e,this.array),i=yt(i,this.array),r=yt(r,this.array),a=yt(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var gm=class extends si{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vm=class extends si{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qe=class extends si{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qx=new Tr,Hn=new C,Ql=new C,wr=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qx.setFromPoints(t).getCenter(i);let r=0;for(let a=0,n=t.length;a<n;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hn.subVectors(t,this.center);let e=Hn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Hn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hn.copy(t.center).add(Ql)),this.expandByPoint(Hn.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ey=0,Hi=new st,eh=new oi,Ba=new C,Ii=new Tr,On=new Tr,ti=new C,bt=class xm extends va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vx(e)?vm:gm)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new et().getNormalMatrix(e);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,i,r){return Hi.makeTranslation(e,i,r),this.applyMatrix4(Hi),this}scale(e,i,r){return Hi.makeScale(e,i,r),this.applyMatrix4(Hi),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ba).negate(),this.translate(Ba.x,Ba.y,Ba.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=e.length;a<n;a++){let s=e[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new qe(r,3))}else{let r=Math.min(e.length,i.count);for(let a=0;a<r;a++){let n=e[a];i.setXYZ(a,n.x,n.y,n.z||0)}e.length>i.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Ii.setFromBufferAttribute(n),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let r=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];On.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(Ii.min,On.min),Ii.expandByPoint(ti),ti.addVectors(Ii.max,On.max),Ii.expandByPoint(ti)):(Ii.expandByPoint(On.min),Ii.expandByPoint(On.max))}Ii.getCenter(r);let a=0;for(let n=0,s=e.count;n<s;n++)ti.fromBufferAttribute(e,n),a=Math.max(a,r.distanceToSquared(ti));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ti.fromBufferAttribute(o,h),l&&(Ba.fromBufferAttribute(e,h),ti.add(Ba)),a=Math.max(a,r.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new si(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let _=0;_<r.count;_++)o[_]=new C,l[_]=new C;let h=new C,c=new C,u=new C,d=new te,p=new te,g=new te,v=new C,f=new C;function m(_,b,D){h.fromBufferAttribute(r,_),c.fromBufferAttribute(r,b),u.fromBufferAttribute(r,D),d.fromBufferAttribute(n,_),p.fromBufferAttribute(n,b),g.fromBufferAttribute(n,D),c.sub(h),u.sub(h),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),f.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(I),o[_].add(v),o[b].add(v),o[D].add(v),l[_].add(f),l[b].add(f),l[D].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,b=M.length;_<b;++_){let D=M[_],I=D.start,B=D.count;for(let q=I,G=I+B;q<G;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let x=new C,y=new C,w=new C,S=new C;function A(_){w.fromBufferAttribute(a,_),S.copy(w);let b=o[_];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(S,b);let D=y.dot(l[_])<0?-1:1;s.setXYZW(_,x.x,x.y,x.z,D)}for(let _=0,b=M.length;_<b;++_){let D=M[_],I=D.start,B=D.count;for(let q=I,G=I+B;q<G;q+=3)A(e.getX(q+0)),A(e.getX(q+1)),A(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new si(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new C,n=new C,s=new C,o=new C,l=new C,h=new C,c=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,f),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,f),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)ti.fromBufferAttribute(e,i),ti.normalize(),e.setXYZ(i,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let m=0;m<c;m++)d[g++]=h[p++]}return new si(d,c,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new xm,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=e(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=e(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];e.data.attributes[l]=h.toJSON(e.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(e.data))}c.length>0&&(a[l]=c,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let a=e.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=e.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ym=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,a=this.stride;r<a;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fi=new C,oc=class _m{constructor(e,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)fi.fromBufferAttribute(this,i),fi.applyMatrix4(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)fi.fromBufferAttribute(this,i),fi.applyNormalMatrix(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)fi.fromBufferAttribute(this,i),fi.transformDirection(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=Wi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=yt(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Wi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Wi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Wi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Wi(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(i=yt(i,this.array),r=yt(r,this.array),a=yt(a,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,i,r,a,n){return e=e*this.data.stride+this.offset,this.normalized&&(i=yt(i,this.array),r=yt(r,this.array),a=yt(a,this.array),n=yt(n,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=n,this}clone(e){if(e===void 0){wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new si(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _m(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ty=0,Xr=class extends va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Za,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=yh,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=en,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ke(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Za&&(i.blending=this.blending),this.side!==Wr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xh&&(i.blendSrc=this.blendSrc),this.blendDst!==yh&&(i.blendDst=this.blendDst),this.blendEquation!==sa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==en&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Aa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Aa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Aa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(e){let a=r(t.textures),n=r(t.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wc=class extends Xr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fa,Un=new C,ka=new C,za=new C,Ga=new te,Bn=new te,Mm=new st,Fs=new C,Fn=new C,ks=new C,tp=new te,th=new te,ip=new te,Em=class extends oi{constructor(t=new wc){if(super(),this.isSprite=!0,this.type="Sprite",Fa===void 0){Fa=new bt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ym(e,5);Fa.setIndex([0,1,2,0,2,3]),Fa.setAttribute("position",new oc(i,3,0,!1)),Fa.setAttribute("uv",new oc(i,2,3,!1))}this.geometry=Fa,this.material=t,this.center=new te(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ka.setFromMatrixScale(this.matrixWorld),Mm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),za.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ka.multiplyScalar(-za.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;zs(Fs.set(-.5,-.5,0),za,n,ka,r,a),zs(Fn.set(.5,-.5,0),za,n,ka,r,a),zs(ks.set(.5,.5,0),za,n,ka,r,a),tp.set(0,0),th.set(1,0),ip.set(1,1);let s=t.ray.intersectTriangle(Fs,Fn,ks,!1,Un);if(s===null&&(zs(Fn.set(-.5,.5,0),za,n,ka,r,a),th.set(0,1),s=t.ray.intersectTriangle(Fs,ks,Fn,!1,Un),s===null))return;let o=t.ray.origin.distanceTo(Un);o<t.near||o>t.far||e.push({distance:o,point:Un.clone(),uv:oa.getInterpolation(Un,Fs,Fn,ks,tp,th,ip,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function zs(t,e,i,r,a,n){Ga.subVectors(t,i).addScalar(.5).multiply(r),a!==void 0?(Bn.x=n*Ga.x-a*Ga.y,Bn.y=a*Ga.x+n*Ga.y):Bn.copy(Ga),t.copy(e),t.x+=Bn.x,t.y+=Bn.y,t.applyMatrix4(Mm)}var VT=new C,WT=new C;var xr=new C,ih=new C,Gs=new C,kr=new C,rh=new C,Vs=new C,ah=new C,Lo=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xr.copy(this.origin).addScaledVector(this.direction,e),xr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ih.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),kr.copy(this.origin).sub(ih);let a=t.distanceTo(e)*.5,n=-this.direction.dot(Gs),s=kr.dot(this.direction),o=-kr.dot(Gs),l=kr.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(ih).addScaledVector(Gs,u),d}intersectSphere(t,e){xr.subVectors(t.center,this.origin);let i=xr.dot(this.direction),r=xr.dot(xr)-i*i,a=t.radius*t.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,e):this.at(s,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,r=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,r=(t.min.x-u.x)*l),h>=0?(a=(t.min.y-u.y)*h,n=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,n=(t.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(t.min.z-u.z)*c,o=(t.max.z-u.z)*c):(s=(t.max.z-u.z)*c,o=(t.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,xr)!==null}intersectTriangle(t,e,i,r,a){rh.subVectors(e,t),Vs.subVectors(i,t),ah.crossVectors(rh,Vs);let n=this.direction.dot(ah),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;kr.subVectors(this.origin,t);let o=s*this.direction.dot(Vs.crossVectors(kr,Vs));if(o<0)return null;let l=s*this.direction.dot(rh.cross(kr));if(l<0||o+l>n)return null;let h=-s*kr.dot(ah);return h<0?null:this.at(h/n,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends Xr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ma,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rp=new st,ra=new Lo,Ws=new wr,ap=new C,Xs=new C,js=new C,qs=new C,nh=new C,$s=new C,np=new C,Ys=new C,P=class extends oi{constructor(t=new bt,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let s=this.morphTargetInfluences;if(a&&s){$s.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(nh.fromBufferAttribute(c,t),n?$s.addScaledVector(nh,h):$s.addScaledVector(nh.sub(e),h))}e.add($s)}return e}raycast(t,e){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(a),ra.copy(t.ray).recast(t.near),!(Ws.containsPoint(ra.origin)===!1&&(ra.intersectSphere(Ws,ap)===null||ra.origin.distanceToSquared(ap)>(t.far-t.near)**2))&&(rp.copy(a).invert(),ra.copy(t.ray).applyMatrix4(rp),!(i.boundingBox!==null&&ra.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ra)))}_computeIntersections(t,e,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],f=n[v.materialIndex],m=Math.max(v.start,d.start),M=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let x=m,y=M;x<y;x+=3){let w=s.getX(x),S=s.getX(x+1),A=s.getX(x+2);r=Zs(this,f,t,i,l,h,c,w,S,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=p,f=g;v<f;v+=3){let m=s.getX(v),M=s.getX(v+1),x=s.getX(v+2);r=Zs(this,n,t,i,l,h,c,m,M,x),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],f=n[v.materialIndex],m=Math.max(v.start,d.start),M=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=m,y=M;x<y;x+=3){let w=x,S=x+1,A=x+2;r=Zs(this,f,t,i,l,h,c,w,S,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=p,f=g;v<f;v+=3){let m=v,M=v+1,x=v+2;r=Zs(this,n,t,i,l,h,c,m,M,x),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function iy(t,e,i,r,a,n,s,o){let l;if(e.side===Kt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,e.side===Wr,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(t.matrixWorld);let h=i.ray.origin.distanceTo(Ys);return h<i.near||h>i.far?null:{distance:h,point:Ys.clone(),object:t}}function Zs(t,e,i,r,a,n,s,o,l,h){t.getVertexPosition(o,Xs),t.getVertexPosition(l,js),t.getVertexPosition(h,qs);let c=iy(t,e,i,r,Xs,js,qs,np);if(c){let u=new C;oa.getBarycoord(np,Xs,js,qs,u),a&&(c.uv=oa.getInterpolatedAttribute(a,o,l,h,u,new te)),n&&(c.uv1=oa.getInterpolatedAttribute(n,o,l,h,u,new te)),s&&(c.normal=oa.getInterpolatedAttribute(s,o,l,h,u,new C),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new C,materialIndex:0};oa.getNormal(Xs,js,qs,d.normal),c.face=d,c.barycoord=u}return c}var XT=new Nt,jT=new Nt,qT=new Nt,$T=new Nt,YT=new st,ZT=new C,KT=new wr,JT=new st,QT=new Lo;var bm=class extends Oi{constructor(t=null,e=1,i=1,r,a,n,s,o,l=ni,h=ni,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ew=new st,tw=new st;var lc=class extends si{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Va=new st,sp=new st,Ks=[],op=new Tr,ry=new st,kn=new P,zn=new wr,Sm=class extends P{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ry)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Va),op.copy(t.boundingBox).applyMatrix4(Va),this.boundingBox.union(op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Va),zn.copy(t.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(zn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=t*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(kn.geometry=this.geometry,kn.material=this.material,kn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zn.copy(this.boundingSphere),zn.applyMatrix4(i),t.ray.intersectsSphere(zn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Va),sp.multiplyMatrices(i,Va),kn.matrixWorld=sp,kn.raycast(t,Ks);for(let n=0,s=Ks.length;n<s;n++){let o=Ks[n];o.instanceId=a,o.object=this,e.push(o)}Ks.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new bm(new Float32Array(r*this.count),r,this.count,xc,Xi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*t;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new C,ay=new C,ny=new et,na=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=sh.subVectors(i,e).cross(ay.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(sh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let n=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:e.copy(t.start).addScaledVector(r,n)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ny.getNormalMatrix(t),r=this.coplanarPoint(sh).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},aa=new wr,sy=new te(.5,.5),Js=new C,nn=class{constructor(t=new na,e=new na,i=new na,r=new na,a=new na,n=new na){this.planes=[t,e,i,r,a,n]}set(t,e,i,r,a,n){let s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){let r=this.planes,a=t.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],u=a[6],d=a[7],p=a[8],g=a[9],v=a[10],f=a[11],m=a[12],M=a[13],x=a[14],y=a[15];if(r[0].setComponents(l-n,d-h,f-p,y-m).normalize(),r[1].setComponents(l+n,d+h,f+p,y+m).normalize(),r[2].setComponents(l+s,d+c,f+g,y+M).normalize(),r[3].setComponents(l-s,d-c,f-g,y-M).normalize(),i)r[4].setComponents(o,u,v,x).normalize(),r[5].setComponents(l-o,d-u,f-v,y-x).normalize();else if(r[4].setComponents(l-o,d-u,f-v,y-x).normalize(),e===qi)r[5].setComponents(l+o,d+u,f+v,y+x).normalize();else if(e===Jn)r[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),aa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),aa.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(aa)}intersectsSprite(t){aa.center.set(0,0,0);let e=sy.distanceTo(t.center);return aa.radius=.7071067811865476+e,aa.applyMatrix4(t.matrixWorld),this.intersectsSphere(aa)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Js.x=r.normal.x>0?t.max.x:t.min.x,Js.y=r.normal.y>0?t.max.y:t.min.y,Js.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lp=new st,oy=class Tm{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let i=e.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];lp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new nn),r[a].setFromProjectionMatrix(lp,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}intersectsObject(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let i=this._frustums,r=e._frustums;for(let a=0;a<e._count;a++)i[a]===void 0&&(i[a]=new nn),i[a].copy(r[a]);return this._count=e._count,this}clone(){return new Tm().copy(this)}};var ly=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=t,s.count=e,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},iw=new st,rw=new Ze(1,1,1),aw=new nn,nw=new oy,sw=new Tr,ow=new wr,lw=new C,hw=new C,cw=new C,uw=new ly,dw=new P;var pw=new C,mw=new C,fw=new st,gw=new Lo,vw=new wr,xw=new C,yw=new C;var _w=new C,Mw=new C;var Do=class extends Xr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hp=new st,hc=new Lo,Qs=new wr,eo=new C,Rc=class extends oi{constructor(t=new bt,e=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(r),Qs.radius+=a,t.ray.intersectsSphere(Qs)===!1)return;hp.copy(r).invert(),hc.copy(t.ray).applyMatrix4(hp);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,p=u;d<p;d++){let g=l.getX(d);eo.fromBufferAttribute(h,g),cp(eo,g,o,r,t,e,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,p=u;d<p;d++)eo.fromBufferAttribute(h,d),cp(eo,d,o,r,t,e,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function cp(t,e,i,r,a,n,s){let o=hc.distanceSqToPoint(t);if(o<i){let l=new C;hc.closestPointToPoint(t,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var wm=class extends Oi{constructor(t=[],e=da,i,r,a,n,s,o,l,h){super(t,e,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xa=class extends Oi{constructor(t,e,i,r,a,n,s,o,l){super(t,e,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sn=class extends Oi{constructor(t,e,i=rr,r,a,n,s=ni,o=ni,l,h=br,c=1){if(h!==br&&h!==ca)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:c};super(u,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hy=class extends sn{constructor(t,e=rr,i=da,r,a,n=ni,s=ni,o,l=br){let h={width:t,height:t,depth:1},c=[h,h,h,h,h,h];super(t,t,e,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rm=class extends Oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gt=class Am extends bt{constructor(e=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,r,i,e,s,n,0),g("z","y","x",1,-1,r,i,-e,s,n,1),g("x","z","y",1,1,e,r,i,a,s,2),g("x","z","y",1,-1,e,r,-i,a,s,3),g("x","y","z",1,-1,e,i,r,a,n,4),g("x","y","z",-1,-1,e,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2));function g(v,f,m,M,x,y,w,S,A,_,b){let D=y/A,I=w/_,B=y/2,q=w/2,G=S/2,W=A+1,$=_+1,z=0,ee=0,Q=new C;for(let ie=0;ie<$;ie++){let pe=ie*I-q;for(let Ee=0;Ee<W;Ee++){let dt=Ee*D-B;Q[v]=dt*M,Q[f]=pe*x,Q[m]=G,h.push(Q.x,Q.y,Q.z),Q[v]=0,Q[f]=0,Q[m]=S>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(Ee/A),u.push(1-ie/_),z+=1}}for(let ie=0;ie<_;ie++)for(let pe=0;pe<A;pe++){let Ee=d+pe+W*ie,dt=d+pe+W*(ie+1),ft=d+(pe+1)+W*(ie+1),Y=d+(pe+1)+W*ie;l.push(Ee,dt,Y),l.push(dt,ft,Y),ee+=6}o.addGroup(p,ee,b),p+=ee,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Am(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cy=class Cm extends bt{constructor(e=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=i/2,u=Math.PI/2*e,d=i,p=2*u+d,g=r*2+n,v=a+1,f=new C,m=new C;for(let M=0;M<=g;M++){let x=0,y=0,w=0,S=0;if(M<=r){let b=M/r,D=b*Math.PI/2;y=-c-e*Math.cos(D),w=e*Math.sin(D),S=-e*Math.cos(D),x=b*u}else if(M<=r+n){let b=(M-r)/n;y=-c+b*i,w=e,S=0,x=u+b*d}else{let b=(M-r-n)/r,D=b*Math.PI/2;y=c+e*Math.sin(D),w=e*Math.cos(D),S=e*Math.sin(D),x=u+d+b*u}let A=Math.max(0,Math.min(1,x/p)),_=0;M===0?_=.5/a:M===g&&(_=-.5/a);for(let b=0;b<=a;b++){let D=b/a,I=D*Math.PI*2,B=Math.sin(I),q=Math.cos(I);m.x=-w*q,m.y=y,m.z=w*B,o.push(m.x,m.y,m.z),f.set(-w*q,S,w*B),f.normalize(),l.push(f.x,f.y,f.z),h.push(D+_,A)}if(M>0){let b=(M-1)*v;for(let D=0;D<a;D++){let I=b+D,B=b+D+1,q=M*v+D,G=M*v+D+1;s.push(I,B,q),s.push(B,G,q)}}}this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},rs=class Im extends bt{constructor(e=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new C,c=new te;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;h.x=e*Math.cos(p),h.y=e*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/e+1)/2,c.y=(s[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Im(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class Pm extends bt{constructor(e=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],g=0,v=[],f=r/2,m=0;M(),s===!1&&(e>0&&x(!0),i>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2));function M(){let y=new C,w=new C,S=0,A=(i-e)/r;for(let _=0;_<=n;_++){let b=[],D=_/n,I=D*(i-e)+e;for(let B=0;B<=a;B++){let q=B/a,G=q*l+o,W=Math.sin(G),$=Math.cos(G);w.x=I*W,w.y=-D*r+f,w.z=I*$,u.push(w.x,w.y,w.z),y.set(W,A,$).normalize(),d.push(y.x,y.y,y.z),p.push(q,1-D),b.push(g++)}v.push(b)}for(let _=0;_<a;_++)for(let b=0;b<n;b++){let D=v[b][_],I=v[b+1][_],B=v[b+1][_+1],q=v[b][_+1];(e>0||b!==0)&&(c.push(D,I,q),S+=3),(i>0||b!==n-1)&&(c.push(I,B,q),S+=3)}h.addGroup(m,S,0),m+=S}function x(y){let w=g,S=new te,A=new C,_=0,b=y===!0?e:i,D=y===!0?1:-1;for(let B=1;B<=a;B++)u.push(0,f*D,0),d.push(0,D,0),p.push(.5,.5),g++;let I=g;for(let B=0;B<=a;B++){let q=B/a*l+o,G=Math.cos(q),W=Math.sin(q);A.x=b*W,A.y=f*D,A.z=b*G,u.push(A.x,A.y,A.z),d.push(0,D,0),S.x=G*.5+.5,S.y=W*.5*D+.5,p.push(S.x,S.y),g++}for(let B=0;B<a;B++){let q=w+B,G=I+B;y===!0?c.push(G,G+1,q):c.push(G+1,G,q),_+=3}h.addGroup(m,_,y===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},li=class Lm extends ut{constructor(e=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,e,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(e){return new Lm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},as=class Dm extends bt{constructor(e=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new qe(n,3)),this.setAttribute("normal",new qe(n.slice(),3)),this.setAttribute("uv",new qe(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let x=new C,y=new C,w=new C;for(let S=0;S<i.length;S+=3)p(i[S+0],x),p(i[S+1],y),p(i[S+2],w),l(x,y,w,M)}function l(M,x,y,w){let S=w+1,A=[];for(let _=0;_<=S;_++){A[_]=[];let b=M.clone().lerp(y,_/S),D=x.clone().lerp(y,_/S),I=S-_;for(let B=0;B<=I;B++)B===0&&_===S?A[_][B]=b:A[_][B]=b.clone().lerp(D,B/I)}for(let _=0;_<S;_++)for(let b=0;b<2*(S-_)-1;b++){let D=Math.floor(b/2);b%2===0?(d(A[_][D+1]),d(A[_+1][D]),d(A[_][D])):(d(A[_][D+1]),d(A[_+1][D+1]),d(A[_+1][D]))}}function h(M){let x=new C;for(let y=0;y<n.length;y+=3)x.x=n[y+0],x.y=n[y+1],x.z=n[y+2],x.normalize().multiplyScalar(M),n[y+0]=x.x,n[y+1]=x.y,n[y+2]=x.z}function c(){let M=new C;for(let x=0;x<n.length;x+=3){M.x=n[x+0],M.y=n[x+1],M.z=n[x+2];let y=f(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;s.push(y,1-w)}g(),u()}function u(){for(let M=0;M<s.length;M+=6){let x=s[M+0],y=s[M+2],w=s[M+4],S=Math.max(x,y,w),A=Math.min(x,y,w);S>.9&&A<.1&&(x<.2&&(s[M+0]+=1),y<.2&&(s[M+2]+=1),w<.2&&(s[M+4]+=1))}}function d(M){n.push(M.x,M.y,M.z)}function p(M,x){let y=M*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let M=new C,x=new C,y=new C,w=new C,S=new te,A=new te,_=new te;for(let b=0,D=0;b<n.length;b+=9,D+=6){M.set(n[b+0],n[b+1],n[b+2]),x.set(n[b+3],n[b+4],n[b+5]),y.set(n[b+6],n[b+7],n[b+8]),S.set(s[D+0],s[D+1]),A.set(s[D+2],s[D+3]),_.set(s[D+4],s[D+5]),w.copy(M).add(x).add(y).divideScalar(3);let I=f(w);v(S,D+0,M,I),v(A,D+2,x,I),v(_,D+4,y,I)}}function v(M,x,y,w){w<0&&M.x===1&&(s[x]=M.x-1),y.x===0&&y.z===0&&(s[x]=w/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dm(e.vertices,e.indices,e.radius,e.detail)}},uy=class Nm extends as{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Nm(e.radius,e.detail)}},to=new C,io=new C,oh=new C,ro=new oa,dy=class extends bt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Ja*e),a=t.getIndex(),n=t.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:g,c:v}=ro;if(p.fromBufferAttribute(n,o[0]),g.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),ro.getNormal(oh),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let f=0;f<3;f++){let m=(f+1)%3,M=h[f],x=h[m],y=ro[l[f]],w=ro[l[m]],S=`${M}_${x}`,A=`${x}_${M}`;A in c&&c[A]?(oh.dot(c[A].normal)<=r&&(u.push(y.x,y.y,y.z),u.push(w.x,w.y,w.z)),c[A]=null):S in c||(c[S]={index0:o[f],index1:o[m],normal:oh.clone()})}}for(let d in c)if(c[d]){let{index0:p,index1:g}=c[d];to.fromBufferAttribute(n,p),io.fromBufferAttribute(n,g),u.push(to.x,to.y,to.z),u.push(io.x,io.y,io.z)}this.setAttribute("position",new qe(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},nr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),a=0;e.push(0);for(let n=1;n<=t;n++)i=this.getPoint(n/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,a=i.length,n;e?n=e:n=t*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=e||(a.isVector2?new te:new C);return s.copy(n).sub(a).normalize(),s}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,r=[],a=[],n=[],s=new C,o=new st;for(let d=0;d<=t;d++){let p=d/t;r[d]=this.getTangentAt(p,new C)}a[0]=new C,n[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(nt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(e===!0){let d=Math.acos(nt(a[0].dot(a[t]),-1,1));d/=t,r[0].dot(s.crossVectors(a[0],a[t]))>0&&(d=-d);for(let p=1;p<=t;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ac=class extends nr{constructor(t=0,e=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(t,e=new te){let i=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+t*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},py=class extends Ac{constructor(t,e,i,r,a,n){super(t,e,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let t=0,e=0,i=0,r=0;function a(n,s,o,l){t=n,e=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return t+e*n+i*s+r*o}}}var up=new C,dp=new C,lh=new Cc,hh=new Cc,ch=new Cc,my=class extends nr{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new C){let i=e,r=this.points,a=r.length,n=(a-(this.closed?0:1))*t,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(dp.subVectors(r[0],r[1]).add(r[0]),l=dp);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(up.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=up),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),lh.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,g,v),hh.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,g,v),ch.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,g,v)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),hh.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),ch.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(lh.calc(o),hh.calc(o),ch.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new C().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pp(t,e,i,r,a){let n=(r-e)*.5,s=(a-i)*.5,o=t*t,l=t*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*t+i}function fy(t,e){let i=1-t;return i*i*e}function gy(t,e){return 2*(1-t)*t*e}function vy(t,e){return t*t*e}function $n(t,e,i,r){return fy(t,e)+gy(t,i)+vy(t,r)}function xy(t,e){let i=1-t;return i*i*i*e}function yy(t,e){let i=1-t;return 3*i*i*t*e}function _y(t,e){return 3*(1-t)*t*t*e}function My(t,e){return t*t*t*e}function Yn(t,e,i,r,a){return xy(t,e)+yy(t,i)+_y(t,r)+My(t,a)}var Hm=class extends nr{constructor(t=new te,e=new te,i=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new te){let i=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Yn(t,r.x,a.x,n.x,s.x),Yn(t,r.y,a.y,n.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ey=class extends nr{constructor(t=new C,e=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new C){let i=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Yn(t,r.x,a.x,n.x,s.x),Yn(t,r.y,a.y,n.y,s.y),Yn(t,r.z,a.z,n.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Om=class extends nr{constructor(t=new te,e=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new te){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},by=class extends nr{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Um=class extends nr{constructor(t=new te,e=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new te){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set($n(t,r.x,a.x,n.x),$n(t,r.y,a.y,n.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bm=class extends nr{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set($n(t,r.x,a.x,n.x),$n(t,r.y,a.y,n.y),$n(t,r.z,a.z,n.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fm=class extends nr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new te){let i=e,r=this.points,a=(r.length-1)*t,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(pp(s,o.x,l.x,h.x,c.x),pp(s,o.y,l.y,h.y,c.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new te().fromArray(r))}return this}},Ro=Object.freeze({__proto__:null,ArcCurve:py,CatmullRomCurve3:my,CubicBezierCurve:Hm,CubicBezierCurve3:Ey,EllipseCurve:Ac,LineCurve:Om,LineCurve3:by,QuadraticBezierCurve:Um,QuadraticBezierCurve3:Bm,SplineCurve:Fm}),Sy=class extends nr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?t*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?t*n.points.length:t,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Ro[r.type]().fromJSON(r))}return this}},fa=class extends Sy{constructor(t){super(),this.type="Path",this.currentPoint=new te,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Om(this.currentPoint.clone(),new te(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let a=new Um(this.currentPoint.clone(),new te(t,e),new te(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,n){let s=new Hm(this.currentPoint.clone(),new te(t,e),new te(i,r),new te(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Fm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+s,e+o,i,r,a,n),this}absarc(t,e,i,r,a,n){return this.absellipse(t,e,i,i,r,a,n),this}ellipse(t,e,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,a,n,s,o),this}absellipse(t,e,i,r,a,n,s,o){let l=new Ac(t,e,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ot=class extends fa{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new fa().fromJSON(r))}return this}};function Ty(t,e,i=2){let r=e&&e.length,a=r?e[0]*i:t.length,n=km(t,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=Iy(t,e,n,i)),t.length>80*i){o=t[0],l=t[1];let c=o,u=l;for(let d=i;d<a;d+=i){let p=t[d],g=t[d+1];p<o&&(o=p),g<l&&(l=g),p>c&&(c=p),g>u&&(u=g)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return es(n,s,i,o,l,h,0),s}function km(t,e,i,r,a){let n;if(a===zy(t,e,i,r)>0)for(let s=e;s<i;s+=r)n=mp(s/r|0,t[s],t[s+1],n);else for(let s=i-r;s>=e;s-=r)n=mp(s/r|0,t[s],t[s+1],n);return n&&on(n,n.next)&&(is(n),n=n.next),n}function ga(t,e){if(!t)return t;e||(e=t);let i=t,r;do if(r=!1,!i.steiner&&(on(i,i.next)||Ft(i.prev,i,i.next)===0)){if(is(i),i=e=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==e);return e}function es(t,e,i,r,a,n,s){if(!t)return;!s&&n&&Hy(t,r,a,n);let o=t;for(;t.prev!==t.next;){let l=t.prev,h=t.next;if(n?Ry(t,r,a,n):wy(t)){e.push(l.i,t.i,h.i),is(t),t=h.next,o=h.next;continue}if(t=h,t===o){s?s===1?(t=Ay(ga(t),e),es(t,e,i,r,a,n,2)):s===2&&Cy(t,e,i,r,a,n):es(ga(t),e,i,r,a,n,1);break}}}function wy(t){let e=t.prev,i=t,r=t.next;if(Ft(e,i,r)>=0)return!1;let a=e.x,n=i.x,s=r.x,o=e.y,l=i.y,h=r.y,c=Math.min(a,n,s),u=Math.min(o,l,h),d=Math.max(a,n,s),p=Math.max(o,l,h),g=r.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=p&&Xn(a,o,n,l,s,h,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ry(t,e,i,r){let a=t.prev,n=t,s=t.next;if(Ft(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=Math.min(o,l,h),g=Math.min(c,u,d),v=Math.max(o,l,h),f=Math.max(c,u,d),m=cc(p,g,e,i,r),M=cc(v,f,e,i,r),x=t.prevZ,y=t.nextZ;for(;x&&x.z>=m&&y&&y.z<=M;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=f&&x!==a&&x!==s&&Xn(o,c,l,u,h,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=f&&y!==a&&y!==s&&Xn(o,c,l,u,h,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=f&&x!==a&&x!==s&&Xn(o,c,l,u,h,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=f&&y!==a&&y!==s&&Xn(o,c,l,u,h,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ay(t,e){let i=t;do{let r=i.prev,a=i.next.next;!on(r,a)&&Gm(r,i,i.next,a)&&ts(r,a)&&ts(a,r)&&(e.push(r.i,i.i,a.i),is(i),is(i.next),i=t=a),i=i.next}while(i!==t);return ga(i)}function Cy(t,e,i,r,a,n){let s=t;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&By(s,o)){let l=Vm(s,o);s=ga(s,s.next),l=ga(l,l.next),es(s,e,i,r,a,n,0),es(l,e,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==t)}function Iy(t,e,i,r){let a=[];for(let n=0,s=e.length;n<s;n++){let o=e[n]*r,l=n<s-1?e[n+1]*r:t.length,h=km(t,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(Uy(h))}a.sort(Py);for(let n=0;n<a.length;n++)i=Ly(a[n],i);return i}function Py(t,e){let i=t.x-e.x;if(i===0&&(i=t.y-e.y,i===0)){let r=(t.next.y-t.y)/(t.next.x-t.x),a=(e.next.y-e.y)/(e.next.x-e.x);i=r-a}return i}function Ly(t,e){let i=Dy(t,e);if(!i)return e;let r=Vm(i,t);return ga(r,r.next),ga(i,i.next)}function Dy(t,e){let i=e,r=t.x,a=t.y,n=-1/0,s;if(on(t,i))return i;do{if(on(t,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let u=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(u<=r&&u>n&&(n=u,s=i.x<i.next.x?i:i.next,u===r))return s}i=i.next}while(i!==e);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&zm(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let u=Math.abs(a-i.y)/(r-i.x);ts(i,t)&&(u<c||u===c&&(i.x>s.x||i.x===s.x&&Ny(s,i)))&&(s=i,c=u)}i=i.next}while(i!==o);return s}function Ny(t,e){return Ft(t.prev,t,e.prev)<0&&Ft(e.next,t,t.next)<0}function Hy(t,e,i,r){let a=t;do a.z===0&&(a.z=cc(a.x,a.y,e,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,Oy(a)}function Oy(t){let e,i=1;do{let r=t,a;t=null;let n=null;for(e=0;r;){e++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:t=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(e>1);return t}function cc(t,e,i,r,a){return t=(t-i)*a|0,e=(e-r)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Uy(t){let e=t,i=t;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==t);return i}function zm(t,e,i,r,a,n,s,o){return(a-s)*(e-o)>=(t-s)*(n-o)&&(t-s)*(r-o)>=(i-s)*(e-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Xn(t,e,i,r,a,n,s,o){return!(t===s&&e===o)&&zm(t,e,i,r,a,n,s,o)}function By(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Fy(t,e)&&(ts(t,e)&&ts(e,t)&&ky(t,e)&&(Ft(t.prev,t,e.prev)||Ft(t,e.prev,e))||on(t,e)&&Ft(t.prev,t,t.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(t,e,i){return(e.y-t.y)*(i.x-e.x)-(e.x-t.x)*(i.y-e.y)}function on(t,e){return t.x===e.x&&t.y===e.y}function Gm(t,e,i,r){let a=no(Ft(t,e,i)),n=no(Ft(t,e,r)),s=no(Ft(i,r,t)),o=no(Ft(i,r,e));return!!(a!==n&&s!==o||a===0&&ao(t,i,e)||n===0&&ao(t,r,e)||s===0&&ao(i,t,r)||o===0&&ao(i,e,r))}function ao(t,e,i){return e.x<=Math.max(t.x,i.x)&&e.x>=Math.min(t.x,i.x)&&e.y<=Math.max(t.y,i.y)&&e.y>=Math.min(t.y,i.y)}function no(t){return t>0?1:t<0?-1:0}function Fy(t,e){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==e.i&&i.next.i!==e.i&&Gm(i,i.next,t,e))return!0;i=i.next}while(i!==t);return!1}function ts(t,e){return Ft(t.prev,t,t.next)<0?Ft(t,e,t.next)>=0&&Ft(t,t.prev,e)>=0:Ft(t,e,t.prev)<0||Ft(t,t.next,e)<0}function ky(t,e){let i=t,r=!1,a=(t.x+e.x)/2,n=(t.y+e.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r}function Vm(t,e){let i=uc(t.i,t.x,t.y),r=uc(e.i,e.x,e.y),a=t.next,n=e.prev;return t.next=e,e.prev=t,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function mp(t,e,i,r){let a=uc(t,e,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function is(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function uc(t,e,i){return{i:t,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zy(t,e,i,r){let a=0;for(let n=e,s=i-r;n<i;n+=r)a+=(t[s]-t[n])*(t[n+1]+t[s+1]),s=n;return a}var Gy=class{static triangulate(t,e,i=2){return Ty(t,e,i)}},ua=class Wm{static area(e){let i=e.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=e[a].x*e[n].y-e[n].x*e[a].y;return r*.5}static isClockWise(e){return Wm.area(e)<0}static triangulateShape(e,i){let r=[],a=[],n=[];fp(e),gp(r,e);let s=e.length;i.forEach(fp);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,gp(r,i[l]);let o=Gy.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function fp(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function gp(t,e){for(let i=0;i<e.length;i++)t.push(e[i].x),t.push(e[i].y)}var Yt=class Xm extends bt{constructor(e=new Ot([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];let r=this,a=[],n=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];s(h)}this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,M=i.UVGenerator!==void 0?i.UVGenerator:Vy,x,y=!1,w,S,A,_;if(m){x=m.getSpacedPoints(c),y=!0,d=!1;let K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(c,K),S=new C,A=new C,_=new C}d||(f=0,p=0,g=0,v=0);let b=o.extractPoints(h),D=b.shape,I=b.holes;if(!ua.isClockWise(D)){D=D.reverse();for(let K=0,oe=I.length;K<oe;K++){let he=I[K];ua.isClockWise(he)&&(I[K]=he.reverse())}}function B(K){let oe=10000000000000001e-36,he=K[0];for(let be=1;be<=K.length;be++){let Te=be%K.length,Pe=K[Te],He=Pe.x-he.x,Je=Pe.y-he.y,Qe=He*He+Je*Je,L=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(he.x),Math.abs(he.y)),Dt=oe*L*L;if(Qe<=Dt){K.splice(Te,1),be--;continue}he=Pe}}B(D),I.forEach(B);let q=I.length,G=D;for(let K=0;K<q;K++){let oe=I[K];D=D.concat(oe)}function W(K,oe,he){return oe||ze("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(oe,he)}let $=D.length;function z(K,oe,he){let be,Te,Pe,He=K.x-oe.x,Je=K.y-oe.y,Qe=he.x-K.x,L=he.y-K.y,Dt=He*He+Je*Je,ot=He*L-Je*Qe;if(Math.abs(ot)>Number.EPSILON){let rt=Math.sqrt(Dt),R=Math.sqrt(Qe*Qe+L*L),E=oe.x-Je/rt,N=oe.y+He/rt,X=he.x-L/R,J=he.y+Qe/R,de=((X-E)*L-(J-N)*Qe)/(He*L-Je*Qe);be=E+He*de-K.x,Te=N+Je*de-K.y;let me=be*be+Te*Te;if(me<=2)return new te(be,Te);Pe=Math.sqrt(me/2)}else{let rt=!1;He>Number.EPSILON?Qe>Number.EPSILON&&(rt=!0):He<-Number.EPSILON?Qe<-Number.EPSILON&&(rt=!0):Math.sign(Je)===Math.sign(L)&&(rt=!0),rt?(be=-Je,Te=He,Pe=Math.sqrt(Dt)):(be=He,Te=Je,Pe=Math.sqrt(Dt/2))}return new te(be/Pe,Te/Pe)}let ee=[];for(let K=0,oe=G.length,he=oe-1,be=K+1;K<oe;K++,he++,be++)he===oe&&(he=0),be===oe&&(be=0),ee[K]=z(G[K],G[he],G[be]);let Q=[],ie,pe=ee.concat();for(let K=0,oe=q;K<oe;K++){let he=I[K];ie=[];for(let be=0,Te=he.length,Pe=Te-1,He=be+1;be<Te;be++,Pe++,He++)Pe===Te&&(Pe=0),He===Te&&(He=0),ie[be]=z(he[be],he[Pe],he[He]);Q.push(ie),pe=pe.concat(ie)}let Ee;if(f===0)Ee=ua.triangulateShape(G,I);else{let K=[],oe=[];for(let he=0;he<f;he++){let be=he/f,Te=p*Math.cos(be*Math.PI/2),Pe=g*Math.sin(be*Math.PI/2)+v;for(let He=0,Je=G.length;He<Je;He++){let Qe=W(G[He],ee[He],Pe);se(Qe.x,Qe.y,-Te),be===0&&K.push(Qe)}for(let He=0,Je=q;He<Je;He++){let Qe=I[He];ie=Q[He];let L=[];for(let Dt=0,ot=Qe.length;Dt<ot;Dt++){let rt=W(Qe[Dt],ie[Dt],Pe);se(rt.x,rt.y,-Te),be===0&&L.push(rt)}be===0&&oe.push(L)}}Ee=ua.triangulateShape(K,oe)}let dt=Ee.length,ft=g+v;for(let K=0;K<$;K++){let oe=d?W(D[K],pe[K],ft):D[K];y?(A.copy(w.normals[0]).multiplyScalar(oe.x),S.copy(w.binormals[0]).multiplyScalar(oe.y),_.copy(x[0]).add(A).add(S),se(_.x,_.y,_.z)):se(oe.x,oe.y,0)}for(let K=1;K<=c;K++)for(let oe=0;oe<$;oe++){let he=d?W(D[oe],pe[oe],ft):D[oe];y?(A.copy(w.normals[K]).multiplyScalar(he.x),S.copy(w.binormals[K]).multiplyScalar(he.y),_.copy(x[K]).add(A).add(S),se(_.x,_.y,_.z)):se(he.x,he.y,u/c*K)}for(let K=f-1;K>=0;K--){let oe=K/f,he=p*Math.cos(oe*Math.PI/2),be=g*Math.sin(oe*Math.PI/2)+v;for(let Te=0,Pe=G.length;Te<Pe;Te++){let He=W(G[Te],ee[Te],be);se(He.x,He.y,u+he)}for(let Te=0,Pe=I.length;Te<Pe;Te++){let He=I[Te];ie=Q[Te];for(let Je=0,Qe=He.length;Je<Qe;Je++){let L=W(He[Je],ie[Je],be);y?se(L.x,L.y+x[c-1].y,x[c-1].x+he):se(L.x,L.y,u+he)}}}Y(),le();function Y(){let K=a.length/3;if(d){let oe=0,he=$*oe;for(let be=0;be<dt;be++){let Te=Ee[be];Ae(Te[2]+he,Te[1]+he,Te[0]+he)}oe=c+f*2,he=$*oe;for(let be=0;be<dt;be++){let Te=Ee[be];Ae(Te[0]+he,Te[1]+he,Te[2]+he)}}else{for(let oe=0;oe<dt;oe++){let he=Ee[oe];Ae(he[2],he[1],he[0])}for(let oe=0;oe<dt;oe++){let he=Ee[oe];Ae(he[0]+$*c,he[1]+$*c,he[2]+$*c)}}r.addGroup(K,a.length/3-K,0)}function le(){let K=a.length/3,oe=0;Me(G,oe),oe+=G.length;for(let he=0,be=I.length;he<be;he++){let Te=I[he];Me(Te,oe),oe+=Te.length}r.addGroup(K,a.length/3-K,1)}function Me(K,oe){let he=K.length;for(;--he>=0;){let be=he,Te=he-1;Te<0&&(Te=K.length-1);for(let Pe=0,He=c+f*2;Pe<He;Pe++){let Je=$*Pe,Qe=$*(Pe+1),L=oe+be+Je,Dt=oe+Te+Je,ot=oe+Te+Qe,rt=oe+be+Qe;De(L,Dt,ot,rt)}}}function se(K,oe,he){l.push(K),l.push(oe),l.push(he)}function Ae(K,oe,he){Ne(K),Ne(oe),Ne(he);let be=a.length/3,Te=M.generateTopUV(r,a,be-3,be-2,be-1);tt(Te[0]),tt(Te[1]),tt(Te[2])}function De(K,oe,he,be){Ne(K),Ne(oe),Ne(be),Ne(oe),Ne(he),Ne(be);let Te=a.length/3,Pe=M.generateSideWallUV(r,a,Te-6,Te-3,Te-2,Te-1);tt(Pe[0]),tt(Pe[1]),tt(Pe[3]),tt(Pe[1]),tt(Pe[2]),tt(Pe[3])}function Ne(K){a.push(l[K*3+0]),a.push(l[K*3+1]),a.push(l[K*3+2])}function tt(K){n.push(K.x),n.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Wy(i,r,e)}static fromJSON(e,i){let r=[];for(let n=0,s=e.shapes.length;n<s;n++){let o=i[e.shapes[n]];r.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Ro[a.type]().fromJSON(a)),new Xm(r,e.options)}},Vy={generateTopUV:function(t,e,i,r,a){let n=e[i*3],s=e[i*3+1],o=e[r*3],l=e[r*3+1],h=e[a*3],c=e[a*3+1];return[new te(n,s),new te(o,l),new te(h,c)]},generateSideWallUV:function(t,e,i,r,a,n){let s=e[i*3],o=e[i*3+1],l=e[i*3+2],h=e[r*3],c=e[r*3+1],u=e[r*3+2],d=e[a*3],p=e[a*3+1],g=e[a*3+2],v=e[n*3],f=e[n*3+1],m=e[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new te(s,1-l),new te(h,1-u),new te(d,1-g),new te(v,1-m)]:[new te(o,1-l),new te(c,1-u),new te(p,1-g),new te(f,1-m)]}};function Wy(t,e,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let n=t[r];i.shapes.push(n.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}var Xy=class jm extends as{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new jm(e.radius,e.detail)}},Ic=class qm extends bt{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=nt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new C,d=new te,p=new C,g=new C,v=new C,f=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:f=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-f,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let M=0;M<=i;M++){let x=r+M*c*a,y=Math.sin(x),w=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*w,s.push(u.x,u.y,u.z),d.x=M/i,d.y=S/(e.length-1),o.push(d.x,d.y);let A=l[3*S+0]*y,_=l[3*S+1],b=l[3*S+0]*w;h.push(A,_,b)}}for(let M=0;M<i;M++)for(let x=0;x<e.length-1;x++){let y=x+M*e.length,w=y,S=y+e.length,A=y+e.length+1,_=y+1;n.push(w,S,_),n.push(A,_,S)}this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qm(e.points,e.segments,e.phiStart,e.phiLength)}},ei=class $m extends as{constructor(e=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new $m(e.radius,e.detail)}},jr=class Ym extends bt{constructor(e=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:a};let n=e/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=e/o,d=i/l,p=[],g=[],v=[],f=[];for(let m=0;m<c;m++){let M=m*d-s;for(let x=0;x<h;x++){let y=x*u-n;g.push(y,-M,0),v.push(0,0,1),f.push(x/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let x=M+h*m,y=M+h*(m+1),w=M+1+h*(m+1),S=M+1+h*m;p.push(x,y,S),p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ym(e.width,e.height,e.widthSegments,e.heightSegments)}},Tt=class Zm extends bt{constructor(e=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=e,d=(i-e)/a,p=new C,g=new te;for(let v=0;v<=a;v++){for(let f=0;f<=r;f++){let m=n+f/r*s;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,c.push(g.x,g.y)}u+=d}for(let v=0;v<a;v++){let f=v*(r+1);for(let m=0;m<r;m++){let M=m+f,x=M,y=M+r+1,w=M+r+2,S=M+1;o.push(x,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rr=class Km extends bt{constructor(e=new Ot([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(n,3)),this.setAttribute("uv",new qe(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),p=d.shape,g=d.holes;ua.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let M=g[f];ua.isClockWise(M)===!0&&(g[f]=M.reverse())}let v=ua.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let M=g[f];p=p.concat(M)}for(let f=0,m=p.length;f<m;f++){let M=p[f];a.push(M.x,M.y,0),n.push(0,0,1),s.push(M.x,M.y)}for(let f=0,m=v.length;f<m;f++){let M=v[f],x=M[0]+u,y=M[1]+u,w=M[2]+u;r.push(x,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes;return jy(i,e)}static fromJSON(e,i){let r=[];for(let a=0,n=e.shapes.length;a<n;a++){let s=i[e.shapes[a]];r.push(s)}return new Km(r,e.curveSegments)}};function jy(t,e){if(e.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];e.shapes.push(a.uuid)}else e.shapes.push(t.uuid);return e}var hi=class Jm extends bt{constructor(e=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new C,d=new C,p=[],g=[],v=[],f=[];for(let m=0;m<=r;m++){let M=[],x=m/r,y=s+x*o,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w),A=0;m===0&&s===0?A=.5/i:m===r&&l===Math.PI&&(A=-.5/i);for(let _=0;_<=i;_++){let b=_/i,D=a+b*n;u.x=-S*Math.cos(D),u.y=w,u.z=S*Math.sin(D),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(b+A,1-x),M.push(h++)}c.push(M)}for(let m=0;m<r;m++)for(let M=0;M<i;M++){let x=c[m][M+1],y=c[m][M],w=c[m+1][M],S=c[m+1][M+1];(m!==0||s>0)&&p.push(x,y,S),(m!==r-1||l<Math.PI)&&p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qy=class Qm extends as{constructor(e=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Qm(e.radius,e.detail)}},wt=class ef extends bt{constructor(e=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=new C,p=new C,g=new C;for(let v=0;v<=r;v++){let f=s+v/r*o;for(let m=0;m<=a;m++){let M=m/a*n;p.x=(e+i*Math.cos(f))*Math.cos(M),p.y=(e+i*Math.cos(f))*Math.sin(M),p.z=i*Math.sin(f),h.push(p.x,p.y,p.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),u.push(m/a),u.push(v/r)}}for(let v=1;v<=r;v++)for(let f=1;f<=a;f++){let m=(a+1)*v+f-1,M=(a+1)*(v-1)+f-1,x=(a+1)*(v-1)+f,y=(a+1)*v+f;l.push(m,M,y),l.push(M,x,y)}this.setIndex(l),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ef(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},$y=class tf extends bt{constructor(e=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],u=new C,d=new C,p=new C,g=new C,v=new C,f=new C,m=new C;for(let x=0;x<=r;++x){let y=x/r*n*Math.PI*2;M(y,n,s,e,p),M(y+.01,n,s,e,g),f.subVectors(g,p),m.addVectors(g,p),v.crossVectors(f,m),m.crossVectors(v,f),v.normalize(),m.normalize();for(let w=0;w<=a;++w){let S=w/a*Math.PI*2,A=-i*Math.cos(S),_=i*Math.sin(S);u.x=p.x+(A*m.x+_*v.x),u.y=p.y+(A*m.y+_*v.y),u.z=p.z+(A*m.z+_*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(x/r),c.push(w/a)}}for(let x=1;x<=r;x++)for(let y=1;y<=a;y++){let w=(a+1)*(x-1)+(y-1),S=(a+1)*x+(y-1),A=(a+1)*x+y,_=(a+1)*(x-1)+y;o.push(w,S,_),o.push(S,A,_)}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(c,2));function M(x,y,w,S,A){let _=Math.cos(x),b=Math.sin(x),D=w/y*x,I=Math.cos(D);A.x=S*(2+I)*.5*_,A.y=S*(2+I)*b*.5,A.z=S*Math.sin(D)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yy=class rf extends bt{constructor(e=new Bm(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=e.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new C,l=new C,h=new te,c=new C,u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2));function v(){for(let x=0;x<i;x++)f(x);f(n===!1?i:0),M(),m()}function f(x){c=e.getPointAt(x/i,c);let y=s.normals[x],w=s.binormals[x];for(let S=0;S<=a;S++){let A=S/a*Math.PI*2,_=Math.sin(A),b=-Math.cos(A);l.x=b*y.x+_*w.x,l.y=b*y.y+_*w.y,l.z=b*y.z+_*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=i;x++)for(let y=1;y<=a;y++){let w=(a+1)*(x-1)+(y-1),S=(a+1)*x+(y-1),A=(a+1)*x+y,_=(a+1)*(x-1)+y;g.push(w,S,_),g.push(S,A,_)}}function M(){for(let x=0;x<=i;x++)for(let y=0;y<=a;y++)h.x=x/i,h.y=y/a,p.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rf(new Ro[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zy=class extends bt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,r=new C,a=new C;if(t.index!==null){let n=t.attributes.position,s=t.index,o=t.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let p=u,g=u+d;p<g;p+=3)for(let v=0;v<3;v++){let f=s.getX(p+v),m=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,f),a.fromBufferAttribute(n,m),vp(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}}else{let n=t.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,c),vp(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}this.setAttribute("position",new qe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function vp(t,e,i){let r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var Ew=Object.freeze({__proto__:null,BoxGeometry:gt,CapsuleGeometry:cy,CircleGeometry:rs,ConeGeometry:li,CylinderGeometry:ut,DodecahedronGeometry:uy,EdgesGeometry:dy,ExtrudeGeometry:Yt,IcosahedronGeometry:Xy,LatheGeometry:Ic,OctahedronGeometry:ei,PlaneGeometry:jr,PolyhedronGeometry:as,RingGeometry:Tt,ShapeGeometry:Rr,SphereGeometry:hi,TetrahedronGeometry:qy,TorusGeometry:wt,TorusKnotGeometry:$y,TubeGeometry:Yy,WireframeGeometry:Zy});function ln(t){let e={};for(let i in t){e[i]={};for(let r in t[i]){let a=t[i][r];if(xp(a))a.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=a.clone();else if(Array.isArray(a))if(xp(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();e[i][r]=n}else e[i][r]=a.slice();else e[i][r]=a}}return e}function gi(t){let e={};for(let i=0;i<t.length;i++){let r=ln(t[i]);for(let a in r)e[a]=r[a]}return e}function xp(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Ky(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function af(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Jy={clone:ln,merge:gi},Qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ar=class extends Xr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qy,this.fragmentShader=e1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ln(t.uniforms),this.uniformsGroups=Ky(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new C().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new st().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},t1=class extends ar{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ve=class extends Xr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ma,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nf=class extends Xr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ma,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},i1=class extends Xr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},r1=class extends Xr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function so(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}var ns=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],a=e[i-1];i:{e:{let n;t:{r:if(!(t<r)){for(let s=i+2;;){if(r===void 0){if(t<a)break r;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=e[++i],t<r)break e}n=e.length;break t}if(!(t>=a)){let s=e[1];t<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=e[--i-1],t>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;t<e[s]?n=s:i=s+1}if(r=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r;for(let n=0;n!==r;++n)e[n]=i[a+n];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},a1=class extends ns{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ud,endingEnd:Ud}}intervalChanged_(t,e,i){let r=this.parameterPositions,a=t-2,n=t+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Bd:a=t,s=2*e-i;break;case Fd:a=r.length-2,s=e+r[a]-r[a+1];break;default:a=t,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Bd:n=t,o=2*i-e;break;case Fd:n=1,o=i+r[1]-r[0];break;default:n=t-1,o=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(r-e),g=p*p,v=g*p,f=-u*v+2*u*g-u*p,m=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,M=(-1-d)*v+(1.5+d)*g+.5*p,x=d*v-d*g;for(let y=0;y!==s;++y)a[y]=f*n[h+y]+m*n[l+y]+M*n[o+y]+x*n[c+y];return a}},n1=class extends ns{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,h=(i-e)/(r-e),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},s1=class extends ns{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},o1=class extends ns{interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let p=(i-e)/(r-e),g=1-p;for(let v=0;v!==s;++v)a[v]=n[l+v]*g+n[o+v]*p;return a}let u=s*2,d=t-1;for(let p=0;p!==s;++p){let g=n[l+p],v=n[o+p],f=d*u+p*2,m=c[f],M=c[f+1],x=t*u+p*2,y=h[x],w=h[x+1],S=(i-e)/(r-e),A,_,b,D,I;for(let B=0;B<8;B++){A=S*S,_=A*S,b=1-S,D=b*b,I=D*b;let q=I*e+3*D*S*m+3*b*A*y+_*r-i;if(Math.abs(q)<1e-10)break;let G=3*D*(m-e)+6*b*S*(y-m)+3*A*(r-y);if(Math.abs(G)<1e-10)break;S=S-q/G,S=Math.max(0,Math.min(1,S))}a[p]=I*g+3*D*S*M+3*b*A*w+_*v}return a}},sr=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=so(e,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:so(t.times,Array),values:so(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new s1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new n1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new a1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new o1(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case Ul:e=this.InterpolantFactoryMethodSmooth;break;case Od:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return Ul;case this.InterpolantFactoryMethodBezier:return Od}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<t;)++a;for(;n!==-1&&i[n]>e;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,a=i.length;a===0&&(ze("KeyframeTrack: Track is empty.",this),t=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){ze("KeyframeTrack: Time is not a valid number.",this,s,o),t=!1;break}if(n!==null&&n>o){ze("KeyframeTrack: Out of order keys.",this,s,o,n),t=!1;break}n=o}if(r!==void 0&&xx(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,s,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ul,a=t.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=t[s],h=t[s+1];if(l!==h&&(s!==1||l!==t[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let g=e[c+p];if(g!==e[u+p]||g!==e[d+p]){o=!0;break}}}if(o){if(s!==n){t[n]=t[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)e[u+d]=e[c+d]}++n}}if(a>0){t[n]=t[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)e[o+l]=e[s+l];++n}return n!==t.length?(this.times=t.slice(0,n),this.values=e.slice(0,n*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};sr.prototype.ValueTypeName="";sr.prototype.TimeBufferType=Float32Array;sr.prototype.ValueBufferType=Float32Array;sr.prototype.DefaultInterpolation=ac;var ss=class extends sr{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Mo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var l1=class extends sr{constructor(t,e,i,r){super(t,e,i,r)}};l1.prototype.ValueTypeName="color";var h1=class extends sr{constructor(t,e,i,r){super(t,e,i,r)}};h1.prototype.ValueTypeName="number";var c1=class extends ns{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-e)/(r-e),l=t*s;for(let h=l+s;l!==h;l+=4)Sr.slerpFlat(a,0,n,l-s,n,l,o);return a}},sf=class extends sr{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new c1(this.times,this.values,this.getValueSize(),t)}};sf.prototype.ValueTypeName="quaternion";sf.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends sr{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Mo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var u1=class extends sr{constructor(t,e,i,r){super(t,e,i,r)}};u1.prototype.ValueTypeName="vector";var d1=class{constructor(t,e,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},p1=new d1,m1=class{constructor(t){this.manager=t!==void 0?t:p1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};m1.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pc=class extends oi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},of=class extends Pc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new st,yp=new C,_p=new C,lf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nn,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(yp),_p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_p),e.updateMatrixWorld(),uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Jn||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oo=new C,lo=new Sr,Ki=new C,Lc=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(oo,lo,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zr=new C,Mp=new te,Ep=new te,Ei=class extends Lc{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qn*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zr.x,zr.y).multiplyScalar(-t/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-t/zr.z)}getViewSize(t,e){return this.getViewBounds(t,Mp,Ep),e.subVectors(Ep,Mp)}setViewOffset(t,e,i,r,a,n){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ja*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,e-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var f1=class extends lf{constructor(){super(new Ei(90,1,.5,500)),this.isPointLightShadow=!0}},hn=class extends Pc{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new f1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Dc=class extends Lc{constructor(t=-1,e=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-t,n=i+t,s=r+e,o=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},g1=class extends lf{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hf=class extends Pc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new g1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bw=new st,Sw=new st,Tw=new st;var Wa=-90,Xa=1,v1=class extends oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ei(Wa,Xa,t,e);r.layers=this.layers,this.add(r);let a=new Ei(Wa,Xa,t,e);a.layers=this.layers,this.add(a);let n=new Ei(Wa,Xa,t,e);n.layers=this.layers,this.add(n);let s=new Ei(Wa,Xa,t,e);s.layers=this.layers,this.add(s);let o=new Ei(Wa,Xa,t,e);o.layers=this.layers,this.add(o);let l=new Ei(Wa,Xa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,a,n,s,o]=e;for(let l of e)this.remove(l);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Jn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(i,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(c,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},x1=class extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},cf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=y1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function y1(){this._document.hidden===!1&&this.reset()}var ww=new C,Rw=new Sr,Aw=new C,Cw=new C,Iw=new C;var Pw=new C,Lw=new Sr,Dw=new C,Nw=new C;var Nc="\\[\\]\\.:\\/",_1=new RegExp("["+Nc+"]","g"),Hc="[^"+Nc+"]",M1="[^"+Nc.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",Hc),b1=/(WCOD+)?/.source.replace("WCOD",M1),S1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),T1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),w1=new RegExp("^"+E1+b1+S1+T1+"$"),R1=["material","materials","bones","map"],A1=class{constructor(t,e,i){let r=i||Gt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Gt=class $a{constructor(e,i,r){this.path=i,this.parsedPath=r||$a.parseTrackName(i),this.node=$a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,r){return e&&e.isAnimationObjectGroup?new $a.Composite(e,i,r):new $a(e,i,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(e){let i=w1.exec(e);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);R1.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(i);if(r!==void 0)return r}if(e.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)e[i++]=r[a]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(e||(e=$a.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(h!==void 0){if(e[h]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let s=e[a];if(s===void 0){let h=i.nodeName;ze("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=A1;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hw=new Float32Array(1);var Ow=new st;var Uw=class uf{static{uf.prototype.isMatrix2=!0}constructor(e,i,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,a){let n=this.elements;return n[0]=e,n[2]=i,n[1]=r,n[3]=a,this}},Bw=new te;var Fw=new C,kw=new C,zw=new C,Gw=new C,Vw=new C,Ww=new C,Xw=new C;var jw=new C;var qw=new C,$w=new st,Yw=new st;var Zw=new C,Kw=new Ze,Jw=new Ze;var Qw=new C,e2=new C,t2=new C;var i2=new C,r2=new Lc;var a2=new Tr;var n2=new C;function bp(t,e,i,r){let a=C1(r);switch(i){case rm:return t*e;case xc:return t*e/a.components*a.byteLength;case yc:return t*e/a.components*a.byteLength;case pa:return t*e*2/a.components*a.byteLength;case _c:return t*e*2/a.components*a.byteLength;case am:return t*e*3/a.components*a.byteLength;case ji:return t*e*4/a.components*a.byteLength;case Mc:return t*e*4/a.components*a.byteLength;case uo:case po:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case mo:case fo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ch:case Ph:return Math.max(t,16)*Math.max(e,8)/4;case Ah:case Ih:return Math.max(t,8)*Math.max(e,8)/2;case Lh:case Dh:case Hh:case Oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Nh:case yo:case Uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case zh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case jh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case $h:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Jh:case Qh:case ec:return Math.ceil(t/4)*Math.ceil(e/4)*16;case tc:case ic:return Math.ceil(t/4)*Math.ceil(e/4)*8;case _o:case rc:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function C1(t){switch(t){case Pi:case Qp:return{byteLength:1,components:1};case Zn:case em:case Er:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case rr:case fc:case Xi:return{byteLength:4,components:1};case tm:case im:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function df(){let t=null,e=!1,i=null,r=null;function a(n,s){i(n,s),r=t.requestAnimationFrame(a)}return{start:function(){e!==!0&&i!==null&&t!==null&&(r=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(n){i=n},setContext:function(n){t=n}}}function I1(t){let e=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=t.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=t.SHORT;else if(h instanceof Uint32Array)p=t.UNSIGNED_INT;else if(h instanceof Int32Array)p=t.INT;else if(h instanceof Int8Array)p=t.BYTE;else if(h instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(t.bindBuffer(h,o),u.length===0)t.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];t.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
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
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W1=`#ifdef USE_IRIDESCENCE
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
#endif`,X1=`#ifdef USE_BUMPMAP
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,t_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",l_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x_=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,__=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,b_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,C_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,I_=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,N_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z_=`#if defined( USE_POINTS_UV )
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
#endif`,G_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q_=`#ifdef USE_MORPHTARGETS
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
#endif`,$_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eM=`#ifdef USE_NORMALMAP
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
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,oM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,gM=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,vM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xM=`#ifdef USE_SKINNING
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
#endif`,yM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_M=`#ifdef USE_SKINNING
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
#endif`,MM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TM=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LM=`uniform sampler2D t2D;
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`#include <common>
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
}`,BM=`#if DEPTH_PACKING == 3200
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
}`,FM=`#define DISTANCE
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
}`,kM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`uniform float scale;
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,jM=`uniform vec3 diffuse;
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
}`,qM=`#define LAMBERT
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
}`,$M=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,YM=`#define MATCAP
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
}`,ZM=`#define MATCAP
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
}`,KM=`#define NORMAL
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
}`,JM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QM=`#define PHONG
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
}`,eE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,tE=`#define STANDARD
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
}`,iE=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,rE=`#define TOON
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
}`,aE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,nE=`uniform float size;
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
}`,sE=`uniform vec3 diffuse;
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
}`,oE=`#include <common>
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
}`,lE=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,hE=`uniform float rotation;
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
}`,cE=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:P1,alphahash_pars_fragment:L1,alphamap_fragment:D1,alphamap_pars_fragment:N1,alphatest_fragment:H1,alphatest_pars_fragment:O1,aomap_fragment:U1,aomap_pars_fragment:B1,batching_pars_vertex:F1,batching_vertex:k1,begin_vertex:z1,beginnormal_vertex:G1,bsdfs:V1,iridescence_fragment:W1,bumpmap_pars_fragment:X1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:Y1,color_fragment:Z1,color_pars_fragment:K1,color_pars_vertex:J1,color_vertex:Q1,common:e_,cube_uv_reflection_fragment:t_,defaultnormal_vertex:i_,displacementmap_pars_vertex:r_,displacementmap_vertex:a_,emissivemap_fragment:n_,emissivemap_pars_fragment:s_,colorspace_fragment:o_,colorspace_pars_fragment:l_,envmap_fragment:h_,envmap_common_pars_fragment:c_,envmap_pars_fragment:u_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:b_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:f_,fog_fragment:g_,fog_pars_fragment:v_,gradientmap_pars_fragment:x_,lightmap_pars_fragment:y_,lights_lambert_fragment:__,lights_lambert_pars_fragment:M_,lights_pars_begin:E_,lights_toon_fragment:S_,lights_toon_pars_fragment:T_,lights_phong_fragment:w_,lights_phong_pars_fragment:R_,lights_physical_fragment:A_,lights_physical_pars_fragment:C_,lights_fragment_begin:I_,lights_fragment_maps:P_,lights_fragment_end:L_,lightprobes_pars_fragment:D_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:H_,logdepthbuf_pars_vertex:O_,logdepthbuf_vertex:U_,map_fragment:B_,map_pars_fragment:F_,map_particle_fragment:k_,map_particle_pars_fragment:z_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:V_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:j_,morphtarget_pars_vertex:q_,morphtarget_vertex:$_,normal_fragment_begin:Y_,normal_fragment_maps:Z_,normal_pars_fragment:K_,normal_pars_vertex:J_,normal_vertex:Q_,normalmap_pars_fragment:eM,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:iM,clearcoat_pars_fragment:rM,iridescence_pars_fragment:aM,opaque_fragment:nM,packing:sM,premultiplied_alpha_fragment:oM,project_vertex:lM,dithering_fragment:hM,dithering_pars_fragment:cM,roughnessmap_fragment:uM,roughnessmap_pars_fragment:dM,shadowmap_pars_fragment:pM,shadowmap_pars_vertex:mM,shadowmap_vertex:fM,shadowmask_pars_fragment:gM,skinbase_vertex:vM,skinning_pars_vertex:xM,skinning_vertex:yM,skinnormal_vertex:_M,specularmap_fragment:MM,specularmap_pars_fragment:EM,tonemapping_fragment:bM,tonemapping_pars_fragment:SM,transmission_fragment:TM,transmission_pars_fragment:wM,uv_pars_fragment:RM,uv_pars_vertex:AM,uv_vertex:CM,worldpos_vertex:IM,background_vert:PM,background_frag:LM,backgroundCube_vert:DM,backgroundCube_frag:NM,cube_vert:HM,cube_frag:OM,depth_vert:UM,depth_frag:BM,distance_vert:FM,distance_frag:kM,equirect_vert:zM,equirect_frag:GM,linedashed_vert:VM,linedashed_frag:WM,meshbasic_vert:XM,meshbasic_frag:jM,meshlambert_vert:qM,meshlambert_frag:$M,meshmatcap_vert:YM,meshmatcap_frag:ZM,meshnormal_vert:KM,meshnormal_frag:JM,meshphong_vert:QM,meshphong_frag:eE,meshphysical_vert:tE,meshphysical_frag:iE,meshtoon_vert:rE,meshtoon_frag:aE,points_vert:nE,points_frag:sE,shadow_vert:oE,shadow_frag:lE,sprite_vert:hE,sprite_frag:cE},fe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Qi={basic:{uniforms:gi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:gi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:gi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:gi([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:gi([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:gi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:gi([fe.points,fe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:gi([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:gi([fe.common,fe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:gi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:gi([fe.sprite,fe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:gi([fe.common,fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:gi([fe.lights,fe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Qi.physical={uniforms:gi([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ho={r:0,b:0,g:0},uE=new st,pf=new et;pf.set(-1,0,0,0,1,0,0,0,1);function dE(t,e,i,r,a,n){let s=new Ze(0),o=a===!0?0:1,l,h,c=null,u=0,d=null;function p(M){let x=M.isScene===!0?M.background:null;if(x&&x.isTexture){let y=M.backgroundBlurriness>0;x=e.get(x,y)}return x}function g(M){let x=!1,y=p(M);y===null?f(s,o):y&&y.isColor&&(f(y,1),x=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(M,x){let y=p(x);y&&(y.isCubeTexture||y.mapping===Io)?(h===void 0&&(h=new P(new gt(1,1,1),new ar({name:"BackgroundCubeMaterial",uniforms:ln(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uE.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(pf),h.material.toneMapped=ct.getTransfer(y.colorSpace)!==xt,(c!==y||u!==y.version||d!==t.toneMapping)&&(h.material.needsUpdate=!0,c=y,u=y.version,d=t.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new P(new jr(2,2),new ar({name:"BackgroundMaterial",uniforms:ln(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=y,u=y.version,d=t.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,x){M.getRGB(ho,af(t)),i.buffers.color.setClear(ho.r,ho.g,ho.b,x,n)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,x=1){s.set(M),o=x,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(s,o)},render:g,addToRenderList:v,dispose:m}}function pE(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(I,B,q,G,W){let $=!1,z=u(I,G,q,B);n!==z&&(n=z,h(n.object)),$=p(I,G,q,W),$&&g(I,G,q,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,y(I,B,q,G),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function h(I){return t.bindVertexArray(I)}function c(I){return t.deleteVertexArray(I)}function u(I,B,q,G){let W=G.wireframe===!0,$=r[B.id];$===void 0&&($={},r[B.id]=$);let z=I.isInstancedMesh===!0?I.id:0,ee=$[z];ee===void 0&&(ee={},$[z]=ee);let Q=ee[q.id];Q===void 0&&(Q={},ee[q.id]=Q);let ie=Q[W];return ie===void 0&&(ie=d(l()),Q[W]=ie),ie}function d(I){let B=[],q=[],G=[];for(let W=0;W<i;W++)B[W]=0,q[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:G,object:I,attributes:{},index:null}}function p(I,B,q,G){let W=n.attributes,$=B.attributes,z=0,ee=q.getAttributes();for(let Q in ee)if(ee[Q].location>=0){let ie=W[Q],pe=$[Q];if(pe===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;z++}return n.attributesNum!==z||n.index!==G}function g(I,B,q,G){let W={},$=B.attributes,z=0,ee=q.getAttributes();for(let Q in ee)if(ee[Q].location>=0){let ie=$[Q];ie===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));let pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),W[Q]=pe,z++}n.attributes=W,n.attributesNum=z,n.index=G}function v(){let I=n.newAttributes;for(let B=0,q=I.length;B<q;B++)I[B]=0}function f(I){m(I,0)}function m(I,B){let q=n.newAttributes,G=n.enabledAttributes,W=n.attributeDivisors;q[I]=1,G[I]===0&&(t.enableVertexAttribArray(I),G[I]=1),W[I]!==B&&(t.vertexAttribDivisor(I,B),W[I]=B)}function M(){let I=n.newAttributes,B=n.enabledAttributes;for(let q=0,G=B.length;q<G;q++)B[q]!==I[q]&&(t.disableVertexAttribArray(q),B[q]=0)}function x(I,B,q,G,W,$,z){z===!0?t.vertexAttribIPointer(I,B,q,W,$):t.vertexAttribPointer(I,B,q,G,W,$)}function y(I,B,q,G){v();let W=G.attributes,$=q.getAttributes(),z=B.defaultAttributeValues;for(let ee in $){let Q=$[ee];if(Q.location>=0){let ie=W[ee];if(ie===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),ie!==void 0){let pe=ie.normalized,Ee=ie.itemSize,dt=e.get(ie);if(dt===void 0)continue;let ft=dt.buffer,Y=dt.type,le=dt.bytesPerElement,Me=Y===t.INT||Y===t.UNSIGNED_INT||ie.gpuType===fc;if(ie.isInterleavedBufferAttribute){let se=ie.data,Ae=se.stride,De=ie.offset;if(se.isInstancedInterleavedBuffer){for(let Ne=0;Ne<Q.locationSize;Ne++)m(Q.location+Ne,se.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ne=0;Ne<Q.locationSize;Ne++)f(Q.location+Ne);t.bindBuffer(t.ARRAY_BUFFER,ft);for(let Ne=0;Ne<Q.locationSize;Ne++)x(Q.location+Ne,Ee/Q.locationSize,Y,pe,Ae*le,(De+Ee/Q.locationSize*Ne)*le,Me)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<Q.locationSize;se++)m(Q.location+se,ie.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<Q.locationSize;se++)f(Q.location+se);t.bindBuffer(t.ARRAY_BUFFER,ft);for(let se=0;se<Q.locationSize;se++)x(Q.location+se,Ee/Q.locationSize,Y,pe,Ee*le,Ee/Q.locationSize*se*le,Me)}}else if(z!==void 0){let pe=z[ee];if(pe!==void 0)switch(pe.length){case 2:t.vertexAttrib2fv(Q.location,pe);break;case 3:t.vertexAttrib3fv(Q.location,pe);break;case 4:t.vertexAttrib4fv(Q.location,pe);break;default:t.vertexAttrib1fv(Q.location,pe)}}}}M()}function w(){b();for(let I in r){let B=r[I];for(let q in B){let G=B[q];for(let W in G){let $=G[W];for(let z in $)c($[z].object),delete $[z];delete G[W]}}delete r[I]}}function S(I){if(r[I.id]===void 0)return;let B=r[I.id];for(let q in B){let G=B[q];for(let W in G){let $=G[W];for(let z in $)c($[z].object),delete $[z];delete G[W]}}delete r[I.id]}function A(I){for(let B in r){let q=r[B];for(let G in q){let W=q[G];if(W[I.id]===void 0)continue;let $=W[I.id];for(let z in $)c($[z].object),delete $[z];delete W[I.id]}}}function _(I){for(let B in r){let q=r[B],G=I.isInstancedMesh===!0?I.id:0,W=q[G];if(W!==void 0){for(let $ in W){let z=W[$];for(let ee in z)c(z[ee].object),delete z[ee];delete W[$]}delete q[G],Object.keys(q).length===0&&delete r[B]}}}function b(){D(),s=!0,n!==a&&(n=a,h(n.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:b,resetDefaultState:D,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function mE(t,e,i){let r;function a(l){r=l}function n(l,h){t.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(t.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];i.update(u,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function fE(t,e,i,r){let a;function n(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(A){return!(A!==ji&&r.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let _=A===Er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pi&&r.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xi&&!_)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(ke("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,maxSamples:w,samples:S}}function gE(t){let e=this,i=null,r=0,a=!1,n=!1,s=new na,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=t.get(u);if(!a||g===null||g.length===0||n&&!f)n?c(null):h();else{let M=n?0:r,x=M*4,y=m.clippingState||null;l.value=y,y=c(g,d,x,p);for(let w=0;w!==x;++w)y[w]=i[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function c(u,d,p,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let x=0,y=p;x!==v;++x,y+=4)s.copy(u[x]).applyMatrix4(M,o),s.normal.toArray(f,y),f[y+3]=s.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var Vr=4,Sp=[.125,.215,.35,.446,.526,.582],la=20,vE=256,Gn=new Dc,Tp=new Ze,dh=null,ph=0,mh=0,fh=!1,xE=new C,Ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,a={}){let{size:n=256,position:s=xE}=a;dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,r,o,s),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(dh,ph,mh),this._renderer.xr.enabled=fh,t.scissorTest=!1,ja(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===da||t.mapping===tn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Er,format:ji,colorSpace:bo,depthBuffer:!1},r=wp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wp(t,e,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=yE(a)),this._blurMaterial=ME(a,t,e),this._ggxMaterial=_E(a,t,e)}return r}_compileMaterial(t){let e=new P(new bt,t);this._renderer.compile(e,Gn)}_sceneToCubeUV(t,e,i,r,a){let n=new Ei(90,1,e,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(Tp),l.toneMapping=er,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new P(new gt,new Xe({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let u=this._backgroundBox,d=u.material,p=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,p=!0):(d.color.copy(Tp),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):f===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let m=this._cubeSize;ja(r,f*m,v>2?m:0,m,m),l.setRenderTarget(r),p&&l.render(u,n),l.render(t,n)}l.toneMapping=c,l.autoClear=h,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===da||t.mapping===tn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let s=a.uniforms;s.envMap.value=t;let o=this._cubeSize;ja(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(n,Gn)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[i];s.material=n;let o=n.uniforms,l=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),c=Math.sqrt(l*l-h*h),u=0+l*1.25,d=c*u,{_lodMax:p}=this,g=this._sizeLods[i],v=3*g*(i>p-Vr?i-p+Vr:0),f=4*(this._cubeSize-g);o.envMap.value=t.texture,o.roughness.value=d,o.mipInt.value=p-e,ja(a,v,f,3*g,2*g),r.setRenderTarget(a),r.render(s,Gn),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=p-i,ja(t,v,f,3*g,2*g),r.setRenderTarget(t),r.render(s,Gn)}_blur(t,e,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(t,n,e,i,r,"latitudinal",a),this._halfBlur(n,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&ze("blur direction must be either latitudinal or longitudinal!");let h=3,c=this._lodMeshes[r];c.material=l;let u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*la-1),g=a/p,v=isFinite(a)?1+Math.floor(h*g):la;v>la&&ke(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${la}`);let f=[],m=0;for(let S=0;S<la;++S){let A=S/g,_=Math.exp(-A*A/2);f.push(_),S===0?m+=_:S<v&&(m+=2*_)}for(let S=0;S<f.length;S++)f[S]=f[S]/m;u.envMap.value=t.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-i;let x=this._sizeLods[r],y=3*x*(r>M-Vr?r-M+Vr:0),w=4*(this._cubeSize-x);ja(e,y,w,3*x,2*x),o.setRenderTarget(e),o.render(c,Gn)}};function yE(t){let e=[],i=[],r=[],a=t,n=t-Vr+1+Sp.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);e.push(o);let l=1/o;s>t-Vr?l=Sp[s-t+Vr-1]:s===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,v=3,f=2,m=1,M=new Float32Array(v*g*p),x=new Float32Array(f*g*p),y=new Float32Array(m*g*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,_=S>2?0:-1,b=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];M.set(b,v*g*S),x.set(d,f*g*S);let D=[S,S,S,S,S,S];y.set(D,m*g*S)}let w=new bt;w.setAttribute("position",new si(M,v)),w.setAttribute("uv",new si(x,f)),w.setAttribute("faceIndex",new si(y,m)),r.push(new P(w,null)),a>Vr&&a--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function wp(t,e,i){let r=new ir(t,e,i);return r.texture.mapping=Io,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ja(t,e,i,r,a){t.viewport.set(e,i,r,a),t.scissor.set(e,i,r,a)}function _E(t,e,i){return new ar({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:No(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function ME(t,e,i){let r=new Float32Array(la),a=new C(0,1,0);return new ar({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:No(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Rp(){return new ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Ap(){return new ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function No(){return`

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
	`}var mf=class extends ir{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new wm(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gt(5,5,5),a=new ar({name:"CubemapFromEquirect",uniforms:ln(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:_r});a.uniforms.tEquirect.value=e;let n=new P(r,a),s=e.minFilter;return e.minFilter===ha&&(e.minFilter=di),new v1(1,10,this).update(t,n),e.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let a=t.getRenderTarget();for(let n=0;n<6;n++)t.setRenderTarget(this,n),t.clear(e,i,r);t.setRenderTarget(a)}};function EE(t){let e=new WeakMap,i=new WeakMap,r=null;function a(d,p=!1){return d==null?null:p?s(d):n(d)}function n(d){if(d&&d.isTexture){let p=d.mapping;if(p===Nl||p===Hl)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new mf(g.height);return v.fromEquirectangularTexture(t,d),e.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture){let p=d.mapping,g=p===Nl||p===Hl,v=p===da||p===tn;if(g||v){let f=i.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return r===null&&(r=new Ao(t)),f=g?r.fromEquirectangular(d,f):r.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),f.texture;if(f!==void 0)return f.texture;{let M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(r===null&&(r=new Ao(t)),f=g?r.fromEquirectangular(d):r.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),d.addEventListener("dispose",c),f.texture):null}}}return d}function o(d,p){return p===Nl?d.mapping=da:p===Hl&&(d.mapping=tn),d}function l(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function u(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:u}}function bE(t){let e={};function i(r){if(e[r]!==void 0)return e[r];let a=t.getExtension(r);return e[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Ka("WebGLRenderer: "+r+" extension not supported."),a}}}function SE(t,e,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(e.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(g===void 0)return;if(p!==null){let M=p.array;v=p.version;for(let x=0,y=M.length;x<y;x+=3){let w=M[x+0],S=M[x+1],A=M[x+2];d.push(w,S,S,A,A,w)}}else{let M=g.array;v=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){let w=x+0,S=x+1,A=x+2;d.push(w,S,S,A,A,w)}}let f=new(g.count>=65535?vm:gm)(d,1);f.version=v;let m=n.get(u);m&&e.remove(m),n.set(u,f)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function TE(t,e,i){let r;function a(u){r=u}let n,s;function o(u){n=u.type,s=u.bytesPerElement}function l(u,d){t.drawElements(r,d,n,u*s),i.update(d,r,1)}function h(u,d,p){p!==0&&(t.drawElementsInstanced(r,d,n,u*s,p),i.update(d,r,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,n,u,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function wE(t){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case t.TRIANGLES:i.triangles+=o*(n/3);break;case t.LINES:i.lines+=o*(n/2);break;case t.LINE_STRIP:i.lines+=o*(n-1);break;case t.LINE_LOOP:i.lines+=o*n;break;case t.POINTS:i.points+=o*n;break;default:ze("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:a,update:r}}function RE(t,e,i){let r=new WeakMap,a=new Nt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){_.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;g===!0&&(y=1),v===!0&&(y=2),f===!0&&(y=3);let w=o.attributes.position.count*y,S=1;w>e.maxTextureSize&&(S=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*S*4*u),_=new cm(A,w,S,u);_.type=Xi,_.needsUpdate=!0;let b=y*4;for(let D=0;D<u;D++){let I=m[D],B=M[D],q=x[D],G=w*S*4*D;for(let W=0;W<I.count;W++){let $=W*b;g===!0&&(a.fromBufferAttribute(I,W),A[G+$+0]=a.x,A[G+$+1]=a.y,A[G+$+2]=a.z,A[G+$+3]=0),v===!0&&(a.fromBufferAttribute(B,W),A[G+$+4]=a.x,A[G+$+5]=a.y,A[G+$+6]=a.z,A[G+$+7]=0),f===!0&&(a.fromBufferAttribute(q,W),A[G+$+8]=a.x,A[G+$+9]=a.y,A[G+$+10]=a.z,A[G+$+11]=q.itemSize===4?a.w:1)}}d={count:u,texture:_,size:new te(w,S)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:n}}function AE(t,e,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,u=h.geometry,d=e.get(h,u);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,t.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,t.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return d}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}var CE={[jp]:"LINEAR_TONE_MAPPING",[qp]:"REINHARD_TONE_MAPPING",[$p]:"CINEON_TONE_MAPPING",[Co]:"ACES_FILMIC_TONE_MAPPING",[Zp]:"AGX_TONE_MAPPING",[Kp]:"NEUTRAL_TONE_MAPPING",[Yp]:"CUSTOM_TONE_MAPPING"};function IE(t,e,i,r,a,n){let s=new ir(e,i,{type:t,depthBuffer:a,stencilBuffer:n,samples:r?4:0,depthTexture:a?new sn(e,i):void 0}),o=new ir(e,i,{type:Er,depthBuffer:!1,stencilBuffer:!1}),l=new bt;l.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new qe([0,2,0,0,2,0],2));let h=new t1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new P(l,h),u=new Dc(-1,1,1,-1,0,1),d=null,p=null,g=!1,v,f=null,m=[],M=!1;this.setSize=function(x,y){s.setSize(x,y),o.setSize(x,y);for(let w=0;w<m.length;w++){let S=m[w];S.setSize&&S.setSize(x,y)}},this.setEffects=function(x){m=x,M=m.length>0&&m[0].isRenderPass===!0;let y=s.width,w=s.height;for(let S=0;S<m.length;S++){let A=m[S];A.setSize&&A.setSize(y,w)}},this.begin=function(x,y){if(g||x.toneMapping===er&&m.length===0)return!1;if(f=y,y!==null){let w=y.width,S=y.height;(s.width!==w||s.height!==S)&&this.setSize(w,S)}return M===!1&&x.setRenderTarget(s),v=x.toneMapping,x.toneMapping=er,!0},this.hasRenderPass=function(){return M},this.end=function(x,y){x.toneMapping=v,g=!0;let w=s,S=o;for(let A=0;A<m.length;A++){let _=m[A];if(_.enabled!==!1&&(_.render(x,S,w,y),_.needsSwap!==!1)){let b=w;w=S,S=b}}if(d!==x.outputColorSpace||p!==x.toneMapping){d=x.outputColorSpace,p=x.toneMapping,h.defines={},ct.getTransfer(d)===xt&&(h.defines.SRGB_TRANSFER="");let A=CE[p];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,x.setRenderTarget(f),x.render(c,u),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),l.dispose(),h.dispose()}}var ff=new Oi,dc=new sn(1,1),gf=new cm,vf=new Vx,xf=new wm,Cp=[],Ip=[],Pp=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);function cn(t,e,i){let r=t[0];if(r<=0||r>0)return t;let a=e*i,n=Cp[a];if(n===void 0&&(n=new Float32Array(a),Cp[a]=n),e!==0){r.toArray(n,0);for(let s=1,o=0;s!==e;++s)o+=i,t[s].toArray(n,o)}return n}function Jt(t,e){if(t.length!==e.length)return!1;for(let i=0,r=t.length;i<r;i++)if(t[i]!==e[i])return!1;return!0}function Qt(t,e){for(let i=0,r=e.length;i<r;i++)t[i]=e[i]}function Ho(t,e){let i=Ip[e];i===void 0&&(i=new Int32Array(e),Ip[e]=i);for(let r=0;r!==e;++r)i[r]=t.allocateTextureUnit();return i}function PE(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function LE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Jt(i,e))return;t.uniform2fv(this.addr,e),Qt(i,e)}}function DE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Jt(i,e))return;t.uniform3fv(this.addr,e),Qt(i,e)}}function NE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Jt(i,e))return;t.uniform4fv(this.addr,e),Qt(i,e)}}function HE(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(Jt(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(i,e)}else{if(Jt(i,r))return;Dp.set(r),t.uniformMatrix2fv(this.addr,!1,Dp),Qt(i,r)}}function OE(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(Jt(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(i,e)}else{if(Jt(i,r))return;Lp.set(r),t.uniformMatrix3fv(this.addr,!1,Lp),Qt(i,r)}}function UE(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(Jt(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(i,e)}else{if(Jt(i,r))return;Pp.set(r),t.uniformMatrix4fv(this.addr,!1,Pp),Qt(i,r)}}function BE(t,e){let i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function FE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Jt(i,e))return;t.uniform2iv(this.addr,e),Qt(i,e)}}function kE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Jt(i,e))return;t.uniform3iv(this.addr,e),Qt(i,e)}}function zE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Jt(i,e))return;t.uniform4iv(this.addr,e),Qt(i,e)}}function GE(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function VE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Jt(i,e))return;t.uniform2uiv(this.addr,e),Qt(i,e)}}function WE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Jt(i,e))return;t.uniform3uiv(this.addr,e),Qt(i,e)}}function XE(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Jt(i,e))return;t.uniform4uiv(this.addr,e),Qt(i,e)}}function jE(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a);let n;this.type===t.SAMPLER_2D_SHADOW?(dc.compareFunction=i.isReversedDepthBuffer()?bc:Ec,n=dc):n=ff,i.setTexture2D(e||n,a)}function qE(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(e||vf,a)}function $E(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(e||xf,a)}function YE(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(e||gf,a)}function ZE(t){switch(t){case 5126:return PE;case 35664:return LE;case 35665:return DE;case 35666:return NE;case 35674:return HE;case 35675:return OE;case 35676:return UE;case 5124:case 35670:return BE;case 35667:case 35671:return FE;case 35668:case 35672:return kE;case 35669:case 35673:return zE;case 5125:return GE;case 36294:return VE;case 36295:return WE;case 36296:return XE;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return qE;case 35680:case 36300:case 36308:case 36293:return $E;case 36289:case 36303:case 36311:case 36292:return YE}}function KE(t,e){t.uniform1fv(this.addr,e)}function JE(t,e){let i=cn(e,this.size,2);t.uniform2fv(this.addr,i)}function QE(t,e){let i=cn(e,this.size,3);t.uniform3fv(this.addr,i)}function eb(t,e){let i=cn(e,this.size,4);t.uniform4fv(this.addr,i)}function tb(t,e){let i=cn(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function ib(t,e){let i=cn(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function rb(t,e){let i=cn(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function ab(t,e){t.uniform1iv(this.addr,e)}function nb(t,e){t.uniform2iv(this.addr,e)}function sb(t,e){t.uniform3iv(this.addr,e)}function ob(t,e){t.uniform4iv(this.addr,e)}function lb(t,e){t.uniform1uiv(this.addr,e)}function hb(t,e){t.uniform2uiv(this.addr,e)}function cb(t,e){t.uniform3uiv(this.addr,e)}function ub(t,e){t.uniform4uiv(this.addr,e)}function db(t,e,i){let r=this.cache,a=e.length,n=Ho(i,a);Jt(r,n)||(t.uniform1iv(this.addr,n),Qt(r,n));let s;this.type===t.SAMPLER_2D_SHADOW?s=dc:s=ff;for(let o=0;o!==a;++o)i.setTexture2D(e[o]||s,n[o])}function pb(t,e,i){let r=this.cache,a=e.length,n=Ho(i,a);Jt(r,n)||(t.uniform1iv(this.addr,n),Qt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(e[s]||vf,n[s])}function mb(t,e,i){let r=this.cache,a=e.length,n=Ho(i,a);Jt(r,n)||(t.uniform1iv(this.addr,n),Qt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(e[s]||xf,n[s])}function fb(t,e,i){let r=this.cache,a=e.length,n=Ho(i,a);Jt(r,n)||(t.uniform1iv(this.addr,n),Qt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(e[s]||gf,n[s])}function gb(t){switch(t){case 5126:return KE;case 35664:return JE;case 35665:return QE;case 35666:return eb;case 35674:return tb;case 35675:return ib;case 35676:return rb;case 5124:case 35670:return ab;case 35667:case 35671:return nb;case 35668:case 35672:return sb;case 35669:case 35673:return ob;case 5125:return lb;case 36294:return hb;case 36295:return cb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return fb}}var vb=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ZE(e.type)}},xb=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gb(e.type)}},yb=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(t,e[s.id],i)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Np(t,e){t.seq.push(e),t.map[e.id]=e}function _b(t,e,i){let r=t.name,a=r.length;for(gh.lastIndex=0;;){let n=gh.exec(r),s=gh.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Np(i,h===void 0?new vb(o,t,e):new xb(o,t,e));break}else{let c=i.map[o];c===void 0&&(c=new yb(o),Np(i,c)),i=c}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);_b(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===t.SAMPLER_2D_SHADOW||n.type===t.SAMPLER_CUBE_SHADOW||n.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,i,r){let a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,n=e.length;a!==n;++a){let s=e[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(t,o.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,a=t.length;r!==a;++r){let n=t[r];n.id in e&&i.push(n)}return i}};function Hp(t,e,i){let r=t.createShader(e);return t.shaderSource(r,i),t.compileShader(r),r}var Mb=37297,Eb=0;function bb(t,e){let i=t.split(`
`),r=[],a=Math.max(e-6,0),n=Math.min(e+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===e?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Op=new et;function Sb(t){ct._getMatrix(Op,ct.workingColorSpace,t);let e=`mat3( ${Op.elements.map(i=>i.toFixed(4))} )`;switch(ct.getTransfer(t)){case So:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Up(t,e,i){let r=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+bb(t.getShaderSource(e),s)}else return a}function Tb(t,e){let i=Sb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var wb={[jp]:"Linear",[qp]:"Reinhard",[$p]:"Cineon",[Co]:"ACESFilmic",[Zp]:"AgX",[Kp]:"Neutral",[Yp]:"Custom"};function Rb(t,e){let i=wb[e];return i===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var co=new C;function Ab(){ct.getLuminanceCoefficients(co);let t=co.x.toFixed(4),e=co.y.toFixed(4),i=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jn).join(`
`)}function Ib(t){let e=[];for(let i in t){let r=t[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function Pb(t,e){let i={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=t.getActiveAttrib(e,a),s=n.name,o=1;n.type===t.FLOAT_MAT2&&(o=2),n.type===t.FLOAT_MAT3&&(o=3),n.type===t.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:t.getAttribLocation(e,s),locationSize:o}}return i}function jn(t){return t!==""}function Bp(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fp(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(t){return t.replace(Lb,Nb)}var Db=new Map;function Nb(t,e){let i=it[e];if(i===void 0){let r=Db.get(e);if(r!==void 0)i=it[r],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return pc(i)}var Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(t){return t.replace(Hb,Ob)}function Ob(t,e,i,r){let a="";for(let n=parseInt(e);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function zp(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ub={[Ya]:"SHADOWMAP_TYPE_PCF",[Wn]:"SHADOWMAP_TYPE_VSM"};function Bb(t){return Ub[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fb={[da]:"ENVMAP_TYPE_CUBE",[tn]:"ENVMAP_TYPE_CUBE",[Io]:"ENVMAP_TYPE_CUBE_UV"};function kb(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":Fb[t.envMapMode]||"ENVMAP_TYPE_CUBE"}var zb={[tn]:"ENVMAP_MODE_REFRACTION"};function Gb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vb={[mc]:"ENVMAP_BLENDING_MULTIPLY",[sx]:"ENVMAP_BLENDING_MIX",[ox]:"ENVMAP_BLENDING_ADD"};function Wb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Vb[t.combine]||"ENVMAP_BLENDING_NONE"}function Xb(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function jb(t,e,i,r){let a=t.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Bb(i),h=kb(i),c=Gb(i),u=Wb(i),d=Xb(i),p=Cb(i),g=Ib(n),v=a.createProgram(),f,m,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(jn).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(jn).join(`
`),m.length>0&&(m+=`
`)):(f=[zp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jn).join(`
`),m=[zp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==er?"#define TONE_MAPPING":"",i.toneMapping!==er?it.tonemapping_pars_fragment:"",i.toneMapping!==er?Rb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Tb("linearToOutputTexel",i.outputColorSpace),Ab(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(jn).join(`
`)),s=pc(s),s=Bp(s,i),s=Fp(s,i),o=pc(o),o=Bp(o,i),o=Fp(o,i),s=kp(s),o=kp(o),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",i.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=M+f+s,y=M+m+o,w=Hp(a,a.VERTEX_SHADER,x),S=Hp(a,a.FRAGMENT_SHADER,y);a.attachShader(v,w),a.attachShader(v,S),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function A(I){if(t.debug.checkShaderErrors){let B=a.getProgramInfoLog(v)||"",q=a.getShaderInfoLog(w)||"",G=a.getShaderInfoLog(S)||"",W=B.trim(),$=q.trim(),z=G.trim(),ee=!0,Q=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(ee=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,v,w,S);else{let ie=Up(a,w,"vertex"),pe=Up(a,S,"fragment");ze("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+ie+`
`+pe)}else W!==""?ke("WebGLProgram: Program Info Log:",W):($===""||z==="")&&(Q=!1);Q&&(I.diagnostics={runnable:ee,programLog:W,vertexShader:{log:$,prefix:f},fragmentShader:{log:z,prefix:m}})}a.deleteShader(w),a.deleteShader(S),_=new xo(a,v),b=Pb(a,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(v,Mb)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Eb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var qb=0,$b=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yb(t),e.set(t,i)),i}},Yb=class{constructor(t){this.id=qb++,this.code=t,this.usedTimes=0}};function Zb(t){return t===pa||t===yo||t===_o}function Kb(t,e,i,r,a,n){let s=new dm,o=new $b,l=new Set,h=[],c=new Map,u=r.logarithmicDepthBuffer,d=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,b,D,I,B,q){let G=I.fog,W=B.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ee=e.get(_.envMap||$,z),Q=ee&&ee.mapping===Io?ee.image.height:null,ie=p[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=pe!==void 0?pe.length:0,dt=0;W.morphAttributes.position!==void 0&&(dt=1),W.morphAttributes.normal!==void 0&&(dt=2),W.morphAttributes.color!==void 0&&(dt=3);let ft,Y,le,Me;if(ie){let Ge=Qi[ie];ft=Ge.vertexShader,Y=Ge.fragmentShader}else{ft=_.vertexShader,Y=_.fragmentShader;let Ge=o.getVertexShaderStage(_),mi=o.getFragmentShaderStage(_);o.update(_,Ge,mi),le=Ge.id,Me=mi.id}let se=t.getRenderTarget(),Ae=t.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,Ne=B.isBatchedMesh===!0,tt=!!_.map,K=!!_.matcap,oe=!!ee,he=!!_.aoMap,be=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,He=!!_.displacementMap,Je=!!_.emissiveMap,Qe=!!_.metalnessMap,L=!!_.roughnessMap,Dt=_.anisotropy>0,ot=_.clearcoat>0,rt=_.dispersion>0,R=_.iridescence>0,E=_.sheen>0,N=_.transmission>0,X=Dt&&!!_.anisotropyMap,J=ot&&!!_.clearcoatMap,de=ot&&!!_.clearcoatNormalMap,me=ot&&!!_.clearcoatRoughnessMap,O=R&&!!_.iridescenceMap,ce=R&&!!_.iridescenceThicknessMap,ge=E&&!!_.sheenColorMap,Ce=E&&!!_.sheenRoughnessMap,ne=!!_.specularMap,Ue=!!_.specularColorMap,Be=!!_.specularIntensityMap,$e=N&&!!_.transmissionMap,vt=N&&!!_.thicknessMap,H=!!_.gradientMap,Z=!!_.alphaMap,re=_.alphaTest>0,Se=!!_.alphaHash,Ie=!!_.extensions,ae=er;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ae=t.toneMapping);let ye={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:ft,fragmentShader:Y,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Ne,batchingColor:Ne&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,outputColorSpace:se===null?t.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:K,envMap:oe,envMapMode:oe&&ee.mapping,envMapCubeUVHeight:Q,aoMap:he,lightMap:be,bumpMap:Te,normalMap:Pe,displacementMap:He,emissiveMap:Je,normalMapObjectSpace:Pe&&_.normalMapType===cx,normalMapTangentSpace:Pe&&_.normalMapType===Eo,packedNormalMap:Pe&&_.normalMapType===Eo&&Zb(_.normalMap.format),metalnessMap:Qe,roughnessMap:L,anisotropy:Dt,anisotropyMap:X,clearcoat:ot,clearcoatMap:J,clearcoatNormalMap:de,clearcoatRoughnessMap:me,dispersion:rt,iridescence:R,iridescenceMap:O,iridescenceThicknessMap:ce,sheen:E,sheenColorMap:ge,sheenRoughnessMap:Ce,specularMap:ne,specularColorMap:Ue,specularIntensityMap:Be,transmission:N,transmissionMap:$e,thicknessMap:vt,gradientMap:H,opaque:_.transparent===!1&&_.blending===Za&&_.alphaToCoverage===!1,alphaMap:Z,alphaTest:re,alphaHash:Se,combine:_.combine,mapUv:tt&&g(_.map.channel),aoMapUv:he&&g(_.aoMap.channel),lightMapUv:be&&g(_.lightMap.channel),bumpMapUv:Te&&g(_.bumpMap.channel),normalMapUv:Pe&&g(_.normalMap.channel),displacementMapUv:He&&g(_.displacementMap.channel),emissiveMapUv:Je&&g(_.emissiveMap.channel),metalnessMapUv:Qe&&g(_.metalnessMap.channel),roughnessMapUv:L&&g(_.roughnessMap.channel),anisotropyMapUv:X&&g(_.anisotropyMap.channel),clearcoatMapUv:J&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(_.sheenRoughnessMap.channel),specularMapUv:ne&&g(_.specularMap.channel),specularColorMapUv:Ue&&g(_.specularColorMap.channel),specularIntensityMapUv:Be&&g(_.specularIntensityMap.channel),transmissionMapUv:$e&&g(_.transmissionMap.channel),thicknessMapUv:vt&&g(_.thicknessMap.channel),alphaMapUv:Z&&g(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pe||Dt),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(tt||Z),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:Je&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ye,flipSided:_.side===Kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function f(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(b,_),M(b,_),b.push(t.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function x(_){let b=p[_.type],D;if(b){let I=Qi[b];D=Jy.clone(I.uniforms)}else D=_.uniforms;return D}function y(_,b){let D=c.get(b);return D!==void 0?++D.usedTimes:(D=new jb(t,b,_,a),h.push(D),c.set(b,D)),D}function w(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:x,acquireProgram:y,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:A}}function Jb(){let t=new WeakMap;function e(s){return t.has(s)}function i(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function r(s){t.delete(s)}function a(s,o,l){t.get(s)[o]=l}function n(){t=new WeakMap}return{has:e,get:i,remove:r,update:a,dispose:n}}function Qb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Gp(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Vp(){let t=[],e=0,i=[],r=[],a=[];function n(){e=0,i.length=0,r.length=0,a.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,v,f,m){let M=t[e];return M===void 0?(M={id:d.id,object:d,geometry:p,material:g,materialVariant:s(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:m},t[e]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=g,M.materialVariant=s(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=f,M.group=m),e++,M}function l(d,p,g,v,f,m){let M=o(d,p,g,v,f,m);g.transmission>0?r.push(M):g.transparent===!0?a.push(M):i.push(M)}function h(d,p,g,v,f,m){let M=o(d,p,g,v,f,m);g.transmission>0?r.unshift(M):g.transparent===!0?a.unshift(M):i.unshift(M)}function c(d,p,g){i.length>1&&i.sort(d||Qb),r.length>1&&r.sort(p||Gp),a.length>1&&a.sort(p||Gp),g&&(i.reverse(),r.reverse(),a.reverse())}function u(){for(let d=e,p=t.length;d<p;d++){let g=t[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:u,sort:c}}function eS(){let t=new WeakMap;function e(r,a){let n=t.get(r),s;return n===void 0?(s=new Vp,t.set(r,[s])):a>=n.length?(s=new Vp,n.push(s)):s=n[a],s}function i(){t=new WeakMap}return{get:e,dispose:i}}function tS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new C,color:new Ze};break;case"SpotLight":i={position:new C,direction:new C,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new C,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new C,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":i={color:new Ze,position:new C,halfWidth:new C,halfHeight:new C};break}return t[e.id]=i,i}}}function iS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}var rS=0;function aS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function nS(t){let e=new tS,i=iS(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new C);let a=new C,n=new st,s=new st;function o(h){let c=0,u=0,d=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,M=0,x=0,y=0,w=0,S=0,A=0;h.sort(aS);for(let b=0,D=h.length;b<D;b++){let I=h[b],B=I.color,q=I.intensity,G=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===pa?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=B.r*q,u+=B.g*q,d+=B.b*q;else if(I.isLightProbe){for(let $=0;$<9;$++)r.probe[$].addScaledVector(I.sh.coefficients[$],q);A++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,ee=i.get(I);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,r.directionalShadow[p]=ee,r.directionalShadowMap[p]=W,r.directionalShadowMatrix[p]=I.shadow.matrix,M++}r.directional[p]=$,p++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(B).multiplyScalar(q),$.distance=G,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,r.spot[v]=$;let z=I.shadow;if(I.map&&(r.spotLightMap[w]=I.map,w++,z.updateMatrices(I),I.castShadow&&S++),r.spotLightMatrix[v]=z.matrix,I.castShadow){let ee=i.get(I);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,r.spotShadow[v]=ee,r.spotShadowMap[v]=W,y++}v++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(B).multiplyScalar(q),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),r.rectArea[f]=$,f++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let z=I.shadow,ee=i.get(I);ee.shadowIntensity=z.intensity,ee.shadowBias=z.bias,ee.shadowNormalBias=z.normalBias,ee.shadowRadius=z.radius,ee.shadowMapSize=z.mapSize,ee.shadowCameraNear=z.camera.near,ee.shadowCameraFar=z.camera.far,r.pointShadow[g]=ee,r.pointShadowMap[g]=W,r.pointShadowMatrix[g]=I.shadow.matrix,x++}r.point[g]=$,g++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(q),$.groundColor.copy(I.groundColor).multiplyScalar(q),r.hemi[m]=$,m++}}f>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=fe.LTC_FLOAT_1,r.rectAreaLTC2=fe.LTC_FLOAT_2):(r.rectAreaLTC1=fe.LTC_HALF_1,r.rectAreaLTC2=fe.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let _=r.hash;(_.directionalLength!==p||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==f||_.hemiLength!==m||_.numDirectionalShadows!==M||_.numPointShadows!==x||_.numSpotShadows!==y||_.numSpotMaps!==w||_.numLightProbes!==A)&&(r.directional.length=p,r.spot.length=v,r.rectArea.length=f,r.point.length=g,r.hemi.length=m,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=y,r.spotShadowMap.length=y,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=y+w-S,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=S,r.numLightProbes=A,_.directionalLength=p,_.pointLength=g,_.spotLength=v,_.rectAreaLength=f,_.hemiLength=m,_.numDirectionalShadows=M,_.numPointShadows=x,_.numSpotShadows=y,_.numSpotMaps=w,_.numLightProbes=A,r.version=rS++)}function l(h,c){let u=0,d=0,p=0,g=0,v=0,f=c.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let x=h[m];if(x.isDirectionalLight){let y=r.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(f),u++}else if(x.isSpotLight){let y=r.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(f),p++}else if(x.isRectAreaLight){let y=r.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),s.identity(),n.copy(x.matrixWorld),n.premultiply(f),s.extractRotation(n),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(x.isPointLight){let y=r.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),d++}else if(x.isHemisphereLight){let y=r.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:r}}function Wp(t){let e=new nS(t),i=[],r=[],a=[];function n(d){u.camera=d,i.length=0,r.length=0,a.length=0}function s(d){i.push(d)}function o(d){r.push(d)}function l(d){a.push(d)}function h(){e.setup(i)}function c(d){e.setupView(i,d)}let u={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:h,setupLightsView:c,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function sS(t){let e=new WeakMap;function i(a,n=0){let s=e.get(a),o;return s===void 0?(o=new Wp(t),e.set(a,[o])):n>=s.length?(o=new Wp(t),s.push(o)):o=s[n],o}function r(){e=new WeakMap}return{get:i,dispose:r}}var oS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hS=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],cS=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Xp=new st,Vn=new C,vh=new C;function uS(t,e,i){let r=new nn,a=new te,n=new te,s=new Nt,o=new i1,l=new r1,h={},c=i.maxTextureSize,u={[Wr]:Kt,[Kt]:Wr,[Ye]:Ye},d=new ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:oS,fragmentShader:lS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new P(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let m=this.type;this.render=function(S,A,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===zv&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ya);let b=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),B=t.state;B.setBlending(_r),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=m!==this.type;q&&A.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=S.length;G<W;G++){let $=S[G],z=$.shadow;if(z===void 0){ke("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);let ee=z.getFrameExtents();a.multiply(ee),n.copy(z.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/ee.x),a.x=n.x*ee.x,z.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/ee.y),a.y=n.y*ee.y,z.mapSize.y=n.y));let Q=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Q,z.map===null||q===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Wn){if($.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ir(a.x,a.y,{format:pa,type:Er,minFilter:di,magFilter:di,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new sn(a.x,a.y,Xi),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=br,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ni,z.map.depthTexture.magFilter=ni}else $.isPointLight?(z.map=new mf(a.x),z.map.depthTexture=new hy(a.x,rr)):(z.map=new ir(a.x,a.y),z.map.depthTexture=new sn(a.x,a.y,rr)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=br,this.type===Ya?(z.map.depthTexture.compareFunction=Q?bc:Ec,z.map.depthTexture.minFilter=di,z.map.depthTexture.magFilter=di):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ni,z.map.depthTexture.magFilter=ni);z.camera.updateProjectionMatrix()}let ie=z.map.isWebGLCubeRenderTarget?6:1;for(let pe=0;pe<ie;pe++){if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,pe),t.clear();else{pe===0&&(t.setRenderTarget(z.map),t.clear());let Ee=z.getViewport(pe);s.set(n.x*Ee.x,n.y*Ee.y,n.x*Ee.z,n.y*Ee.w),B.viewport(s)}if($.isPointLight){let Ee=z.camera,dt=z.matrix,ft=$.distance||Ee.far;ft!==Ee.far&&(Ee.far=ft,Ee.updateProjectionMatrix()),Vn.setFromMatrixPosition($.matrixWorld),Ee.position.copy(Vn),vh.copy(Ee.position),vh.add(hS[pe]),Ee.up.copy(cS[pe]),Ee.lookAt(vh),Ee.updateMatrixWorld(),dt.makeTranslation(-Vn.x,-Vn.y,-Vn.z),Xp.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Xp,Ee.coordinateSystem,Ee.reversedDepth)}else z.updateMatrices($);r=z.getFrustum(),y(A,_,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===Wn&&M(z,_),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,t.setRenderTarget(b,D,I)};function M(S,A){let _=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ir(a.x,a.y,{format:pa,type:Er})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(A,null,_,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(A,null,_,p,v,null)}function x(S,A,_,b){let D=null,I=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)D=I;else if(D=_.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=D.uuid,q=A.uuid,G=h[B];G===void 0&&(G={},h[B]=G);let W=G[q];W===void 0&&(W=D.clone(),G[q]=W,A.addEventListener("dispose",w)),D=W}if(D.visible=A.visible,D.wireframe=A.wireframe,b===Wn?D.side=A.shadowSide!==null?A.shadowSide:A.side:D.side=A.shadowSide!==null?A.shadowSide:u[A.side],D.alphaMap=A.alphaMap,D.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,D.map=A.map,D.clipShadows=A.clipShadows,D.clippingPlanes=A.clippingPlanes,D.clipIntersection=A.clipIntersection,D.displacementMap=A.displacementMap,D.displacementScale=A.displacementScale,D.displacementBias=A.displacementBias,D.wireframeLinewidth=A.wireframeLinewidth,D.linewidth=A.linewidth,_.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let B=t.properties.get(D);B.light=_}return D}function y(S,A,_,b,D){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Wn)&&(!S.frustumCulled||r.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let B=e.update(S),q=S.material;if(Array.isArray(q)){let G=B.groups;for(let W=0,$=G.length;W<$;W++){let z=G[W],ee=q[z.materialIndex];if(ee&&ee.visible){let Q=x(S,ee,b,D);S.onBeforeShadow(t,S,A,_,B,Q,z),t.renderBufferDirect(_,null,B,Q,S,z),S.onAfterShadow(t,S,A,_,B,Q,z)}}}else if(q.visible){let G=x(S,q,b,D);S.onBeforeShadow(t,S,A,_,B,G,null),t.renderBufferDirect(_,null,B,G,S,null),S.onAfterShadow(t,S,A,_,B,G,null)}}let I=S.children;for(let B=0,q=I.length;B<q;B++)y(I[B],A,_,b,D)}function w(S){S.target.removeEventListener("dispose",w);for(let A in h){let _=h[A],b=S.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}function dS(t,e){function i(){let H=!1,Z=new Nt,re=null,Se=new Nt(0,0,0,0);return{setMask:function(Ie){re!==Ie&&!H&&(t.colorMask(Ie,Ie,Ie,Ie),re=Ie)},setLocked:function(Ie){H=Ie},setClear:function(Ie,ae,ye,Ge,mi){mi===!0&&(Ie*=Ge,ae*=Ge,ye*=Ge),Z.set(Ie,ae,ye,Ge),Se.equals(Z)===!1&&(t.clearColor(Ie,ae,ye,Ge),Se.copy(Z))},reset:function(){H=!1,re=null,Se.set(-1,0,0,0)}}}function r(){let H=!1,Z=!1,re=null,Se=null,Ie=null;return{setReversed:function(ae){if(Z!==ae){let ye=e.get("EXT_clip_control");ae?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),Z=ae;let Ge=Ie;Ie=null,this.setClear(Ge)}},getReversed:function(){return Z},setTest:function(ae){ae?se(t.DEPTH_TEST):Ae(t.DEPTH_TEST)},setMask:function(ae){re!==ae&&!H&&(t.depthMask(ae),re=ae)},setFunc:function(ae){if(Z&&(ae=Mx[ae]),Se!==ae){switch(ae){case _h:t.depthFunc(t.NEVER);break;case Mh:t.depthFunc(t.ALWAYS);break;case Eh:t.depthFunc(t.LESS);break;case en:t.depthFunc(t.LEQUAL);break;case bh:t.depthFunc(t.EQUAL);break;case Sh:t.depthFunc(t.GEQUAL);break;case Th:t.depthFunc(t.GREATER);break;case wh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=ae}},setLocked:function(ae){H=ae},setClear:function(ae){Ie!==ae&&(Ie=ae,Z&&(ae=1-ae),t.clearDepth(ae))},reset:function(){H=!1,re=null,Se=null,Ie=null,Z=!1}}}function a(){let H=!1,Z=null,re=null,Se=null,Ie=null,ae=null,ye=null,Ge=null,mi=null;return{setTest:function(Ct){H||(Ct?se(t.STENCIL_TEST):Ae(t.STENCIL_TEST))},setMask:function(Ct){Z!==Ct&&!H&&(t.stencilMask(Ct),Z=Ct)},setFunc:function(Ct,Yi,pr){(re!==Ct||Se!==Yi||Ie!==pr)&&(t.stencilFunc(Ct,Yi,pr),re=Ct,Se=Yi,Ie=pr)},setOp:function(Ct,Yi,pr){(ae!==Ct||ye!==Yi||Ge!==pr)&&(t.stencilOp(Ct,Yi,pr),ae=Ct,ye=Yi,Ge=pr)},setLocked:function(Ct){H=Ct},setClear:function(Ct){mi!==Ct&&(t.clearStencil(Ct),mi=Ct)},reset:function(){H=!1,Z=null,re=null,Se=null,Ie=null,ae=null,ye=null,Ge=null,mi=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d={},p=new WeakMap,g=[],v=null,f=!1,m=null,M=null,x=null,y=null,w=null,S=null,A=null,_=new Ze(0,0,0),b=0,D=!1,I=null,B=null,q=null,G=null,W=null,$=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,Q=t.getParameter(t.VERSION);Q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=ee>=1):Q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=ee>=2);let ie=null,pe={},Ee=t.getParameter(t.SCISSOR_BOX),dt=t.getParameter(t.VIEWPORT),ft=new Nt().fromArray(Ee),Y=new Nt().fromArray(dt);function le(H,Z,re,Se){let Ie=new Uint8Array(4),ae=t.createTexture();t.bindTexture(H,ae),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ye=0;ye<re;ye++)H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY?t.texImage3D(Z,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,Ie):t.texImage2D(Z+ye,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ie);return ae}let Me={};Me[t.TEXTURE_2D]=le(t.TEXTURE_2D,t.TEXTURE_2D,1),Me[t.TEXTURE_CUBE_MAP]=le(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[t.TEXTURE_2D_ARRAY]=le(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Me[t.TEXTURE_3D]=le(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(t.DEPTH_TEST),s.setFunc(en),Te(!1),Pe(Dd),se(t.CULL_FACE),he(_r);function se(H){c[H]!==!0&&(t.enable(H),c[H]=!0)}function Ae(H){c[H]!==!1&&(t.disable(H),c[H]=!1)}function De(H,Z){return d[H]!==Z?(t.bindFramebuffer(H,Z),d[H]=Z,H===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=Z),H===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ne(H,Z){let re=g,Se=!1;if(H){re=p.get(Z),re===void 0&&(re=[],p.set(Z,re));let Ie=H.textures;if(re.length!==Ie.length||re[0]!==t.COLOR_ATTACHMENT0){for(let ae=0,ye=Ie.length;ae<ye;ae++)re[ae]=t.COLOR_ATTACHMENT0+ae;re.length=Ie.length,Se=!0}}else re[0]!==t.BACK&&(re[0]=t.BACK,Se=!0);Se&&t.drawBuffers(re)}function tt(H){return v!==H?(t.useProgram(H),v=H,!0):!1}let K={[sa]:t.FUNC_ADD,[Vv]:t.FUNC_SUBTRACT,[Wv]:t.FUNC_REVERSE_SUBTRACT};K[Xv]=t.MIN,K[jv]=t.MAX;let oe={[qv]:t.ZERO,[$v]:t.ONE,[Yv]:t.SRC_COLOR,[xh]:t.SRC_ALPHA,[tx]:t.SRC_ALPHA_SATURATE,[Qv]:t.DST_COLOR,[Kv]:t.DST_ALPHA,[Zv]:t.ONE_MINUS_SRC_COLOR,[yh]:t.ONE_MINUS_SRC_ALPHA,[ex]:t.ONE_MINUS_DST_COLOR,[Jv]:t.ONE_MINUS_DST_ALPHA,[ix]:t.CONSTANT_COLOR,[rx]:t.ONE_MINUS_CONSTANT_COLOR,[ax]:t.CONSTANT_ALPHA,[nx]:t.ONE_MINUS_CONSTANT_ALPHA};function he(H,Z,re,Se,Ie,ae,ye,Ge,mi,Ct){if(H===_r){f===!0&&(Ae(t.BLEND),f=!1);return}if(f===!1&&(se(t.BLEND),f=!0),H!==Gv){if(H!==m||Ct!==D){if((M!==sa||w!==sa)&&(t.blendEquation(t.FUNC_ADD),M=sa,w=sa),Ct)switch(H){case Za:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case jt:t.blendFunc(t.ONE,t.ONE);break;case Nd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Hd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ze("WebGLState: Invalid blending: ",H);break}else switch(H){case Za:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case jt:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Nd:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",H);break}x=null,y=null,S=null,A=null,_.set(0,0,0),b=0,m=H,D=Ct}return}Ie=Ie||Z,ae=ae||re,ye=ye||Se,(Z!==M||Ie!==w)&&(t.blendEquationSeparate(K[Z],K[Ie]),M=Z,w=Ie),(re!==x||Se!==y||ae!==S||ye!==A)&&(t.blendFuncSeparate(oe[re],oe[Se],oe[ae],oe[ye]),x=re,y=Se,S=ae,A=ye),(Ge.equals(_)===!1||mi!==b)&&(t.blendColor(Ge.r,Ge.g,Ge.b,mi),_.copy(Ge),b=mi),m=H,D=!1}function be(H,Z){H.side===Ye?Ae(t.CULL_FACE):se(t.CULL_FACE);let re=H.side===Kt;Z&&(re=!re),Te(re),H.blending===Za&&H.transparent===!1?he(_r):he(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),s.setFunc(H.depthFunc),s.setTest(H.depthTest),s.setMask(H.depthWrite),n.setMask(H.colorWrite);let Se=H.stencilWrite;o.setTest(Se),Se&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Je(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?se(t.SAMPLE_ALPHA_TO_COVERAGE):Ae(t.SAMPLE_ALPHA_TO_COVERAGE)}function Te(H){I!==H&&(H?t.frontFace(t.CW):t.frontFace(t.CCW),I=H)}function Pe(H){H!==Fv?(se(t.CULL_FACE),H!==B&&(H===Dd?t.cullFace(t.BACK):H===kv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ae(t.CULL_FACE),B=H}function He(H){H!==q&&(z&&t.lineWidth(H),q=H)}function Je(H,Z,re){H?(se(t.POLYGON_OFFSET_FILL),(G!==Z||W!==re)&&(G=Z,W=re,s.getReversed()&&(Z=-Z),t.polygonOffset(Z,re))):Ae(t.POLYGON_OFFSET_FILL)}function Qe(H){H?se(t.SCISSOR_TEST):Ae(t.SCISSOR_TEST)}function L(H){H===void 0&&(H=t.TEXTURE0+$-1),ie!==H&&(t.activeTexture(H),ie=H)}function Dt(H,Z,re){re===void 0&&(ie===null?re=t.TEXTURE0+$-1:re=ie);let Se=pe[re];Se===void 0&&(Se={type:void 0,texture:void 0},pe[re]=Se),(Se.type!==H||Se.texture!==Z)&&(ie!==re&&(t.activeTexture(re),ie=re),t.bindTexture(H,Z||Me[H]),Se.type=H,Se.texture=Z)}function ot(){let H=pe[ie];H!==void 0&&H.type!==void 0&&(t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{t.compressedTexImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function R(){try{t.compressedTexImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function E(){try{t.texSubImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function N(){try{t.texSubImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function X(){try{t.compressedTexSubImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function J(){try{t.compressedTexSubImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function de(){try{t.texStorage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function me(){try{t.texStorage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function O(){try{t.texImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function ce(){try{t.texImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function ge(H){return u[H]!==void 0?u[H]:t.getParameter(H)}function Ce(H,Z){u[H]!==Z&&(t.pixelStorei(H,Z),u[H]=Z)}function ne(H){ft.equals(H)===!1&&(t.scissor(H.x,H.y,H.z,H.w),ft.copy(H))}function Ue(H){Y.equals(H)===!1&&(t.viewport(H.x,H.y,H.z,H.w),Y.copy(H))}function Be(H,Z){let re=h.get(Z);re===void 0&&(re=new WeakMap,h.set(Z,re));let Se=re.get(H);Se===void 0&&(Se=t.getUniformBlockIndex(Z,H.name),re.set(H,Se))}function $e(H,Z){let re=h.get(Z).get(H);l.get(Z)!==re&&(t.uniformBlockBinding(Z,re,H.__bindingPointIndex),l.set(Z,re))}function vt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},u={},ie=null,pe={},d={},p=new WeakMap,g=[],v=null,f=!1,m=null,M=null,x=null,y=null,w=null,S=null,A=null,_=new Ze(0,0,0),b=0,D=!1,I=null,B=null,q=null,G=null,W=null,ft.set(0,0,t.canvas.width,t.canvas.height),Y.set(0,0,t.canvas.width,t.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:se,disable:Ae,bindFramebuffer:De,drawBuffers:Ne,useProgram:tt,setBlending:he,setMaterial:be,setFlipSided:Te,setCullFace:Pe,setLineWidth:He,setPolygonOffset:Je,setScissorTest:Qe,activeTexture:L,bindTexture:Dt,unbindTexture:ot,compressedTexImage2D:rt,compressedTexImage3D:R,texImage2D:O,texImage3D:ce,pixelStorei:Ce,getParameter:ge,updateUBOMapping:Be,uniformBlockBinding:$e,texStorage2D:de,texStorage3D:me,texSubImage2D:E,texSubImage3D:N,compressedTexSubImage2D:X,compressedTexSubImage3D:J,scissor:ne,viewport:Ue,reset:vt}}function pS(t,e,i,r,a,n,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new te,c=new WeakMap,u=new Set,d,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,E){return g?new OffscreenCanvas(R,E):To("canvas")}function f(R,E,N){let X=1,J=rt(R);if((J.width>N||J.height>N)&&(X=N/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(X*J.width),me=Math.floor(X*J.height);d===void 0&&(d=v(de,me));let O=E?v(de,me):d;return O.width=de,O.height=me,O.getContext("2d").drawImage(R,0,0,de,me),ke("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+de+"x"+me+")."),O}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function M(R){t.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(R,E,N,X,J,de=!1){if(R!==null){if(t[R]!==void 0)return t[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;X&&(me=e.get("EXT_texture_norm16"),me||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=E;if(E===t.RED&&(N===t.FLOAT&&(O=t.R32F),N===t.HALF_FLOAT&&(O=t.R16F),N===t.UNSIGNED_BYTE&&(O=t.R8),N===t.UNSIGNED_SHORT&&me&&(O=me.R16_EXT),N===t.SHORT&&me&&(O=me.R16_SNORM_EXT)),E===t.RED_INTEGER&&(N===t.UNSIGNED_BYTE&&(O=t.R8UI),N===t.UNSIGNED_SHORT&&(O=t.R16UI),N===t.UNSIGNED_INT&&(O=t.R32UI),N===t.BYTE&&(O=t.R8I),N===t.SHORT&&(O=t.R16I),N===t.INT&&(O=t.R32I)),E===t.RG&&(N===t.FLOAT&&(O=t.RG32F),N===t.HALF_FLOAT&&(O=t.RG16F),N===t.UNSIGNED_BYTE&&(O=t.RG8),N===t.UNSIGNED_SHORT&&me&&(O=me.RG16_EXT),N===t.SHORT&&me&&(O=me.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(N===t.UNSIGNED_BYTE&&(O=t.RG8UI),N===t.UNSIGNED_SHORT&&(O=t.RG16UI),N===t.UNSIGNED_INT&&(O=t.RG32UI),N===t.BYTE&&(O=t.RG8I),N===t.SHORT&&(O=t.RG16I),N===t.INT&&(O=t.RG32I)),E===t.RGB_INTEGER&&(N===t.UNSIGNED_BYTE&&(O=t.RGB8UI),N===t.UNSIGNED_SHORT&&(O=t.RGB16UI),N===t.UNSIGNED_INT&&(O=t.RGB32UI),N===t.BYTE&&(O=t.RGB8I),N===t.SHORT&&(O=t.RGB16I),N===t.INT&&(O=t.RGB32I)),E===t.RGBA_INTEGER&&(N===t.UNSIGNED_BYTE&&(O=t.RGBA8UI),N===t.UNSIGNED_SHORT&&(O=t.RGBA16UI),N===t.UNSIGNED_INT&&(O=t.RGBA32UI),N===t.BYTE&&(O=t.RGBA8I),N===t.SHORT&&(O=t.RGBA16I),N===t.INT&&(O=t.RGBA32I)),E===t.RGB&&(N===t.UNSIGNED_SHORT&&me&&(O=me.RGB16_EXT),N===t.SHORT&&me&&(O=me.RGB16_SNORM_EXT),N===t.UNSIGNED_INT_5_9_9_9_REV&&(O=t.RGB9_E5),N===t.UNSIGNED_INT_10F_11F_11F_REV&&(O=t.R11F_G11F_B10F)),E===t.RGBA){let ce=de?So:ct.getTransfer(J);N===t.FLOAT&&(O=t.RGBA32F),N===t.HALF_FLOAT&&(O=t.RGBA16F),N===t.UNSIGNED_BYTE&&(O=ce===xt?t.SRGB8_ALPHA8:t.RGBA8),N===t.UNSIGNED_SHORT&&me&&(O=me.RGBA16_EXT),N===t.SHORT&&me&&(O=me.RGBA16_SNORM_EXT),N===t.UNSIGNED_SHORT_4_4_4_4&&(O=t.RGBA4),N===t.UNSIGNED_SHORT_5_5_5_1&&(O=t.RGB5_A1)}return(O===t.R16F||O===t.R32F||O===t.RG16F||O===t.RG32F||O===t.RGBA16F||O===t.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function w(R,E){let N;return R?E===null||E===rr||E===Kn?N=t.DEPTH24_STENCIL8:E===Xi?N=t.DEPTH32F_STENCIL8:E===Zn&&(N=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===rr||E===Kn?N=t.DEPTH_COMPONENT24:E===Xi?N=t.DEPTH_COMPONENT32F:E===Zn&&(N=t.DEPTH_COMPONENT16),N}function S(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ni&&R.minFilter!==di?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function A(R){let E=R.target;E.removeEventListener("dispose",A),b(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&u.delete(E)}function _(R){let E=R.target;E.removeEventListener("dispose",_),I(E)}function b(R){let E=r.get(R);if(E.__webglInit===void 0)return;let N=R.source,X=p.get(N);if(X){let J=X[E.__cacheKey];J.usedTimes--,J.usedTimes===0&&D(R),Object.keys(X).length===0&&p.delete(N)}r.remove(R)}function D(R){let E=r.get(R);t.deleteTexture(E.__webglTexture);let N=R.source,X=p.get(N);delete X[E.__cacheKey],s.memory.textures--}function I(R){let E=r.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),r.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let J=0;J<E.__webglFramebuffer[X].length;J++)t.deleteFramebuffer(E.__webglFramebuffer[X][J]);else t.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)t.deleteFramebuffer(E.__webglFramebuffer[X]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let N=R.textures;for(let X=0,J=N.length;X<J;X++){let de=r.get(N[X]);de.__webglTexture&&(t.deleteTexture(de.__webglTexture),s.memory.textures--),r.remove(N[X])}r.remove(R)}let B=0;function q(){B=0}function G(){return B}function W(R){B=R}function $(){let R=B;return R>=a.maxTextures&&ke("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),B+=1,R}function z(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ee(R,E){let N=r.get(R);if(R.isVideoTexture&&Dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&N.__version!==R.version){let X=R.image;if(X===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(N,R,E);return}}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(t.TEXTURE_2D,N.__webglTexture,t.TEXTURE0+E)}function Q(R,E){let N=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){Ae(N,R,E);return}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(t.TEXTURE_2D_ARRAY,N.__webglTexture,t.TEXTURE0+E)}function ie(R,E){let N=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){Ae(N,R,E);return}i.bindTexture(t.TEXTURE_3D,N.__webglTexture,t.TEXTURE0+E)}function pe(R,E){let N=r.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&N.__version!==R.version){De(N,R,E);return}i.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+E)}let Ee={[rn]:t.REPEAT,[yr]:t.CLAMP_TO_EDGE,[Rh]:t.MIRRORED_REPEAT},dt={[ni]:t.NEAREST,[lx]:t.NEAREST_MIPMAP_NEAREST,[Ps]:t.NEAREST_MIPMAP_LINEAR,[di]:t.LINEAR,[Ol]:t.LINEAR_MIPMAP_NEAREST,[ha]:t.LINEAR_MIPMAP_LINEAR},ft={[ux]:t.NEVER,[gx]:t.ALWAYS,[dx]:t.LESS,[Ec]:t.LEQUAL,[px]:t.EQUAL,[bc]:t.GEQUAL,[mx]:t.GREATER,[fx]:t.NOTEQUAL};function Y(R,E){if(E.type===Xi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===di||E.magFilter===Ol||E.magFilter===Ps||E.magFilter===ha||E.minFilter===di||E.minFilter===Ol||E.minFilter===Ps||E.minFilter===ha)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,Ee[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Ee[E.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,Ee[E.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,dt[E.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ni||E.minFilter!==Ps&&E.minFilter!==ha||E.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function le(R,E){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",A));let X=E.source,J=p.get(X);J===void 0&&(J={},p.set(X,J));let de=z(E);if(de!==R.__cacheKey){J[de]===void 0&&(J[de]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,N=!0),J[de].usedTimes++;let me=J[R.__cacheKey];me!==void 0&&(J[R.__cacheKey].usedTimes--,me.usedTimes===0&&D(E)),R.__cacheKey=de,R.__webglTexture=J[de].texture}return N}function Me(R,E,N){return Math.floor(Math.floor(R/N)/E)}function se(R,E,N,X){let J=R.updateRanges;if(J.length===0)i.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,N,X,E.data);else{J.sort((ge,Ce)=>ge.start-Ce.start);let de=0;for(let ge=1;ge<J.length;ge++){let Ce=J[de],ne=J[ge],Ue=Ce.start+Ce.count,Be=Me(ne.start,E.width,4),$e=Me(Ce.start,E.width,4);ne.start<=Ue+1&&Be===$e&&Me(ne.start+ne.count-1,E.width,4)===Be?Ce.count=Math.max(Ce.count,ne.start+ne.count-Ce.start):(++de,J[de]=ne)}J.length=de+1;let me=i.getParameter(t.UNPACK_ROW_LENGTH),O=i.getParameter(t.UNPACK_SKIP_PIXELS),ce=i.getParameter(t.UNPACK_SKIP_ROWS);i.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let ge=0,Ce=J.length;ge<Ce;ge++){let ne=J[ge],Ue=Math.floor(ne.start/4),Be=Math.ceil(ne.count/4),$e=Ue%E.width,vt=Math.floor(Ue/E.width),H=Be;i.pixelStorei(t.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(t.UNPACK_SKIP_ROWS,vt),i.texSubImage2D(t.TEXTURE_2D,0,$e,vt,H,1,N,X,E.data)}R.clearUpdateRanges(),i.pixelStorei(t.UNPACK_ROW_LENGTH,me),i.pixelStorei(t.UNPACK_SKIP_PIXELS,O),i.pixelStorei(t.UNPACK_SKIP_ROWS,ce)}}function Ae(R,E,N){let X=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=t.TEXTURE_3D);let J=le(R,E),de=E.source;i.bindTexture(X,R.__webglTexture,t.TEXTURE0+N);let me=r.get(de);if(de.version!==me.__version||J===!0){if(i.activeTexture(t.TEXTURE0+N),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let Z=ct.getPrimaries(ct.workingColorSpace),re=E.colorSpace===Gr?null:ct.getPrimaries(E.colorSpace),Se=E.colorSpace===Gr||Z===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}i.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let O=f(E.image,!1,a.maxTextureSize);O=ot(E,O);let ce=n.convert(E.format,E.colorSpace),ge=n.convert(E.type),Ce=y(E.internalFormat,ce,ge,E.normalized,E.colorSpace,E.isVideoTexture);Y(X,E);let ne,Ue=E.mipmaps,Be=E.isVideoTexture!==!0,$e=me.__version===void 0||J===!0,vt=de.dataReady,H=S(E,O);if(E.isDepthTexture)Ce=w(E.format===ca,E.type),$e&&(Be?i.texStorage2D(t.TEXTURE_2D,1,Ce,O.width,O.height):i.texImage2D(t.TEXTURE_2D,0,Ce,O.width,O.height,0,ce,ge,null));else if(E.isDataTexture)if(Ue.length>0){Be&&$e&&i.texStorage2D(t.TEXTURE_2D,H,Ce,Ue[0].width,Ue[0].height);for(let Z=0,re=Ue.length;Z<re;Z++)ne=Ue[Z],Be?vt&&i.texSubImage2D(t.TEXTURE_2D,Z,0,0,ne.width,ne.height,ce,ge,ne.data):i.texImage2D(t.TEXTURE_2D,Z,Ce,ne.width,ne.height,0,ce,ge,ne.data);E.generateMipmaps=!1}else Be?($e&&i.texStorage2D(t.TEXTURE_2D,H,Ce,O.width,O.height),vt&&se(E,O,ce,ge)):i.texImage2D(t.TEXTURE_2D,0,Ce,O.width,O.height,0,ce,ge,O.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Be&&$e&&i.texStorage3D(t.TEXTURE_2D_ARRAY,H,Ce,Ue[0].width,Ue[0].height,O.depth);for(let Z=0,re=Ue.length;Z<re;Z++)if(ne=Ue[Z],E.format!==ji)if(ce!==null)if(Be){if(vt)if(E.layerUpdates.size>0){let Se=bp(ne.width,ne.height,E.format,E.type);for(let Ie of E.layerUpdates){let ae=ne.data.subarray(Ie*Se/ne.data.BYTES_PER_ELEMENT,(Ie+1)*Se/ne.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,Ie,ne.width,ne.height,1,ce,ae)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,ne.width,ne.height,O.depth,ce,ne.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Z,Ce,ne.width,ne.height,O.depth,0,ne.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?vt&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,ne.width,ne.height,O.depth,ce,ge,ne.data):i.texImage3D(t.TEXTURE_2D_ARRAY,Z,Ce,ne.width,ne.height,O.depth,0,ce,ge,ne.data)}else{Be&&$e&&i.texStorage2D(t.TEXTURE_2D,H,Ce,Ue[0].width,Ue[0].height);for(let Z=0,re=Ue.length;Z<re;Z++)ne=Ue[Z],E.format!==ji?ce!==null?Be?vt&&i.compressedTexSubImage2D(t.TEXTURE_2D,Z,0,0,ne.width,ne.height,ce,ne.data):i.compressedTexImage2D(t.TEXTURE_2D,Z,Ce,ne.width,ne.height,0,ne.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?vt&&i.texSubImage2D(t.TEXTURE_2D,Z,0,0,ne.width,ne.height,ce,ge,ne.data):i.texImage2D(t.TEXTURE_2D,Z,Ce,ne.width,ne.height,0,ce,ge,ne.data)}else if(E.isDataArrayTexture)if(Be){if($e&&i.texStorage3D(t.TEXTURE_2D_ARRAY,H,Ce,O.width,O.height,O.depth),vt)if(E.layerUpdates.size>0){let Z=bp(O.width,O.height,E.format,E.type);for(let re of E.layerUpdates){let Se=O.data.subarray(re*Z/O.data.BYTES_PER_ELEMENT,(re+1)*Z/O.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,re,O.width,O.height,1,ce,ge,Se)}E.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ce,ge,O.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,Ce,O.width,O.height,O.depth,0,ce,ge,O.data);else if(E.isData3DTexture)Be?($e&&i.texStorage3D(t.TEXTURE_3D,H,Ce,O.width,O.height,O.depth),vt&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ce,ge,O.data)):i.texImage3D(t.TEXTURE_3D,0,Ce,O.width,O.height,O.depth,0,ce,ge,O.data);else if(E.isFramebufferTexture){if($e)if(Be)i.texStorage2D(t.TEXTURE_2D,H,Ce,O.width,O.height);else{let Z=O.width,re=O.height;for(let Se=0;Se<H;Se++)i.texImage2D(t.TEXTURE_2D,Se,Ce,Z,re,0,ce,ge,null),Z>>=1,re>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){let Z=t.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),O.parentNode!==Z){Z.appendChild(O),u.add(E),Z.onpaint=re=>{let Se=re.changedElements;for(let Ie of u)Se.includes(Ie.image)&&(Ie.needsUpdate=!0)},Z.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,O);else{let re=t.RGBA,Se=t.RGBA,Ie=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,re,Se,Ie,O)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Be&&$e){let Z=rt(Ue[0]);i.texStorage2D(t.TEXTURE_2D,H,Ce,Z.width,Z.height)}for(let Z=0,re=Ue.length;Z<re;Z++)ne=Ue[Z],Be?vt&&i.texSubImage2D(t.TEXTURE_2D,Z,0,0,ce,ge,ne):i.texImage2D(t.TEXTURE_2D,Z,Ce,ce,ge,ne);E.generateMipmaps=!1}else if(Be){if($e){let Z=rt(O);i.texStorage2D(t.TEXTURE_2D,H,Ce,Z.width,Z.height)}vt&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,ce,ge,O)}else i.texImage2D(t.TEXTURE_2D,0,Ce,ce,ge,O);m(E)&&M(X),me.__version=de.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function De(R,E,N){if(E.image.length!==6)return;let X=le(R,E),J=E.source;i.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+N);let de=r.get(J);if(J.version!==de.__version||X===!0){i.activeTexture(t.TEXTURE0+N);let me=ct.getPrimaries(ct.workingColorSpace),O=E.colorSpace===Gr?null:ct.getPrimaries(E.colorSpace),ce=E.colorSpace===Gr||me===O?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,Ce=E.image[0]&&E.image[0].isDataTexture,ne=[];for(let ae=0;ae<6;ae++)!ge&&!Ce?ne[ae]=f(E.image[ae],!0,a.maxCubemapSize):ne[ae]=Ce?E.image[ae].image:E.image[ae],ne[ae]=ot(E,ne[ae]);let Ue=ne[0],Be=n.convert(E.format,E.colorSpace),$e=n.convert(E.type),vt=y(E.internalFormat,Be,$e,E.normalized,E.colorSpace),H=E.isVideoTexture!==!0,Z=de.__version===void 0||X===!0,re=J.dataReady,Se=S(E,Ue);Y(t.TEXTURE_CUBE_MAP,E);let Ie;if(ge){H&&Z&&i.texStorage2D(t.TEXTURE_CUBE_MAP,Se,vt,Ue.width,Ue.height);for(let ae=0;ae<6;ae++){Ie=ne[ae].mipmaps;for(let ye=0;ye<Ie.length;ye++){let Ge=Ie[ye];E.format!==ji?Be!==null?H?re&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,Ge.width,Ge.height,Be,Ge.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,vt,Ge.width,Ge.height,0,Ge.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?re&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,Ge.width,Ge.height,Be,$e,Ge.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,vt,Ge.width,Ge.height,0,Be,$e,Ge.data)}}}else{if(Ie=E.mipmaps,H&&Z){Ie.length>0&&Se++;let ae=rt(ne[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,Se,vt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ce){H?re&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ne[ae].width,ne[ae].height,Be,$e,ne[ae].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,vt,ne[ae].width,ne[ae].height,0,Be,$e,ne[ae].data);for(let ye=0;ye<Ie.length;ye++){let Ge=Ie[ye].image[ae].image;H?re&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,Ge.width,Ge.height,Be,$e,Ge.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,vt,Ge.width,Ge.height,0,Be,$e,Ge.data)}}else{H?re&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Be,$e,ne[ae]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,vt,Be,$e,ne[ae]);for(let ye=0;ye<Ie.length;ye++){let Ge=Ie[ye];H?re&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,Be,$e,Ge.image[ae]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,vt,Be,$e,Ge.image[ae])}}}m(E)&&M(t.TEXTURE_CUBE_MAP),de.__version=J.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ne(R,E,N,X,J,de){let me=n.convert(N.format,N.colorSpace),O=n.convert(N.type),ce=y(N.internalFormat,me,O,N.normalized,N.colorSpace),ge=r.get(E),Ce=r.get(N);if(Ce.__renderTarget=E,!ge.__hasExternalTextures){let ne=Math.max(1,E.width>>de),Ue=Math.max(1,E.height>>de);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?i.texImage3D(J,de,ce,ne,Ue,E.depth,0,me,O,null):i.texImage2D(J,de,ce,ne,Ue,0,me,O,null)}i.bindFramebuffer(t.FRAMEBUFFER,R),L(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,X,J,Ce.__webglTexture,0,Qe(E)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,X,J,Ce.__webglTexture,de),i.bindFramebuffer(t.FRAMEBUFFER,null)}function tt(R,E,N){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer){let X=E.depthTexture,J=X&&X.isDepthTexture?X.type:null,de=w(E.stencilBuffer,J),me=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;L(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Qe(E),de,E.width,E.height):N?t.renderbufferStorageMultisample(t.RENDERBUFFER,Qe(E),de,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,de,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,R)}else{let X=E.textures;for(let J=0;J<X.length;J++){let de=X[J],me=n.convert(de.format,de.colorSpace),O=n.convert(de.type),ce=y(de.internalFormat,me,O,de.normalized,de.colorSpace);L(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Qe(E),ce,E.width,E.height):N?t.renderbufferStorageMultisample(t.RENDERBUFFER,Qe(E),ce,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ce,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function K(R,E,N){let X=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(E.depthTexture);if(J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X){if(J.__webglInit===void 0&&(J.__webglInit=!0,E.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=t.createTexture(),i.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),Y(t.TEXTURE_CUBE_MAP,E.depthTexture);let ge=n.convert(E.depthTexture.format),Ce=n.convert(E.depthTexture.type),ne;E.depthTexture.format===br?ne=t.DEPTH_COMPONENT24:E.depthTexture.format===ca&&(ne=t.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ne,E.width,E.height,0,ge,Ce,null)}}else ee(E.depthTexture,0);let de=J.__webglTexture,me=Qe(E),O=X?t.TEXTURE_CUBE_MAP_POSITIVE_X+N:t.TEXTURE_2D,ce=E.depthTexture.format===ca?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===br)L(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,O,de,0,me):t.framebufferTexture2D(t.FRAMEBUFFER,ce,O,de,0);else if(E.depthTexture.format===ca)L(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,O,de,0,me):t.framebufferTexture2D(t.FRAMEBUFFER,ce,O,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(R){let E=r.get(R),N=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let X=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){let J=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),E.__depthDisposeCallback=J}E.__boundDepthTexture=X}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(N)for(let X=0;X<6;X++)K(E.__webglFramebuffer[X],R,X);else{let X=R.texture.mipmaps;X&&X.length>0?K(E.__webglFramebuffer[0],R,0):K(E.__webglFramebuffer,R,0)}else if(N){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=t.createRenderbuffer(),tt(E.__webglDepthbuffer[X],R,!1);else{let J=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer[X];t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,de)}}else{let X=R.texture.mipmaps;if(X&&X.length>0?i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),tt(E.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,de)}}i.bindFramebuffer(t.FRAMEBUFFER,null)}function he(R,E,N){let X=r.get(R);E!==void 0&&Ne(X.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),N!==void 0&&oe(R)}function be(R){let E=R.texture,N=r.get(R),X=r.get(E);R.addEventListener("dispose",_);let J=R.textures,de=R.isWebGLCubeRenderTarget===!0,me=J.length>1;if(me||(X.__webglTexture===void 0&&(X.__webglTexture=t.createTexture()),X.__version=E.version,s.memory.textures++),de){N.__webglFramebuffer=[];for(let O=0;O<6;O++)if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer[O]=[];for(let ce=0;ce<E.mipmaps.length;ce++)N.__webglFramebuffer[O][ce]=t.createFramebuffer()}else N.__webglFramebuffer[O]=t.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer=[];for(let O=0;O<E.mipmaps.length;O++)N.__webglFramebuffer[O]=t.createFramebuffer()}else N.__webglFramebuffer=t.createFramebuffer();if(me)for(let O=0,ce=J.length;O<ce;O++){let ge=r.get(J[O]);ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture(),s.memory.textures++)}if(R.samples>0&&L(R)===!1){N.__webglMultisampledFramebuffer=t.createFramebuffer(),N.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let O=0;O<J.length;O++){let ce=J[O];N.__webglColorRenderbuffer[O]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,N.__webglColorRenderbuffer[O]);let ge=n.convert(ce.format,ce.colorSpace),Ce=n.convert(ce.type),ne=y(ce.internalFormat,ge,Ce,ce.normalized,ce.colorSpace,R.isXRRenderTarget===!0),Ue=Qe(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue,ne,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+O,t.RENDERBUFFER,N.__webglColorRenderbuffer[O])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=t.createRenderbuffer(),tt(N.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(de){i.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture),Y(t.TEXTURE_CUBE_MAP,E);for(let O=0;O<6;O++)if(E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)Ne(N.__webglFramebuffer[O][ce],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+O,ce);else Ne(N.__webglFramebuffer[O],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(E)&&M(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(me){for(let O=0,ce=J.length;O<ce;O++){let ge=J[O],Ce=r.get(ge),ne=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(ne,Ce.__webglTexture),Y(ne,ge),Ne(N.__webglFramebuffer,R,ge,t.COLOR_ATTACHMENT0+O,ne,0),m(ge)&&M(ne)}i.unbindTexture()}else{let O=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(O,X.__webglTexture),Y(O,E),E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)Ne(N.__webglFramebuffer[ce],R,E,t.COLOR_ATTACHMENT0,O,ce);else Ne(N.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,O,0);m(E)&&M(O),i.unbindTexture()}R.depthBuffer&&oe(R)}function Te(R){let E=R.textures;for(let N=0,X=E.length;N<X;N++){let J=E[N];if(m(J)){let de=x(R),me=r.get(J).__webglTexture;i.bindTexture(de,me),M(de),i.unbindTexture()}}}let Pe=[],He=[];function Je(R){if(R.samples>0){if(L(R)===!1){let E=R.textures,N=R.width,X=R.height,J=t.COLOR_BUFFER_BIT,de=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=r.get(R),O=E.length>1;if(O)for(let ge=0;ge<E.length;ge++)i.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let ce=R.texture.mipmaps;ce&&ce.length>0?i.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):i.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),O){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[ge]);let Ce=r.get(E[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ce,0)}t.blitFramebuffer(0,0,N,X,0,0,N,X,J,t.NEAREST),l===!0&&(Pe.length=0,He.length=0,Pe.push(t.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Pe.push(de),He.push(de),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,He)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Pe))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),O)for(let ge=0;ge<E.length;ge++){i.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,me.__webglColorRenderbuffer[ge]);let Ce=r.get(E[ge]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,Ce,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function Qe(R){return Math.min(a.maxSamples,R.samples)}function L(R){let E=r.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(R){let E=s.render.frame;c.get(R)!==E&&(c.set(R,E),R.update())}function ot(R,E){let N=R.colorSpace,X=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==bo&&N!==Gr&&(ct.getTransfer(N)===xt?(X!==ji||J!==Pi)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",N)),E}function rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=q,this.getTextureUnits=G,this.setTextureUnits=W,this.setTexture2D=ee,this.setTexture2DArray=Q,this.setTexture3D=ie,this.setTextureCube=pe,this.rebindTextures=he,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=L,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function mS(t,e){function i(r,a=Gr){let n,s=ct.getTransfer(a);if(r===Pi)return t.UNSIGNED_BYTE;if(r===gc)return t.UNSIGNED_SHORT_4_4_4_4;if(r===vc)return t.UNSIGNED_SHORT_5_5_5_1;if(r===tm)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===im)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===Qp)return t.BYTE;if(r===em)return t.SHORT;if(r===Zn)return t.UNSIGNED_SHORT;if(r===fc)return t.INT;if(r===rr)return t.UNSIGNED_INT;if(r===Xi)return t.FLOAT;if(r===Er)return t.HALF_FLOAT;if(r===rm)return t.ALPHA;if(r===am)return t.RGB;if(r===ji)return t.RGBA;if(r===br)return t.DEPTH_COMPONENT;if(r===ca)return t.DEPTH_STENCIL;if(r===xc)return t.RED;if(r===yc)return t.RED_INTEGER;if(r===pa)return t.RG;if(r===_c)return t.RG_INTEGER;if(r===Mc)return t.RGBA_INTEGER;if(r===uo||r===po||r===mo||r===fo)if(s===xt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===uo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===po)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===mo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===uo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===po)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===mo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ah||r===Ch||r===Ih||r===Ph)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Ah)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ch)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ih)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ph)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Lh||r===Dh||r===Nh||r===Hh||r===Oh||r===yo||r===Uh)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Lh||r===Dh)return s===xt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Nh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Hh)return n.COMPRESSED_R11_EAC;if(r===Oh)return n.COMPRESSED_SIGNED_R11_EAC;if(r===yo)return n.COMPRESSED_RG11_EAC;if(r===Uh)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Bh||r===Fh||r===kh||r===zh||r===Gh||r===Vh||r===Wh||r===Xh||r===jh||r===qh||r===$h||r===Yh||r===Zh||r===Kh)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Bh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$h)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kh)return s===xt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Jh||r===Qh||r===ec)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(r===Jh)return s===xt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Qh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ec)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tc||r===ic||r===_o||r===rc)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(r===tc)return n.COMPRESSED_RED_RGTC1_EXT;if(r===ic)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_o)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rc)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Kn?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:i}}var fS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gS=`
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

}`,vS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Rm(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ar({vertexShader:fS,fragmentShader:gS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new jr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xS=class extends va{constructor(t,e){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",v=new vS,f={},m=e.getContextAttributes(),M=null,x=null,y=[],w=[],S=new te,A=null,_=new Ei;_.viewport=new Nt;let b=new Ei;b.viewport=new Nt;let D=[_,b],I=new x1,B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=y[Y];return le===void 0&&(le=new Vl,y[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=y[Y];return le===void 0&&(le=new Vl,y[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=y[Y];return le===void 0&&(le=new Vl,y[Y]=le),le.getHandSpace()};function G(Y){let le=w.indexOf(Y.inputSource);if(le===-1)return;let Me=y[le];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,l||n),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<y.length;Y++){let le=w[Y];le!==null&&(w[Y]=null,y[Y].disconnect(le))}B=null,q=null,v.reset();for(let Y in f)delete f[Y];t.setRenderTarget(M),d=null,u=null,c=null,r=null,x=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(r,e)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",W),r.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Me=null,se=null;m.depth&&(se=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,le=m.stencil?ca:br,Me=m.stencil?Kn:rr);let Ae={colorFormat:e.RGBA8,depthFormat:se,scaleFactor:a};c=this.getBinding(),u=c.createProjectionLayer(Ae),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ir(u.textureWidth,u.textureHeight,{format:ji,type:Pi,depthTexture:new sn(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,e,le),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ir(d.framebufferWidth,d.framebufferHeight,{format:ji,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),ft.setContext(r),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Y){for(let le=0;le<Y.removed.length;le++){let Me=Y.removed[le],se=w.indexOf(Me);se>=0&&(w[se]=null,y[se].disconnect(Me))}for(let le=0;le<Y.added.length;le++){let Me=Y.added[le],se=w.indexOf(Me);if(se===-1){for(let De=0;De<y.length;De++)if(De>=w.length){w.push(Me),se=De;break}else if(w[De]===null){w[De]=Me,se=De;break}if(se===-1)break}let Ae=y[se];Ae&&Ae.connect(Me)}}let z=new C,ee=new C;function Q(Y,le,Me){z.setFromMatrixPosition(le.matrixWorld),ee.setFromMatrixPosition(Me.matrixWorld);let se=z.distanceTo(ee),Ae=le.projectionMatrix.elements,De=Me.projectionMatrix.elements,Ne=Ae[14]/(Ae[10]-1),tt=Ae[14]/(Ae[10]+1),K=(Ae[9]+1)/Ae[5],oe=(Ae[9]-1)/Ae[5],he=(Ae[8]-1)/Ae[0],be=(De[8]+1)/De[0],Te=Ne*he,Pe=Ne*be,He=se/(-he+be),Je=He*-he;if(le.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Je),Y.translateZ(He),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Qe=Ne+He,L=tt+He,Dt=Te-Je,ot=Pe+(se-Je),rt=K*tt/L*Qe,R=oe*tt/L*Qe;Y.projectionMatrix.makePerspective(Dt,ot,rt,R,Qe,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ie(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let le=Y.near,Me=Y.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),I.near=b.near=_.near=le,I.far=b.far=_.far=Me,(B!==I.near||q!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,q=I.far),I.layers.mask=Y.layers.mask|6,_.layers.mask=I.layers.mask&-5,b.layers.mask=I.layers.mask&-3;let se=Y.parent,Ae=I.cameras;ie(I,se);for(let De=0;De<Ae.length;De++)ie(Ae[De],se);Ae.length===2?Q(I,_,b):I.projectionMatrix.copy(_.projectionMatrix),pe(Y,I,se)};function pe(Y,le,Me){Me===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qn*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Y){o=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(Y){return f[Y]};let Ee=null;function dt(Y,le){if(h=le.getViewerPose(l||n),p=le,h!==null){let Me=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let se=!1;Me.length!==I.cameras.length&&(I.cameras.length=0,se=!0);for(let De=0;De<Me.length;De++){let Ne=Me[De],tt=null;if(d!==null)tt=d.getViewport(Ne);else{let oe=c.getViewSubImage(u,Ne);tt=oe.viewport,De===0&&(t.setRenderTargetTextures(x,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(x))}let K=D[De];K===void 0&&(K=new Ei,K.layers.enable(De),K.viewport=new Nt,D[De]=K),K.matrix.fromArray(Ne.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ne.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(tt.x,tt.y,tt.width,tt.height),De===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),se===!0&&I.cameras.push(K)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){c=i.getBinding();let De=c.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&v.init(De,r.renderState)}if(Ae&&Ae.includes("camera-access")&&g){t.state.unbindTexture(),c=i.getBinding();for(let De=0;De<Me.length;De++){let Ne=Me[De].camera;if(Ne){let tt=f[Ne];tt||(tt=new Rm,f[Ne]=tt);let K=c.getCameraImage(Ne);tt.sourceTexture=K}}}}for(let Me=0;Me<y.length;Me++){let se=w[Me],Ae=y[Me];se!==null&&Ae!==void 0&&Ae.update(se,le,l||n)}Ee&&Ee(Y,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null}let ft=new df;ft.setAnimationLoop(dt),this.setAnimationLoop=function(Y){Ee=Y},this.dispose=function(){}}},yS=new st,yf=new et;yf.set(-1,0,0,0,1,0,0,0,1);function _S(t,e){function i(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,af(t)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,M,x,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),u(f,m)):m.isMeshPhongMaterial?(n(f,m),c(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),v(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,M,x):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,i(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Kt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,i(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Kt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,i(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,i(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=e.get(m),x=M.envMap,y=M.envMapRotation;x&&(f.envMap.value=x,f.envMapRotation.value.setFromMatrix4(yS.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(yf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,M,x){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=x*.5,m.map&&(f.map.value=m.map,i(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let M=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function MS(t,e,i,r){let a={},n={},s=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let S=w.program;r.uniformBlockBinding(y,S)}function h(y,w){let S=a[y.id];S===void 0&&(f(y),S=c(y),a[y.id]=S,y.addEventListener("dispose",M));let A=w.program;r.updateUBOMapping(y,A);let _=e.render.frame;n[y.id]!==_&&(d(y),n[y.id]=_)}function c(y){let w=u();y.__bindingPointIndex=w;let S=t.createBuffer(),A=y.__size,_=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,A,_),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,w,S),S}function u(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let w=a[y.id],S=y.uniforms,A=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,w);for(let _=0,b=S.length;_<b;_++){let D=S[_];if(Array.isArray(D))for(let I=0,B=D.length;I<B;I++)p(D[I],_,I,A);else p(D,_,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(y,w,S,A){if(v(y,w,S,A)===!0){let _=y.__offset,b=y.value;if(Array.isArray(b)){let D=0;for(let I=0;I<b.length;I++){let B=b[I],q=m(B);g(B,y.__data,D),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(D+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(b,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,_,y.__data)}}function g(y,w,S){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,S)}function v(y,w,S,A){let _=y.value,b=w+"_"+S;if(A[b]===void 0)return typeof _=="number"||typeof _=="boolean"?A[b]=_:ArrayBuffer.isView(_)?A[b]=_.slice():A[b]=_.clone(),!0;{let D=A[b];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return A[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(D.equals(_)===!1)return D.copy(_),!0}}return!1}function f(y){let w=y.uniforms,S=0,A=16;for(let b=0,D=w.length;b<D;b++){let I=Array.isArray(w[b])?w[b]:[w[b]];for(let B=0,q=I.length;B<q;B++){let G=I[B],W=Array.isArray(G.value)?G.value:[G.value];for(let $=0,z=W.length;$<z;$++){let ee=W[$],Q=m(ee),ie=S%A,pe=ie%Q.boundary,Ee=ie+pe;S+=pe,Ee!==0&&A-Ee<Q.storage&&(S+=A-Ee),G.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=Q.storage}}}let _=S%A;return _>0&&(S+=A-_),y.__size=S,y.__cache={},this}function m(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),w}function M(y){let w=y.target;w.removeEventListener("dispose",M);let S=s.indexOf(w.__bindingPointIndex);s.splice(S,1),t.deleteBuffer(a[w.id]),delete a[w.id],delete n[w.id]}function x(){for(let y in a)t.deleteBuffer(a[y]);s=[],a={},n={}}return{bind:l,update:h,dispose:x}}var ES=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function bS(){return Ji===null&&(Ji=new bm(ES,16,16,pa,Er),Ji.name="DFG_LUT",Ji.minFilter=di,Ji.magFilter=di,Ji.wrapS=yr,Ji.wrapT=yr,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var _f=class{constructor(t={}){let{canvas:e=yx(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let g=d,v=new Set([Mc,_c,yc]),f=new Set([Pi,rr,Zn,Kn,gc,vc]),m=new Uint32Array(4),M=new Int32Array(4),x=new C,y=null,w=null,S=[],A=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,D=!1,I=null,B=null,q=null,G=null;this._outputColorSpace=Mi;let W=0,$=0,z=null,ee=-1,Q=null,ie=new Nt,pe=new Nt,Ee=null,dt=new Ze(0),ft=0,Y=e.width,le=e.height,Me=1,se=null,Ae=null,De=new Nt(0,0,Y,le),Ne=new Nt(0,0,Y,le),tt=!1,K=new nn,oe=!1,he=!1,be=new st,Te=new C,Pe=new Nt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Qe(){return z===null?Me:1}let L=i;function Dt(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r185"),e.addEventListener("webglcontextlost",Ge,!1),e.addEventListener("webglcontextrestored",mi,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),L===null){let U="webgl2";if(L=Dt(U,T),L===null)throw Dt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(T){throw ze("WebGLRenderer: "+T.message),T}let ot,rt,R,E,N,X,J,de,me,O,ce,ge,Ce,ne,Ue,Be,$e,vt,H,Z,re,Se,Ie;function ae(){ot=new bE(L),ot.init(),re=new mS(L,ot),rt=new fE(L,ot,t,re),R=new dS(L,ot),rt.reversedDepthBuffer&&u&&R.buffers.depth.setReversed(!0),B=L.createFramebuffer(),q=L.createFramebuffer(),G=L.createFramebuffer(),E=new wE(L),N=new Jb,X=new pS(L,ot,R,N,rt,re,E),J=new EE(b),de=new I1(L),Se=new pE(L,de),me=new SE(L,de,E,Se),O=new AE(L,me,de,Se,E),vt=new RE(L,rt,X),Ue=new gE(N),ce=new Kb(b,J,ot,rt,Se,Ue),ge=new _S(b,N),Ce=new eS,ne=new sS(ot),$e=new dE(b,J,R,O,p,o),Be=new uS(b,O,rt),Ie=new MS(L,E,rt,R),H=new mE(L,ot,E),Z=new TE(L,ot,E),E.programs=ce.programs,b.capabilities=rt,b.extensions=ot,b.properties=N,b.renderLists=Ce,b.shadowMap=Be,b.state=R,b.info=E}ae(),g!==Pi&&(_=new IE(g,e.width,e.height,s,r,a));let ye=new xS(b,L);this.xr=ye,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(T){T!==void 0&&(Me=T,this.setSize(Y,le,!1))},this.getSize=function(T){return T.set(Y,le)},this.setSize=function(T,U,j=!0){if(ye.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,le=U,e.width=Math.floor(T*Me),e.height=Math.floor(U*Me),j===!0&&(e.style.width=T+"px",e.style.height=U+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Y*Me,le*Me).floor()},this.setDrawingBufferSize=function(T,U,j){Y=T,le=U,Me=j,e.width=Math.floor(T*j),e.height=Math.floor(U*j),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(g===Pi){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,U,j,V){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,U,j,V),R.viewport(ie.copy(De).multiplyScalar(Me).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,U,j,V){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,U,j,V),R.scissor(pe.copy(Ne).multiplyScalar(Me).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(T){R.setScissorTest(tt=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,j=!0){let V=0;if(T){let k=!1;if(z!==null){let ue=z.texture.format;k=v.has(ue)}if(k){let ue=z.texture.type,_e=f.has(ue),we=$e.getClearColor(),Re=$e.getClearAlpha(),We=we.r,at=we.g,lt=we.b;_e?(m[0]=We,m[1]=at,m[2]=lt,m[3]=Re,L.clearBufferuiv(L.COLOR,0,m)):(M[0]=We,M[1]=at,M[2]=lt,M[3]=Re,L.clearBufferiv(L.COLOR,0,M))}else V|=L.COLOR_BUFFER_BIT}U&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ge,!1),e.removeEventListener("webglcontextrestored",mi,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),$e.dispose(),Ce.dispose(),ne.dispose(),N.dispose(),J.dispose(),O.dispose(),Se.dispose(),Ie.dispose(),ce.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Td),ye.removeEventListener("sessionend",wd),Qr.stop()};function Ge(T){T.preventDefault(),wo("WebGLRenderer: Context Lost."),D=!0}function mi(){wo("WebGLRenderer: Context Restored."),D=!1;let T=E.autoReset,U=Be.enabled,j=Be.autoUpdate,V=Be.needsUpdate,k=Be.type;ae(),E.autoReset=T,Be.enabled=U,Be.autoUpdate=j,Be.needsUpdate=V,Be.type=k}function Ct(T){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yi(T){let U=T.target;U.removeEventListener("dispose",Yi),pr(U)}function pr(T){Dv(T),N.remove(T)}function Dv(T){let U=N.get(T).programs;U!==void 0&&(U.forEach(function(j){ce.releaseProgram(j)}),T.isShaderMaterial&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,j,V,k,ue){U===null&&(U=He);let _e=k.isMesh&&k.matrixWorld.determinantAffine()<0,we=Ov(T,U,j,V,k);R.setMaterial(V,_e);let Re=j.index,We=1;if(V.wireframe===!0){if(Re=me.getWireframeAttribute(j),Re===void 0)return;We=2}let at=j.drawRange,lt=j.attributes.position,Fe=at.start*We,It=(at.start+at.count)*We;ue!==null&&(Fe=Math.max(Fe,ue.start*We),It=Math.min(It,(ue.start+ue.count)*We)),Re!==null?(Fe=Math.max(Fe,0),It=Math.min(It,Re.count)):lt!=null&&(Fe=Math.max(Fe,0),It=Math.min(It,lt.count));let Wt=It-Fe;if(Wt<0||Wt===1/0)return;Se.setup(k,V,we,j,Re);let Bt,Pt=H;if(Re!==null&&(Bt=de.get(Re),Pt=Z,Pt.setIndex(Bt)),k.isMesh)V.wireframe===!0?(R.setLineWidth(V.wireframeLinewidth*Qe()),Pt.setMode(L.LINES)):Pt.setMode(L.TRIANGLES);else if(k.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),R.setLineWidth(zt*Qe()),k.isLineSegments?Pt.setMode(L.LINES):k.isLineLoop?Pt.setMode(L.LINE_LOOP):Pt.setMode(L.LINE_STRIP)}else k.isPoints?Pt.setMode(L.POINTS):k.isSprite&&Pt.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Pt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let zt=k._multiDrawStarts,Le=k._multiDrawCounts,Ai=k._multiDrawCount,ea=Re?de.get(Re).bytesPerElement:1,Ni=N.get(V).currentProgram.getUniforms();for(let Zi=0;Zi<Ai;Zi++)Ni.setValue(L,"_gl_DrawID",Zi),Pt.render(zt[Zi]/ea,Le[Zi])}else if(k.isInstancedMesh)Pt.renderInstances(Fe,Wt,k.count);else if(j.isInstancedBufferGeometry){let zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,zt);Pt.renderInstances(Fe,Wt,Le)}else Pt.render(Fe,Wt)};function Sd(T,U,j){T.transparent===!0&&T.side===Ye&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Is(T,U,j),T.side=Wr,T.needsUpdate=!0,Is(T,U,j),T.side=Ye):Is(T,U,j)}this.compile=function(T,U,j=null){j===null&&(j=T),w=ne.get(j),w.init(U),A.push(w),j.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),T!==j&&T.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),w.setupLights();let V=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ue=k.material;if(ue)if(Array.isArray(ue))for(let _e=0;_e<ue.length;_e++){let we=ue[_e];Sd(we,j,k),V.add(we)}else Sd(ue,j,k),V.add(ue)}),w=A.pop(),V},this.compileAsync=function(T,U,j=null){let V=this.compile(T,U,j);return new Promise(k=>{function ue(){if(V.forEach(function(_e){N.get(_e).currentProgram.isReady()&&V.delete(_e)}),V.size===0){k(T);return}setTimeout(ue,10)}ot.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ll=null;function Nv(T){Ll&&Ll(T)}function Td(){Qr.stop()}function wd(){Qr.start()}let Qr=new df;Qr.setAnimationLoop(Nv),typeof self<"u"&&Qr.setContext(self),this.setAnimationLoop=function(T){Ll=T,ye.setAnimationLoop(T),T===null?Qr.stop():Qr.start()},ye.addEventListener("sessionstart",Td),ye.addEventListener("sessionend",wd),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(T,U);let j=ye.enabled===!0&&ye.isPresenting===!0,V=_!==null&&(z===null||j)&&_.begin(b,z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(U),U=ye.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,U,z),w=ne.get(T,A.length),w.init(U),w.state.textureUnits=X.getTextureUnits(),A.push(w),be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(be,qi,U.reversedDepth),he=this.localClippingEnabled,oe=Ue.init(this.clippingPlanes,he),y=Ce.get(T,S.length),y.init(),S.push(y),ye.enabled===!0&&ye.isPresenting===!0){let ue=b.xr.getDepthSensingMesh();ue!==null&&Dl(ue,U,-1/0,b.sortObjects)}Dl(T,U,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(se,Ae,U.reversedDepth),Je=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Je&&$e.addToRenderList(y,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Ue.beginShadows();let k=w.state.shadowsArray;if(Be.render(k,T,U),oe===!0&&Ue.endShadows(),(V&&_.hasRenderPass())===!1){let ue=y.opaque,_e=y.transmissive;if(w.setupLights(),U.isArrayCamera){let we=U.cameras;if(_e.length>0)for(let Re=0,We=we.length;Re<We;Re++){let at=we[Re];Ad(ue,_e,T,at)}Je&&$e.render(T);for(let Re=0,We=we.length;Re<We;Re++){let at=we[Re];Rd(y,T,at,at.viewport)}}else _e.length>0&&Ad(ue,_e,T,U),Je&&$e.render(T),Rd(y,T,U)}z!==null&&$===0&&(X.updateMultisampleRenderTarget(z),X.updateRenderTargetMipmap(z)),V&&_.end(b),T.isScene===!0&&T.onAfterRender(b,T,U),Se.resetDefaultState(),ee=-1,Q=null,A.pop(),A.length>0?(w=A[A.length-1],X.setTextureUnits(w.state.textureUnits),oe===!0&&Ue.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?y=S[S.length-1]:y=null,I!==null&&I.renderEnd()};function Dl(T,U,j,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLightProbeGrid)w.pushLightProbeGrid(T);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){V&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(be);let ue=O.update(T),_e=T.material;_e.visible&&y.push(T,ue,_e,j,Pe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let ue=O.update(T),_e=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Pe.copy(ue.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(be)),Array.isArray(_e)){let we=ue.groups;for(let Re=0,We=we.length;Re<We;Re++){let at=we[Re],lt=_e[at.materialIndex];lt&&lt.visible&&y.push(T,ue,lt,j,Pe.z,at)}}else _e.visible&&y.push(T,ue,_e,j,Pe.z,null)}}let k=T.children;for(let ue=0,_e=k.length;ue<_e;ue++)Dl(k[ue],U,j,V)}function Rd(T,U,j,V){let{opaque:k,transmissive:ue,transparent:_e}=T;w.setupLightsView(j),oe===!0&&Ue.setGlobalState(b.clippingPlanes,j),V&&R.viewport(ie.copy(V)),k.length>0&&Cs(k,U,j),ue.length>0&&Cs(ue,U,j),_e.length>0&&Cs(_e,U,j),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ad(T,U,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let lt=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new ir(1,1,{generateMipmaps:!0,type:lt?Er:Pi,minFilter:ha,samples:Math.max(4,rt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let k=w.state.transmissionRenderTarget[V.id],ue=V.viewport||ie;k.setSize(ue.z*b.transmissionResolutionScale,ue.w*b.transmissionResolutionScale);let _e=b.getRenderTarget(),we=b.getActiveCubeFace(),Re=b.getActiveMipmapLevel();b.setRenderTarget(k),b.getClearColor(dt),ft=b.getClearAlpha(),ft<1&&b.setClearColor(16777215,.5),b.clear(),Je&&$e.render(j);let We=b.toneMapping;b.toneMapping=er;let at=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),oe===!0&&Ue.setGlobalState(b.clippingPlanes,V),Cs(T,j,V),X.updateMultisampleRenderTarget(k),X.updateRenderTargetMipmap(k),ot.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Fe=0,It=U.length;Fe<It;Fe++){let Wt=U[Fe],{object:Bt,geometry:Pt,material:zt,group:Le}=Wt;if(zt.side===Ye&&Bt.layers.test(V.layers)){let Ai=zt.side;zt.side=Kt,zt.needsUpdate=!0,Cd(Bt,j,V,Pt,zt,Le),zt.side=Ai,zt.needsUpdate=!0,lt=!0}}lt===!0&&(X.updateMultisampleRenderTarget(k),X.updateRenderTargetMipmap(k))}b.setRenderTarget(_e,we,Re),b.setClearColor(dt,ft),at!==void 0&&(V.viewport=at),b.toneMapping=We}function Cs(T,U,j){let V=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ue=T.length;k<ue;k++){let _e=T[k],{object:we,geometry:Re,group:We}=_e,at=_e.material;at.allowOverride===!0&&V!==null&&(at=V),we.layers.test(j.layers)&&Cd(we,U,j,Re,at,We)}}function Cd(T,U,j,V,k,ue){T.onBeforeRender(b,U,j,V,k,ue),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(b,U,j,V,T,ue),k.transparent===!0&&k.side===Ye&&k.forceSinglePass===!1?(k.side=Kt,k.needsUpdate=!0,b.renderBufferDirect(j,U,V,k,T,ue),k.side=Wr,k.needsUpdate=!0,b.renderBufferDirect(j,U,V,k,T,ue),k.side=Ye):b.renderBufferDirect(j,U,V,k,T,ue),T.onAfterRender(b,U,j,V,k,ue)}function Is(T,U,j){U.isScene!==!0&&(U=He);let V=N.get(T),k=w.state.lights,ue=w.state.shadowsArray,_e=k.state.version,we=ce.getParameters(T,k.state,ue,U,j,w.state.lightProbeGridArray),Re=ce.getProgramCacheKey(we),We=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let at=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=J.get(T.envMap||V.environment,at),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",Yi),We=new Map,V.programs=We);let lt=We.get(Re);if(lt!==void 0){if(V.currentProgram===lt&&V.lightsStateVersion===_e)return Pd(T,we),lt}else we.uniforms=ce.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,j,we),T.onBeforeCompile(we,b),lt=ce.acquireProgram(we,Re),We.set(Re,lt),V.uniforms=we.uniforms;let Fe=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=Ue.uniform),Pd(T,we),V.needsLights=Bv(T),V.lightsStateVersion=_e,V.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.lightProbe.value=k.state.probe,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=lt,V.uniformsList=null,lt}function Id(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=xo.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Pd(T,U){let j=N.get(T);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Hv(T,U){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;x.setFromMatrixPosition(U.matrixWorld);for(let j=0,V=T.length;j<V;j++){let k=T[j];if(k.texture!==null&&k.boundingBox.containsPoint(x))return k}return null}function Ov(T,U,j,V,k){U.isScene!==!0&&(U=He),X.resetTextureUnits();let ue=U.fog,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,we=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ct.workingColorSpace,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,We=J.get(V.envMap||_e,Re),at=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,lt=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!j.morphAttributes.position,It=!!j.morphAttributes.normal,Wt=!!j.morphAttributes.color,Bt=er;V.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Bt=b.toneMapping);let Pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,zt=Pt!==void 0?Pt.length:0,Le=N.get(V),Ai=w.state.lights;if(oe===!0&&(he===!0||T!==Q)){let Mt=T===Q&&V.id===ee;Ue.setState(V,T,Mt)}let ea=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ai.state.version||Le.outputColorSpace!==we||k.isBatchedMesh&&Le.batching===!1||!k.isBatchedMesh&&Le.batching===!0||k.isBatchedMesh&&Le.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Le.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Le.instancing===!1||!k.isInstancedMesh&&Le.instancing===!0||k.isSkinnedMesh&&Le.skinning===!1||!k.isSkinnedMesh&&Le.skinning===!0||k.isInstancedMesh&&Le.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Le.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Le.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Le.instancingMorph===!1&&k.morphTexture!==null||Le.envMap!==We||V.fog===!0&&Le.fog!==ue||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Ue.numPlanes||Le.numIntersection!==Ue.numIntersection)||Le.vertexAlphas!==at||Le.vertexTangents!==lt||Le.morphTargets!==Fe||Le.morphNormals!==It||Le.morphColors!==Wt||Le.toneMapping!==Bt||Le.morphTargetsCount!==zt||!!Le.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ea=!0):(ea=!0,Le.__version=V.version);let Ni=Le.currentProgram;ea===!0&&(Ni=Is(V,U,k),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Ni,Le));let Zi=!1,Nr=!1,wa=!1,St=Ni.getUniforms(),Xt=Le.uniforms;if(R.useProgram(Ni.program)&&(Zi=!0,Nr=!0,wa=!0),V.id!==ee&&(ee=V.id,Nr=!0),Le.needsLights){let Mt=Hv(w.state.lightProbeGridArray,k);Le.lightProbeGrid!==Mt&&(Le.lightProbeGrid=Mt,Nr=!0)}if(Zi||Q!==T){R.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(L,"projectionMatrix",T.projectionMatrix),St.setValue(L,"viewMatrix",T.matrixWorldInverse);let Mt=St.map.cameraPosition;Mt!==void 0&&Mt.setValue(L,Te.setFromMatrixPosition(T.matrixWorld)),rt.logarithmicDepthBuffer&&St.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Nr=!0,wa=!0)}if(Le.needsLights&&(Ai.state.directionalShadowMap.length>0&&St.setValue(L,"directionalShadowMap",Ai.state.directionalShadowMap,X),Ai.state.spotShadowMap.length>0&&St.setValue(L,"spotShadowMap",Ai.state.spotShadowMap,X),Ai.state.pointShadowMap.length>0&&St.setValue(L,"pointShadowMap",Ai.state.pointShadowMap,X)),k.isSkinnedMesh){St.setOptional(L,k,"bindMatrix"),St.setOptional(L,k,"bindMatrixInverse");let Mt=k.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),St.setValue(L,"boneTexture",Mt.boneTexture,X))}k.isBatchedMesh&&(St.setOptional(L,k,"batchingTexture"),St.setValue(L,"batchingTexture",k._matricesTexture,X),St.setOptional(L,k,"batchingIdTexture"),St.setValue(L,"batchingIdTexture",k._indirectTexture,X),St.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&St.setValue(L,"batchingColorTexture",k._colorsTexture,X));let Hr=j.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&vt.update(k,j,Ni),(Nr||Le.receiveShadow!==k.receiveShadow)&&(Le.receiveShadow=k.receiveShadow,St.setValue(L,"receiveShadow",k.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Xt.envMapIntensity.value=U.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=bS()),Nr){if(St.setValue(L,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&Uv(Xt,wa),ue&&V.fog===!0&&ge.refreshFogUniforms(Xt,ue),ge.refreshMaterialUniforms(Xt,V,Me,le,w.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.lightProbeGrid){let Mt=Le.lightProbeGrid;Xt.probesSH.value=Mt.texture,Xt.probesMin.value.copy(Mt.boundingBox.min),Xt.probesMax.value.copy(Mt.boundingBox.max),Xt.probesResolution.value.copy(Mt.resolution)}xo.upload(L,Id(Le),Xt,X)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xo.upload(L,Id(Le),Xt,X),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(L,"center",k.center),St.setValue(L,"modelViewMatrix",k.modelViewMatrix),St.setValue(L,"normalMatrix",k.normalMatrix),St.setValue(L,"modelMatrix",k.matrixWorld),V.uniformsGroups!==void 0){let Mt=V.uniformsGroups;for(let Ln=0,Ra=Mt.length;Ln<Ra;Ln++){let Ld=Mt[Ln];Ie.update(Ld,Ni),Ie.bind(Ld,Ni)}}return Ni}function Uv(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Bv(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,U,j){let V=N.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),N.get(T.texture).__webglTexture=U,N.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let j=N.get(T);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,j=0){z=T,W=U,$=j;let V=null,k=!1,ue=!1;if(T){let _e=N.get(T);if(_e.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(T.viewport),pe.copy(T.scissor),Ee=T.scissorTest,R.viewport(ie),R.scissor(pe),R.setScissorTest(Ee),ee=-1;return}else if(_e.__webglFramebuffer===void 0)X.setupRenderTarget(T);else if(_e.__hasExternalTextures)X.rebindTextures(T,N.get(T.texture).__webglTexture,N.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(_e.__boundDepthTexture!==We){if(We!==null&&N.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ue=!0);let Re=N.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?V=Re[U][j]:V=Re[U],k=!0):T.samples>0&&X.useMultisampledRTT(T)===!1?V=N.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?V=Re[j]:V=Re,ie.copy(T.viewport),pe.copy(T.scissor),Ee=T.scissorTest}else ie.copy(De).multiplyScalar(Me).floor(),pe.copy(Ne).multiplyScalar(Me).floor(),Ee=tt;if(j!==0&&(V=B),R.bindFramebuffer(L.FRAMEBUFFER,V)&&R.drawBuffers(T,V),R.viewport(ie),R.scissor(pe),R.setScissorTest(Ee),k){let _e=N.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,j)}else if(ue){let _e=U;for(let we=0;we<T.textures.length;we++){let Re=N.get(T.textures[we]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+we,Re.__webglTexture,j,_e)}}else if(T!==null&&j!==0){let _e=N.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,j)}ee=-1},this.readRenderTargetPixels=function(T,U,j,V,k,ue,_e,we=0){if(!(T&&T.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=N.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){R.bindFramebuffer(L.FRAMEBUFFER,Re);try{let We=T.textures[we],at=We.format,lt=We.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),!rt.textureFormatReadable(at)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(lt)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&j>=0&&j<=T.height-k&&L.readPixels(U,j,V,k,re.convert(at),re.convert(lt),ue)}finally{let We=z!==null?N.get(z).__webglFramebuffer:null;R.bindFramebuffer(L.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,U,j,V,k,ue,_e,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=N.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re)if(U>=0&&U<=T.width-V&&j>=0&&j<=T.height-k){R.bindFramebuffer(L.FRAMEBUFFER,Re);let We=T.textures[we],at=We.format,lt=We.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),!rt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),L.readPixels(U,j,V,k,re.convert(at),re.convert(lt),0);let It=z!==null?N.get(z).__webglFramebuffer:null;R.bindFramebuffer(L.FRAMEBUFFER,It);let Wt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _x(L,Wt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(Fe),L.deleteSync(Wt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,j=0){let V=Math.pow(2,-j),k=Math.floor(T.image.width*V),ue=Math.floor(T.image.height*V),_e=U!==null?U.x:0,we=U!==null?U.y:0;X.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,_e,we,k,ue),R.unbindTexture()},this.copyTextureToTexture=function(T,U,j=null,V=null,k=0,ue=0){let _e,we,Re,We,at,lt,Fe,It,Wt,Bt=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(j!==null)_e=j.max.x-j.min.x,we=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,at=j.min.y,lt=j.isBox3?j.min.z:0;else{let Xt=Math.pow(2,-k);_e=Math.floor(Bt.width*Xt),we=Math.floor(Bt.height*Xt),T.isDataArrayTexture?Re=Bt.depth:T.isData3DTexture?Re=Math.floor(Bt.depth*Xt):Re=1,We=0,at=0,lt=0}V!==null?(Fe=V.x,It=V.y,Wt=V.z):(Fe=0,It=0,Wt=0);let Pt=re.convert(U.format),zt=re.convert(U.type),Le;U.isData3DTexture?(X.setTexture3D(U,0),Le=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(X.setTexture2DArray(U,0),Le=L.TEXTURE_2D_ARRAY):(X.setTexture2D(U,0),Le=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let Ai=R.getParameter(L.UNPACK_ROW_LENGTH),ea=R.getParameter(L.UNPACK_IMAGE_HEIGHT),Ni=R.getParameter(L.UNPACK_SKIP_PIXELS),Zi=R.getParameter(L.UNPACK_SKIP_ROWS),Nr=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,Bt.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,We),R.pixelStorei(L.UNPACK_SKIP_ROWS,at),R.pixelStorei(L.UNPACK_SKIP_IMAGES,lt);let wa=T.isDataArrayTexture||T.isData3DTexture,St=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Xt=N.get(T),Hr=N.get(U),Mt=N.get(Xt.__renderTarget),Ln=N.get(Hr.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,Mt.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Ra=0;Ra<Re;Ra++)wa&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,N.get(T).__webglTexture,k,lt+Ra),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,N.get(U).__webglTexture,ue,Wt+Ra)),L.blitFramebuffer(We,at,_e,we,Fe,It,_e,we,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||N.has(T)){let Xt=N.get(T),Hr=N.get(U);R.bindFramebuffer(L.READ_FRAMEBUFFER,q),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let Mt=0;Mt<Re;Mt++)wa?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,k,lt+Mt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xt.__webglTexture,k),St?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hr.__webglTexture,ue,Wt+Mt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hr.__webglTexture,ue),k!==0?L.blitFramebuffer(We,at,_e,we,Fe,It,_e,we,L.COLOR_BUFFER_BIT,L.NEAREST):St?L.copyTexSubImage3D(Le,ue,Fe,It,Wt+Mt,We,at,_e,we):L.copyTexSubImage2D(Le,ue,Fe,It,We,at,_e,we);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else St?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Le,ue,Fe,It,Wt,_e,we,Re,Pt,zt,Bt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Le,ue,Fe,It,Wt,_e,we,Re,Pt,Bt.data):L.texSubImage3D(Le,ue,Fe,It,Wt,_e,we,Re,Pt,zt,Bt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,Fe,It,_e,we,Pt,zt,Bt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,Fe,It,Bt.width,Bt.height,Pt,Bt.data):L.texSubImage2D(L.TEXTURE_2D,ue,Fe,It,_e,we,Pt,zt,Bt);R.pixelStorei(L.UNPACK_ROW_LENGTH,Ai),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ea),R.pixelStorei(L.UNPACK_SKIP_PIXELS,Ni),R.pixelStorei(L.UNPACK_SKIP_ROWS,Zi),R.pixelStorei(L.UNPACK_SKIP_IMAGES,Nr),ue===0&&U.generateMipmaps&&L.generateMipmap(Le),R.unbindTexture()},this.initRenderTarget=function(T){N.get(T).__webglFramebuffer===void 0&&X.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?X.setTextureCube(T,0):T.isData3DTexture?X.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?X.setTexture2DArray(T,0):X.setTexture2D(T,0),R.unbindTexture()},this.resetState=function(){W=0,$=0,z=null,R.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(t),e.unpackColorSpace=ct._getUnpackColorSpace()}};var Oo=class extends Po{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new gt;e.deleteAttribute("uv");let i=new ve({side:Kt}),r=new ve,a=new hn(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let n=new P(e,i);n.position.set(-.757,13.219,.717),n.scale.set(31.713,28.305,28.591),this.add(n);let s=new Sm(e,r,6),o=new oi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);let l=new P(e,un(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new P(e,un(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let c=new P(e,un(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new P(e,un(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new P(e,un(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new P(e,un(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(i=>{i.isMesh&&(e.add(i.geometry),e.add(i.material))});for(let i of e)i.dispose()}};function un(t){return new nf({color:0,emissive:16777215,emissiveIntensity:t})}var SS={top:0,right:0,bottom:0,left:0},mn=t=>typeof t=="number"&&Number.isFinite(t),Af=t=>mn(t)&&t>=0,Cf=t=>{if(!t||typeof t!="object")return!1;let e=t;return[e.top,e.right,e.bottom,e.left].every(Af)};function TS(t){if(!t||typeof t!="object")return!1;let e=t;return!!e.viewport&&mn(e.viewport.width)&&e.viewport.width>0&&mn(e.viewport.height)&&e.viewport.height>0&&Cf(e.safeAreaInset)&&Array.isArray(e.exclusions)&&e.exclusions.length<=100&&e.exclusions.every(i=>!!i&&typeof i.id=="string"&&(i.kind==="control"||i.kind==="cutout")&&[i.x,i.y,i.width,i.height].every(Af))}function wS(t,e){let i=mn(e.width)&&e.width>0?e.width:1,r=mn(e.height)&&e.height>0?e.height:1,a=t?.contentLayout;if(!TS(a))return{viewport:{width:i,height:r},safeAreaInset:Cf(t?.contentSafeAreaInset)?{...t.contentSafeAreaInset}:{...SS},exclusions:[]};let n=i/a.viewport.width,s=r/a.viewport.height;return{viewport:{width:i,height:r},safeAreaInset:{top:a.safeAreaInset.top*s,right:a.safeAreaInset.right*n,bottom:a.safeAreaInset.bottom*s,left:a.safeAreaInset.left*n},exclusions:a.exclusions.map(o=>({...o,x:o.x*n,y:o.y*s,width:o.width*n,height:o.height*s}))}}function RS(t,e){if(![t.x,t.y,t.width,t.height].every(mn)||t.width<=0||t.height<=0)return!1;let i=e.safeAreaInset;return t.x<i.left||t.y<i.top||t.x+t.width>e.viewport.width-i.right||t.y+t.height>e.viewport.height-i.bottom?!1:!e.exclusions.some(r=>t.x<r.x+r.width&&t.x+t.width>r.x&&t.y<r.y+r.height&&t.y+t.height>r.y)}var Zc={top:0,right:0,bottom:0,left:0},Mf={id:"local",name:"Player",purchasedItems:[]},Ef={player:Mf,players:[Mf],viewContext:"full_screen",contentSafeAreaInset:Zc,initialGameState:null},AS=5e3,CS=["pointerdown","keydown","touchend"],pn=null,Oc=null,ls=null,kc=!1,cs=!1,_a={master:1,music:1,sfx:1},dn=null,hs=null,zc=new Set,Uo=null,Gc=new Set,Vc=new Set,If=()=>{for(let t of[...Vc])t(or.contentLayout)},Wc=new Set;function Pf(){let t=window;return t.RemixSDK??t.FarcadeSDK??null}function IS(t=2e3){return new Promise(e=>{let i=performance.now()+t,r=()=>{let a=Pf();a||performance.now()>=i?e(a):requestAnimationFrame(r)};r()})}function Xc(t){ls=t,If();let e=t.contentSafeAreaInset??Zc;for(let i of["top","right","bottom","left"])document.documentElement.style.setProperty(`--remix-safe-${i}`,`${e[i]}px`)}function PS(){if(!dn)return;let t=dn.context.currentTime;for(let[e,i]of[[dn.output,cs?0:_a.master],[dn.music,_a.music],[dn.sfx,_a.sfx]])e.gain.cancelScheduledValues(t),e.gain.setValueAtTime(e.gain.value,t),e.gain.linearRampToValueAtTime(i,t+.05)}function Lf(t){let e=t!==cs;if(cs=t,PS(),e)for(let i of[...Wc])i(t)}var Uc=!1,bf=null;function jc(){Uc||(Uc=!0,queueMicrotask(()=>{Uc=!1;let t=pn?.audio;if(!hs||!t)return;let e=[...zc];if(!(Uo&&bf===e.join())){Uo?.(),Uo=null;try{Uo=t.attach({channels:e,apply(i){_a={master:i.master,music:i.music,sfx:i.sfx},Lf(i.muted)}}),bf=e.join()}catch{}}}))}function Sf(t){return pn=t,t.onGameInfo(Xc),t.onToggleMute(e=>Lf(e.isMuted)),t.onPlayAgain(e=>{kc=!1;for(let i of[...Gc])i(e)}),jc(),t.ready().then(e=>(Xc(e),e))}var Df=Number.NEGATIVE_INFINITY,ya=null,Bc=null,qc=!1,Ma=!1,Tf=!1,Kc="",wf=!1,$c=new Set,Yc=new Set,Fo=()=>document.pointerLockElement!=null,ko=()=>Fo()||Ma,LS=()=>navigator.userActivation?.isActive===!0;function Jc(){let t=ko();if(t!==Tf){Tf=t;for(let e of[...$c])e(t)}}function Nf(){Ma&&(Ma=!1,ya&&(ya.style.cursor=Kc),Jc())}function Hf(t){return document.pointerLockElement===t?Promise.resolve(!0):new Promise(e=>{let i=n=>{document.removeEventListener("pointerlockchange",r),document.removeEventListener("pointerlockerror",a),e(n)},r=()=>i(document.pointerLockElement===t),a=()=>i(!1);document.addEventListener("pointerlockchange",r),document.addEventListener("pointerlockerror",a);try{t.requestPointerLock()?.catch?.(()=>i(!1))}catch{i(!1)}})}async function DS(t){return ya=t,await Hf(t)?!0:qc?(Ma=!0,Kc=t.style.cursor,t.style.cursor="none",Jc(),!0):!1}function Bo(){wf||(wf=!0,document.addEventListener("pointerdown",()=>{Df=performance.now(),Ma&&ya&&!Fo()&&Hf(ya)},!0),document.addEventListener("pointermove",t=>{if(!(!ko()||t.movementX===0&&t.movementY===0))for(let e of[...Yc])e(t.movementX,t.movementY)}),document.addEventListener("pointerlockchange",()=>{Fo()&&Ma&&ya&&(Ma=!1,ya.style.cursor=Kc),Jc()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&Nf()}))}var Rf=!1,Fc=null,or={ready(){if(!Oc){Bo(),window.addEventListener("resize",If);let t=Pf();Oc=t?Sf(t):IS().then(e=>e?Sf(e):(Xc(Ef),Ef))}return Oc},get info(){return ls},get safeArea(){return ls?.contentSafeAreaInset??Zc},get contentLayout(){return wS(ls,{width:window.innerWidth,height:window.innerHeight})},isUiRectSafe(t){return RS(t,or.contentLayout)},onContentLayout(t){return Vc.add(t),ls&&t(or.contentLayout),()=>Vc.delete(t)},gameOver(t,e){kc||(kc=!0,pn?.singlePlayer.actions.gameOver(e?{score:t,levelAttempt:e}:{score:t}))},onPlayAgain(t){return Gc.add(t),()=>Gc.delete(t)},get muted(){return cs},onMute(t){return Wc.add(t),()=>Wc.delete(t)},audio(){if(hs)return hs;let t=new AudioContext,e=t.createGain(),i=t.createGain(),r=t.createGain();e.gain.value=cs?0:_a.master,i.gain.value=_a.music,r.gain.value=_a.sfx,i.connect(e),r.connect(e),e.connect(t.destination),dn={context:t,output:e,music:i,sfx:r};let a=(l,h)=>()=>(zc.has(l)||(zc.add(l),jc()),h),n=a("music",i),s=a("sfx",r);hs={context:t,output:e,get music(){return n()},get sfx(){return s()}};let o=()=>{t.state==="suspended"&&!document.hidden&&t.resume()};for(let l of CS)window.addEventListener(l,o,!0);return document.addEventListener("visibilitychange",()=>{document.hidden?t.suspend():o()}),jc(),hs},saveState(t){pn?.singlePlayer.actions.saveGameState({gameState:t})},keepPlace(t){globalThis.__remixStudio?.keepPlace(t,"game")},sceneEdit(){if(Rf)return Fc;Rf=!0;try{let t=document.getElementById("remix-scene-edit")?.textContent,e=t?JSON.parse(t):null;e&&typeof e.entities=="object"&&typeof e.parameters=="object"&&(Fc={entities:e.entities??{},parameters:e.parameters??{}})}catch{}return Fc},editable(t,e){return globalThis.__remixStudio?.register?.(t,e)??(()=>{})},liveWorld(t){return globalThis.__remixStudio?.registerWorld?.(t)??(()=>{})},haptic(t){pn?.singlePlayer.actions.hapticFeedback(t)},async lockPointer(t){return Bo(),ko()?!0:(qc||=performance.now()-Df<=AS||LS(),Bc??=DS(t).finally(()=>{Bc=null,qc=!1}),Bc)},unlockPointer(){Fo()?document.exitPointerLock?.():Nf()},get pointerLocked(){return ko()},onPointerLock(t){return Bo(),$c.add(t),()=>$c.delete(t)},onLook(t){return Bo(),Yc.add(t),()=>Yc.delete(t)},get sdk(){return pn}};function Qc(t){return 5+(t-1)*4}function eu(){return{phase:"playing",time:0,runTime:0,night:1,intermission:0,nightLength:45,score:0,kills:0,level:1,xp:0,xpNeeded:Qc(1),hp:4,maxHp:4,speedMult:1,bootsLevel:0,sunLevel:0,bellowsLevel:0,echoLevel:0,bossSpawned:!1,bossKilled:!1,victory:!1,endless:!1,emberTimer:0,secretInvuln:0,secretsFound:0,ironHeartLevel:0,lantern:{level:1,radius:3,damage:1,cooldown:.9,timer:0,evolved:!1},blades:{owned:!1,level:0,count:2,damage:1,angle:0,radius:1.9,evolved:!1},bell:{owned:!1,level:0,damage:1,cooldown:4,timer:0,radius:4,evolved:!1},plague:{owned:!1,level:0,damage:1,interval:.55,timer:0,radius:.7,duration:5,evolved:!1}}}function us(t){if(t<1)return"I";let e=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],i="",r=Math.floor(t);for(let[a,n]of e)for(;r>=a;)i+=n,r-=a;return i}var NS={ferryman:{hp:45,speed:1.15},doge:{hp:90,speed:1.3},shadow:{hp:135,speed:1.5}};function HS(t,e){let i=t*(1+.25*e),r=Math.floor(i),a=i-r;return a<.5?r:a>.5?r+1:r%2===0?r:r+1}function Of(t){if(t<2||t%2!==0)return null;let e=t/2-1,i=Math.floor(e/3),r=e%3,a=r===0?"ferryman":r===1?"doge":"shadow",n=NS[a];return{kind:a,cycle:i,hpMult:1+.25*i,speedBonus:.05*i,baseHp:n.hp,hp:HS(n.hp,i),speed:n.speed+.05*i}}function Uf(t,e){return e==="walk-on"?(t.endless=!0,t.victory=!0,"continue"):(t.victory=!0,"end")}function Bf(){return[{id:"walk-on",title:"Walk On \u2014 Endless Night",desc:"Nights without end. The ladder climbs: harder foes, and no dawn to save you.",levelText:"ENDLESS",apply:()=>{}},{id:"rest",title:"Rest at Dawn",desc:"End the run a victor. Your score stands as the dawn you earned.",levelText:"VICTORY",apply:()=>{}}]}var zo=class{keys=new Set;touchX=0;touchZ=0;onKeyDown=e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)&&e.preventDefault(),this.keys.add(e.key.toLowerCase())};onKeyUp=e=>{this.keys.delete(e.key.toLowerCase())};onBlur=()=>{this.keys.clear()};constructor(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur)}setTouch(e,i){this.touchX=e,this.touchZ=i}moveVector(){let e=0,i=0;(this.keys.has("a")||this.keys.has("arrowleft"))&&(e-=1),(this.keys.has("d")||this.keys.has("arrowright"))&&(e+=1),(this.keys.has("w")||this.keys.has("arrowup"))&&(i-=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(i+=1),e+=this.touchX,i+=this.touchZ;let r=Math.hypot(e,i);return r>1&&(e/=r,i/=r),{x:e,z:i}}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur)}};var OS=[{intervalStart:1.6,intervalEnd:.9,cap:12,hpMult:1,weights:[1,0,0],kindFrom:[0,999,999],eliteTimes:[]},{intervalStart:1.5,intervalEnd:.8,cap:16,hpMult:1.25,weights:[.65,.35,0],kindFrom:[0,8,999],eliteTimes:[]},{intervalStart:1.4,intervalEnd:.75,cap:18,hpMult:1.5,weights:[.5,.3,.2],kindFrom:[0,0,12],eliteTimes:[20]},{intervalStart:1.2,intervalEnd:.6,cap:20,hpMult:1.75,weights:[.4,.35,.25],kindFrom:[0,0,0],eliteTimes:[15,35]},{intervalStart:1,intervalEnd:.55,cap:20,hpMult:2,weights:[.35,.4,.25],kindFrom:[0,0,0],eliteTimes:[10,30]},{intervalStart:.9,intervalEnd:.5,cap:22,hpMult:2.25,weights:[.3,.4,.3],kindFrom:[0,0,0],eliteTimes:[8,22,36]},{intervalStart:.9,intervalEnd:.5,cap:22,hpMult:2.5,weights:[.25,.4,.35],kindFrom:[0,0,0],eliteTimes:[8,22,36]},{intervalStart:.9,intervalEnd:.5,cap:22,hpMult:2.75,weights:[.2,.4,.4],kindFrom:[0,0,0],eliteTimes:[8,22,36]},{intervalStart:.9,intervalEnd:.5,cap:22,hpMult:3,weights:[.2,.4,.4],kindFrom:[0,0,0],eliteTimes:[8,22,36]},{intervalStart:.9,intervalEnd:.5,cap:22,hpMult:3.25,weights:[.2,.4,.4],kindFrom:[0,0,0],eliteTimes:[8,22,36]},{intervalStart:.9,intervalEnd:.5,cap:22,hpMult:3.5,weights:[.2,.4,.4],kindFrom:[0,0,0],eliteTimes:[8,22,36]},{intervalStart:.9,intervalEnd:.5,cap:22,hpMult:3.5,weights:[.2,.4,.4],kindFrom:[0,0,0],eliteTimes:[8,22,36]}];function US(t){return OS[Math.min(Math.max(t,1),12)-1]}var Go=class{timer=0;eliteIdx=0;lastTime=0;reset(){this.timer=0,this.eliteIdx=0,this.lastTime=0}update(e,i,r,a,n,s,o){i<this.lastTime&&this.reset(),this.lastTime=i;let l=US(a);if(n>=l.cap||(this.timer-=e,this.timer>0))return;let h=Math.min(i/r,1);this.timer=l.intervalStart-(l.intervalStart-l.intervalEnd)*h;let c=Math.floor(Math.random()*4),u=0,d=0;if(c===0?(u=s.minX+Math.random()*(s.maxX-s.minX),d=s.minZ):c===1?(u=s.minX+Math.random()*(s.maxX-s.minX),d=s.maxZ):c===2?(u=s.minX,d=s.minZ+Math.random()*(s.maxZ-s.minZ)):(u=s.maxX,d=s.minZ+Math.random()*(s.maxZ-s.minZ)),this.eliteIdx<l.eliteTimes.length&&i>=l.eliteTimes[this.eliteIdx]&&i<r-3){this.eliteIdx+=1,o(u,d,"elite",Math.round(40*l.hpMult),1.1);return}let p=Math.random(),g="shambler",v=0,f=["shambler","stalker","brute"];for(let y=0;y<3;y++)if(!(i<l.kindFrom[y])&&(v+=l.weights[y],p<v)){g=f[y];break}let m=i>=30?2:i>=15?1:0,M=3,x=1.6+i*.005;g==="stalker"?(M=2,x=2.6+.05*(a-1)):g==="brute"&&(M=10,x=1),M=Math.round((M+m)*l.hpMult),g==="shambler"&&(x+=.1*(a-1)),o(u,d,g,M,x)}};var ps=new ve({color:1451051,roughness:.9}),BS=new ve({color:861740,roughness:.85}),FS=new ve({color:1054752,roughness:.92}),kS=new ve({color:8319510,emissive:2513924,emissiveIntensity:.35,roughness:.45}),zS=new ve({color:592912,roughness:.95}),GS=new ve({color:1997434,roughness:.78}),VS=new ve({color:1331796,roughness:.85}),Oe=new ve({color:14923863,roughness:.28,metalness:.92,emissive:3876870,emissiveIntensity:.35}),Ar=new ve({color:10254386,roughness:.32,metalness:.85,emissive:2760197,emissiveIntensity:.6}),Vo=new ve({color:16762477,emissive:16757575,emissiveIntensity:3.4}),Wo=new ve({color:8322272,emissive:3006640,emissiveIntensity:3}),tu=new ve({color:12616956,emissive:8266446,emissiveIntensity:3.2}),ii=new ve({color:16052196,roughness:.35,metalness:.08}),Ea=new ve({color:15130577,roughness:.5}),iu=new ve({color:13945784,roughness:.72}),ru=new ve({color:3873065,roughness:.9}),au=new ve({color:2240550,roughness:.9}),nu=new ve({color:8001058,roughness:.45,metalness:.35}),su=new ve({color:7214112,roughness:.8}),qr=new ve({color:1248543,roughness:.92}),ou=new ve({color:1581340,roughness:.96}),Xo=new ve({color:14210501,roughness:.65}),lu=new ve({color:15788764,roughness:.88}),hu=new ve({color:9410467,roughness:.85}),cu=new ve({color:5134441,roughness:.9}),uu=new ve({color:10255192,roughness:.88}),du=new ve({color:9393734,roughness:.88}),pu=new ve({color:12098936,roughness:.88}),$r=new ve({color:4863267,roughness:.85}),gn=new ve({color:9051180,roughness:.42,metalness:.15,emissive:3868432,emissiveIntensity:.5}),WS=new ve({color:3003583,emissive:889992,emissiveIntensity:2.6,roughness:.25,metalness:.5}),Cr=new ve({color:11032055,emissive:7020968,emissiveIntensity:2.5,roughness:.3}),XS=new ve({color:1454646,roughness:.15,metalness:.72,emissive:530200,emissiveIntensity:.9}),fn=new ve({color:1454646,roughness:.14,metalness:.75,emissive:530200,emissiveIntensity:.9});fn.onBeforeCompile=t=>{t.uniforms.uTime={value:0},fn.userData.shader=t,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCanalWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCanalWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCanalWorldPos;
uniform float uTime;
float canalRipple(vec2 p, float t) {
  float a = sin(p.x * 0.9 + t * 0.7) * sin(p.y * 2.1 - t * 1.1);
  float b = sin((p.x + p.y) * 1.4 + t * 0.45);
  return a + 0.6 * b;
}`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float ripple = canalRipple(vCanalWorldPos.xz, uTime) * 0.5;
  diffuseColor.rgb *= 1.0 + ripple * 0.08;
}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  float band = sin(vCanalWorldPos.x * 0.35 - uTime * 0.12) * 0.5 + 0.5;
  float breakup = sin(vCanalWorldPos.z * 1.7 + uTime * 0.05) * 0.5 + 0.5;
  float gold = smoothstep(0.60, 0.92, band * 0.75 + breakup * 0.25);
  totalEmissiveRadiance += vec3(0.890, 0.722, 0.341) * gold * 0.26;
  float fres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
  totalEmissiveRadiance += vec3(0.10, 0.18, 0.18) * fres * 0.48;
}`)};function Ff(t){let e=fn.userData.shader;e?.uniforms.uTime&&(e.uniforms.uTime.value=t)}var jS=new Xe({color:16771496}),mu=new Xe({color:16722492}),fu=new Xe({color:12616956}),vi=new ve({color:592656,roughness:1});function gu(t,e){let i=document.createElement("canvas");i.width=256,i.height=256;let r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.strokeStyle=e,r.lineWidth=4;for(let n of[-1,1])r.save(),r.translate(128,70),r.scale(n,1),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(45,-15,75,25,35,55),r.bezierCurveTo(10,72,55,105,18,130),r.bezierCurveTo(6,138,2,155,0,165),r.stroke(),r.lineWidth=2.2,r.beginPath(),r.moveTo(12,22),r.bezierCurveTo(55,18,62,65,22,82),r.stroke(),r.restore();r.lineWidth=5,r.strokeRect(10,226,236,18);for(let n=22;n<230;n+=28)r.beginPath(),r.moveTo(n,226),r.lineTo(n+14,244),r.lineTo(n+28,226),r.stroke();let a=new xa(i);return a.userData.shared=!0,a}var vu=new ve({map:gu("#0d262c","#e3b857"),roughness:.8}),jo=new ve({map:gu("#6e1420","#f3ca64"),roughness:.75}),qo=new ve({map:gu("#130d1f","#a855f7"),roughness:.85});for(let t of[ps,BS,FS,kS,zS,GS,VS,Oe,Ar,Vo,Wo,tu,ii,Ea,iu,ru,au,nu,su,qr,ou,Xo,lu,hu,cu,uu,du,pu,$r,gn,WS,Cr,XS,fn,jS,mu,fu,vi,vu,jo,qo])t.userData.shared=!0;var ds=null;function xu(){if(ds)return ds;let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");if(!e)throw new Error("glow texture: no 2d context");let i=e.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.5)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),ds=new xa(t),ds.userData.shared=!0,ds}function qt(t,e,i){let r=new wc({map:xu(),color:t,transparent:!0,opacity:i,blending:jt,depthWrite:!1}),a=new Em(r);return a.scale.setScalar(e),a}function Si(t,e=24){let i=t.map(([a,n])=>new te(a,n)),r=new Ic(i,e);return r.userData.shared=!0,r}var ba=new Ot;ba.moveTo(0,.54);ba.lineTo(.072,.08);ba.lineTo(.036,-.02);ba.lineTo(-.036,-.02);ba.lineTo(-.072,.08);ba.closePath();var Ko=new Yt(ba,{depth:.022,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2});Ko.center();Ko.rotateX(Math.PI/2);var Wf=new gt(.34,.036,.055),Eu=new ut(.024,.028,.18,10);Eu.rotateX(Math.PI/2);var Xf=new ei(.046,0),bu=new Tt(.96,1,64);bu.rotateX(-Math.PI/2);var Su=new Tt(.89,1,56);Su.rotateX(-Math.PI/2);var ms=new Ot,kf=12;for(let t=0;t<kf*2;t++){let e=t/(kf*2)*Math.PI*2,i=t%2===0?1:.72,r=Math.cos(e)*i,a=Math.sin(e)*i;t===0?ms.moveTo(r,a):ms.lineTo(r,a)}ms.closePath();var jf=new fa;jf.absarc(0,0,.58,0,Math.PI*2,!0);ms.holes.push(jf);var Tu=new Rr(ms);Tu.rotateX(-Math.PI/2);var qf=Si([[.001,0],[.24,0],[.28,.04],[.25,.12],[.2,.24],[.16,.32],[.1,.38],[.13,.42],[.001,.46]],20),$f=new gt(.34,.06,.08),Yf=new hi(.055,10,8),Zf=new wt(.06,.016,8,16),wu=new Tt(.84,1,56);wu.rotateX(-Math.PI/2);var Ru=new Tt(.66,.72,56);Ru.rotateX(-Math.PI/2);var $o=new Ot,zf=24;for(let t=0;t<zf;t++){let e=t/zf*Math.PI*2,i=.92+.08*Math.sin(e*3)+.04*Math.cos(e*5),r=Math.cos(e)*i,a=Math.sin(e)*i;t===0?$o.moveTo(r,a):$o.lineTo(r,a)}$o.closePath();var Au=new Rr($o);Au.rotateX(-Math.PI/2);var Cu=new Tt(.55,.72,24);Cu.rotateX(-Math.PI/2);var Kf=new hi(.06,8,6),Jf=new ei(.18,0),Yo=new li(.11,.52,8);Yo.rotateX(-Math.PI/2);var Qf=new wt(.22,.022,6,18),eg=new ve({color:14476012,roughness:.22,metalness:.9}),tg=new ve({color:9692671,roughness:.18,metalness:.86,emissive:1926028,emissiveIntensity:.85}),ig=new ve({color:2756888,roughness:.72,metalness:.1}),rg=new ve({color:12066104,emissive:5376020,emissiveIntensity:.55,roughness:.22}),ag=new ve({color:3725055,emissive:818088,emissiveIntensity:1.05,roughness:.16}),ng=new Xe({color:6211832,transparent:!0,opacity:.26,side:Ye,depthWrite:!1}),sg=new Xe({color:16758861,transparent:!0,opacity:.44,side:Ye,depthWrite:!1}),og=new Xe({color:16771496,transparent:!0,opacity:.72,side:Ye,depthWrite:!1}),yu=new Xe({color:14927205,transparent:!0,opacity:.62,side:Ye,depthWrite:!1}),_u=new Xe({color:16769704,transparent:!0,opacity:.84,side:Ye,depthWrite:!1}),lg=new ve({color:3875862,roughness:.75,metalness:.1}),hg=new Xe({color:6128179,transparent:!0,opacity:.52,side:Ye,depthWrite:!1}),cg=new Xe({color:9356361,transparent:!0,opacity:.45,side:Ye,depthWrite:!1}),ug=new Xe({color:10410325,transparent:!0,opacity:.65}),dg=new ve({color:16763504,emissive:16749604,emissiveIntensity:1.55,roughness:.24}),pg=new ve({color:16774084,emissive:16765527,emissiveIntensity:1.95,roughness:.18}),Mu=new Xe({color:16758861,transparent:!0,opacity:.48,blending:jt,depthWrite:!1}),mg=new Xe({color:6211832,transparent:!0,opacity:.55,blending:jt,depthWrite:!1});for(let t of[Ko,Wf,Eu,Xf,bu,Su,Tu,qf,$f,Yf,Zf,wu,Ru,Au,Cu,Kf,Jf,Yo,Qf])t.userData.shared=!0;for(let t of[eg,tg,ig,rg,ag,ng,sg,og,yu,_u,lg,hg,cg,ug,dg,pg,Mu,mg])t.userData.shared=!0;function vn(t){return 1+.08*t.sunLevel}function qS(t){return t.sunLevel}function $S(t){return Math.max(.6,1-.08*t.bellowsLevel)}function YS(t){return t.emberTimer>0?1.5:1}var ZS=10,Gf=.6,Vf=.8,Zo=class t{parent;onPulse=null;bladeGroups=[];bladeStyle="normal";tempestWakeMesh=null;pulses=[];projectiles=[];throwTimer=0;bellGroup=null;bellClapper=null;bellSwing=0;rings=[];pendingRings=[];puddles=[];lastPos=new C;constructor(e){this.parent=e;for(let i=0;i<ZS;i++){let r=new je;r.visible=!1,r.position.y=.055;let a=hg.clone(),n=new P(Au,a);r.add(n);let s=cg.clone(),o=new P(Cu,s);o.position.y=.005,r.add(o);let l=ug.clone(),h=[];for(let c=0;c<3;c++){let u=new P(Kf,l),d=c/3*Math.PI*2+.5;u.position.set(Math.cos(d)*.42,.03,Math.sin(d)*.42),r.add(u),h.push(u)}this.parent.add(r),this.puddles.push({group:r,baseMat:a,veinMesh:o,veinMat:s,bubbles:h,bubbleMat:l,active:!1,age:0,duration:0,radius:0,nextTick:0,baseOpacity:.52})}}createStilettoMesh(e){let i=new je,r=new P(Ko,e?tg:eg);r.position.z=.24,i.add(r);let a=new P(Wf,Oe);a.position.z=-.02,i.add(a);let n=new P(Eu,ig);n.position.z=-.12,i.add(n);let s=new P(Xf,e?ag:rg);return s.position.z=-.23,i.add(s),i}static VISIBLE_RANGE=7;findNearestTarget(e,i,r,a=16){let n=null,s=1/0,o=t.VISIBLE_RANGE*t.VISIBLE_RANGE;for(let l of i){if(l.dead)continue;let h=l.group.position.x-e.x,c=l.group.position.z-e.z,u=h*h+c*c;u<o&&u<s&&(s=u,n=l)}if(r&&!r.dead){let l=r.group.position.x-e.x,h=r.group.position.z-e.z,c=l*l+h*h;c<a*a&&c<s&&(n=r)}return n}spawnProjectile(e,i,r,a,n,s=1){let o=new je;if(o.position.set(e.x+Math.sin(i)*.65,.88,e.z+Math.cos(i)*.65),o.rotation.y=i,n==="stiletto"||n==="tempest"){let l=this.createStilettoMesh(n==="tempest");l.scale.setScalar(n==="tempest"?1.25:1.05),o.add(l);let h=new P(Yo,n==="tempest"?mg:Mu);h.position.z=-.35,o.add(h)}else{let l=n==="solar"?pg:n==="bell"?Oe:dg,h=new P(Jf,l);h.scale.setScalar(n==="solar"?1.32:1),o.add(h);let c=new P(Yo,Mu);c.position.z=-.28,c.scale.setScalar(n==="solar"?1.28:1),o.add(c);let u=new P(Qf,Oe);u.rotation.x=Math.PI/2,u.scale.setScalar(n==="solar"?1.25:.9),o.add(u)}this.parent.add(o),this.projectiles.push({group:o,vel:new C(Math.sin(i)*r,0,Math.cos(i)*r),age:0,maxAge:1.5,damage:a,radius:n==="solar"?.68:.52,pierce:s,spin:n==="stiletto"||n==="tempest"?18:6,hit:new Set})}updateProjectiles(e,i,r,a){for(let n=this.projectiles.length-1;n>=0;n--){let s=this.projectiles[n];s.age+=e,s.group.position.addScaledVector(s.vel,e),s.group.children[0].rotation.z+=e*s.spin;let o=s.age>=s.maxAge;if(!o){let l=s.group.position.x,h=s.group.position.z;for(let c of i){if(c.dead||s.hit.has(c))continue;let u=c.group.position.x-l,d=c.group.position.z-h,p=s.radius+.45;if(u*u+d*d<=p*p&&(s.hit.add(c),c.takeDamage(s.damage)&&a.push(c),s.pierce-=1,s.pierce<=0)){o=!0;break}}if(!o&&r&&!r.dead&&!s.hit.has(r)){let c=r.group.position.x-l,u=r.group.position.z-h,d=s.radius+.95;c*c+u*u<=d*d&&(s.hit.add(r),r.takeDamage(s.damage)&&a.push(r),s.pierce-=1,s.pierce<=0&&(o=!0))}}o&&(this.parent.remove(s.group),this.projectiles.splice(n,1))}}syncBlades(e){let i=e.blades.evolved?"tempest":"normal",r=e.blades.owned?e.blades.evolved?4:e.blades.count+e.echoLevel:0;if(i!==this.bladeStyle){this.bladeStyle=i;for(let n of this.bladeGroups)this.parent.remove(n);this.bladeGroups.length=0}let a=(i==="tempest"?1.45:1)*(e.blades.level>=5?1.25:1);for(;this.bladeGroups.length<r;){let n=this.createStilettoMesh(i==="tempest");this.bladeGroups.push(n),this.parent.add(n)}for(;this.bladeGroups.length>r;){let n=this.bladeGroups.pop();n&&this.parent.remove(n)}for(let n of this.bladeGroups)n.scale.setScalar(a);e.blades.owned&&i==="tempest"?this.tempestWakeMesh||(this.tempestWakeMesh=new P(bu,ng),this.tempestWakeMesh.position.y=.78,this.parent.add(this.tempestWakeMesh)):this.tempestWakeMesh&&(this.parent.remove(this.tempestWakeMesh),this.tempestWakeMesh=null)}syncBell(e){if(e.bell.owned&&!this.bellGroup){let i=new je,r=new P(qf,Oe);r.castShadow=!0,i.add(r);let a=new P($f,lg);a.position.y=.44,i.add(a);let n=new P(Zf,Oe);n.position.y=.49,i.add(n);let s=new P(Yf,Oe);s.position.y=.04,i.add(s),this.bellClapper=s,this.bellGroup=i,this.parent.add(i)}else!e.bell.owned&&this.bellGroup&&(this.parent.remove(this.bellGroup),this.bellGroup=null,this.bellClapper=null)}spawnPulse(e,i,r=!1){let a=r?Tu:Su,n=(r?og:sg).clone(),s=new P(a,n);s.position.set(e.x,.07,e.z),s.scale.setScalar(.2),this.parent.add(s),this.pulses.push({mesh:s,age:0,radius:i,baseOpacity:r?.72:.44,isFlare:r})}updatePulses(e){for(let i=this.pulses.length-1;i>=0;i--){let r=this.pulses[i];r.age+=e;let a=r.age/.45;if(a>=1){this.parent.remove(r.mesh),r.mesh.material.dispose(),this.pulses.splice(i,1);continue}let n=1-(1-a)*(1-a);r.mesh.scale.setScalar(.2+n*r.radius),r.isFlare&&(r.mesh.rotation.y+=e*1.8),r.mesh.material.opacity=r.baseOpacity*(1-a)}}spawnBellRing(e,i,r,a,n=!1){let s=new je;s.position.set(e,.08,i),s.scale.setScalar(.2);let o=(n?_u:yu).clone(),l=(n?_u:yu).clone(),h=n?.84:.62,c=new P(wu,o),u=new P(Ru,l);u.position.y=.005,s.add(c,u),this.parent.add(s),this.rings.push({group:s,outerMat:o,innerMat:l,age:0,radius:r,damage:a,cx:e,cz:i,baseOpacity:h,hit:new Set}),this.bellSwing=1}damageInRing(e,i,r,a){let n=.2+e.age/Gf*e.radius;for(let s of i){if(s.dead||e.hit.has(s))continue;let o=s.group.position.x-e.cx,l=s.group.position.z-e.cz;Math.abs(Math.sqrt(o*o+l*l)-n)<.65&&(e.hit.add(s),s.takeDamage(e.damage)&&a.push(s))}if(r&&!r.dead&&!e.hit.has(r)){let s=r.group.position.x-e.cx,o=r.group.position.z-e.cz;Math.abs(Math.sqrt(s*s+o*o)-n)<1.05&&(e.hit.add(r),r.takeDamage(e.damage)&&a.push(r))}}updateRings(e,i,r,a){for(let n=this.rings.length-1;n>=0;n--){let s=this.rings[n];s.age+=e;let o=s.age/Gf;if(o>=1){this.parent.remove(s.group),s.outerMat.dispose(),s.innerMat.dispose(),this.rings.splice(n,1);continue}s.group.scale.setScalar(.2+o*s.radius);let l=s.baseOpacity*(1-o);s.outerMat.opacity=l,s.innerMat.opacity=l*.65,this.damageInRing(s,i,r,a)}}dropPuddle(e,i,r,a,n=!1){let s=this.puddles.find(o=>!o.active);s||(s=this.puddles.reduce((o,l)=>o.age>l.age?o:l)),s.active=!0,s.age=0,s.duration=a,s.radius=r,s.nextTick=Vf,s.baseOpacity=n?.68:.52,s.baseMat.color.setHex(n?2758730:6128179),s.veinMat.color.setHex(n?10184447:9356361),s.bubbleMat.color.setHex(n?12754687:10410325),s.baseMat.opacity=s.baseOpacity,s.veinMat.opacity=s.baseOpacity*.85,s.bubbleMat.opacity=s.baseOpacity*1.1,s.group.position.set(e,.055,i),s.group.rotation.y=Math.random()*Math.PI*2,s.group.scale.setScalar(r),s.group.visible=!0}updatePuddles(e,i,r,a,n){for(let s of this.puddles){if(!s.active)continue;if(s.age+=e,s.age>=s.duration){s.active=!1,s.group.visible=!1;continue}let o=Math.min(1,(s.duration-s.age)/1);s.baseMat.opacity=s.baseOpacity*o,s.veinMat.opacity=s.baseOpacity*.85*o,s.bubbleMat.opacity=s.baseOpacity*1.1*o;let l=1+.045*Math.sin(s.age*5.5);s.group.scale.setScalar(s.radius*l),s.veinMesh.rotation.y+=e*.6;for(let u=0;u<s.bubbles.length;u++){let d=(s.age*1.4+u*.33)%1,p=s.bubbles[u];p.position.y=.02+d*.09;let g=Math.sin(d*Math.PI)*1.1;p.scale.setScalar(Math.max(.01,g))}if(s.nextTick-=e,s.nextTick>0)continue;s.nextTick=Vf;let h=s.group.position.x,c=s.group.position.z;for(let u of r){if(u.dead)continue;let d=u.group.position.x-h,p=u.group.position.z-c;d*d+p*p<(s.radius+.3)*(s.radius+.3)&&u.takeDamage(i)&&n.push(u)}if(a&&!a.dead){let u=a.group.position.x-h,d=a.group.position.z-c;u*u+d*d<(s.radius+.8)*(s.radius+.8)&&a.takeDamage(i)&&n.push(a)}}}update(e,i,r,a,n,s){let o=[],l=vn(r),h=qS(r),c=$S(r),u=YS(r);this.updatePulses(e),this.updateRings(e,n,s,o),this.updateProjectiles(e,n,s,o);let d=r.lantern;d.timer+=e;let p=d.cooldown*c*(d.evolved?.7:1);if(d.timer>=p){d.timer=0;let g=d.radius*l*(d.evolved?1.6:1);this.spawnPulse(a,g,d.evolved),this.onPulse?.();let v=(d.damage+h)*(d.evolved?2:1)*u;for(let m of n){if(m.dead)continue;let M=m.group.position.x-a.x,x=m.group.position.z-a.z;M*M+x*x<g*g&&m.takeDamage(v)&&o.push(m)}if(s&&!s.dead){let m=s.group.position.x-a.x,M=s.group.position.z-a.z;m*m+M*M<g*g&&s.takeDamage(v)&&o.push(s)}let f=this.findNearestTarget(a,n,s,16);if(f){let m=Math.atan2(f.group.position.x-a.x,f.group.position.z-a.z),M=(d.evolved?3:1)+r.echoLevel,x=.22;for(let y=0;y<M;y++){let w=(y-(M-1)/2)*x;this.spawnProjectile(a,m+w,d.evolved?16.5:13.5,v*.85,d.evolved?"solar":"ember",d.evolved?3:1)}}}if(r.blades.owned){let g=r.blades;g.angle+=e*3.5*(g.evolved?1.6:1),this.syncBlades(r);let v=(g.damage+h)*(g.evolved?2:1)*u,f=(g.evolved?2.4:g.radius)*(g.level>=5?1.5:1);this.tempestWakeMesh&&(this.tempestWakeMesh.position.set(a.x,.78,a.z),this.tempestWakeMesh.scale.setScalar(f));for(let M=0;M<this.bladeGroups.length;M++){let x=g.angle+M/this.bladeGroups.length*Math.PI*2,y=a.x+Math.cos(x)*f,w=a.z+Math.sin(x)*f,S=this.bladeGroups[M];S.position.set(y,.82+Math.sin(i*6+M)*.04,w),S.rotation.y=-x,S.rotation.z=g.evolved?.25:.14;for(let A of n){if(A.dead||i-A.lastBladeHit<.4)continue;let _=A.group.position.x-y,b=A.group.position.z-w;_*_+b*b<.95*.95&&(A.lastBladeHit=i,A.takeDamage(v)&&o.push(A))}if(s&&!s.dead&&i-s.lastBladeHit>=.4){let A=s.group.position.x-y,_=s.group.position.z-w;A*A+_*_<1.2*1.2&&(s.lastBladeHit=i,s.takeDamage(v)&&o.push(s))}}this.throwTimer+=e;let m=(g.evolved?.72:1.05)*c;if(this.throwTimer>=m){let M=this.findNearestTarget(a,n,s,17);if(M){this.throwTimer=0;let x=Math.atan2(M.group.position.x-a.x,M.group.position.z-a.z),y=(g.evolved?3:1)+Math.floor(r.echoLevel/2);for(let w=0;w<y;w++){let S=(w-(y-1)/2)*.18;this.spawnProjectile(a,x+S,g.evolved?19.5:16,v*.95,g.evolved?"tempest":"stiletto",g.evolved?2:1)}}}}if(r.bell.owned){this.syncBell(r);let g=r.bell;if(g.timer+=e,g.timer>=g.cooldown*c){g.timer=0;let v=g.radius*l*(g.evolved?1.3:1),f=(g.damage+h)*(g.evolved?2:1)*u,m=(g.evolved?3:1)+r.echoLevel;for(let x=0;x<m;x++)this.pendingRings.push({delay:x*.12,radius:v,damage:f,cx:a.x,cz:a.z});let M=this.findNearestTarget(a,n,s,18);if(M){let x=Math.atan2(M.group.position.x-a.x,M.group.position.z-a.z);this.spawnProjectile(a,x,14.5,f*.9,"bell",g.evolved?3:2)}}for(let v=this.pendingRings.length-1;v>=0;v--){let f=this.pendingRings[v];f.delay-=e,f.delay<=0&&(this.spawnBellRing(f.cx,f.cz,f.radius,f.damage,g.evolved),this.pendingRings.splice(v,1))}if(this.bellGroup){this.bellSwing=Math.max(0,this.bellSwing-e*2);let v=Math.sin(i*2)*.1+Math.sin(i*14)*.28*this.bellSwing;this.bellGroup.position.set(a.x,2.28+Math.sin(i*3)*.04,a.z),this.bellGroup.rotation.z=v,this.bellClapper&&(this.bellClapper.position.x=-Math.sin(v)*.08)}}if(r.plague.owned){let g=r.plague,v=(a.x-this.lastPos.x)*(a.x-this.lastPos.x)+(a.z-this.lastPos.z)*(a.z-this.lastPos.z)>.0025;g.timer+=e,v&&g.timer>=g.interval*c&&(g.timer=0,this.dropPuddle(a.x,a.z,g.radius*l*(g.evolved?1.5:1),g.duration*(g.evolved?1.5:1),g.evolved)),this.updatePuddles(e,(g.damage+h)*(g.evolved?2:1)*u,n,s,o)}return this.lastPos.copy(a),o}};var KS={bell:"assets/audio/bell.ogg","kill-hiss":"assets/audio/kill-hiss.ogg",hit:"assets/audio/hit.ogg",gem:"assets/audio/gem.ogg",chest:"assets/audio/chest.ogg",sweep:"assets/audio/sweep.ogg","boss-spawn":"assets/audio/boss-spawn.ogg",evolve:"assets/audio/evolve.ogg",victory:"assets/audio/victory.ogg",defeat:"assets/audio/defeat.ogg",whisper:"assets/audio/whisper.ogg"},JS=.6,QS=4200,eT={bell:.35};function fg(t,e=4,i="brown"){let r=Math.max(1,Math.floor(t.sampleRate*e)),a=t.createBuffer(1,r,t.sampleRate),n=a.getChannelData(0);if(i==="brown"){let p=0;for(let g=0;g<r;g++){let v=Math.random()*2-1;p=(p+.015*v)/1.015,n[g]=p*2.4}return a}let s=0,o=0,l=0,h=0,c=0,u=0,d=0;for(let p=0;p<r;p++){let g=Math.random()*2-1;s=.99886*s+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,h=.8665*h+g*.3104856,c=.55*c+g*.5329522,u=-.7616*u-g*.016898,n[p]=(s+o+l+h+c+u+d+g*.5362)*.03,d=g*.115926}return a}var Iu=class{ctx;busGain;windFilter;windGain;rippleFilter;rippleGain;windSrc=null;rippleSrc=null;windLfo=null;windAmpLfo=null;rippleLfo=null;rippleAmpLfo=null;active=!1;constructor(e,i){this.ctx=e,this.busGain=e.createGain(),this.busGain.gain.value=.65,this.busGain.connect(i),this.windFilter=e.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=240,this.windFilter.Q.value=.7,this.windGain=e.createGain(),this.windGain.gain.value=.016,this.windFilter.connect(this.windGain),this.windGain.connect(this.busGain),this.rippleFilter=e.createBiquadFilter(),this.rippleFilter.type="lowpass",this.rippleFilter.frequency.value=175,this.rippleFilter.Q.value=1.1,this.rippleGain=e.createGain(),this.rippleGain.gain.value=.022,this.rippleFilter.connect(this.rippleGain),this.rippleGain.connect(this.busGain)}start(){if(this.active)return;this.active=!0;let e=this.ctx.currentTime;this.busGain.gain.cancelScheduledValues(e),this.busGain.gain.setValueAtTime(1e-4,e),this.busGain.gain.linearRampToValueAtTime(.65,e+2.2);let i=fg(this.ctx,5,"pink");this.windSrc=this.ctx.createBufferSource(),this.windSrc.buffer=i,this.windSrc.loop=!0,this.windSrc.connect(this.windFilter),this.windSrc.start(e),this.windLfo=this.ctx.createOscillator(),this.windLfo.type="sine",this.windLfo.frequency.value=.08;let r=this.ctx.createGain();r.gain.value=65,this.windLfo.connect(r),r.connect(this.windFilter.frequency),this.windAmpLfo=this.ctx.createOscillator(),this.windAmpLfo.type="sine",this.windAmpLfo.frequency.value=.06;let a=this.ctx.createGain();a.gain.value=.006,this.windAmpLfo.connect(a),a.connect(this.windGain.gain),this.windLfo.start(e),this.windAmpLfo.start(e);let n=fg(this.ctx,5,"brown");this.rippleSrc=this.ctx.createBufferSource(),this.rippleSrc.buffer=n,this.rippleSrc.loop=!0,this.rippleSrc.connect(this.rippleFilter),this.rippleSrc.start(e),this.rippleLfo=this.ctx.createOscillator(),this.rippleLfo.type="sine",this.rippleLfo.frequency.value=.25;let s=this.ctx.createGain();s.gain.value=42,this.rippleLfo.connect(s),s.connect(this.rippleFilter.frequency),this.rippleAmpLfo=this.ctx.createOscillator(),this.rippleAmpLfo.type="sine",this.rippleAmpLfo.frequency.value=.18;let o=this.ctx.createGain();o.gain.value=.008,this.rippleAmpLfo.connect(o),o.connect(this.rippleGain.gain),this.rippleLfo.start(e),this.rippleAmpLfo.start(e)}setIntensity(e){let i=Math.max(.5,Math.min(1.25,e)),r=this.ctx.currentTime;this.windGain.gain.setTargetAtTime(.015*i,r,.5),this.rippleGain.gain.setTargetAtTime(.021*(.9+.1*i),r,.5)}stop(){if(!this.active)return;this.active=!1;let e=this.ctx.currentTime;this.busGain.gain.cancelScheduledValues(e),this.busGain.gain.setValueAtTime(Math.max(1e-4,this.busGain.gain.value),e),this.busGain.gain.exponentialRampToValueAtTime(1e-4,e+.6),window.setTimeout(()=>{try{this.windSrc?.stop(),this.rippleSrc?.stop(),this.windLfo?.stop(),this.windAmpLfo?.stop(),this.rippleLfo?.stop(),this.rippleAmpLfo?.stop()}catch{}this.windSrc?.disconnect(),this.rippleSrc?.disconnect(),this.windLfo?.disconnect(),this.windAmpLfo?.disconnect(),this.rippleLfo?.disconnect(),this.rippleAmpLfo?.disconnect(),this.windSrc=null,this.rippleSrc=null,this.windLfo=null,this.windAmpLfo=null,this.rippleLfo=null,this.rippleAmpLfo=null},650)}},Pu=class{ctx;bgmGain;filter;timerId=null;step=0;running=!1;intensity=1;scaleMidi=[50,51,54,55,57,58,60,62];constructor(e,i,r=.042){this.ctx=e,this.bgmGain=e.createGain(),this.bgmGain.gain.value=r,this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=340,this.filter.Q.value=.9,this.filter.connect(this.bgmGain),this.bgmGain.connect(i)}midiToFreq(e){return 440*Math.pow(2,(e-69)/12)}triggerSoftTone(e,i,r){let a=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e,a),s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(r,a+.14),s.gain.exponentialRampToValueAtTime(1e-4,a+i),n.connect(s),s.connect(this.filter),n.start(a),n.stop(a+i+.04)}setIntensity(e){this.intensity=Math.max(.7,Math.min(1.2,e))}start(){if(this.running)return;this.running=!0,this.step=0;let e=560;this.timerId=window.setInterval(()=>{if(!this.running||this.ctx.state!=="running")return;let i=this.ctx.currentTime,r=280+Math.sin(i*.22)*75*this.intensity;this.filter.frequency.setTargetAtTime(r,i,.35),this.step%8===0&&this.triggerSoftTone(this.midiToFreq(38),4.2,.14*this.intensity);let a=[0,-1,-1,1,-1,-1,4,-1,-1,2,-1,-1,5,-1,0,-1],n=a[this.step%a.length];n>=0&&this.triggerSoftTone(this.midiToFreq(this.scaleMidi[n]),2.1,.065*this.intensity),this.step+=1},e)}stop(){this.running=!1,this.timerId!==null&&(clearInterval(this.timerId),this.timerId=null)}},Lu=class{sound=null;buffers=new Map;loadPromise=null;unlocked=!1;wantMusic=!1;lastPlayed=new Map;whisperTimer=4+Math.random()*3;intensity=1;bgm=null;ambient=null;ambientTrim=null;sfxFilter=null;muted=!1;volume=1;baseMusicGain=1;baseSfxGain=1;constructor(){let e=()=>{this.unlocked=!0,this.wantMusic&&this.tryStartMusic()};window.addEventListener("keydown",e,{once:!0}),window.addEventListener("pointerdown",e,{once:!0})}ensureSound(){if(!this.sound){this.sound=or.audio();let e=this.sound.context;this.baseMusicGain=this.sound.music.gain.value,this.baseSfxGain=this.sound.sfx.gain.value,this.applyLevels(),this.sfxFilter=e.createBiquadFilter(),this.sfxFilter.type="lowpass",this.sfxFilter.frequency.value=QS,this.sfxFilter.Q.value=.7,this.sfxFilter.connect(this.sound.sfx);let i=e.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=24,i.ratio.value=4,i.attack.value=.02,i.release.value=.25;let r=e.createGain();r.gain.value=.72,r.connect(i),i.connect(this.sound.music),this.bgm=new Pu(e,r,1.35),this.ambientTrim=e.createGain(),this.ambientTrim.gain.value=30,this.ambientTrim.connect(r),this.ambient=new Iu(e,this.ambientTrim),this.bgm.setIntensity(this.intensity),this.ambient.setIntensity(this.intensity),this.sound.context.addEventListener("statechange",()=>{this.sound?.context.state==="running"&&this.wantMusic&&this.tryStartMusic()})}return this.sound}ensureLoaded(){if(this.loadPromise)return this.loadPromise;let e=this.ensureSound(),i=Object.entries(KS);return this.loadPromise=Promise.all(i.map(async([r,a])=>{try{let n=await fetch(a);if(!n.ok)throw new Error(`HTTP ${n.status}`);let s=await e.context.decodeAudioData(await n.arrayBuffer());this.buffers.set(r,s)}catch(n){console.warn(`[audio] could not load ${a}:`,n)}})).then(()=>{}),this.loadPromise}playSfx(e,i={}){this.ensureLoaded().then(()=>{let r=this.buffers.get(e),a=this.sound;if(!r||!a||a.context.state!=="running")return;let n=performance.now(),s=i.minIntervalMs??0;if(s>0&&n-(this.lastPlayed.get(e)??-1/0)<s)return;this.lastPlayed.set(e,n);let o=a.context.createBufferSource();o.buffer=r,o.playbackRate.value=i.rate??1;let l=a.context.createGain();l.gain.value=(i.volume??1)*(eT[e]??1)*JS;let h=this.sfxFilter??a.sfx;if(o.connect(l),i.pan!==void 0){let c=a.context.createStereoPanner();c.pan.value=Math.max(-1,Math.min(1,i.pan)),l.connect(c),c.connect(h)}else l.connect(h);o.start()})}startMusic(){this.wantMusic=!0,this.ensureSound(),this.ensureLoaded(),this.tryStartMusic()}tryStartMusic(){let e=this.sound;if(!(!this.wantMusic||!this.unlocked||!e||!this.bgm||!this.ambient)){if(e.context.state!=="running"){e.context.resume();return}this.bgm.start(),this.ambient.start()}}stopMusic(){this.wantMusic=!1,this.bgm?.stop(),this.ambient?.stop()}setNightIntensity(e){this.intensity=e,this.bgm?.setIntensity(e),this.ambient?.setIntensity(e)}applyLevels(){let e=this.sound;if(!e)return;let i=this.muted?0:this.volume;e.music.gain.value=this.baseMusicGain*i,e.sfx.gain.value=this.baseSfxGain*i}setMuted(e){this.muted=e,this.applyLevels()}isMuted(){return this.muted}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.applyLevels()}getVolume(){return this.volume}updateWhisper(e,i){if(!i){this.whisperTimer=4+Math.random()*3;return}this.whisperTimer-=e,this.whisperTimer<=0&&(this.whisperTimer=4+Math.random()*5,this.playSfx("whisper",{volume:.22,pan:Math.random()*1.6-.8}))}},mt=new Lu;function vg(t,e=!1){let i=t[0].index!==null,r=new Set(Object.keys(t[0].attributes)),a=new Set(Object.keys(t[0].morphAttributes)),n={},s={},o=t[0].morphTargetsRelative,l=new bt,h=0;for(let c=0;c<t.length;++c){let u=t[c],d=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;n[p]===void 0&&(n[p]=[]),n[p].push(u.attributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(i)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(i){let c=0,u=[];for(let d=0;d<t.length;++d){let p=t[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+c);c+=t[d].attributes.position.count}l.setIndex(u)}for(let c in n){let u=gg(n[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<s[c].length;++v)p.push(s[c][v][d]);let g=gg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function gg(t){let e,i,r,a=-1,n=0;for(let h=0;h<t.length;++h){let c=t[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*i}let s=new e(n),o=new si(s,i,r),l=0;for(let h=0;h<t.length;++h){let c=t[h];if(c.isInterleavedBufferAttribute){let u=l/i;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<i;g++){let v=c.getComponent(d,g);o.setComponent(d+u,g,v)}}else s.set(c.array,l);l+=c.count*i}return a!==void 0&&(o.gpuType=a),o}var xn=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,xg=xn?1.5:2,Du=xn?1024:2048,yg=!xn,_g=!xn;var Ve={minX:-22,maxX:22,minZ:-13,maxZ:13},Li=15.8,yn={x:-15.5,z:-5.5,r:1.6},Eg=[{x:-16,z:Li-.5,lit:!0},{x:-5.4,z:Li-.5,lit:!0},{x:5.4,z:Li-.5,lit:!0},{x:16,z:Li-.5,lit:!0},{x:-18,z:-11.5,lit:!0},{x:-5.5,z:-12,lit:!1},{x:6.5,z:-12,lit:!0},{x:18,z:-11.5,lit:!1},{x:-20.5,z:-2.5,lit:!0},{x:20.5,z:-2.5,lit:!1},{x:-20.5,z:7,lit:!1},{x:20.5,z:7,lit:!0}],bg=Eg.filter(t=>t.x>=Ve.minX&&t.x<=Ve.maxX&&t.z>=Ve.minZ&&t.z<=Ve.maxZ).map(t=>({x:t.x,z:t.z,r:.3}));function tT(){let e=document.createElement("canvas");e.width=1024,e.height=1024;let i=e.getContext("2d");i.fillStyle="#4e5563",i.fillRect(0,0,1024,1024);let r=64;for(let n=0;n<1024;n+=r)for(let s=0;s<1024;s+=r){let o=s/r|0,l=n/r|0,h=(o+l)%2===0,u=((o*73856093^l*19349663)>>>0)%10-5;i.fillStyle=h?`rgb(${112+u}, ${116+u}, ${124+u})`:`rgb(${84+u}, ${86+u}, ${96+u})`,i.fillRect(s+2,n+2,r-4,r-4),i.fillStyle="rgba(227, 184, 87, 0.14)",i.beginPath(),i.moveTo(s,n-5),i.lineTo(s+5,n),i.lineTo(s,n+5),i.lineTo(s-5,n),i.closePath(),i.fill()}i.strokeStyle="rgba(227, 184, 87, 0.18)",i.lineWidth=4,i.beginPath(),i.arc(1024/2,1024/2,180,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(1024/2,1024/2,155,0,Math.PI*2),i.stroke();let a=new xa(e);return a.wrapS=rn,a.wrapT=rn,a.repeat.set(6,4),a.anisotropy=4,a.userData.shared=!0,a}var Sg=new ve({map:tT(),roughness:.85,metalness:.08});Sg.userData.shared=!0;var Tg=new ve({color:724500,roughness:.28,metalness:.35});Tg.userData.shared=!0;function pt(t,e,i,r,a,n,s,o=0,l=0,h=0){let c=new gt(e,i,r).toNonIndexed();c.deleteAttribute("uv"),o!==0&&c.rotateX(o),l!==0&&c.rotateY(l),h!==0&&c.rotateZ(h),c.translate(a,n,s),t.push(c)}function pi(t,e,i,r,a,n,s,o,l=0,h=0,c=0){let u=new ut(e,i,r,a).toNonIndexed();u.deleteAttribute("uv"),l!==0&&u.rotateX(l),h!==0&&u.rotateY(h),c!==0&&u.rotateZ(c),u.translate(n,s,o),t.push(u)}function Ui(t,e,i,r=!0,a=!0){if(e.length===0)return;let n=vg(e,!1);for(let o of e)o.dispose();if(!n)return;let s=new P(n,i);s.castShadow=r,s.receiveShadow=a,t.add(s)}var iT=Si([[0,0],[.22,0],[.2,.25],[.1,.45],[.06,2.3],[.14,2.42],[.18,2.6],[.16,2.85],[.06,3.05],[0,3.12]],12),wg=new ut(.11,.1,.34,8),Rg=new hi(.13,10,8),Ag=new rs(.28,12),Nu=new ut(.08,.07,.22,6);wg.userData.shared=!0;Rg.userData.shared=!0;Ag.userData.shared=!0;Nu.userData.shared=!0;function Mg(t,e,i,r,a){let n=new je;n.position.set(e,-.26,i),n.rotation.y=r;let s=[],o=[],l=[],h=[],c=11,u=2.85;for(let v=-c;v<=c;v++){let f=v/c,m=Math.abs(f),M=f*u,x=Math.pow(f,2)*.16,y=Math.max(.08,Math.cos(m*(Math.PI*.48))*.62),w=Math.pow(m,2.6)*.56,S=.28*(1-m*.45);pt(s,.32,S,y,M,w-S*.4,x,0,f*.08,-f*.18),pt(s,.34,.12,.07,M,w+.06,x+y*.48,0,f*.08,-f*.18),pt(s,.34,.12,.07,M,w+.06,x-y*.48,0,f*.08,-f*.18),pt(o,.33,.03,y+.03,M,w+.02,x,0,f*.08,-f*.18)}pt(s,.24,.72,.12,u+.05,.72,.16,0,0,-.34),pt(s,.2,.62,.11,-u-.04,.66,.16,0,0,.32),pt(o,.06,.78,.04,u+.18,.88,.16,0,0,-.18),pt(o,.28,.14,.045,u+.24,1.24,.16,0,0,-.15);for(let v=0;v<6;v++)pt(o,.17,.035,.04,u+.24,.62+v*.09,.16,0,0,-.12);pt(o,.08,.42,.04,-u-.12,.85,.16,0,0,.25),pt(h,3.2,.05,.44,-.1,.06,.02),pi(h,.035,.04,.48,8,-1.35,.34,-.26,.12,0,.08),pt(l,.92,.18,.52,-.25,.16,.02),pt(l,.22,.56,.54,-.62,.42,.02,0,0,.18),pt(o,.96,.06,.56,-.25,.26,.02),pt(o,.25,.6,.58,-.64,.44,.02,0,0,.18);for(let v of[-.26,.3])pt(o,.12,.34,.05,.18,.3,v,0,0,-.25);Ui(n,s,Tg),Ui(n,o,Oe),Ui(n,l,gn),Ui(n,h,$r);let d=new P(Nu,Oe);d.scale.set(.3,1.4,.3),d.position.set(u-.32,.58,.14),n.add(d);let p=new P(Nu,Vo);p.position.set(u-.32,.78,.14),n.add(p);let g=qt(16758876,1.6,.48);return g.position.set(u-.32,.78,.14),n.add(g),n.onBeforeRender=()=>{let v=performance.now()*.0016+a;n.position.y=-.26+Math.sin(v)*.035,n.rotation.z=Math.sin(v*.85)*.022,n.rotation.x=Math.cos(v*.7)*.015},t.add(n),n}function Cg(t){let e=new je,i=new P(new jr(54,34),Sg);i.rotation.x=-Math.PI/2,i.receiveShadow=!1,e.add(i);let r=new P(new jr(140,26),fn);r.rotation.x=-Math.PI/2,r.position.set(0,-.35,Li+11),e.add(r);let a=[],n=[],s=[],o=[],l=[],h=[],c=[],u=[];pt(a,56,.82,1.3,0,.06,Li-.5);for(let x=-24;x<=24;x+=4.8)pi(a,.2,.26,.62,10,x,.68,Li-.5),pi(u,.17,.19,.09,10,x,1.02,Li-.5);let d=Li+9.2;pt(a,64,.85,3.2,0,.05,d),pt(n,64,.45,.45,0,.65,d+1.4);for(let x=-26;x<=26;x+=3.2)pt(a,.35,.65,.35,x,.72,d-1.3),pt(u,.42,.08,.42,x,1.08,d-1.3);let p=[-19.5,-13,-7.2,7.2,13,19.5];for(let x of p){let y=Li+2.2+Math.abs(x%3)*.35;pi(h,.11,.13,3.5,10,x,1.25,y,.04,0,-.03),pi(c,.122,.122,.4,10,x,1.35,y,.04,0,-.03),pi(c,.122,.122,.4,10,x,2.15,y,.04,0,-.03),pi(u,.128,.128,.14,10,x,2.75,y,.04,0,-.03);let w=new P(Rg,Oe);w.position.set(x-.05,3.12,y+.07),e.add(w)}let g=-15.5,v=-5.5;pi(a,1.35,1.45,.18,16,g,.09,v),pi(a,.92,.86,.95,12,g,.65,v),pi(n,.74,.74,.98,12,g,.66,v),pi(u,.96,.96,.08,12,g,1.12,v),pi(n,.045,.045,1.85,8,g-.82,1.95,v),pi(n,.045,.045,1.85,8,g+.82,1.95,v),pt(n,1.72,.08,.08,g,2.86,v);let f=new P(Ag,ii);f.position.set(g,.68,v+.91),e.add(f);let m=Li+3.6;for(let x=-3;x<=3;x++){let y=x*1.15,w=Math.cos(x/3*(Math.PI/2))*.85;pt(a,1.25,.42,4.2,y,.25+w,m);for(let S of[-1.95,1.95])pt(a,.42,.78,.32,y,.8+w,m+S),pt(u,1.25,.11,.42,y,1.24+w,m+S)}let M=[{x:-17.5,z:-17.5,w:9.5,h:11,d:6,tone:"warm"},{x:-6.5,z:-18.5,w:11,h:13.5,d:6.5,tone:"terra"},{x:5.5,z:-17.5,w:9,h:10.5,d:6,tone:"cream"},{x:16.5,z:-18,w:10.5,h:16,d:6.5,tone:"warm",tower:!0},{x:-27,z:-9,w:6,h:11.5,d:9,tone:"cream"},{x:-27.5,z:2.5,w:6,h:9.5,d:10,tone:"terra"},{x:-27,z:12,w:6,h:10,d:6,tone:"warm"},{x:27,z:-9,w:6,h:12,d:9,tone:"terra"},{x:27.5,z:2,w:6,h:10.5,d:10,tone:"warm"},{x:27,z:12,w:6,h:9,d:6,tone:"cream"}];for(let x of M){let y=x.tone==="warm"?s:x.tone==="terra"?o:l;if(pt(y,x.w,x.h,x.d,x.x,x.h/2,x.z),pt(a,x.w+.5,.45,x.d+.5,x.x,x.h+.2,x.z),pt(u,x.w+.3,.14,x.d+.3,x.x,x.h*.52,x.z),pt(n,x.w+.3,.9,x.d+.3,x.x,.45,x.z),x.tower&&(pt(a,4.4,3.6,4.4,x.x,x.h+1.8,x.z),pt(n,2.4,2.4,4.6,x.x,x.h+1.8,x.z),pt(n,4.6,2.4,2.4,x.x,x.h+1.8,x.z),pi(o,.1,3.2,4.4,4,x.x,x.h+5.8,x.z,0,Math.PI/4,0),pi(u,.28,.28,.55,10,x.x,x.h+8.2,x.z)),x.z<-15){let w=x.z+x.d/2+.05,S=Math.max(2,Math.floor(x.w/3.2));for(let A=0;A<2;A++){let _=3.4+A*3.8;if(!(_+1.4>x.h))for(let b=0;b<S;b++){let D=x.x-x.w/2+x.w/(S+1)*(b+1);pt(n,.95,1.85,.12,D,_,w),pt(a,1.25,.28,.25,D,_+1,w),pi(a,.05,.65,.45,4,D,_+1.32,w,0,Math.PI/4,0)}}}}Ui(e,a,hu),Ui(e,n,cu),Ui(e,s,uu),Ui(e,o,du),Ui(e,l,pu),Ui(e,h,$r),Ui(e,c,gn),Ui(e,u,Oe),Mg(e,-10.2,Li+1.75,.08,0),Mg(e,10.6,Li+1.9,Math.PI-.1,2.3);for(let x of Eg){let y=new P(iT,Ar);y.position.set(x.x,0,x.z),y.castShadow=!0,e.add(y);let w=new P(wg,Vo);w.position.set(x.x,2.72,x.z),e.add(w);let S=qt(16758876,2.2,.5);if(S.position.set(x.x,2.72,x.z),e.add(S),x.lit&&_g){let A=new hn(16755015,16,15,2);A.position.set(x.x,2.8,x.z),e.add(A)}}t.add(e)}function Ig(){let t=new je,e=new ve({color:7798531,emissive:2249984,emissiveIntensity:.22,roughness:.35,metalness:.05}),i=new Xe({color:593168,side:Kt}),r=new ve({color:16317180,roughness:.25,metalness:.05}),a=new Xe({color:592912}),n=new ve({color:730410,roughness:.68,metalness:.1}),s=new ve({color:15120476,emissive:9067024,emissiveIntensity:.25,roughness:.32,metalness:.78}),o=new gt(.24,.26,.36),l=new P(o,n);l.position.set(-.2,.13,.03),l.castShadow=!0,t.add(l);let h=new P(o,n);h.position.set(.2,.13,.03),h.castShadow=!0,t.add(h);let c=new je;c.position.y=.22,t.add(c);let u=new P(new ut(.32,.44,1.15,16),n);u.position.y=.58,u.castShadow=!0,c.add(u);let d=new P(new gt(.14,1.05,.04),s);d.position.set(0,.56,.37),d.rotation.x=-.1,c.add(d);for(let se=0;se<5;se++){let Ae=new P(new hi(.028,8,8),s);Ae.position.set(0,.94-se*.17,.39+se*.017),c.add(Ae)}let p=new ut(.38,.68,1.22,32,1,!0,.36,Math.PI*2-.72),g=p.attributes.position;for(let se=0;se<g.count;se++){let Ae=g.getY(se),De=g.getZ(se);Ae<0&&De<0&&g.setZ(se,De*1.24)}p.computeVertexNormals();let v=new P(p,vu);v.position.y=.61,v.castShadow=!0,v.receiveShadow=!0,c.add(v);let f=new ve({color:464923,side:Kt,roughness:.8}),m=new P(p,f);m.position.copy(v.position),c.add(m);let M=new P(new wt(.38,.065,10,24),n);M.rotation.x=Math.PI*.46,M.position.set(0,1.18,-.02),c.add(M);let x=new P(new wt(.42,.018,8,24),s);x.rotation.x=Math.PI*.46,x.position.set(0,1.15,-.02),c.add(x);let y=new hi(.38,16,12,0,Math.PI*2,0,Math.PI*.65),w=new P(y,n);w.scale.set(1.05,.85,1.15),w.rotation.x=-.65,w.position.set(0,1.08,-.26),w.castShadow=!0,c.add(w);let S=new je;S.position.set(0,1.32,.02),c.add(S);let A=new Ot;A.moveTo(-.56,.96),A.lineTo(-.22,.96),A.lineTo(-.22,.56),A.lineTo(.22,.56),A.lineTo(.22,.96),A.lineTo(.56,.96),A.lineTo(.56,.22),A.lineTo(0,-.06),A.lineTo(-.56,.22),A.closePath();let _=.56,b=new Yt(A,{depth:_,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2});b.translate(0,0,-_/2);let D=new P(b,e);D.castShadow=!0,S.add(D);let I=new P(b,i);I.scale.set(1.055,1.045,1.07),S.add(I);let B=new Ot;B.moveTo(-.58,.56),B.lineTo(.58,.56),B.lineTo(.58,.34),B.quadraticCurveTo(.32,.22,.06,.34),B.lineTo(-.06,.34),B.quadraticCurveTo(-.32,.22,-.58,.34),B.closePath();let q=new fa;q.moveTo(-.42,.48),q.lineTo(-.16,.48),q.lineTo(-.16,.36),q.lineTo(-.42,.36),q.closePath(),B.holes.push(q);let G=new fa;G.moveTo(.16,.48),G.lineTo(.42,.48),G.lineTo(.42,.36),G.lineTo(.16,.36),G.closePath(),B.holes.push(G);let W=new Yt(B,{depth:.06,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01}),$=new P(W,r);$.position.set(0,0,_/2+.015),S.add($);let z=new P(new jr(.92,.22),a);z.position.set(0,.42,_/2+.022),S.add(z);let ee=new P(new gt(.32,.032,.02),a);ee.position.set(0,.16,_/2+.025),S.add(ee);let Q=new je;Q.position.set(-.56,.72,.16),c.add(Q);let ie=new P(new ut(.11,.14,.42,10),n);ie.position.y=-.15,ie.rotation.z=-.15,Q.add(ie);let pe=new P(new ut(.145,.145,.06,10),s);pe.position.set(-.03,-.34,0),pe.rotation.z=-.15,Q.add(pe);let Ee=new je;Ee.position.set(-.05,-.45,.06),Q.add(Ee);let dt=new P(new wt(.11,.016,8,16,Math.PI),s);dt.position.y=.02,Ee.add(dt);let ft=new P(new li(.17,.12,6),s);ft.position.y=-.05,Ee.add(ft);let Y=new P(new ut(.15,.17,.07,6),s);Y.position.y=-.42,Ee.add(Y);let le=new ve({color:16774064,emissive:16754470,emissiveIntensity:2.2,roughness:.15}),Me=new P(new ut(.12,.11,.32,6),le);Me.position.y=-.24,Ee.add(Me);for(let se=0;se<4;se++){let Ae=se*Math.PI/2+Math.PI/4,De=new P(new ut(.012,.012,.34,6),s);De.position.set(Math.cos(Ae)*.12,-.24,Math.sin(Ae)*.12),Ee.add(De)}return t.scale.setScalar(.8),{root:t,body:c,head:S,lanternArm:Q}}var Lg=new Tt(.88,1,48),Dg=new Tt(1.05,1.25,48),Ng=new Xe({color:16769658,transparent:!0,opacity:.55,side:Ye}),Hg=new Tt(.36,.54,32),Hu=new gt(.34,.05,.42),Ou=new gt(.38,.02,.46),_n=new Ot;_n.moveTo(0,0);_n.quadraticCurveTo(.18,.12,.38,.04);_n.quadraticCurveTo(.24,-.02,.3,-.06);_n.quadraticCurveTo(.12,-.08,0,-.06);_n.closePath();var Jo=new Rr(_n);Jo.rotateX(-Math.PI/2);var Og=new Xe({color:16757575,transparent:!0,opacity:.18,side:Ye}),Ug=new Xe({color:14927205,transparent:!0,opacity:.7,side:Ye}),Uu=new ve({color:10253384,roughness:.7,metalness:.1});for(let t of[Lg,Dg,Hg,Hu,Ou,Jo])t.userData.shared=!0;Og.userData.shared=!0;Ng.userData.shared=!0;Ug.userData.shared=!0;Uu.userData.shared=!0;var rT=6,Pg=42,aT=6,Qo=class{group=new je;vel=new C;hp=4;maxHp=4;invulnTimer=0;auraRing;shieldRing;auraBase=.18;auraFlash=0;light;lightBase=62;flickerTime=0;halo;bellowsTop;bellowsBottom;wingL;wingR;bellowsLevel=0;bodyGroup;headGroup;lanternArm;walkPhase=0;constructor(e){let i=Ig();this.group.add(i.root),this.bodyGroup=i.body,this.headGroup=i.head,this.lanternArm=i.lanternArm;let r=qt(16757575,2.5,.55);r.position.set(-.49,.2,.18),this.group.add(r),this.light=new hn(16752174,62,16,2),this.light.position.set(.78,1.35,.12),this.group.add(this.light),this.auraRing=new P(Lg,Og),this.auraRing.rotation.x=-Math.PI/2,this.auraRing.position.y=.05,this.group.add(this.auraRing),this.shieldRing=new P(Dg,Ng),this.shieldRing.rotation.x=-Math.PI/2,this.shieldRing.position.y=.08,this.shieldRing.visible=!1,this.group.add(this.shieldRing);let a=new P(Hg,Ug);a.rotation.x=-Math.PI/2,a.position.y=2.18,a.visible=!1,this.halo=a,this.group.add(a);let n=new P(Hu,Uu);n.position.set(0,1.02,-.44),n.visible=!1;let s=new P(Ou,Oe);s.position.y=-.035,n.add(s),this.bellowsTop=n,this.group.add(n);let o=new P(Hu,Uu);o.position.set(0,.88,-.44),o.visible=!1;let l=new P(Ou,Oe);l.position.y=-.035,o.add(l),this.bellowsBottom=o,this.group.add(o);let h=new P(Jo,Oe);h.position.set(-.34,.16,-.05),h.rotation.y=Math.PI,h.visible=!1,this.wingL=h,this.group.add(h);let c=new P(Jo,Oe);c.position.set(.34,.16,-.05),c.visible=!1,this.wingR=c,this.group.add(c),e.add(this.group)}get pos(){return this.group.position}setAuraRadius(e){this.auraRing.scale.setScalar(e)}pulseAura(){this.auraFlash=1}get auraOpacity(){return this.auraRing.material.opacity}get auraRadius(){return this.auraRing.scale.x}setSecretShield(e){this.shieldRing.visible=e}setSolarFlare(e){let i=this.auraRing.material;e?(i.color.setHex(16771496),this.auraBase=.22,this.lightBase=68):(i.color.setHex(16757575),this.auraBase=.18,this.lightBase=62)}setSunLevel(e){this.halo.visible=e>0,e>0&&(this.halo.scale.setScalar(1+.12*(e-1)),this.halo.material.opacity=.5+.08*e)}setBellowsLevel(e){this.bellowsLevel=e,this.bellowsTop.visible=e>0,this.bellowsBottom.visible=e>0}setBootsLevel(e){let i=e>0;if(this.wingL.visible=i,this.wingR.visible=i,i){let r=.8+.15*e;this.wingL.scale.setScalar(r),this.wingR.scale.setScalar(r)}}update(e,i,r,a){let n=i.moveVector();this.vel.x+=n.x*Pg*e,this.vel.z+=n.z*Pg*e;let s=Math.exp(-aT*e);this.vel.x*=s,this.vel.z*=s;let o=rT*a,l=this.vel.length();if(l>o&&this.vel.multiplyScalar(o/l),this.group.position.x=Et.clamp(this.group.position.x+this.vel.x*e,r.minX,r.maxX),this.group.position.z=Et.clamp(this.group.position.z+this.vel.z*e,r.minZ,r.maxZ),l>.5){let p=Math.atan2(this.vel.x,this.vel.z)-this.group.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),this.group.rotation.y+=p*(1-Math.exp(-10*e))}let h=Et.clamp(l/o,0,1);this.walkPhase+=e*(3+h*9);let c=Math.sin(this.walkPhase)*.05*h,u=Math.sin(this.flickerTime*1.6)*.012;if(this.bodyGroup.position.y=.22+c+u,this.headGroup.position.y=1.32+c*.15+u,this.group.rotation.x=Et.clamp(this.vel.z*.012,-.08,.08),this.group.rotation.z=Et.clamp(-this.vel.x*.012,-.08,.08),this.lanternArm.rotation.z=Math.sin(this.walkPhase)*.07*h,this.bellowsLevel>0){let d=(Math.sin(this.flickerTime*3)+1)/2,p=.03+.02*this.bellowsLevel;this.bellowsTop.position.y=1.02+d*p,this.bellowsBottom.position.y=.88-d*p}if(this.wingL.visible){let d=Math.sin(this.walkPhase*2)*.12*(.4+h);this.wingL.rotation.z=d,this.wingR.rotation.z=-d}this.shieldRing.visible&&(this.shieldRing.rotation.z+=e*1.2,this.shieldRing.material.opacity=.4+.2*Math.sin(this.flickerTime*4)),this.auraFlash>0&&(this.auraFlash=Math.max(0,this.auraFlash-e*3)),this.auraRing.material.opacity=this.auraBase+this.auraFlash*.35,this.flickerTime+=e,this.light.intensity=this.lightBase*(1+.07*Math.sin(this.flickerTime*13)+.05*Math.sin(this.flickerTime*29+1.7)),this.invulnTimer>0&&(this.invulnTimer-=e,this.group.visible=Math.floor(this.invulnTimer*12)%2===0,this.invulnTimer<=0&&(this.group.visible=!0))}takeHit(e){if(this.invulnTimer>0)return!1;this.hp-=1,this.invulnTimer=1;let i=this.group.position.clone().sub(e);return i.y=0,i.lengthSq()<.001&&i.set(1,0,0),i.normalize(),this.vel.addScaledVector(i,14),!0}};var el=Si([[.001,0],[.56,0],[.63,.07],[.56,.32],[.47,.68],[.41,.96],[.35,1.2],[.001,1.3]],16),tl=Si([[.001,1.2],[.42,1.22],[.47,1.42],[.37,1.62],[.2,1.74],[.001,1.8]],14),Fu=Si([[.36,.86],[.57,.9],[.52,1.08],[.41,1.26],[.32,1.32]],16),En=new Ot;En.moveTo(-.3,.14);En.quadraticCurveTo(-.32,.3,0,.32);En.quadraticCurveTo(.32,.3,.3,.14);En.quadraticCurveTo(.24,-.14,0,-.3);En.quadraticCurveTo(-.24,-.14,-.3,.14);var fs=new Yt(En,{depth:.085,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:14}),gs=new hi(.056,8,6),Bg=new wt(.42,.072,8,18),Fg=new li(.078,.16,5),kg=new li(.09,.54,8),Bu=new ei(.066,0),zg=new li(.125,.34,8),Gg=new li(.075,.28,8),Vg=new wt(.066,.016,6,14),Wg=new ut(.68,.7,.045,20),Xg=new ut(.32,.33,.06,16),jg=new ut(.26,.32,.28,16),Bi=new Ot;Bi.moveTo(-.34,.38);Bi.lineTo(-.15,.38);Bi.lineTo(-.15,.15);Bi.lineTo(.15,.15);Bi.lineTo(.15,.38);Bi.lineTo(.34,.38);Bi.lineTo(.34,-.14);Bi.lineTo(0,-.32);Bi.lineTo(-.34,-.14);Bi.closePath();var ku=new Yt(Bi,{depth:.32,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});ku.center();var zu=new Yt(Bi,{depth:.3,bevelEnabled:!0,bevelThickness:.025,bevelSize:.044,bevelSegments:1});zu.center();var qg=new li(.065,.36,6),$g=new hi(.26,12,8,0,Math.PI*2,0,Math.PI*.55),Yg=new wt(.25,.022,6,16),Gu=new wt(.59,.028,8,22),Zg=new wt(.46,.038,8,20),Kg=new gt(.018,.24,.02),Jg=new gt(.12,1.32,.03),Qg=new gt(.035,1.12,.042),e0=new gt(.42,.075,.085),t0=new ei(.08,0),i0=new Tt(.55,.82,24);for(let t of[el,tl,Fu,fs,gs,Bg,Fg,kg,Bu,zg,Gg,Vg,Wg,Xg,jg,ku,zu,qg,$g,Yg,Gu,Zg,Kg,Jg,Qg,e0,t0,i0])t.userData.shared=!0;var vs=class{group=new je;hp;maxHp;speed;flashTimer=0;baseScale=1;bodyMaterials=[];originalEmissive=[];fogHideMeshes=[];hitRing;knockback=new C;phase=Math.random()*Math.PI*2;lastTarget=new C;constructor(e,i,r,a,n){this.hp=a,this.maxHp=a,this.speed=n;let s=new Xe({color:16770180,transparent:!0,opacity:0,side:Ye,blending:jt,depthWrite:!1});this.hitRing=new P(i0,s),this.hitRing.rotation.x=-Math.PI/2,this.hitRing.position.y=.06,this.hitRing.visible=!1,this.group.add(this.hitRing),this.group.position.set(i,0,r),e.add(this.group)}get dead(){return this.hp<=0}lastBladeHit=-99;takeDamage(e){return this.hp-=e,this.flash(),this.hp<=0}registerFlashMat(e){this.bodyMaterials.push(e),this.originalEmissive.push({color:e.emissive.getHex(),intensity:e.emissiveIntensity})}flash(){this.flashTimer=.18;for(let i of this.bodyMaterials)i.emissive.setHex(16771496),i.emissiveIntensity=2.4;this.hitRing.visible=!0,this.hitRing.scale.setScalar(.75),this.hitRing.material.opacity=.92;let e=this.group.position.clone().sub(this.lastTarget);e.y=0,e.lengthSq()>1e-4&&(e.normalize().multiplyScalar(this.baseScale>1.2?3.2:5.5),this.knockback.copy(e))}applyFog(e,i){let r=e<=i+1.5;for(let a of this.fogHideMeshes)a.visible=r}update(e,i){this.lastTarget.copy(i);let r=i.clone().sub(this.group.position);r.y=0;let a=r.length();if(a>.001&&(r.divideScalar(a),this.group.position.addScaledVector(r,this.speed*e),this.group.rotation.y=Math.atan2(r.x,r.z)),this.knockback.lengthSq()>.01&&(this.group.position.addScaledVector(this.knockback,e),this.knockback.multiplyScalar(Math.exp(-14*e))),this.phase+=e*5,this.group.position.y=Math.abs(Math.sin(this.phase))*.07,this.flashTimer>0){this.flashTimer-=e;let n=Math.max(0,this.flashTimer/.18);if(this.group.scale.set(this.baseScale*(1+.14*n),this.baseScale*(1-.1*n),this.baseScale*(1+.14*n)),this.hitRing.scale.setScalar(.75+(1-n)*1.15),this.hitRing.material.opacity=.92*n,this.flashTimer<=0){this.group.scale.setScalar(this.baseScale),this.hitRing.visible=!1;for(let s=0;s<this.bodyMaterials.length;s++)this.bodyMaterials[s].emissive.setHex(this.originalEmissive[s].color),this.bodyMaterials[s].emissiveIntensity=this.originalEmissive[s].intensity}}}dispose(){for(let e of this.bodyMaterials)e.dispose();this.hitRing.material.dispose()}},xs=class extends vs{constructor(e,i,r,a,n){super(e,i,r,a,n),this.baseScale=.9;let s=ps.clone();this.registerFlashMat(s);let o=new P(el,s);o.castShadow=!0,this.group.add(o);let l=new P(Fu,s);l.castShadow=!0,this.group.add(l);let h=new P(Gu,Ea);h.rotation.x=Math.PI/2,h.position.y=.07,this.group.add(h);let c=new P(tl,s);c.castShadow=!0,this.group.add(c);let u=new P(fs,iu);u.position.set(0,1.45,.33),this.group.add(u),this.fogHideMeshes.push(o,l,h,c,u);for(let d of[-.11,.11]){let p=new P(gs,vi);p.position.set(d,1.48,.43),this.group.add(p),this.fogHideMeshes.push(p)}this.group.scale.setScalar(this.baseScale)}},Mn=class extends vs{constructor(e,i,r,a,n){super(e,i,r,a,n),this.baseScale=1.04;let s=ru.clone();this.registerFlashMat(s);let o=new P(el,s);o.castShadow=!0,this.group.add(o);let l=new P(tl,s);l.castShadow=!0,this.group.add(l);let h=new P(Bg,ii);h.rotation.x=Math.PI/2,h.position.set(0,1.24,0),this.group.add(h),this.fogHideMeshes.push(o,l,h);for(let d=0;d<8;d++){let p=d/8*Math.PI*2,g=new P(Fg,d%2===0?Oe:s);g.position.set(Math.cos(p)*.47,1.22,Math.sin(p)*.47),g.rotation.z=-Math.cos(p)*1.15,g.rotation.x=Math.sin(p)*1.15,this.group.add(g),this.fogHideMeshes.push(g)}let c=new P(fs,ii);c.position.set(0,1.45,.33),this.group.add(c),this.fogHideMeshes.push(c);for(let d of[-.11,.11]){let p=new P(gs,vi);p.position.set(d,1.48,.43),this.group.add(p),this.fogHideMeshes.push(p)}for(let d of[-1,1]){let p=new P(kg,s);p.position.set(d*.28,1.86,.04),p.rotation.z=-d*.62;let g=new P(Bu,Oe);g.position.set(d*.44,2.06,.04),this.group.add(p,g),this.fogHideMeshes.push(p,g)}let u=new P(Bu,Oe);u.position.set(.14,1.36,.43),this.group.add(u),this.fogHideMeshes.push(u),this.group.scale.setScalar(this.baseScale)}},Yr=class extends vs{elite;constructor(e,i,r,a,n,s=!1){super(e,i,r,a,n),this.elite=s,this.baseScale=s?1.48:1.38;let o=(s?nu:au).clone();this.registerFlashMat(o);let l=new P(el,o);if(l.castShadow=!0,this.group.add(l),this.fogHideMeshes.push(l),s){let h=new P(Gu,Oe);h.rotation.x=Math.PI/2,h.position.y=.08,this.group.add(h);let c=new P(Zg,Oe);c.rotation.x=Math.PI/2,c.position.y=.72,this.group.add(c),this.fogHideMeshes.push(h,c);for(let w of[-1,1]){let S=new P($g,o);S.position.set(w*.46,1.15,0),S.rotation.z=-w*.38;let A=new P(Yg,Oe);A.rotation.x=Math.PI/2,A.position.y=.02,S.add(A),this.group.add(S),this.fogHideMeshes.push(S)}let u=new je;u.position.set(0,1.56,.02),this.group.add(u);let d=new P(zu,Oe);d.position.z=-.01,u.add(d);let p=new P(ku,o);u.add(p);let g=new P(fs,ii);g.scale.set(1.08,.92,1),g.position.set(0,.02,.16),u.add(g);let v=new P(Kg,Oe);v.position.set(.14,-.06,.25),v.rotation.z=.32,u.add(v);for(let w of[-1,1]){let S=new P(qg,Oe);S.position.set(w*.24,.28,.2),S.rotation.z=-w*.45,S.rotation.x=.25,u.add(S),this.fogHideMeshes.push(S)}this.fogHideMeshes.push(d,p,g,v);for(let w of[-.12,.12]){let S=new P(gs,mu);S.position.set(w,.06,.255),u.add(S),this.fogHideMeshes.push(S)}let f=new je,m=new P(Jg,Oe);m.position.y=.65,f.add(m);let M=new P(Qg,Ar);M.position.y=.65,f.add(M);let x=new P(e0,Ar);f.add(x);let y=new P(t0,Oe);y.position.y=-.22,f.add(y),f.position.set(.64,.72,.22),f.rotation.set(.35,0,-.22),this.group.add(f),this.fogHideMeshes.push(f)}else{let h=new P(Fu,o);h.castShadow=!0,this.group.add(h);let c=new P(tl,o);c.castShadow=!0,this.group.add(c);let u=new P(fs,Ea);u.position.set(0,1.45,.33),this.group.add(u);let d=new P(zg,ii);d.position.set(0,1.41,.52),d.rotation.x=Math.PI*.52,this.group.add(d);let p=new P(Gg,ii);p.position.set(0,1.33,.74),p.rotation.x=Math.PI*.66,this.group.add(p);let g=new je;g.position.set(0,1.74,.04),g.rotation.x=-.06,this.group.add(g);let v=new P(Wg,ps);g.add(v);let f=new P(Xg,Oe);f.position.y=.04,g.add(f);let m=new P(jg,ps);m.position.y=.14,g.add(m),this.fogHideMeshes.push(h,c,u,d,p,g);for(let M of[-.11,.11]){let x=new P(gs,vi);x.position.set(M,1.48,.43),this.group.add(x);let y=new P(Vg,Ar);y.position.set(M,1.48,.44),this.group.add(y),this.fogHideMeshes.push(x,y)}}this.group.scale.setScalar(this.baseScale)}};var Ms=36,r0=Si([[.001,0],[.6,0],[.66,.09],[.59,.42],[.51,.88],[.44,1.24],[.38,1.5],[.001,1.62]],18),a0=Si([[.001,1.44],[.44,1.46],[.49,1.7],[.38,1.94],[.19,2.08],[.001,2.14]],16),n0=new wt(.32,.022,6,14,Math.PI*.72),s0=Si([[.38,1.05],[.58,1.1],[.52,1.32],[.4,1.48]],16),ju=new ut(.41,.65,1.4,20,1,!0,Math.PI*.58,Math.PI*.84),qu=new ut(.54,.42,.36,20,1,!0,Math.PI*.55,Math.PI*.9),$u=Si([[.34,1.15],[.6,1.18],[.64,1.34],[.45,1.5],[.32,1.54]],20),o0=new hi(.026,6,4),Yu=new ut(.28,.33,.26,16),Zu=new li(.17,.42,10),Ku=new wt(.31,.036,8,22),Ju=new ei(.065,0),bn=new Ot;bn.moveTo(-.32,.16);bn.quadraticCurveTo(-.34,.34,0,.36);bn.quadraticCurveTo(.34,.34,.32,.16);bn.quadraticCurveTo(.26,-.16,0,-.34);bn.quadraticCurveTo(-.26,-.16,-.32,.16);var sl=new Yt(bn,{depth:.09,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2,curveSegments:14}),ol=new hi(.06,8,6),Qu=new gt(.02,.26,.025),ys=new ut(.04,.045,2.45,10),l0=new gt(.24,.72,.045),h0=new gt(.26,.06,.055),c0=Si([[.001,0],[.14,0],[.19,.05],[.2,.18],[.17,.3],[.1,.38],[.001,.42]],6),u0=new ut(.11,.1,.22,6),ed=new ei(.23,1),il=new wt(.31,.026,6,18),d0=new ei(.14,0),p0=new Tt(.62,.78,32),Vu=new rs(1.85,32),Wu=new Tt(1.7,1.9,32),Xu=new ei(.36,1),m0=new Tt(.75,1,32),f0=new Tt(.84,1,48);for(let t of[r0,a0,n0,s0,ju,qu,$u,o0,Yu,Zu,Ku,Ju,sl,ol,Qu,ys,l0,h0,c0,u0,ed,il,d0,p0,Vu,Wu,Xu,m0,f0])t.userData.shared=!0;var _s=class{group=new je;hp;maxHp;speed;flashTimer=0;lastBladeHit=-99;throwAtk={phase:"idle",target:new C,landed:!1,hitPlayer:!1};baseScale=1.5;robeMaterial;originalEmissiveColor;originalEmissiveIntensity;hitRing;parent;attackCooldown=2.6;attackTimer=0;attackCycle=0;startPos=new C;zoneGroup;zoneDisc;projectile;fanProjectiles=[];novas=[];hazards=[];constructor(e,i,r,a,n,s){this.parent=e,this.hp=a,this.maxHp=a,this.speed=n,this.robeMaterial=s.clone(),this.originalEmissiveColor=this.robeMaterial.emissive.getHex(),this.originalEmissiveIntensity=this.robeMaterial.emissiveIntensity;let o=new P(r0,this.robeMaterial);o.castShadow=!0,this.group.add(o);let l=new Xe({color:16770180,transparent:!0,opacity:0,side:Ye,blending:jt,depthWrite:!1});this.hitRing=new P(m0,l),this.hitRing.rotation.x=-Math.PI/2,this.hitRing.position.y=.06,this.hitRing.visible=!1,this.group.add(this.hitRing),this.zoneGroup=new je;let h=new Xe({color:14427686,transparent:!0,opacity:.25,side:Ye,depthWrite:!1});this.zoneDisc=new P(Vu,h),this.zoneDisc.rotation.x=-Math.PI/2,this.zoneGroup.add(this.zoneDisc);let c=new Xe({color:16281969,transparent:!0,opacity:.85,side:Ye,depthWrite:!1}),u=new P(Wu,c);u.rotation.x=-Math.PI/2,this.zoneGroup.add(u),this.zoneGroup.position.y=.07,this.zoneGroup.visible=!1,e.add(this.zoneGroup),this.projectile=new P(Xu,Oe),this.projectile.visible=!1,e.add(this.projectile),this.group.position.set(i,0,r),e.add(this.group)}get dead(){return this.hp<=0}takeDamage(e){return this.hp-=e,this.flash(),this.hp<=0}flash(){this.flashTimer=.16,this.robeMaterial.emissive.setHex(16771496),this.robeMaterial.emissiveIntensity=2.2,this.hitRing.visible=!0,this.hitRing.scale.setScalar(.85),this.hitRing.material.opacity=.92}spawnFanWave(e){let i=e.clone().sub(this.group.position);i.y=0;let r=i.lengthSq()>.001?Math.atan2(i.x,i.z):0;for(let a of[-.36,0,.36]){let n=r+a,s=new P(Xu,Wo);s.position.set(this.group.position.x+Math.sin(n)*1.4,.75,this.group.position.z+Math.cos(n)*1.4),this.parent.add(s),this.fanProjectiles.push({mesh:s,vel:new C(Math.sin(n)*8.6,0,Math.cos(n)*8.6),life:2.6})}}spawnGoldenNova(){let e=new Xe({color:16765545,transparent:!0,opacity:.92,side:Ye,blending:jt,depthWrite:!1}),i=new P(f0,e);i.rotation.x=-Math.PI/2,i.position.set(this.group.position.x,.14,this.group.position.z),i.scale.setScalar(1.5),this.parent.add(i),this.novas.push({mesh:i,radius:1.5,maxRadius:9.2,speed:7.4,hit:!1})}spawnCipherEruption(e){for(let i=0;i<3;i++){let r=i/3*Math.PI*2+Math.random()*.8,a=i===0?.4:2.3+Math.random()*1.2,n=Et.clamp(e.x+Math.cos(r)*a,Ve.minX+1.5,Ve.maxX-1.5),s=Et.clamp(e.z+Math.sin(r)*a,Ve.minZ+1.5,Ve.maxZ-1.5),o=new je;o.position.set(n,.08,s);let l=new Xe({color:11032055,transparent:!0,opacity:.2,side:Ye,depthWrite:!1}),h=new P(Vu,l);h.rotation.x=-Math.PI/2,o.add(h);let c=new Xe({color:14202110,transparent:!0,opacity:.82,side:Ye,depthWrite:!1}),u=new P(Wu,c);u.rotation.x=-Math.PI/2,o.add(u),this.parent.add(o),this.hazards.push({group:o,disc:h,timer:.95,maxTime:.95,exploded:!1})}}update(e,i){this.throwAtk.landed=!1,this.throwAtk.hitPlayer=!1;let r=i.clone().sub(this.group.position);r.y=0;let a=r.length();if(a>.001&&(r.divideScalar(a),this.group.position.addScaledVector(r,this.speed*e),this.group.rotation.y=Math.atan2(r.x,r.z)),this.group.position.x=Et.clamp(this.group.position.x,Ve.minX,Ve.maxX),this.group.position.z=Et.clamp(this.group.position.z,Ve.minZ,Ve.maxZ),this.throwAtk.phase==="idle")this.attackCooldown-=e,this.attackCooldown<=0&&(this.attackCycle+=1,this.throwAtk.phase="windup",this.attackTimer=.75,this.throwAtk.target.set(Et.clamp(i.x,Ve.minX+1.5,Ve.maxX-1.5),0,Et.clamp(i.z,Ve.minZ+1.5,Ve.maxZ-1.5)),this.zoneGroup.position.set(this.throwAtk.target.x,.07,this.throwAtk.target.z),this.zoneGroup.visible=!0,this.attackCycle%2===0&&this.launchSpecialAttack(i));else if(this.throwAtk.phase==="windup"){this.attackTimer-=e;let n=1-Math.max(0,this.attackTimer/.75);this.zoneDisc.scale.setScalar(.35+.65*n),this.attackTimer<=0&&(this.throwAtk.phase="flight",this.attackTimer=.45,this.startPos.copy(this.group.position),this.projectile.visible=!0)}else if(this.throwAtk.phase==="flight"){this.attackTimer-=e;let n=1-Math.max(0,this.attackTimer/.45);if(this.projectile.position.lerpVectors(this.startPos,this.throwAtk.target,n),this.projectile.position.y=1.4+Math.sin(n*Math.PI)*3.8,this.projectile.rotation.x+=e*10,this.projectile.rotation.y+=e*8,this.attackTimer<=0){this.throwAtk.phase="idle",this.throwAtk.landed=!0,this.zoneGroup.visible=!1,this.projectile.visible=!1,this.attackCooldown=2.8;let s=i.x-this.throwAtk.target.x,o=i.z-this.throwAtk.target.z;s*s+o*o<=1.85*1.85&&(this.throwAtk.hitPlayer=!0)}}for(let n=this.fanProjectiles.length-1;n>=0;n--){let s=this.fanProjectiles[n];s.life-=e,s.mesh.position.addScaledVector(s.vel,e),s.mesh.rotation.y+=e*6;let o=s.mesh.position.x-i.x,l=s.mesh.position.z-i.z;o*o+l*l<.9*.9&&(this.throwAtk.landed=!0,this.throwAtk.hitPlayer=!0,s.life=0),s.life<=0&&(this.parent.remove(s.mesh),this.fanProjectiles.splice(n,1))}for(let n=this.novas.length-1;n>=0;n--){let s=this.novas[n];s.radius+=s.speed*e,s.mesh.scale.setScalar(s.radius);let o=s.radius/s.maxRadius;if(s.mesh.material.opacity=.92*(1-o*.85),!s.hit){let l=s.mesh.position.x-i.x,h=s.mesh.position.z-i.z,c=Math.sqrt(l*l+h*h);Math.abs(c-s.radius)<.75&&(s.hit=!0,this.throwAtk.landed=!0,this.throwAtk.hitPlayer=!0)}s.radius>=s.maxRadius&&(this.parent.remove(s.mesh),s.mesh.material.dispose(),this.novas.splice(n,1))}for(let n=this.hazards.length-1;n>=0;n--){let s=this.hazards[n];s.timer-=e;let o=1-Math.max(0,s.timer/s.maxTime);if(s.disc.material.opacity=.2+o*.55,s.disc.scale.setScalar(.35+.65*o),s.timer<=0&&!s.exploded){s.exploded=!0;let l=s.group.position.x-i.x,h=s.group.position.z-i.z;l*l+h*h<=1.85*1.85&&(this.throwAtk.landed=!0,this.throwAtk.hitPlayer=!0)}if(s.timer<=-.18){for(let l of s.group.children)l.material.dispose();this.parent.remove(s.group),this.hazards.splice(n,1)}}if(this.flashTimer>0){this.flashTimer-=e;let n=Math.max(0,this.flashTimer/.16);this.group.scale.set(this.baseScale*(1+.09*n),this.baseScale*(1-.06*n),this.baseScale*(1+.09*n)),this.hitRing.scale.setScalar(.85+(1-n)*.95),this.hitRing.material.opacity=.92*n,this.flashTimer<=0&&(this.group.scale.setScalar(this.baseScale),this.hitRing.visible=!1,this.robeMaterial.emissive.setHex(this.originalEmissiveColor),this.robeMaterial.emissiveIntensity=this.originalEmissiveIntensity)}}dispose(){this.robeMaterial.dispose(),this.hitRing.material.dispose();for(let e of this.zoneGroup.children)e.material.dispose();this.parent.remove(this.zoneGroup),this.parent.remove(this.projectile);for(let e of this.fanProjectiles)this.parent.remove(e.mesh);for(let e of this.novas)this.parent.remove(e.mesh),e.mesh.material.dispose();for(let e of this.hazards){for(let i of e.group.children)i.material.dispose();this.parent.remove(e.group)}}},rl=class extends _s{name="THE FERRYMAN";kind="ferryman";constructor(e,i,r,a,n){super(e,i,r,a,n,ou),this.baseScale=1.54;let s=new P(s0,this.robeMaterial);s.castShadow=!0,this.group.add(s);let o=new P(a0,this.robeMaterial);o.castShadow=!0,this.group.add(o);for(let m=0;m<3;m++){let M=new P(n0,Xo);M.rotation.x=Math.PI/2,M.rotation.z=Math.PI*.14,M.position.set(0,.95+m*.12,.12),this.group.add(M)}let l=new P(sl,Xo);l.position.set(0,1.68,.35),this.group.add(l);let h=new P(Qu,vi);h.position.set(-.08,1.78,.45),h.rotation.z=-.35,this.group.add(h);for(let m of[-.12,.12]){let M=new P(ol,vi);M.position.set(m,1.72,.45),this.group.add(M)}let c=new P(ys,$r);c.position.set(-.64,1.28,.12),c.rotation.z=.12,this.group.add(c);let u=new P(l0,$r);u.position.set(-.76,.34,.12),u.rotation.z=.12,this.group.add(u);let d=new P(h0,Oe);d.position.set(-.72,.68,.12),d.rotation.z=.12,this.group.add(d);let p=new P(ys,$r);p.scale.set(.7,.9,.7),p.position.set(.7,1.05,.25),this.group.add(p);let g=new P(c0,Oe);g.position.set(.7,1.62,.25),this.group.add(g);let v=new P(u0,Wo);v.position.set(.7,1.81,.25),this.group.add(v);let f=qt(3006640,3.2,.68);f.position.set(.7,1.81,.25),this.group.add(f),this.group.scale.setScalar(this.baseScale)}launchSpecialAttack(e){this.spawnFanWave(e)}},al=class extends _s{name="THE MASKED DOGE";kind="doge";constructor(e,i,r,a,n){super(e,i,r,a,n,su),this.baseScale=1.88;let s=new P(ju,jo);s.position.set(0,.72,-.02),this.group.add(s);let o=new P(qu,jo);o.position.set(0,1.52,-.05),this.group.add(o);let l=new P($u,lu);this.group.add(l);for(let M=0;M<10;M++){let x=M/10*Math.PI*2,y=new P(o0,vi);y.position.set(Math.cos(x)*.58,1.26,Math.sin(x)*.58),this.group.add(y)}let h=new P(Yu,this.robeMaterial);h.position.set(0,1.96,0),this.group.add(h);let c=new P(Zu,this.robeMaterial);c.position.set(0,2.2,-.07),c.rotation.x=-.38,this.group.add(c);let u=new P(Ku,Oe);u.rotation.x=Math.PI/2,u.position.set(0,1.85,0),this.group.add(u);let d=new P(Ju,Oe);d.position.set(0,2.02,.31),this.group.add(d);let p=new P(sl,ii);p.position.set(0,1.66,.32),this.group.add(p);for(let M of[-.12,.12]){let x=new P(ol,vi);x.position.set(M,1.7,.42),this.group.add(x)}let g=new P(ys,Oe);g.position.set(.74,1.18,.25),this.group.add(g);let v=new P(ed,Oe);v.position.set(.74,2.45,.25),this.group.add(v);let f=new P(il,Oe);f.position.set(.74,2.45,.25),f.rotation.x=Math.PI/3,this.group.add(f);let m=qt(16765565,3.4,.75);m.position.set(.74,2.45,.25),this.group.add(m),this.group.scale.setScalar(this.baseScale)}launchSpecialAttack(e){this.spawnGoldenNova()}},nl=class extends _s{name="SHADOW OF THE DOGE";kind="shadow";constructor(e,i,r,a,n){super(e,i,r,a,n,qr),this.baseScale=1.94;let s=new P(ju,qo);s.position.set(0,.72,-.02),this.group.add(s);let o=new P(qu,qo);o.position.set(0,1.52,-.05),this.group.add(o);let l=new P($u,qr);this.group.add(l);let h=new Xe({color:9647082,transparent:!0,opacity:.42,side:Ye,depthWrite:!1}),c=new P(p0,h);c.rotation.x=-Math.PI/2,c.position.y=.05,this.group.add(c);for(let S=0;S<6;S++){let A=S/6*Math.PI*2,_=new P(d0,qr);_.position.set(Math.cos(A)*.72,.55+S%3*.38,Math.sin(A)*.72),_.rotation.set(A,A*.7,.4),this.group.add(_)}let u=new P(Yu,qr);u.position.set(0,1.96,0),this.group.add(u);let d=new P(Zu,qr);d.position.set(0,2.2,-.07),d.rotation.x=-.38,this.group.add(d);let p=new P(Ku,Cr);p.rotation.x=Math.PI/2,p.position.set(0,1.85,0),this.group.add(p);let g=new P(Ju,Cr);g.position.set(0,2.02,.31),this.group.add(g);let v=new P(sl,ii);v.position.set(0,1.66,.32),this.group.add(v);let f=new P(Qu,Cr);f.position.set(-.09,1.76,.425),f.rotation.z=-.3,this.group.add(f);for(let S of[-.12,.12]){let A=new P(ol,fu);A.position.set(S,1.7,.42),this.group.add(A)}let m=new P(ys,qr);m.position.set(.74,1.18,.25),this.group.add(m);let M=new P(ed,tu);M.position.set(.74,2.45,.25),this.group.add(M);let x=new P(il,Cr);x.position.set(.74,2.45,.25),this.group.add(x);let y=new P(il,Cr);y.position.set(.74,2.45,.25),y.rotation.x=Math.PI/2,this.group.add(y);let w=qt(12616956,3.8,.8);w.position.set(.74,2.45,.25),this.group.add(w),this.group.scale.setScalar(this.baseScale)}launchSpecialAttack(e){this.spawnCipherEruption(e)}};var nT={small:1,medium:3,large:8};function Sn(t){let e=Math.random();return t==="normal"?e<.5?"small":e<.8?"medium":"large":t==="elite"?e<.5?"medium":"large":e<.75?"large":"medium"}var Es={small:.4,medium:.54,large:.68},sT={small:1.8,medium:2.2,large:2.8},g0=new ut(Es.small,Es.small*.75,.26,6),v0=new ei(Es.medium,0),x0=new ut(Es.large,Es.large,.22,8),y0=new wt(.56,.045,6,8),_0=new ve({color:3718648,emissive:165063,emissiveIntensity:2.3,flatShading:!0,roughness:.25,metalness:.3}),M0=new ve({color:3462041,emissive:366185,emissiveIntensity:2.4,flatShading:!0,roughness:.25,metalness:.3}),E0=new ve({color:16007006,emissive:12456508,emissiveIntensity:2.5,flatShading:!0,roughness:.3,metalness:.2});for(let t of[g0,v0,x0,y0])t.userData.shared=!0;for(let t of[_0,M0,E0])t.userData.shared=!0;var oT={small:g0,medium:v0,large:x0},lT={small:_0,medium:M0,large:E0},hT=60,cT=.9,uT=22,td=class{mesh;tier;value;phase=Math.random()*Math.PI*2;vacuumed=!1;glow;constructor(e,i,r){if(this.tier=e,this.value=nT[e],this.mesh=new P(oT[e],lT[e]),this.mesh.position.set(i,.38,r),e==="large"){this.mesh.rotation.x=.55;let a=new P(y0,Oe);a.rotation.x=Math.PI/2,this.mesh.add(a)}this.glow=qt(e==="large"?16741775:e==="medium"?7268279:16765565,sT[e],.52),this.mesh.add(this.glow)}pulseGlow(e){let i=this.glow.material;i.opacity=.44+.18*Math.sin(e*2.5+this.phase)}dispose(){this.glow.material.dispose()}},ll=class{gems=[];parent;time=0;constructor(e){this.parent=e}get count(){return this.gems.length}get totalValue(){let e=0;for(let i of this.gems)e+=i.value;return e}get tiers(){return this.gems.map(e=>e.tier)}get positions(){return this.gems.map(e=>({x:e.mesh.position.x,z:e.mesh.position.z}))}spawn(e,i,r){if(this.gems.length>=hT)return;let a=new td(r,e,i);this.gems.push(a),this.parent.add(a.mesh)}vacuum(){let e=0;for(let i of this.gems)i.vacuumed||(i.vacuumed=!0,e+=1);return e}update(e,i){let r=0;this.time+=e;for(let a=this.gems.length-1;a>=0;a--){let n=this.gems[a];n.mesh.rotation.y+=e*2.1,n.mesh.position.y=.38+Math.sin(this.time*2.1+n.phase)*.08,n.pulseGlow(this.time);let s=i.clone().sub(n.mesh.position);s.y=0,s.length()<cT?(r+=n.value,n.dispose(),this.parent.remove(n.mesh),this.gems.splice(a,1)):n.vacuumed&&(s.normalize(),n.mesh.position.addScaledVector(s,uT*e))}return r}clear(){for(let e of this.gems)e.dispose(),this.parent.remove(e.mesh);this.gems.length=0}};var b0=new ut(.48,.24,.34,8),S0=new ei(.42,0),T0=new ei(.26,0),w0=new li(.14,.5,8),od=new wt(.64,.045,8,32),ld=new ut(.16,.16,7,12,1,!0),hd=new ut(.38,.38,7,12,1,!0),R0=new ve({color:16742938,emissive:16734720,emissiveIntensity:3.2,flatShading:!0,roughness:.35}),A0=new ve({color:16771496,emissive:16761446,emissiveIntensity:3.6,flatShading:!0,roughness:.3}),C0=new ve({color:16747050,emissive:16738816,emissiveIntensity:2.8,flatShading:!0,roughness:.4});for(let t of[b0,S0,T0,w0,od,ld,hd])t.userData.shared=!0;for(let t of[R0,A0,C0])t.userData.shared=!0;var id=.9,rd=class{group=new je;core;flame;tongues=[];glow;beacon;beaconWide;time=Math.random()*10;constructor(e,i,r){let a=new P(b0,Ar);a.position.y=.58,this.group.add(a);let n=new P(S0,R0);n.position.y=.9,this.core=n,this.group.add(n);let s=new P(T0,A0);s.position.y=.9,this.flame=s,this.group.add(s);for(let c=0;c<3;c++){let u=new P(w0,C0),d=c/3*Math.PI*2;u.position.set(Math.cos(d)*.32,1,Math.sin(d)*.32),u.rotation.z=-Math.cos(d)*.45,u.rotation.x=Math.sin(d)*.45,this.tongues.push(u),this.group.add(u)}let o=new P(od,Oe);o.rotation.x=Math.PI/2,o.position.y=.07,this.group.add(o),this.glow=qt(16747050,3.4,.55),this.glow.position.y=.95,this.group.add(this.glow);let l=new Xe({color:16752174,transparent:!0,opacity:.16,blending:jt,depthWrite:!1,side:Ye});this.beacon=new P(ld,l),this.beacon.position.y=3.5,this.group.add(this.beacon);let h=new Xe({color:16752174,transparent:!0,opacity:.07,blending:jt,depthWrite:!1,side:Ye});this.beaconWide=new P(hd,h),this.beaconWide.position.y=3.5,this.group.add(this.beaconWide),this.group.position.set(i,0,r),this.group.name="ember",e.add(this.group)}update(e){this.time+=e,this.core.rotation.y+=e*1.6,this.flame.rotation.y-=e*2.4,this.flame.rotation.x+=e*.9;let i=Math.sin(this.time*2)*.07;this.core.position.y=.9+i,this.flame.position.y=.9+i;let r=1+.08*Math.sin(this.time*7.3)+.05*Math.sin(this.time*11.7);this.core.scale.setScalar(r);for(let o=0;o<this.tongues.length;o++){let l=this.tongues[o];l.scale.y=.85+.3*Math.sin(this.time*6+o*Math.PI*2/3)}let a=this.glow.material;a.opacity=.45+.2*Math.sin(this.time*2.6);let n=this.beacon.material;n.opacity=.13+.05*Math.sin(this.time*1.8);let s=this.beaconWide.material;s.opacity=.05+.03*Math.sin(this.time*1.8+1)}dispose(){this.glow.material.dispose(),this.beacon.material.dispose(),this.beaconWide.material.dispose()}},Ir=new Ot;Ir.moveTo(-.58,.22);Ir.quadraticCurveTo(-.62,.48,-.32,.45);Ir.quadraticCurveTo(0,.52,.32,.45);Ir.quadraticCurveTo(.62,.48,.58,.22);Ir.quadraticCurveTo(.48,-.08,.3,-.26);Ir.quadraticCurveTo(.12,-.44,0,-.46);Ir.quadraticCurveTo(-.12,-.44,-.3,-.26);Ir.quadraticCurveTo(-.48,-.08,-.58,.22);var I0=new Yt(Ir,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.035,bevelSegments:2,curveSegments:16}),P0=new hi(.1,10,8),L0=new wt(.88,.05,8,32),D0=new wt(1.04,.025,6,12),N0=new ve({color:2806980,emissive:690842,emissiveIntensity:2.6,roughness:.3,metalness:.45}),ad=new Xe({color:6285532,transparent:!0,opacity:.75,side:Ye});for(let t of[I0,P0,L0,D0])t.userData.shared=!0;N0.userData.shared=!0;ad.userData.shared=!0;var nd=class{group=new je;mask;cipherRing;glow;beacon;beaconWide;time=Math.random()*10;constructor(e,i,r){let a=new je,n=new P(I0,N0);a.add(n);for(let c of[-.23,.23]){let u=new P(P0,vi);u.scale.set(1.25,.7,.6),u.position.set(c,.12,.17),a.add(u)}let s=new P(L0,ad);s.position.z=.02,a.add(s);let o=new P(D0,ad);o.position.z=-.05,this.cipherRing=o,a.add(o),a.rotation.x=-.52,a.position.y=1.05,this.mask=a,this.group.add(a),this.glow=qt(2806980,3.3,.55),this.glow.position.y=1.05,this.group.add(this.glow);let l=new Xe({color:2806980,transparent:!0,opacity:.16,blending:jt,depthWrite:!1,side:Ye});this.beacon=new P(ld,l),this.beacon.position.y=3.5,this.group.add(this.beacon);let h=new Xe({color:2806980,transparent:!0,opacity:.07,blending:jt,depthWrite:!1,side:Ye});this.beaconWide=new P(hd,h),this.beaconWide.position.y=3.5,this.group.add(this.beaconWide),this.group.position.set(i,0,r),this.group.name="vacuum-mask",e.add(this.group)}update(e){this.time+=e,this.mask.position.y=1.05+Math.sin(this.time*1.8)*.08,this.mask.rotation.y+=e*.75,this.cipherRing.rotation.z-=e*1.8;let i=this.glow.material;i.opacity=.45+.2*Math.sin(this.time*2.6);let r=this.beacon.material;r.opacity=.13+.05*Math.sin(this.time*1.8);let a=this.beaconWide.material;a.opacity=.05+.03*Math.sin(this.time*1.8+1)}dispose(){this.glow.material.dispose(),this.beacon.material.dispose(),this.beaconWide.material.dispose()}},Tn=new Ot;Tn.moveTo(0,.35);Tn.bezierCurveTo(0,.55,-.32,.55,-.32,.3);Tn.bezierCurveTo(-.32,.1,0,-.06,0,-.32);Tn.bezierCurveTo(0,-.06,.32,.1,.32,.3);Tn.bezierCurveTo(.32,.55,0,.55,0,.35);var H0=new Yt(Tn,{depth:.14,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:14}),O0=new wt(.52,.04,8,24),U0=new ve({color:3124831,emissive:686643,emissiveIntensity:2.2,roughness:.25,metalness:.2}),B0=new Xe({color:4644990,transparent:!0,opacity:.72,side:Ye});for(let t of[H0,O0])t.userData.shared=!0;U0.userData.shared=!0;B0.userData.shared=!0;var sd=class{group=new je;heart;glow;time=Math.random()*10;constructor(e,i,r){let a=new je,n=new P(H0,U0);a.add(n);let s=new P(O0,Oe);s.position.set(0,.12,.06),a.add(s),a.rotation.x=-.52,a.position.y=1.02,this.heart=a,this.group.add(a);let o=new P(od,B0);o.rotation.x=Math.PI/2,o.position.y=.07,this.group.add(o),this.glow=qt(4644990,3,.5),this.glow.position.y=1.02,this.group.add(this.glow),this.group.position.set(i,0,r),this.group.name="lagoon-heart",e.add(this.group)}update(e){this.time+=e,this.heart.position.y=1.02+Math.sin(this.time*1.8)*.08,this.heart.rotation.y+=e*.7;let i=this.glow.material;i.opacity=.42+.18*Math.sin(this.time*2.6)}dispose(){this.glow.material.dispose()}},hl=class{embers=[];masks=[];hearts=[];parent;constructor(e){this.parent=e}get count(){return this.embers.length+this.masks.length+this.hearts.length}get positions(){return{embers:this.embers.map(e=>({x:e.group.position.x,z:e.group.position.z})),masks:this.masks.map(e=>({x:e.group.position.x,z:e.group.position.z})),hearts:this.hearts.map(e=>({x:e.group.position.x,z:e.group.position.z}))}}spawn(e,i,r){let a=r??(Math.random()<.5?"ember":"mask");return a==="ember"?this.embers.push(new rd(this.parent,e,i)):this.masks.push(new nd(this.parent,e,i)),a}spawnHeart(e,i){this.hearts.push(new sd(this.parent,e,i))}update(e,i,r,a){let n={attack:0,vacuum:0,heal:0};for(let s=this.embers.length-1;s>=0;s--){let o=this.embers[s];o.update(e);let l=i.clone().sub(o.group.position);l.y=0,l.length()<id&&(n.attack+=1,o.dispose(),this.parent.remove(o.group),this.embers.splice(s,1))}for(let s=this.masks.length-1;s>=0;s--){let o=this.masks[s];o.update(e);let l=i.clone().sub(o.group.position);l.y=0,l.length()<id&&(n.vacuum+=1,o.dispose(),this.parent.remove(o.group),this.masks.splice(s,1))}for(let s=this.hearts.length-1;s>=0;s--){let o=this.hearts[s];o.update(e);let l=i.clone().sub(o.group.position);l.y=0,l.length()<id&&r<a&&(n.heal+=1,o.dispose(),this.parent.remove(o.group),this.hearts.splice(s,1))}return n}clear(){for(let e of this.embers)e.dispose(),this.parent.remove(e.group);this.embers.length=0;for(let e of this.masks)e.dispose(),this.parent.remove(e.group);this.masks.length=0;for(let e of this.hearts)e.dispose(),this.parent.remove(e.group);this.hearts.length=0}};var k0=new gt(.92,.06,.62),z0=new gt(.96,.04,.66),Ss=new Ot;Ss.moveTo(-.44,0);Ss.lineTo(.44,0);Ss.lineTo(0,-.32);Ss.closePath();var cd=new Yt(Ss,{depth:.025,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1});cd.rotateX(Math.PI/2);var G0=new gt(.11,.075,.64),V0=new ut(.15,.16,.045,16),W0=new ei(.075,0),X0=new Tt(.55,.82,32),j0=new Xe({color:16766826,transparent:!0,opacity:.55,side:Ye,depthWrite:!1}),q0=new Xe({color:14202110,transparent:!0,opacity:.65,side:Ye,depthWrite:!1});for(let t of[k0,z0,cd,G0,V0,W0,X0])t.userData.shared=!0;j0.userData.shared=!0;q0.userData.shared=!0;var F0=1.45,bs=class{group=new je;kind;letterPivot=new je;halo;glow;phase=Math.random()*Math.PI*2;constructor(e,i,r,a="elite"){this.kind=a;let n=a==="boss";this.halo=new P(X0,n?q0:j0),this.halo.rotation.x=-Math.PI/2,this.halo.position.y=.05,n&&this.halo.scale.setScalar(1.25),this.group.add(this.halo),this.letterPivot.position.y=.72,this.letterPivot.rotation.x=.38,n&&this.letterPivot.scale.setScalar(1.22),this.group.add(this.letterPivot);let s=new P(z0,Oe);s.position.y=-.015,s.castShadow=!0,this.letterPivot.add(s);let o=new P(k0,n?ii:Ea);o.castShadow=!0,this.letterPivot.add(o);let l=new P(cd,n?Ea:ii);l.position.set(0,.048,-.29),this.letterPivot.add(l);let h=new P(G0,Oe);h.position.y=.005,this.letterPivot.add(h);let c=new P(V0,n?Cr:gn);c.position.set(0,.058,.02),this.letterPivot.add(c);let u=new P(W0,Oe);u.scale.set(1,.45,1),u.position.set(0,.085,.02),this.letterPivot.add(u),this.glow=qt(n?14202110:16766826,n?2.4:1.9,.65),this.glow.position.y=.78,this.group.add(this.glow),this.group.position.set(i,0,r),e.add(this.group)}checkCollect(e,i=1/60){this.phase+=i*3.2,this.letterPivot.position.y=.72+Math.sin(this.phase)*.1,this.letterPivot.rotation.y+=i*1.4,this.halo.scale.setScalar((this.kind==="boss"?1.25:1)+Math.sin(this.phase*1.5)*.08);let r=this.group.position.x-e.x,a=this.group.position.z-e.z;return r*r+a*a<=F0*F0}};var lr=new Ot;lr.moveTo(-.56,.2);lr.quadraticCurveTo(-.58,.44,-.3,.48);lr.quadraticCurveTo(0,.56,.3,.48);lr.quadraticCurveTo(.58,.44,.56,.2);lr.quadraticCurveTo(.5,-.06,.34,-.26);lr.quadraticCurveTo(.16,-.46,0,-.48);lr.quadraticCurveTo(-.16,-.46,-.34,-.26);lr.quadraticCurveTo(-.5,-.06,-.56,.2);var $0=new Yt(lr,{depth:.14,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:3,curveSegments:18}),Y0=new Yt(lr,{depth:.11,bevelEnabled:!0,bevelThickness:.045,bevelSize:.085,bevelSegments:2,curveSegments:18});function Z0(t,e,i){let r=new Ot;return r.moveTo(t-.11,e-i),r.quadraticCurveTo(t,e+.055,t+.11,e+i),r.quadraticCurveTo(t,e-.055,t-.11,e-i),r}var K0=new Rr(Z0(-.21,.11,-.025),14),J0=new Rr(Z0(.21,.11,.025),14),Q0=new Tt(.085,.115,16),ev=new Tt(.085,.115,16),tv=new li(.075,.34,4),iv=new wt(.24,.028,8,20,Math.PI),rv=new Tt(.68,.82,32),av=new Tt(.88,.94,16),ud=new Xe({color:16765545,transparent:!0,opacity:.65,side:Ye});for(let t of[$0,Y0,K0,J0,Q0,ev,tv,iv,rv,av])t.userData.shared=!0;ud.userData.shared=!0;var cl=class{group=new je;revealed=!1;mask;sealGroup;glint;time=Math.random()*10;constructor(e,i,r){let a=new je,n=new P(Y0,Oe);n.position.z=-.02,a.add(n);let s=new P($0,ii);a.add(s);let o=new P(K0,vi);o.position.z=.195,a.add(o);let l=new P(J0,vi);l.position.z=.195,a.add(l);let h=new P(Q0,Oe);h.scale.set(1.15,.62,1),h.rotation.z=-.15,h.position.set(-.21,.11,.198),a.add(h);let c=new P(ev,Oe);c.scale.set(1.15,.62,1),c.rotation.z=.15,c.position.set(.21,.11,.198),a.add(c);let u=new P(tv,ii);u.position.set(0,-.04,.21),u.rotation.x=.15,a.add(u);let d=new P(iv,Oe);d.position.set(0,.34,.19),a.add(d),a.rotation.x=-.48,a.position.y=1.05,a.visible=!1,this.mask=a,this.group.add(a);let p=new je,g=new P(rv,ud);g.rotation.x=-Math.PI/2,p.add(g);let v=new P(av,ud);v.rotation.x=-Math.PI/2,p.add(v),p.position.y=.06,p.visible=!1,this.sealGroup=p,this.group.add(p),this.glint=qt(16762982,2,.22),this.glint.position.y=1.05,this.group.add(this.glint),this.group.position.set(i,0,r),this.group.name="secret",e.add(this.group)}update(e,i,r){this.time+=e;let a=i.x-this.group.position.x,n=i.z-this.group.position.z,s=Math.sqrt(a*a+n*n);s<r?this.revealed=!0:s>r+.5&&(this.revealed=!1),this.mask.visible=this.revealed,this.sealGroup.visible=this.revealed,this.mask.position.y=1.05+Math.sin(this.time*1.9)*.09,this.mask.rotation.y+=e*.75,this.sealGroup.rotation.y-=e*.9;let o=this.glint.material;o.opacity=this.revealed?.62:.15+.08*Math.sin(this.time*2.2),this.glint.scale.setScalar(this.revealed?2.5:1.9+.25*Math.sin(this.time*2.2))}checkCollect(e){let i=e.x-this.group.position.x,r=e.z-this.group.position.z;return i*i+r*r<1}};var nv={x:-7,z:5},dT=1.8,ul=1.5,pT=3;function sv(t,e,i){let r={x:0,z:0},a=-1;for(let n=0;n<24;n++){let s=i.minX+ul+Math.random()*(i.maxX-i.minX-ul*2),o=i.minZ+ul+Math.random()*(i.maxZ-i.minZ-ul*2),l=Math.hypot(s-t,o-e),h=Math.hypot(s-nv.x,o-nv.z);if(l>=pT&&h>=dT)return{x:s,z:o};let c=Math.min(l,h);c>a&&(a=c,r={x:s,z:o})}return r}var ov=120,mT=10,fT=.42,Ts=null;function cv(){if(Ts)return Ts;let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");return e.clearRect(0,0,64,64),e.fillStyle="rgba(255, 255, 255, 0.95)",e.beginPath(),e.moveTo(32,6),e.lineTo(54,32),e.lineTo(32,58),e.lineTo(10,32),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 235, 180, 0.6)",e.lineWidth=3,e.strokeRect(23,23,18,18),Ts=new xa(t),Ts.userData.shared=!0,Ts}function uv(t,e,i,r,a,n){let s=new Float32Array(ov*3);for(let h=0;h<ov;h++)s[h*3]=(Math.random()-.5)*44,s[h*3+1]=r+Math.random()*(a-r),s[h*3+2]=(Math.random()-.5)*26;let o=new bt;o.setAttribute("position",new si(s,3)),o.userData.shared=!0;let l=new Do({color:t,size:e,map:n,transparent:!0,opacity:i,blending:jt,depthWrite:!1,sizeAttenuation:!0});return l.userData.shared=!0,new Rc(o,l)}var lv=uv(16767392,.2,.55,.2,3.2,cv()),hv=uv(7268279,.16,.25,.3,4.5,xu()),Pr=18,dd=.3,dv=4,dl=new Float32Array(Pr*3),pd=new Float32Array(Pr),md=new Float32Array(Pr),ws=new Float32Array(Pr),pv=new Float32Array(Pr),fd=new Float32Array(Pr),gd=new Float32Array(Pr);for(let t=0;t<Pr;t++)pd[t]=(Math.random()-.5)*32,md[t]=(Math.random()-.5)*20,ws[t]=dd+Math.random()*(dv-dd),pv[t]=.14+Math.random()*.2,fd[t]=Math.random()*Math.PI*2,gd[t]=.3+Math.random()*.5;var ml=new bt;ml.setAttribute("position",new si(dl,3));ml.userData.shared=!0;var mv=new Do({color:16764789,size:.44,map:cv(),transparent:!0,opacity:.8,blending:jt,depthWrite:!1,sizeAttenuation:!0});mv.userData.shared=!0;var gT=new Rc(ml,mv),fv=new Tt(.45,.58,8);fv.userData.shared=!0;var pl=class{group=new je;time=0;bursts=[];constructor(e){this.group.add(lv),this.group.add(hv),this.group.add(gT);for(let i=0;i<mT;i++){let r=qt(16767392,1.8,.85);r.visible=!1;let a=new Xe({color:16769674,transparent:!0,opacity:.8,side:Ye,blending:jt,depthWrite:!1}),n=new P(fv,a);n.rotation.x=-Math.PI/2,n.visible=!1,this.bursts.push({sprite:r,ring:n,age:0,active:!1}),this.group.add(r),this.group.add(n)}e.add(this.group)}burst(e,i,r=16767392){let a=this.bursts.find(n=>!n.active);a&&(a.sprite.material.color.setHex(r),a.sprite.position.set(e,.7,i),a.sprite.scale.setScalar(.45),a.sprite.visible=!0,a.ring.material.color.setHex(r),a.ring.position.set(e,.12,i),a.ring.scale.setScalar(.5),a.ring.rotation.z=Math.random()*Math.PI,a.ring.visible=!0,a.age=0,a.active=!0)}update(e){this.time+=e,lv.rotation.y=this.time*.02,hv.rotation.y=-this.time*.013,this.group.position.y=Math.sin(this.time*.5)*.12;for(let i=0;i<Pr;i++)ws[i]+=pv[i]*e,ws[i]>dv&&(ws[i]=dd,pd[i]=(Math.random()-.5)*32,md[i]=(Math.random()-.5)*20),dl[i*3]=pd[i]+Math.sin(this.time*.5+fd[i])*gd[i],dl[i*3+1]=ws[i],dl[i*3+2]=md[i]+Math.cos(this.time*.4+fd[i])*gd[i]*.6;ml.attributes.position.needsUpdate=!0;for(let i of this.bursts){if(!i.active)continue;i.age+=e;let r=i.age/fT;if(r>=1){i.active=!1,i.sprite.visible=!1,i.ring.visible=!1;continue}i.sprite.scale.setScalar(.45+r*1.65),i.sprite.material.opacity=.85*(1-r),i.ring.scale.setScalar(.5+r*2.1),i.ring.rotation.z+=e*3,i.ring.material.opacity=.75*(1-r)}}};var Ti='Palatino, "Palatino Linotype", "Book Antiqua", Georgia, "Liberation Serif", "DejaVu Serif", serif',Ut="#c9a227",ht="#e8cc70",ri="rgba(201,162,39,0.55)",Vt="rgba(201,162,39,0.24)",fl="#a61e2a",Zr="#e04848",Lt="#0d0a08",wn="#160f09",Sa="rgba(20, 14, 8, 0.78)",Ht="#ece2cf",ai="#b8ab8d",_t="0 1px 3px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.75)",VA=`height:0;border-top:1px solid ${ri};`,gv=!1;function Fi(){if(gv||typeof document>"u")return;gv=!0;let t=document.createElement("style");t.id="foglight-theme-styles",t.textContent=`
    @keyframes fgLanternPulse {
      0%, 100% { box-shadow: inset 0 0 0 1px ${Lt}, inset 0 0 0 2px ${Vt}, 0 0 14px rgba(201,162,39,0.22); }
      50% { box-shadow: inset 0 0 0 1px ${Lt}, inset 0 0 0 2px ${ri}, 0 0 26px rgba(232,204,112,0.45); }
    }
    @keyframes fgFloatSlow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    @keyframes fgCriticalPulse {
      0%, 100% { opacity: 0.28; }
      50% { opacity: 0.62; }
    }
    @keyframes fgCardEnter {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .fg-cta-btn {
      animation: fgLanternPulse 3.2s ease-in-out infinite;
      transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;
    }
    .fg-cta-btn:hover {
      transform: translateY(-2px);
      background: rgba(38, 26, 14, 0.92) !important;
      border-color: ${ht} !important;
    }
    .fg-cta-btn:active {
      transform: translateY(0px) scale(0.99);
    }
    .fg-draft-card {
      animation: fgCardEnter 0.22s ease-out both;
    }
  `,document.head.appendChild(t)}function Rn(t){switch(t){case"lantern":return"#d9a441";case"blades":return"#9fb4c7";case"boots":return"#8fae8b";case"bell":return"#c97b5a";case"plague":return"#9db84a";case"sun":return"#e3c565";case"bellows":return"#8a7a9e";case"echo":return"#7fb8a8";case"solar":return"#ffe27a";case"tempest":return"#7fd4ff";case"dawn":return"#ffd9a0";case"tide":return"#8b6be0";case"walk-on":return"#ffe27a";case"rest":return"#8a7a9e";case"iron-heart":return"#d35a5a";case"full-heal":return"#7fb87f";default:return Ut}}var Kr='<svg width="64" height="26" viewBox="0 0 88 34" aria-hidden="true"><path d="M4 17 C16 4 34 3 44 11 C54 3 72 4 84 17 C72 29 56 31 44 23 C32 31 16 29 4 17 Z" fill="#c9a227" stroke="#e8cc70" stroke-width="0.8"/><path d="M44 6 L47 11 L44 15 L41 11 Z" fill="#e8cc70"/><ellipse cx="29" cy="16" rx="8.5" ry="5.2" fill="#120c07" stroke="#e8cc70" stroke-width="0.7"/><ellipse cx="59" cy="16" rx="8.5" ry="5.2" fill="#120c07" stroke="#e8cc70" stroke-width="0.7"/><circle cx="11" cy="17" r="1.8" fill="#e8cc70"/><circle cx="77" cy="17" r="1.8" fill="#e8cc70"/></svg>';function Lr(t="220px"){let e=document.createElement("div");e.style.cssText=`display:flex;align-items:center;gap:10px;margin:10px auto;width:${t};`;let i=`flex:1;height:0;border-top:1px solid ${ri};`,r=document.createElement("div");r.style.cssText=i;let a=document.createElement("div");a.textContent="\u2756",a.style.cssText=`font-size:11px;color:${ht};line-height:1;`;let n=document.createElement("div");return n.style.cssText=i,e.append(r,a,n),e}function An(t,e,i=40){let r=`<svg width="${i}" height="${i}" viewBox="0 0 48 48" aria-hidden="true">`,a="</svg>";switch(t){case"lantern":return r+`<path d="M18 14 Q24 4 30 14" fill="none" stroke="${e}" stroke-width="2"/><rect x="16" y="14" width="16" height="22" fill="none" stroke="${e}" stroke-width="2"/><line x1="21" y1="16" x2="21" y2="34" stroke="${e}" stroke-width="1"/><line x1="27" y1="16" x2="27" y2="34" stroke="${e}" stroke-width="1"/><ellipse cx="24" cy="26" rx="3" ry="5" fill="#e3c565"/><line x1="13" y1="39" x2="35" y2="39" stroke="${e}" stroke-width="2"/>`+a;case"blades":return r+`<line x1="12" y1="10" x2="36" y2="38" stroke="${e}" stroke-width="2.5"/><line x1="36" y1="10" x2="12" y2="38" stroke="${e}" stroke-width="2.5"/><line x1="9" y1="13" x2="15" y2="7" stroke="${e}" stroke-width="2"/><line x1="39" y1="13" x2="33" y2="7" stroke="${e}" stroke-width="2"/><line x1="9" y1="35" x2="15" y2="41" stroke="${e}" stroke-width="2"/><line x1="39" y1="35" x2="33" y2="41" stroke="${e}" stroke-width="2"/>`+a;case"boots":return r+`<path d="M27 6 L14 27 H22 L18 42 L34 21 H26 Z" fill="${e}" stroke="${e}" stroke-width="1" stroke-linejoin="round"/>`+a;case"bell":return r+`<circle cx="24" cy="7" r="2.5" fill="none" stroke="${e}" stroke-width="2"/><path d="M24 10 C16 10 13 18 13 25 L13 31 L35 31 L35 25 C35 18 32 10 24 10 Z" fill="none" stroke="${e}" stroke-width="2"/><line x1="11" y1="31" x2="37" y2="31" stroke="${e}" stroke-width="2"/><circle cx="24" cy="36" r="2.5" fill="${e}"/>`+a;case"plague":return r+`<path d="M24 7 C24 7 14 20 14 27 A10 10 0 0 0 34 27 C34 20 24 7 24 7 Z" fill="${e}" fill-opacity="0.25" stroke="${e}" stroke-width="2"/><circle cx="20" cy="27" r="1.8" fill="${e}"/><circle cx="28" cy="27" r="1.8" fill="${e}"/>`+a;case"sun":case"walk-on":return r+`<circle cx="24" cy="24" r="8" fill="none" stroke="${e}" stroke-width="2"/><circle cx="24" cy="24" r="3" fill="${e}"/><line x1="24" y1="8" x2="24" y2="13" stroke="${e}" stroke-width="2"/><line x1="24" y1="35" x2="24" y2="40" stroke="${e}" stroke-width="2"/><line x1="8" y1="24" x2="13" y2="24" stroke="${e}" stroke-width="2"/><line x1="35" y1="24" x2="40" y2="24" stroke="${e}" stroke-width="2"/><line x1="13" y1="13" x2="16.5" y2="16.5" stroke="${e}" stroke-width="2"/><line x1="31.5" y1="31.5" x2="35" y2="35" stroke="${e}" stroke-width="2"/><line x1="35" y1="13" x2="31.5" y2="16.5" stroke="${e}" stroke-width="2"/><line x1="16.5" y1="31.5" x2="13" y2="35" stroke="${e}" stroke-width="2"/>`+a;case"rest":return r+`<path d="M42 25.6 A18 18 0 1 1 22.4 6 A14.4 14.4 0 0 0 42 25.6 Z" fill="${e}"/>`+a;case"iron-heart":return r+`<path d="M24 40 C12 32 8 24 12 17 C15 12 22 12 24 18 C26 12 33 12 36 17 C40 24 36 32 24 40 Z" fill="${e}"/>`+a;case"full-heal":return r+`<path d="M24 40 C12 32 8 24 12 17 C15 12 22 12 24 18 C26 12 33 12 36 17 C40 24 36 32 24 40 Z" fill="none" stroke="${e}" stroke-width="2"/><line x1="24" y1="19" x2="24" y2="29" stroke="${e}" stroke-width="2.5"/><line x1="19" y1="24" x2="29" y2="24" stroke="${e}" stroke-width="2.5"/>`+a;case"bellows":return r+`<path d="M13 13 L35 13 L31 19 L17 19 Z" fill="${e}"/><ellipse cx="24" cy="24" rx="6" ry="4" fill="${e}" fill-opacity="0.45"/><path d="M13 35 L35 35 L31 29 L17 29 Z" fill="${e}"/>`+a;case"echo":return r+`<circle cx="24" cy="24" r="5" fill="${e}"/><circle cx="24" cy="24" r="10" fill="none" stroke="${e}" stroke-width="2"/><circle cx="24" cy="24" r="15" fill="none" stroke="${e}" stroke-width="2" opacity="0.55"/><circle cx="24" cy="24" r="20" fill="none" stroke="${e}" stroke-width="2" opacity="0.3"/>`+a;case"solar":return r+`<circle cx="24" cy="24" r="9" fill="none" stroke="${e}" stroke-width="2"/><path d="M24 13 C27 18 27 22 24 26 C21 22 21 18 24 13 Z" fill="${e}"/><circle cx="24" cy="29" r="2.5" fill="${e}"/><line x1="24" y1="7" x2="24" y2="11" stroke="${e}" stroke-width="2"/><line x1="24" y1="37" x2="24" y2="41" stroke="${e}" stroke-width="2"/><line x1="7" y1="24" x2="11" y2="24" stroke="${e}" stroke-width="2"/><line x1="37" y1="24" x2="41" y2="24" stroke="${e}" stroke-width="2"/><line x1="12" y1="12" x2="15" y2="15" stroke="${e}" stroke-width="2"/><line x1="33" y1="33" x2="36" y2="36" stroke="${e}" stroke-width="2"/><line x1="36" y1="12" x2="33" y2="15" stroke="${e}" stroke-width="2"/><line x1="15" y1="33" x2="12" y2="36" stroke="${e}" stroke-width="2"/>`+a;case"tempest":return r+`<line x1="12" y1="10" x2="36" y2="38" stroke="${e}" stroke-width="2.5"/><line x1="36" y1="10" x2="12" y2="38" stroke="${e}" stroke-width="2.5"/><line x1="24" y1="6" x2="24" y2="42" stroke="${e}" stroke-width="2.5"/><line x1="6" y1="24" x2="42" y2="24" stroke="${e}" stroke-width="2.5"/>`+a;case"dawn":return r+`<circle cx="24" cy="7" r="2" fill="none" stroke="${e}" stroke-width="1.5"/><path d="M24 10 C17 10 14 17 14 23 L14 28 L34 28 L34 23 C34 17 31 10 24 10 Z" fill="none" stroke="${e}" stroke-width="2"/><circle cx="24" cy="24" r="12" fill="none" stroke="${e}" stroke-width="1.5" opacity="0.6"/><circle cx="24" cy="24" r="17" fill="none" stroke="${e}" stroke-width="1.5" opacity="0.35"/><circle cx="24" cy="33" r="2" fill="${e}"/>`+a;case"tide":return r+`<path d="M24 6 C24 6 15 18 15 25 A9 9 0 0 0 33 25 C33 18 24 6 24 6 Z" fill="${e}" fill-opacity="0.3" stroke="${e}" stroke-width="2"/><path d="M8 36 Q14 32 20 36 Q26 40 32 36 Q36 33 40 36" fill="none" stroke="${e}" stroke-width="2"/><path d="M10 41 Q16 38 22 41 Q28 44 34 41" fill="none" stroke="${e}" stroke-width="2" opacity="0.6"/>`+a;default:return r+`<path d="M24 7 L37 24 L24 41 L11 24 Z" fill="${e}" fill-opacity="0.18" stroke="${e}" stroke-width="2"/><path d="M24 16 L30 24 L24 32 L18 24 Z" fill="${e}"/>`+a}}var vT='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8 A9 9 0 1 1 11.2 3 A7.2 7.2 0 0 0 21 12.8 Z" fill="#e8cc70"/></svg>',xT='<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L20 9 L12 22 L4 9 Z" fill="none" stroke="#c9a227" stroke-width="2"/><path d="M12 2 L12 22 M4 9 L20 9" stroke="#c9a227" stroke-width="1"/></svg>',yT='<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L20 5 V11 C20 16 16.5 20.5 12 22 C7.5 20.5 4 16 4 11 V5 Z" fill="none" stroke="#e8cc70" stroke-width="2"/></svg>',_T='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" fill="#e8cc70"/><rect x="14" y="4" width="4" height="16" fill="#e8cc70"/></svg>',vd=`background:${Sa};border:1px solid ${ri};box-shadow:inset 0 0 0 1px ${Lt},inset 0 0 0 2px ${Vt};`,vv={"THE FERRYMAN":"KEEPER OF THE BLACK CANAL","THE MASKED DOGE":"SOVEREIGN OF GILDED DECREES","SHADOW OF THE DOGE":"ECHO OF THE FORGOTTEN CIPHER"},gl=class{root;heartsEl;timerEl;endlessEl;shieldRow;shieldText;emberRow;emberText;scoreValueEl;secretsEl;toastEl;toastTimer=null;arsenalEl;xpFill;xpLabel;bossWrap;bossLabelEl;bossSubEl;bossTrail;bossFill;flashEl;lowHpEl;pauseBtn;onPauseCb=null;lastHearts=-1;lastMaxHp=-1;lastTimer="";lastScore=-1;lastXp=-1;lastArsenal="";lastEndless=null;lastSecrets=-1;lastShield=-1;lastEmber=-1;lastBossPct=-1;constructor(){Fi(),this.root=document.createElement("div"),this.root.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:10;font-family:${Ti};color:${Ht};`,this.lowHpEl=document.createElement("div"),this.lowHpEl.style.cssText="position:absolute;inset:0;display:none;pointer-events:none;background:radial-gradient(ellipse at center, transparent 58%, rgba(166,30,42,0.55) 100%);animation:fgCriticalPulse 1.4s ease-in-out infinite;",this.root.append(this.lowHpEl);let e=document.createElement("div");e.style.cssText=`position:absolute;top:14px;left:16px;padding:10px 14px 9px;min-width:168px;${vd}`,this.heartsEl=document.createElement("div"),this.heartsEl.style.cssText=`font-size:20px;letter-spacing:3px;color:${Zr};text-shadow:${_t};line-height:1.1;`;let i=document.createElement("div");i.style.cssText=`height:0;border-top:1px solid ${ri};margin:7px 0;`;let r=document.createElement("div");r.style.cssText="display:flex;align-items:center;gap:7px;";let a=document.createElement("div");a.innerHTML=vT,a.style.cssText="display:flex;",this.timerEl=document.createElement("div"),this.timerEl.style.cssText=`font-size:13px;font-weight:700;letter-spacing:2.5px;color:${Ht};text-shadow:${_t};`,r.append(a,this.timerEl),this.endlessEl=document.createElement("div"),this.endlessEl.textContent="\u2756 ENDLESS NIGHTS \u2756",this.endlessEl.style.cssText=`font-size:10px;letter-spacing:2.5px;color:${ht};margin-top:5px;text-shadow:${_t};display:none;`,this.shieldRow=document.createElement("div"),this.shieldRow.style.cssText=`display:none;align-items:center;gap:6px;margin-top:6px;padding-top:5px;border-top:1px dashed ${Vt};`;let n=document.createElement("div");n.innerHTML=yT,n.style.cssText="display:flex;",this.shieldText=document.createElement("div"),this.shieldText.style.cssText=`font-size:11px;letter-spacing:1.5px;color:${ht};text-shadow:${_t};`,this.shieldRow.append(n,this.shieldText),this.emberRow=document.createElement("div"),this.emberRow.style.cssText="display:none;align-items:center;gap:6px;margin-top:5px;";let s=document.createElement("div");s.textContent="\u2694",s.style.cssText="display:flex;font-size:12px;color:#ffb347;",this.emberText=document.createElement("div"),this.emberText.style.cssText=`font-size:11px;letter-spacing:1.5px;color:#ffb347;text-shadow:${_t};`,this.emberRow.append(s,this.emberText),e.append(this.heartsEl,i,r,this.endlessEl,this.shieldRow,this.emberRow),this.root.append(e);let o=document.createElement("div");o.style.cssText=`position:absolute;top:14px;right:16px;text-align:right;padding:9px 14px 8px;min-width:132px;${vd}`;let l=document.createElement("div");l.style.cssText="display:flex;align-items:center;justify-content:flex-end;gap:6px;";let h=document.createElement("div");h.innerHTML=xT,h.style.cssText="display:flex;";let c=document.createElement("div");c.textContent="SCORE",c.style.cssText=`font-size:11px;letter-spacing:3.5px;color:${Ut};text-shadow:${_t};`,l.append(h,c),this.scoreValueEl=document.createElement("div"),this.scoreValueEl.style.cssText=`font-size:26px;font-weight:700;line-height:1.15;color:${ht};text-shadow:${_t};transition:transform 0.14s ease;`,this.secretsEl=document.createElement("div"),this.secretsEl.textContent="\u25C6 SECRETS 0",this.secretsEl.style.cssText=`font-size:11px;letter-spacing:2px;color:${Ut};margin-top:4px;padding-top:4px;border-top:1px solid ${Vt};text-shadow:${_t};`,o.append(l,this.scoreValueEl,this.secretsEl),this.root.append(o),this.bossWrap=document.createElement("div"),this.bossWrap.style.cssText="position:absolute;top:14px;left:50%;transform:translateX(-50%);width:min(440px,56vw);display:none;",this.bossLabelEl=document.createElement("div"),this.bossLabelEl.textContent="\u25C6 THE FERRYMAN \u25C6",this.bossLabelEl.style.cssText=`text-align:center;font-size:14px;font-weight:700;letter-spacing:4px;color:${ht};text-shadow:${_t};`,this.bossSubEl=document.createElement("div"),this.bossSubEl.textContent=vv["THE FERRYMAN"],this.bossSubEl.style.cssText=`text-align:center;font-size:10px;letter-spacing:2.5px;color:${ai};margin-bottom:6px;text-shadow:${_t};`;let u=document.createElement("div");u.style.cssText=`position:relative;height:11px;background:${Lt};border:1px solid ${Ut};box-shadow:0 0 0 3px rgba(13,10,8,0.9),0 0 0 4px ${Vt};overflow:hidden;`,this.bossTrail=document.createElement("div"),this.bossTrail.style.cssText=`position:absolute;inset:0;width:100%;background:${ht};transition:width 0.35s ease-out;`,this.bossFill=document.createElement("div"),this.bossFill.style.cssText=`position:relative;height:100%;width:100%;background:linear-gradient(90deg, #7d1420, ${Zr});`,u.append(this.bossTrail,this.bossFill),this.bossWrap.append(this.bossLabelEl,this.bossSubEl,u),this.root.append(this.bossWrap);let d=document.createElement("div");d.style.cssText="position:absolute;bottom:14px;left:50%;transform:translateX(-50%);width:min(450px,74vw);",this.arsenalEl=document.createElement("div"),this.arsenalEl.style.cssText="display:flex;gap:8px;justify-content:center;margin-bottom:9px;min-height:42px;";let p=document.createElement("div");p.style.cssText=`position:relative;height:11px;background:rgba(13,10,8,0.88);border:1px solid ${Ut};box-shadow:0 0 0 1px ${Lt}, 0 2px 8px rgba(0,0,0,0.8);overflow:hidden;`,this.xpFill=document.createElement("div"),this.xpFill.style.cssText=`height:100%;width:0%;background:linear-gradient(90deg, #9c7916, ${ht});transition:width 0.16s ease-out;`,p.append(this.xpFill);for(let g of[25,50,75]){let v=document.createElement("div");v.style.cssText=`position:absolute;top:0;bottom:0;left:${g}%;width:1px;background:rgba(13,10,8,0.65);z-index:1;`,p.append(v)}this.xpLabel=document.createElement("div"),this.xpLabel.style.cssText=`text-align:center;font-size:12px;letter-spacing:2.5px;margin-top:5px;color:${Ht};text-shadow:${_t};`,d.append(this.arsenalEl,p,this.xpLabel),this.root.append(d),this.flashEl=document.createElement("div"),this.flashEl.style.cssText="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 52%,rgba(190,30,42,0.58) 100%);opacity:0;transition:opacity 0.4s;",this.root.append(this.flashEl),this.toastEl=document.createElement("div"),this.toastEl.id="foglight-toast",this.toastEl.style.cssText=`position:absolute;bottom:108px;left:50%;transform:translateX(-50%);max-width:88vw;padding:8px 18px;text-align:center;font-size:14px;font-style:italic;letter-spacing:1px;color:${ht};${vd}opacity:0;transition:opacity 0.8s;pointer-events:none;`,this.root.append(this.toastEl),this.pauseBtn=document.createElement("button"),this.pauseBtn.type="button",this.pauseBtn.id="foglight-pause-btn",this.pauseBtn.setAttribute("aria-label","Pause"),this.pauseBtn.innerHTML=_T,this.pauseBtn.style.cssText=`position:absolute;bottom:14px;right:16px;width:44px;height:44px;cursor:pointer;display:flex;align-items:center;justify-content:center;pointer-events:auto;background:${Sa};border:1px solid ${ri};box-shadow:inset 0 0 0 1px ${Lt};`,this.pauseBtn.addEventListener("click",()=>this.onPauseCb?.()),this.root.append(this.pauseBtn),document.body.append(this.root)}setPauseHandler(e){this.onPauseCb=e}showToast(e){this.toastEl.textContent=`\u2756 ${e} \u2756`,this.toastEl.style.opacity="1",this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.style.opacity="0"},5e3)}buildArsenal(e){this.arsenalEl.replaceChildren();for(let i of e){let r=Rn(i.id),a=document.createElement("div");a.style.cssText="display:flex;flex-direction:column;align-items:center;gap:4px;";let n=document.createElement("div");n.innerHTML=An(i.id,r,20),n.style.cssText=`width:32px;height:32px;border-radius:50%;border:1px solid ${r};background:#1b120a;display:flex;align-items:center;justify-content:center;`+(i.evolved?`box-shadow:0 0 10px ${r}, inset 0 0 6px rgba(255,255,255,0.2);`:`box-shadow:inset 0 0 0 1px ${Lt};`);let s=document.createElement("div");if(s.style.cssText="display:flex;gap:2px;align-items:center;height:6px;",i.evolved){let o=document.createElement("div");o.textContent="\u2605",o.style.cssText=`font-size:9px;line-height:1;color:${r};text-shadow:0 0 4px ${r};`,s.append(o)}else for(let o=0;o<5;o++){let l=document.createElement("div"),h=o<i.level;l.style.cssText=`width:3.5px;height:3.5px;border-radius:50%;background:${h?r:Vt};`,s.append(l)}a.append(n,s),this.arsenalEl.append(a)}}reset(){this.lastHearts=-1,this.lastMaxHp=-1,this.lastTimer="",this.lastScore=-1,this.lastXp=-1,this.lastArsenal="",this.lastEndless=null,this.lastSecrets=-1,this.lastShield=-1,this.lastEmber=-1,this.lastBossPct=-1,this.lowHpEl.style.display="none"}setBossName(e){let i=e.toUpperCase();this.bossLabelEl.textContent=`\u25C6 ${i} \u25C6`,this.bossSubEl.textContent=vv[i]??"NIGHT SOVEREIGN OF VENICE"}update(e,i,r){(e.hp!==this.lastHearts||e.maxHp!==this.lastMaxHp)&&(this.lastHearts=e.hp,this.lastMaxHp=e.maxHp,this.heartsEl.textContent="\u2665".repeat(Math.max(e.hp,0))+"\u2661".repeat(Math.max(e.maxHp-e.hp,0)),this.lowHpEl.style.display=e.hp===1?"block":"none");let a=us(e.night),n;if(e.intermission>0){let u=us(e.night);n=`DAWN \u2014 0:0${Math.max(1,Math.ceil(e.intermission))} \u2192 NIGHT ${u}`}else{let u=Math.max(0,Math.ceil(e.nightLength-e.time));n=e.bossSpawned?`NIGHT ${a} \u2014 BOSS`:`NIGHT ${a} \u2014 0:${u.toString().padStart(2,"0")}`}n!==this.lastTimer&&(this.lastTimer=n,this.timerEl.textContent=n,this.timerEl.style.color=e.bossSpawned?Zr:Ht),e.endless!==this.lastEndless&&(this.lastEndless=e.endless,this.endlessEl.style.display=e.endless?"block":"none"),e.score!==this.lastScore&&(this.lastScore=e.score,this.scoreValueEl.textContent=`${e.score}`),e.secretsFound!==this.lastSecrets&&(this.lastSecrets=e.secretsFound,this.secretsEl.textContent=`\u25C6 SECRETS ${e.secretsFound}`);let s=e.secretInvuln>0?Math.ceil(e.secretInvuln):0;s!==this.lastShield&&(this.lastShield=s,this.shieldRow.style.display=s>0?"flex":"none",s>0&&(this.shieldText.textContent=`AEGIS ${s}s`));let o=e.emberTimer>0?Math.ceil(e.emberTimer):0;o!==this.lastEmber&&(this.lastEmber=o,this.emberRow.style.display=o>0?"flex":"none",o>0&&(this.emberText.textContent=`EMBER +50% \xB7 ${o}s`));let l=[e.lantern.evolved?{id:"solar",level:5,evolved:!0}:{id:"lantern",level:e.lantern.level}];e.blades.owned&&l.push(e.blades.evolved?{id:"tempest",level:5,evolved:!0}:{id:"blades",level:e.blades.level}),e.bell.owned&&l.push(e.bell.evolved?{id:"dawn",level:5,evolved:!0}:{id:"bell",level:e.bell.level}),e.plague.owned&&l.push(e.plague.evolved?{id:"tide",level:5,evolved:!0}:{id:"plague",level:e.plague.level}),e.sunLevel>0&&l.push({id:"sun",level:e.sunLevel}),e.bellowsLevel>0&&l.push({id:"bellows",level:e.bellowsLevel}),e.echoLevel>0&&l.push({id:"echo",level:e.echoLevel}),e.bootsLevel>0&&l.push({id:"boots",level:e.bootsLevel});let h=l.map(u=>`${u.id}${u.level}${u.evolved?"E":""}`).join("|");h!==this.lastArsenal&&(this.lastArsenal=h,this.buildArsenal(l));let c=Math.round(e.xp/e.xpNeeded*100);if(c!==this.lastXp&&(this.lastXp=c,this.xpFill.style.width=`${c}%`,this.xpLabel.textContent=`\u25C6 Lv ${e.level} \u2014 ${e.xp}/${e.xpNeeded} XP \u25C6`),i===null)this.bossWrap.style.display="none",this.lastBossPct=-1;else{this.bossWrap.style.display="block";let u=Math.max(0,i/r*100);u!==this.lastBossPct&&(this.lastBossPct=u,this.bossFill.style.width=`${u}%`,this.bossTrail.style.width=`${u}%`)}}flashDamage(){this.flashEl.style.transition="none",this.flashEl.style.opacity="1",requestAnimationFrame(()=>{this.flashEl.style.transition="opacity 0.4s",this.flashEl.style.opacity="0"})}destroy(){this.root.remove()}};function MT(t){switch(t){case"lantern":return"The fog keeps its distance.";case"blades":return"Steel that never sleeps.";case"boots":return"Outrun the dark.";case"bell":return"The night answers in bronze.";case"plague":return"Where you walk, the fog sickens.";case"sun":return"Dawn, carried in a pocket.";case"bellows":return"Breathe. The fire listens.";case"echo":return"One ring becomes two.";case"solar":return"Dawn, unbound.";case"tempest":return"The storm answers.";case"dawn":return"Every bell, at once.";case"tide":return"The tide takes all.";case"walk-on":return"Deeper into the dark.";case"rest":return"The dawn is yours to keep.";case"iron-heart":return"Iron will, worn close.";case"full-heal":return"Whole again, and breathing.";default:return"A piece of some other mask."}}var ET=new Set(["solar","tempest","dawn","tide"]),vl=class{overlay;cardsEl;titleEl;subtitleEl;keyHandler=null;constructor(){Fi(),this.overlay=document.createElement("div"),this.overlay.style.cssText=`position:fixed;inset:0;z-index:20;display:none;justify-content:center;overflow-y:auto;background:radial-gradient(circle at 50% 45%, rgba(18,12,7,0.82) 0%, rgba(6,4,3,0.92) 100%);font-family:${Ti};color:${Ht};`;let e=document.createElement("div");e.style.cssText="text-align:center;max-width:700px;padding:16px;margin:auto;";let i=document.createElement("div");i.innerHTML=Kr,i.style.cssText="display:flex;justify-content:center;margin-bottom:4px;";let r=document.createElement("div");r.textContent="LEVEL UP",r.style.cssText=`font-size:24px;font-weight:700;letter-spacing:8px;color:${ht};text-shadow:${_t};`,this.titleEl=r;let a=Lr("210px"),n=document.createElement("div");n.textContent="\u2014 choose an invitation \u2014",n.style.cssText=`font-size:14px;font-style:italic;letter-spacing:2px;color:${ai};margin-bottom:14px;`,this.subtitleEl=n,this.cardsEl=document.createElement("div"),this.cardsEl.style.cssText="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;",e.append(i,r,a,n,this.cardsEl),this.overlay.append(e),document.body.append(this.overlay)}open(e,i,r){this.detachKeyListener(),this.titleEl.textContent=r?.title??"LEVEL UP",this.subtitleEl.textContent=r?.subtitle??"\u2014 choose an invitation \u2014",this.cardsEl.replaceChildren(),e.forEach((a,n)=>{let s=Rn(a.id),o=a.id==="shard",l=ET.has(a.id),h=l?Ut:o?Vt:ri,c=document.createElement("button");c.type="button",c.className="fg-draft-card",c.style.cssText=`pointer-events:auto;cursor:pointer;position:relative;width:206px;min-height:178px;padding:16px 14px 14px;text-align:center;background:${wn};border:1px solid ${h};border-top:3px solid ${s};border-radius:0;color:${Ht};animation-delay:${n*55}ms;box-shadow:inset 0 0 0 1px ${Lt},inset 0 0 0 2px ${Vt}`+(l?",0 0 22px rgba(232,204,112,0.22);":";")+"transition:border-color 0.15s,transform 0.15s,box-shadow 0.15s;font-family:inherit;display:flex;flex-direction:column;",c.addEventListener("mouseenter",()=>{c.style.borderColor=ht,c.style.transform="translateY(-4px)",c.style.boxShadow=`inset 0 0 0 1px ${Lt},inset 0 0 0 2px ${ri},0 10px 28px rgba(201,162,39,0.24)`}),c.addEventListener("mouseleave",()=>{c.style.borderColor=h,c.style.transform="none",c.style.boxShadow=`inset 0 0 0 1px ${Lt},inset 0 0 0 2px ${Vt}`+(l?",0 0 22px rgba(232,204,112,0.22)":"")});let u=document.createElement("div");u.innerHTML=An(a.id,s),u.style.cssText=`width:62px;height:62px;border-radius:50%;border:1px solid ${s};background:#1e150c;display:flex;align-items:center;justify-content:center;margin:0 auto 10px;`+(l?`box-shadow:0 0 14px ${s};`:"");let d=document.createElement("div");d.textContent=a.title,d.style.cssText=`font-size:15px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${o?ai:ht};`;let p=document.createElement("div");p.textContent=MT(a.id),p.style.cssText=`font-size:12px;font-style:italic;margin-top:4px;color:${ai};`;let g=document.createElement("div");g.style.cssText=`width:32px;height:0;border-top:1px solid ${ri};margin:9px auto;`;let v=document.createElement("div");v.textContent=a.desc,v.style.cssText=`font-size:13px;line-height:1.45;text-align:left;color:${Ht};flex:1;`;let f=document.createElement("div");f.style.cssText=`display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:6px;border-top:1px solid ${Vt};`;let m=document.createElement("div");m.textContent=a.levelText,m.style.cssText=`font-size:11px;font-weight:700;letter-spacing:1.5px;color:${l?ht:Ut};text-transform:uppercase;`;let M=document.createElement("div");if(M.textContent=`[${n+1}]`,M.style.cssText=`font-size:11px;color:${ai};opacity:0.75;`,f.append(m,M),c.append(u,d,p,g,v,f),l){let x=document.createElement("div");x.textContent="\u2605",x.title="Weapon Evolution",x.style.cssText=`position:absolute;top:-11px;right:-11px;width:32px;height:32px;border-radius:50%;background:${ht};border:2px solid ${Lt};color:${Lt};font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(232,204,112,0.6);`,c.append(x)}else if(a.levelText==="New weapon"||a.levelText==="New buff"){let x=document.createElement("div");x.textContent="NEW",x.style.cssText=`position:absolute;top:-10px;right:-10px;width:34px;height:34px;border-radius:50%;background:${fl};border:1px solid #7d1420;color:#f3e6d8;font-size:9px;font-weight:700;letter-spacing:1px;display:flex;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:0 2px 8px rgba(0,0,0,0.65);`,c.append(x)}c.addEventListener("click",()=>{this.detachKeyListener(),i(a)}),this.cardsEl.append(c)}),this.keyHandler=a=>{let n=Number.parseInt(a.key,10)-1;n>=0&&n<e.length&&(a.preventDefault(),this.detachKeyListener(),i(e[n]))},window.addEventListener("keydown",this.keyHandler),this.overlay.style.display="flex"}detachKeyListener(){this.keyHandler&&(window.removeEventListener("keydown",this.keyHandler),this.keyHandler=null)}close(){this.detachKeyListener(),this.overlay.style.display="none"}destroy(){this.detachKeyListener(),this.overlay.remove()}};var xl=class{overlay;shown=!1;dismissed=!1;constructor(){Fi(),this.overlay=document.createElement("div"),this.overlay.id="foglight-title",this.overlay.style.cssText=`position:fixed;inset:0;z-index:15;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%, rgba(14,10,6,0.48) 0%, rgba(8,6,4,0.88) 85%);font-family:${Ti};color:${Ht};text-align:center;transition:opacity 0.45s ease;user-select:none;`;let e=document.createElement("div");e.style.cssText=`position:absolute;inset:16px;pointer-events:none;border:1px solid ${Vt};`;let i=document.createElement("div");i.style.cssText="position:relative;max-width:600px;width:92vw;padding:28px 24px;margin:auto;";let r=document.createElement("div");r.style.cssText="display:inline-flex;align-items:center;justify-content:center;padding:8px 18px;margin-bottom:10px;animation:fgFloatSlow 4s ease-in-out infinite;",r.innerHTML=Kr;let a=document.createElement("div");a.textContent="VENETIAN MASQUERADE SURVIVAL",a.style.cssText=`font-size:11px;letter-spacing:5px;color:${Ut};margin-bottom:6px;text-shadow:${_t};`;let n=document.createElement("div");n.textContent="FOGLIGHT",n.style.cssText=`font-size:clamp(38px, 7vw, 54px);font-weight:700;letter-spacing:14px;color:${ht};text-shadow:0 3px 16px rgba(0,0,0,0.95), 0 0 28px rgba(201,162,39,0.28);margin-left:14px;line-height:1.1;`;let s=Lr("240px"),o=document.createElement("div");o.textContent="\u201CVenice keeps its secrets behind masks and fog.\u201D",o.style.cssText=`font-size:15px;font-style:italic;letter-spacing:1px;color:${Ht};text-shadow:${_t};margin-top:4px;`;let l=document.createElement("div");l.style.cssText=`display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;margin:22px auto 0;padding:12px 10px;background:${Sa};border:1px solid ${ri};box-shadow:inset 0 0 0 1px ${Lt},inset 0 0 0 2px ${Vt};`;let h=[{glyph:"\u{1F9ED}",label:"NAVIGATE",detail:"WASD / Arrows / Touch"},{glyph:"\u{1F56F}",label:"ENDURE",detail:"6 Nights to Dawn"},{glyph:"\u2756",label:"UNMASK",detail:"Seek Hidden Secrets"}];for(let d of h){let p=document.createElement("div");p.style.cssText="padding:4px 6px;";let g=document.createElement("div");g.textContent=`${d.glyph} ${d.label}`,g.style.cssText=`font-size:11px;font-weight:700;letter-spacing:2px;color:${ht};margin-bottom:3px;`;let v=document.createElement("div");v.textContent=d.detail,v.style.cssText=`font-size:12px;color:${ai};letter-spacing:0.5px;`,p.append(g,v),l.append(p)}let c=document.createElement("button");c.type="button",c.className="fg-cta-btn",c.textContent="ENTER THE FOG",c.style.cssText=`cursor:pointer;display:inline-block;margin-top:24px;padding:13px 36px;font-family:inherit;font-size:14px;font-weight:700;letter-spacing:4px;color:${ht};border:1px solid ${Ut};background:rgba(23,16,9,0.85);`;let u=document.createElement("div");u.textContent="Press any key, click, or tap to begin",u.style.cssText=`font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${ai};margin-top:10px;opacity:0.8;text-shadow:${_t};`,i.append(r,a,n,s,o,l,c,u),this.overlay.append(e,i),document.body.append(this.overlay)}show(e){if(this.shown)return;this.shown=!0,this.overlay.style.opacity="1",this.overlay.style.display="flex";let i=()=>{this.dismissed||(this.dismissed=!0,window.removeEventListener("pointerdown",i),window.removeEventListener("keydown",i),this.overlay.style.opacity="0",window.setTimeout(()=>{this.overlay.style.display="none"},420),e())};window.addEventListener("pointerdown",i),window.addEventListener("keydown",i)}get visible(){return this.shown&&!this.dismissed}destroy(){this.overlay.remove()}};var yl=class{overlay;card;sealEl;headingEl;subheadingEl;statsGrid;arsenalRow;actionBtn;onRestartCb=null;keyHandler=null;constructor(){Fi(),this.overlay=document.createElement("div"),this.overlay.id="foglight-summary",this.overlay.style.cssText=`position:fixed;inset:0;z-index:25;display:none;align-items:center;justify-content:center;overflow-y:auto;background:radial-gradient(circle at 50% 45%, rgba(16,10,7,0.84) 0%, rgba(5,3,2,0.95) 100%);font-family:${Ti};color:${Ht};padding:16px;`,this.card=document.createElement("div"),this.card.className="fg-draft-card",this.card.style.cssText=`position:relative;max-width:480px;width:94vw;padding:28px 24px 24px;text-align:center;background:${wn};border:1px solid ${Ut};box-shadow:inset 0 0 0 1px ${Lt}, inset 0 0 0 3px ${Vt}, 0 18px 50px rgba(0,0,0,0.9);`,this.sealEl=document.createElement("div"),this.sealEl.style.cssText=`width:46px;height:46px;border-radius:50%;margin:-50px auto 12px;display:flex;align-items:center;justify-content:center;border:2px solid ${Lt};box-shadow:0 4px 14px rgba(0,0,0,0.8);`,this.sealEl.innerHTML=Kr.replace('width="64"','width="32"').replace('height="26"','height="14"'),this.headingEl=document.createElement("div"),this.headingEl.style.cssText=`font-size:24px;font-weight:700;letter-spacing:6px;text-shadow:${_t};`,this.subheadingEl=document.createElement("div"),this.subheadingEl.style.cssText=`font-size:13px;font-style:italic;letter-spacing:1.2px;color:${ai};margin-top:4px;`;let e=Lr("200px");this.statsGrid=document.createElement("div"),this.statsGrid.style.cssText="display:grid;grid-template-columns:repeat(2, 1fr);gap:10px;margin:16px 0;";let i=document.createElement("div");i.textContent="ARSENAL CARRIED",i.style.cssText=`font-size:10px;letter-spacing:3px;color:${Ut};margin-top:14px;margin-bottom:8px;`,this.arsenalRow=document.createElement("div"),this.arsenalRow.style.cssText="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:36px;margin-bottom:18px;",this.actionBtn=document.createElement("button"),this.actionBtn.type="button",this.actionBtn.className="fg-cta-btn",this.actionBtn.textContent="STEP INTO THE FOG AGAIN",this.actionBtn.style.cssText=`cursor:pointer;width:100%;padding:13px 20px;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:3.5px;color:${ht};border:1px solid ${Ut};background:rgba(28,19,11,0.9);`;let r=document.createElement("div");r.textContent="Press ENTER or SPACE to begin a new night",r.style.cssText=`font-size:11px;letter-spacing:1.5px;color:${ai};margin-top:9px;opacity:0.75;`,this.actionBtn.addEventListener("click",()=>this.triggerRestart()),this.card.append(this.sealEl,this.headingEl,this.subheadingEl,e,this.statsGrid,i,this.arsenalRow,this.actionBtn,r),this.overlay.append(this.card),document.body.append(this.overlay)}open(e,i,r={}){this.detachKeyListener(),this.onRestartCb=i;let a=!!r.victory,n=us(e.night);a?(this.sealEl.style.background=ht,this.headingEl.textContent="DAWN REACHED",this.headingEl.style.color=ht,this.subheadingEl.textContent=r.cause??`Venice greets the morning light after Night ${n}.`):(this.sealEl.style.background=fl,this.headingEl.textContent="CLAIMED BY THE FOG",this.headingEl.style.color=Zr,this.subheadingEl.textContent=r.cause??`The lantern dimmed on Night ${n}.`),this.statsGrid.replaceChildren();let s=[{label:"FINAL SCORE",value:e.score.toLocaleString(),accent:ht},{label:"NIGHT SURVIVED",value:`NIGHT ${n}${e.endless?" (ENDLESS)":""}`,accent:Ht},{label:"REMY LEVEL",value:`LV ${e.level}`,accent:Ht},{label:"SECRETS UNMASKED",value:`${e.secretsFound}`,accent:Ut}];typeof r.kills=="number"&&s.push({label:"MASKS SHATTERED",value:`${r.kills}`,accent:Ht});for(let l of s){let h=document.createElement("div");h.style.cssText=`padding:10px 8px;background:rgba(13,10,8,0.65);border:1px solid ${Vt};`;let c=document.createElement("div");c.textContent=l.label,c.style.cssText=`font-size:10px;letter-spacing:2px;color:${ai};margin-bottom:3px;`;let u=document.createElement("div");u.textContent=l.value,u.style.cssText=`font-size:16px;font-weight:700;letter-spacing:1.5px;color:${l.accent};`,h.append(c,u),this.statsGrid.append(h)}this.arsenalRow.replaceChildren();let o=this.collectArsenal(e);for(let l of o){let h=Rn(l.id),c=document.createElement("div");c.title=`${l.label} (${l.evolved?"Evolved":`Lv ${l.level}`})`,c.style.cssText=`position:relative;width:36px;height:36px;border-radius:50%;border:1px solid ${h};background:#1c130a;display:flex;align-items:center;justify-content:center;`+(l.evolved?`box-shadow:0 0 10px ${h};`:""),c.innerHTML=An(l.id,h,20);let u=document.createElement("div");u.textContent=l.evolved?"\u2605":`${l.level}`,u.style.cssText=`position:absolute;bottom:-4px;right:-4px;min-width:14px;height:14px;padding:0 3px;border-radius:7px;background:${Lt};border:1px solid ${h};color:${h};font-size:9px;font-weight:700;line-height:12px;text-align:center;`,c.append(u),this.arsenalRow.append(c)}this.keyHandler=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),this.triggerRestart())},window.addEventListener("keydown",this.keyHandler),this.overlay.style.display="flex"}collectArsenal(e){let i=[e.lantern.evolved?{id:"solar",label:"Solar Lantern",level:5,evolved:!0}:{id:"lantern",label:"Lantern Aura",level:e.lantern.level}];return e.blades.owned&&i.push(e.blades.evolved?{id:"tempest",label:"Tempest Blades",level:5,evolved:!0}:{id:"blades",label:"Orbiting Blades",level:e.blades.level}),e.bell.owned&&i.push(e.bell.evolved?{id:"dawn",label:"Dawn Chorus",level:5,evolved:!0}:{id:"bell",label:"Bronze Bell",level:e.bell.level}),e.plague.owned&&i.push(e.plague.evolved?{id:"tide",label:"Black Tide",level:5,evolved:!0}:{id:"plague",label:"Plague Trail",level:e.plague.level}),e.sunLevel>0&&i.push({id:"sun",label:"Pocket Sun",level:e.sunLevel}),e.bellowsLevel>0&&i.push({id:"bellows",label:"Forge Bellows",level:e.bellowsLevel}),e.echoLevel>0&&i.push({id:"echo",label:"Echo Ring",level:e.echoLevel}),e.bootsLevel>0&&i.push({id:"boots",label:"Swift Boots",level:e.bootsLevel}),i}triggerRestart(){this.close(),this.onRestartCb?.()}detachKeyListener(){this.keyHandler&&(window.removeEventListener("keydown",this.keyHandler),this.keyHandler=null)}close(){this.detachKeyListener(),this.overlay.style.display="none"}destroy(){this.detachKeyListener(),this.overlay.remove()}};var _l=class{overlay;resumeBtn;restartBtn;soundBtn;volumeSlider;onResumeCb=null;onRestartCb=null;openState=!1;constructor(){Fi(),this.overlay=document.createElement("div"),this.overlay.id="foglight-pause",this.overlay.style.cssText=`position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%, rgba(14,10,6,0.62) 0%, rgba(8,6,4,0.92) 85%);font-family:${Ti};color:${Ht};text-align:center;padding:16px;`;let e=document.createElement("div");e.className="fg-draft-card",e.style.cssText=`position:relative;max-width:420px;width:94vw;padding:28px 24px 24px;background:${wn};border:1px solid ${Ut};box-shadow:inset 0 0 0 1px ${Lt}, inset 0 0 0 3px ${Vt}, 0 18px 50px rgba(0,0,0,0.9);`;let i=document.createElement("div");i.style.cssText=`width:46px;height:46px;border-radius:50%;margin:-50px auto 12px;display:flex;align-items:center;justify-content:center;background:${ht};border:2px solid ${Lt};box-shadow:0 4px 14px rgba(0,0,0,0.8);`,i.innerHTML=Kr.replace('width="64"','width="32"').replace('height="26"','height="14"');let r=document.createElement("div");r.textContent="PAUSED",r.style.cssText=`font-size:24px;font-weight:700;letter-spacing:8px;color:${ht};text-shadow:${_t};`;let a=document.createElement("div");a.textContent="The fog waits.",a.style.cssText=`font-size:13px;letter-spacing:2px;color:${ai};margin-top:6px;text-shadow:${_t};`;let n=Lr("220px");n.style.margin="14px auto",this.resumeBtn=document.createElement("button"),this.resumeBtn.type="button",this.resumeBtn.className="fg-cta-btn",this.resumeBtn.textContent="RESUME",this.resumeBtn.style.cssText=`cursor:pointer;width:100%;padding:13px 20px;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:3.5px;color:${ht};border:1px solid ${Ut};background:rgba(28,19,11,0.9);`,this.restartBtn=document.createElement("button"),this.restartBtn.type="button",this.restartBtn.textContent="RESTART RUN",this.restartBtn.style.cssText=`cursor:pointer;width:100%;padding:11px 20px;margin-top:10px;font-family:inherit;font-size:12px;font-weight:700;letter-spacing:3px;color:${Ht};border:1px solid ${ri};background:transparent;`;let s=document.createElement("div");s.textContent="Press ESC or P to resume",s.style.cssText=`font-size:11px;letter-spacing:1.5px;color:${ai};margin-top:12px;opacity:0.75;`;let o=Lr("220px");o.style.margin="16px auto 10px";let l=document.createElement("div");l.textContent="SOUND",l.style.cssText=`font-size:11px;letter-spacing:3.5px;color:${Ut};text-shadow:${_t};margin-bottom:8px;`,this.soundBtn=document.createElement("button"),this.soundBtn.type="button",this.soundBtn.id="foglight-sound-btn",this.soundBtn.style.cssText=`cursor:pointer;width:100%;padding:10px 20px;font-family:inherit;font-size:12px;font-weight:700;letter-spacing:3px;color:${Ht};border:1px solid ${ri};background:transparent;`,this.soundBtn.addEventListener("click",()=>{mt.setMuted(!mt.isMuted()),this.syncSound()});let h=document.createElement("div");h.style.cssText="display:flex;align-items:center;gap:10px;margin-top:10px;";let c=document.createElement("div");c.textContent="VOLUME",c.style.cssText=`font-size:11px;letter-spacing:2.5px;color:${ai};white-space:nowrap;`,this.volumeSlider=document.createElement("input"),this.volumeSlider.type="range",this.volumeSlider.id="foglight-volume",this.volumeSlider.min="0",this.volumeSlider.max="100",this.volumeSlider.step="1",this.volumeSlider.style.cssText=`flex:1;cursor:pointer;accent-color:${ht};`,this.volumeSlider.addEventListener("input",()=>{let u=Number(this.volumeSlider.value)/100;mt.setVolume(u),u>0&&mt.isMuted()&&(mt.setMuted(!1),this.syncSound())}),h.append(c,this.volumeSlider),this.resumeBtn.addEventListener("click",()=>this.onResumeCb?.()),this.restartBtn.addEventListener("click",()=>this.onRestartCb?.()),e.append(i,r,a,n,this.resumeBtn,this.restartBtn,o,l,this.soundBtn,h,s),this.overlay.append(e),document.body.append(this.overlay)}syncSound(){this.soundBtn.textContent=mt.isMuted()?"SOUND: OFF":"SOUND: ON",this.volumeSlider.value=String(Math.round(mt.getVolume()*100))}open(e,i){this.onResumeCb=e,this.onRestartCb=i,this.openState=!0,this.syncSound(),this.overlay.style.display="flex"}close(){this.onResumeCb=null,this.onRestartCb=null,this.openState=!1,this.overlay.style.display="none"}isOpen(){return this.openState}destroy(){this.overlay.remove()}};var Ml=class{base;knob;activePointer=null;onMoveCb=null;R=44;constructor(){if(this.base=document.createElement("div"),this.base.id="foglight-stick",this.base.style.cssText="position:fixed;left:calc(36px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:124px;height:124px;border-radius:50%;z-index:12;display:none;border:2px solid rgba(201,162,39,0.55);background:rgba(13,10,8,0.35);touch-action:none;user-select:none;-webkit-user-select:none;",this.knob=document.createElement("div"),this.knob.style.cssText="position:absolute;left:50%;top:50%;width:54px;height:54px;border-radius:50%;transform:translate(-50%,-50%);background:rgba(201,162,39,0.75);border:2px solid #e3c565;",this.base.append(this.knob),document.body.append(this.base),!window.matchMedia("(pointer: coarse)").matches)return;this.base.style.display="block",this.base.addEventListener("pointerdown",i=>{i.preventDefault(),this.activePointer=i.pointerId;try{this.base.setPointerCapture(i.pointerId)}catch{}this.moveFromEvent(i)}),this.base.addEventListener("pointermove",i=>{i.pointerId===this.activePointer&&(i.preventDefault(),this.moveFromEvent(i))});let e=i=>{i.pointerId===this.activePointer&&(this.activePointer=null,this.knob.style.transform="translate(-50%,-50%)",this.onMoveCb?.(0,0))};this.base.addEventListener("pointerup",e),this.base.addEventListener("pointercancel",e)}moveFromEvent(e){let i=this.base.getBoundingClientRect(),r=i.left+i.width/2,a=i.top+i.height/2,n=e.clientX-r,s=e.clientY-a,o=Math.hypot(n,s);if(o>this.R&&(n=n/o*this.R,s=s/o*this.R),this.knob.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${s}px))`,Math.hypot(n,s)<8){this.onMoveCb?.(0,0);return}this.onMoveCb?.(n/this.R,s/this.R)}onMove(e){this.onMoveCb=e}};var bT=28,El=new C,bl=class{layer;pool=[];constructor(){this.layer=document.createElement("div"),this.layer.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:8;overflow:hidden;font-family:${Ti};`;for(let e=0;e<bT;e++){let i=document.createElement("div");i.style.cssText=`position:absolute;left:0;top:0;transform:translate(-9999px,-9999px);font-weight:700;white-space:nowrap;text-shadow:${_t};will-change:transform,opacity;`,this.layer.append(i),this.pool.push({el:i,active:!1,worldPos:new C,age:0,duration:.75,riseSpeed:1.4,offsetX:0})}document.body.append(this.layer)}spawn(e,i,r="damage"){let a=this.pool.find(s=>!s.active);a||(a=this.pool.reduce((s,o)=>o.age>s.age?o:s)),a.active=!0,a.worldPos.copy(e),a.worldPos.y+=1.1,a.age=0,a.offsetX=(Math.random()-.5)*18;let{el:n}=a;switch(n.textContent=i,r){case"crit":a.duration=.85,a.riseSpeed=1.7,n.style.fontSize="17px",n.style.letterSpacing="1px",n.style.color=ht;break;case"heal":a.duration=1,a.riseSpeed=1.3,n.style.fontSize="15px",n.style.letterSpacing="1.5px",n.style.color="#8ce08c";break;case"secret":a.duration=1.35,a.riseSpeed=1.1,n.style.fontSize="14px",n.style.letterSpacing="2.5px",n.style.color=ht;break;default:a.duration=.65,a.riseSpeed=1.4,n.style.fontSize="13px",n.style.letterSpacing="0.5px",n.style.color=Ht;break}n.style.opacity="1"}update(e,i){let r=window.innerWidth*.5,a=window.innerHeight*.5;for(let n of this.pool){if(!n.active)continue;if(n.age+=e,n.age>=n.duration){n.active=!1,n.el.style.transform="translate(-9999px,-9999px)";continue}if(n.worldPos.y+=n.riseSpeed*e,El.copy(n.worldPos).project(i),El.z>1){n.el.style.opacity="0";continue}let s=El.x*r+r+n.offsetX,o=-El.y*a+a,l=n.age/n.duration,h=l<.65?1:1-(l-.65)/.35,c=l<.15?.85+l/.15*.25:1;n.el.style.opacity=`${Math.max(0,h)}`,n.el.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -50%) scale(${c.toFixed(2)})`}}clear(){for(let e of this.pool)e.active=!1,e.el.style.transform="translate(-9999px,-9999px)"}destroy(){this.layer.remove()}};var xd={ferryman:{key:"ferryman",name:"THE FERRYMAN",title:"KEEPER OF THE BLACK CANAL",caption:"\u201CNo coin crosses the fog unweighed\u2026 step aboard, little flame.\u201D",accent:"#4fd1c5",portraitSvg:'<svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 54 C14 30 20 12 32 10 C44 12 50 30 50 54 Z" fill="#101c1e" stroke="#4fd1c5" stroke-width="1.5"/><path d="M22 26 C22 19 42 19 42 26 L40 40 C36 45 28 45 24 40 Z" fill="#e8ddc9"/><ellipse cx="27" cy="29" rx="3" ry="2" fill="#0d0a08"/><ellipse cx="37" cy="29" rx="3" ry="2" fill="#0d0a08"/><circle cx="27" cy="29" r="1.1" fill="#4fd1c5"/><circle cx="37" cy="29" r="1.1" fill="#4fd1c5"/><line x1="12" y1="52" x2="52" y2="12" stroke="#c9a227" stroke-width="2"/></svg>'},doge:{key:"doge",name:"THE MASKED DOGE",title:"SOVEREIGN OF GILDED DECREES",caption:"\u201CBy seal of gold and crimson decree, your light is forfeit!\u201D",accent:ht,portraitSvg:'<svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 28 L22 14 C28 10 36 10 42 14 L46 28 Z" fill="#a61e2a" stroke="#e8cc70" stroke-width="1.5"/><path d="M16 28 H48 V32 H16 Z" fill="#c9a227"/><path d="M18 32 H46 L43 48 C38 54 26 54 21 48 Z" fill="#e8cc70" stroke="#0d0a08" stroke-width="1"/><path d="M23 37 L29 39 L23 41 Z" fill="#0d0a08"/><path d="M41 37 L35 39 L41 41 Z" fill="#0d0a08"/><path d="M27 46 Q32 43 37 46" fill="none" stroke="#a61e2a" stroke-width="1.8"/></svg>'},shadow:{key:"shadow",name:"SHADOW OF THE DOGE",title:"ECHO OF THE FORGOTTEN CIPHER",caption:"\u201CEven crowns dissolve into ink\u2026 kneel before the cipher.\u201D",accent:"#a78bfa",portraitSvg:'<svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true"><path d="M16 30 L21 13 L32 18 L43 13 L48 30 Z" fill="#1b112c" stroke="#a78bfa" stroke-width="1.5"/><path d="M19 30 H45 L41 49 L32 54 L23 49 Z" fill="#120b1f" stroke="#a78bfa" stroke-width="1.3"/><polygon points="22,38 29,36 27,41" fill="#e8cc70"/><polygon points="42,38 35,36 37,41" fill="#e8cc70"/><path d="M32 22 L30 33 L34 40 L31 50" fill="none" stroke="#a78bfa" stroke-width="1.2"/></svg>'}},Sl=class{wrap;portraitBox;nameEl;titleEl;captionEl;hideTimer=null;constructor(){Fi(),this.wrap=document.createElement("div"),this.wrap.id="foglight-boss-intro",this.wrap.style.cssText=`position:fixed;top:76px;left:50%;transform:translateX(-50%) translateY(-8px);z-index:12;pointer-events:none;opacity:0;width:min(480px,88vw);display:flex;align-items:center;gap:14px;padding:10px 14px;background:${Sa};border:1px solid ${Ut};box-shadow:inset 0 0 0 1px ${Lt}, inset 0 0 0 2px ${Vt}, 0 10px 30px rgba(0,0,0,0.85);font-family:${Ti};transition:opacity 0.35s ease, transform 0.35s ease;`,this.portraitBox=document.createElement("div"),this.portraitBox.style.cssText=`flex-shrink:0;width:62px;height:62px;border-radius:50%;background:${Lt};border:1.5px solid ${Ut};display:flex;align-items:center;justify-content:center;`;let e=document.createElement("div");e.style.cssText="text-align:left;min-width:0;flex:1;";let i=document.createElement("div");i.style.cssText="display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;",this.nameEl=document.createElement("div"),this.nameEl.style.cssText=`font-size:14px;font-weight:700;letter-spacing:2.5px;color:${ht};text-shadow:${_t};`,this.titleEl=document.createElement("div"),this.titleEl.style.cssText=`font-size:10px;letter-spacing:1.8px;color:${Zr};text-transform:uppercase;`,i.append(this.nameEl,this.titleEl);let r=document.createElement("div");r.style.cssText=`height:0;border-top:1px solid ${ri};margin:5px 0;`,this.captionEl=document.createElement("div"),this.captionEl.style.cssText=`font-size:13px;font-style:italic;line-height:1.35;color:${Ht};text-shadow:${_t};`,e.append(i,r,this.captionEl),this.wrap.append(this.portraitBox,e),document.body.append(this.wrap)}show(e,i=4400){let r=e.toLowerCase(),a=r.includes("shadow")?xd.shadow:r.includes("doge")?xd.doge:xd.ferryman;this.portraitBox.innerHTML=a.portraitSvg,this.portraitBox.style.borderColor=a.accent,this.portraitBox.style.boxShadow=`0 0 14px ${a.accent}44`,this.nameEl.textContent=a.name,this.titleEl.textContent=a.title,this.captionEl.textContent=a.caption,this.wrap.style.opacity="1",this.wrap.style.transform="translateX(-50%) translateY(0)",this.hideTimer!==null&&window.clearTimeout(this.hideTimer),this.hideTimer=window.setTimeout(()=>this.hide(),i)}hide(){this.wrap.style.opacity="0",this.wrap.style.transform="translateX(-50%) translateY(-8px)"}destroy(){this.hideTimer!==null&&window.clearTimeout(this.hideTimer),this.wrap.remove()}};var ST=or.ready(),TT=1280/720,Mv=55,xv=5.5,_i=new _f({antialias:yg,powerPreference:"high-performance"});_i.outputColorSpace=Mi;_i.toneMapping=Co;_i.toneMappingExposure=1;_i.shadowMap.enabled=!0;_i.shadowMap.type=Ya;_i.domElement.style.cssText="display:block;touch-action:none";document.body.style.cssText="margin:0;overflow:hidden";document.body.append(_i.domElement);var Ed=document.createElement("div");Ed.id="foglight-vignette";Ed.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at center,transparent 55%,rgba(5,3,2,0.5) 100%)";document.body.append(Ed);var dr=new Po;dr.background=new Ze(857126);dr.fog=new mm(857126,30,70);var hr=new Ei(Mv,1,.1,1e3);hr.position.set(0,10,14);hr.lookAt(0,1.5,-1);var At=new je;dr.add(At);dr.add(new of(10129320,2761784,.3));var Ri=new hf(16767392,1.4);Ri.position.set(6,12,4);Ri.castShadow=!0;Ri.shadow.mapSize.set(Du,Du);Ri.shadow.camera.left=-22;Ri.shadow.camera.right=22;Ri.shadow.camera.top=22;Ri.shadow.camera.bottom=-22;Ri.shadow.camera.near=1;Ri.shadow.camera.far=40;Ri.shadow.bias=-4e-4;Ri.shadow.normalBias=.02;dr.add(Ri);dr.add(Ri.target);var Ev=new Ao(_i);dr.environment=Ev.fromScene(new Oo,.04).texture;dr.environmentIntensity=.25;Ev.dispose();globalThis.__foglight={renderer:_i,scene:dr,audio:mt,get perf(){return{mobile:xn,pixelRatio:_i.getPixelRatio(),antialias:_i.getContext().getContextAttributes()?.antialias??!1,shadowMap:Ri.shadow.mapSize.x}},rollGemTier:Sn,get lastScoreWrite(){return Jr},get weapons(){return ur},get state(){return F},get secret(){return Zt?{x:Zt.group.position.x,z:Zt.group.position.z,revealed:Zt.revealed}:null},get playerPos(){return xe?{x:xe.pos.x,z:xe.pos.z,hp:xe.hp,yaw:xe.group.rotation.y}:null},get player(){return xe},get enemies(){return xi.map(t=>({x:t.group.position.x,z:t.group.position.z,flash:t.flashTimer,kind:t instanceof Mn?"stalker":t instanceof Yr?t.elite?"elite":"brute":"shambler",hp:t.hp}))},get boss(){return Ke?{name:Ke.name,kind:Ke.kind,x:Ke.group.position.x,z:Ke.group.position.z,hp:Ke.hp,maxHp:Ke.maxHp}:null},get bossThrow(){if(!Ke)return null;let t=Ke.throwAtk;return{phase:t.phase,target:t.phase==="idle"?null:{x:+t.target.x.toFixed(2),z:+t.target.z.toFixed(2)},landed:t.landed,hit:t.hitPlayer}},get rareDrops(){return wi?wi.positions:{embers:[],masks:[],hearts:[]}},spawnRare(t,e,i){return wi?t==="heart"?(wi.spawnHeart(e,i),"heart"):wi.spawn(e,i,t):null},get gems(){return yi?{count:yi.count,totalValue:yi.totalValue,positions:yi.positions,tiers:yi.tiers}:{count:0,totalValue:0,positions:[],tiers:[]}},get chests(){return $i.map(t=>({x:t.group.position.x,z:t.group.position.z,kind:t.kind}))},get bossThrows(){return bd},get ended(){return Rl},get aura(){return xe?{opacity:xe.auraOpacity,radius:xe.auraRadius}:null}};function bv(){_i.setPixelRatio(Math.min(window.devicePixelRatio,xg)),_i.setSize(window.innerWidth,window.innerHeight),hr.aspect=window.innerWidth/window.innerHeight;let t=Math.max(1,TT/hr.aspect),e=Et.degToRad(Mv/2);hr.fov=Et.radToDeg(2*Math.atan(Math.tan(e)*t)),hr.updateProjectionMatrix()}window.addEventListener("resize",bv);bv();var Di=!1,Rl=!1,Pn=1,Sv=new zo,wT=new Ml;wT.onMove((t,e)=>Sv.setTouch(t,e));var kt=new gl,Ta=new vl,RT=new xl,Tv=new yl,Al=new _l,ki=new bl,Pl=new Sl,Jr=null;function AT(t){let e=or.sdk?.leaderboards,i=e?.writeRecord;if(typeof i!="function"){Jr={ok:!1,detail:"leaderboards.writeRecord tidak ada di host"},console.warn("[foglight] leaderboard write gagal: writeRecord bukan fungsi"),kt.showToast("Score NOT saved \u2014 leaderboards tidak tersedia di host.");return}let r=()=>{try{return typeof e?.createSubmissionId=="function"?e.createSubmissionId():void 0}catch{return}},a=(n,s)=>{let o;try{o=i.call(e,{leaderboard:"foglight-score",score:t,submissionId:n})}catch(l){Jr={ok:!1,detail:"writeRecord throw: "+String(l)},console.warn("[foglight] leaderboard write gagal",l),kt.showToast("Score NOT saved \u2014 writeRecord error.");return}if(!o||typeof o.then!="function"){Jr={ok:!1,detail:"writeRecord tidak mengembalikan promise"},console.warn("[foglight] leaderboard write gagal: bukan promise"),kt.showToast("Score NOT saved \u2014 host tidak menjawab.");return}o.then(l=>{let h=l;h&&h.ok===!0?(Jr={ok:!0,detail:"score "+(h.score??t)+" tersimpan"},console.log("[foglight] leaderboard write OK",JSON.stringify(h)),kt.showToast(`Score ${t.toLocaleString()} saved to leaderboard.`)):h&&h.ok===!1?(Jr={ok:!1,detail:"ditolak host: "+(h.code??"?")+" "+(h.reason??"")},console.warn("[foglight] leaderboard write ditolak",JSON.stringify(h)),s?kt.showToast(`Score NOT saved \u2014 host menolak (${h.code??"?"}).`):a(r(),!0)):(Jr={ok:!1,detail:"host mengembalikan null/hasil tidak dikenal"},console.warn("[foglight] leaderboard write hasil tidak dikenal",JSON.stringify(h)),kt.showToast("Score NOT saved \u2014 jawaban host tidak dikenal."))}).catch(l=>{Jr={ok:!1,detail:"writeRecord reject: "+String(l)},console.warn("[foglight] leaderboard write gagal",l),s?kt.showToast("Score NOT saved \u2014 writeRecord gagal."):a(r(),!0)})};a(r(),!1)}var yv=!1,Tl=!1,F=eu(),xe=null,ur=null,_d=null,yi=null,wi=null,cr=null,xi=[],Ke=null,$i=[],Zt=null,Cn=0,bd=0,Rs=!1,Cl=!1,Rt=0,In=0,Dr=new C(0,0,0);function wv(){F.phase==="playing"&&(F.phase="paused",Di=!1,Al.open(()=>Rv(),()=>{Al.close(),As(Pn)}))}function Rv(){F.phase==="paused"&&(Al.close(),F.phase="playing",Di=!0)}window.addEventListener("keydown",t=>{(t.key==="Escape"||t.key==="p"||t.key==="P")&&(F.phase==="playing"?wv():F.phase==="paused"&&Rv())});kt.setPauseHandler(()=>wv());function As(t=Pn){Pn=t,zT(At),Ta.close(),Tv.close(),Al.close(),ki.clear(),Pl.hide(),Tl=!yv,F=eu(),xi=[],Ke=null,$i=[],Zt=null,Cn=0,Rs=!1,Cl=!1,bd=0,Rt=0,In=0,Dr.set(0,0,0),Rl=!1,Cg(At),xe=new Qo(At),xe.setAuraRadius(F.lantern.radius),cr=new pl(At),ur=new Zo(At),ur.onPulse=()=>xe?.pulseAura(),ur.syncBlades(F),yi=new ll(At),wi=new hl(At),Av(1),kt.reset(),kt.update(F,null,Ms),Tl?(yv=!0,RT.show(()=>{Tl=!1,kt.showToast(Cv(1)),Di=!0})):Di=!0,mt.startMusic()}function Av(t){F.night=t,mt.setNightIntensity(.7+(t-1)*.1),F.time=0,F.intermission=0,F.bossSpawned=!1,F.bossKilled=!1,Ke=null;for(let e of $i)At.remove(e.group);$i=[],_d=new Go,CT(),mt.playSfx("bell")}function Cv(t){return t===1?"A secret hides in the fog each night \u2014 find its golden glint.":"A secret stirs somewhere in the fog \u2014 find its golden glint."}function CT(){Zt&&At.remove(Zt.group);let t=sv(xe?.pos.x??0,xe?.pos.z??0,Ve);Zt=new cl(At,t.x,t.z),Tl||kt.showToast(Cv(F.night))}function IT(){if(!Zt||!xe)return;let t=Zt.group.position.x,e=Zt.group.position.z,i=Zt.group.position.clone();At.remove(Zt.group),Zt=null,F.score+=50,F.secretsFound+=1,F.secretInvuln=10,xe.setSecretShield(!0),mt.playSfx("chest"),cr?.burst(t,e,16769658),ki.spawn(i,"\u2756 SECRET UNMASKED \u2756","secret"),Rt=Math.max(Rt,.3);let r=["small","small","small","medium","medium"];for(let a of r)yi?.spawn(Et.clamp(t+(Math.random()-.5)*4,Ve.minX,Ve.maxX),Et.clamp(e+(Math.random()-.5)*4,Ve.minZ,Ve.maxZ),a)}function Il(){Pl.hide(),F.score+=100;for(let t of xi)At.remove(t.group),t.dispose();xi=[];for(let t of $i)At.remove(t.group);$i=[],Zt&&(At.remove(Zt.group),Zt=null),F.night+=1,F.time=0,F.intermission=5,F.bossSpawned=!1,F.bossKilled=!1,Ke=null}function Iv(t,e=!1,i){Rl||(Rl=!0,Di=!1,Pl.hide(),F.phase="over",mt.stopMusic(),Tv.open(F,()=>{AT(t),As(Pn)},{victory:e,kills:F.kills,cause:i}))}function PT(){if(!xe||F.bossSpawned)return;F.bossSpawned=!0;let t=xe.pos.x,e=xe.pos.z,i=[[Ve.minX+2,Ve.minZ+2],[Ve.maxX-2,Ve.minZ+2],[Ve.minX+2,Ve.maxZ-2],[Ve.maxX-2,Ve.maxZ-2]],r=i[0],a=-1;for(let s of i){let o=(s[0]-t)*(s[0]-t)+(s[1]-e)*(s[1]-e);o>a&&(a=o,r=s)}let n=Of(F.night);n?.kind==="doge"?Ke=new al(At,r[0],r[1],n.hp,n.speed):n?.kind==="shadow"?Ke=new nl(At,r[0],r[1],n.hp,n.speed):Ke=new rl(At,r[0],r[1],n?.hp??Ms,n?.speed??1.15),kt.setBossName(Ke.name),Pl.show(Ke.kind),mt.playSfx("boss-spawn")}function Pv(){Cn<=0||(F.phase="draft",Di=!1,mt.playSfx("bell"),Ta.open(UT(),t=>{try{t.apply()}finally{if(Cn-=1,Ta.close(),Cn>0){Pv();return}F.phase="playing",Di=!0}}))}function LT(){return F.lantern.level>=5&&F.sunLevel>=1&&!F.lantern.evolved?{id:"solar",title:"SOLAR FLARE",desc:"The lantern becomes a sun. Bigger, brighter, faster pulses."}:F.blades.owned&&F.blades.level>=5&&F.bellowsLevel>=1&&!F.blades.evolved?{id:"tempest",title:"TEMPEST BLADES",desc:"Four storm blades, faster and twice as deadly."}:F.bell.owned&&F.bell.level>=5&&F.echoLevel>=1&&!F.bell.evolved?{id:"dawn",title:"DAWN CHORUS",desc:"Three rings per peal, bright as sunrise."}:F.plague.owned&&F.plague.level>=5&&F.bootsLevel>=1&&!F.plague.evolved?{id:"tide",title:"BLACK TIDE",desc:"The trail turns violet-black, wider and longer-lived."}:null}function DT(t){t.id==="solar"?(F.lantern.evolved=!0,xe?.setSolarFlare(!0),xe?.setAuraRadius(F.lantern.radius*vn(F)*1.6)):t.id==="tempest"?(F.blades.evolved=!0,ur?.syncBlades(F)):t.id==="dawn"?F.bell.evolved=!0:t.id==="tide"&&(F.plague.evolved=!0),F.score+=50,cr?.burst(xe?.pos.x??0,xe?.pos.z??0,16769658),Rt=Math.max(Rt,.5)}function NT(t){F.phase="draft",Di=!1,mt.playSfx("evolve"),Ta.open([{id:t.id,title:t.title,desc:t.desc,levelText:"EVOLVED",apply:()=>{}}],()=>{Ta.close(),Rs?(Rs=!1,Il(),F.phase="playing",Di=!0):Cl?(Cl=!1,Lv()):(F.phase="playing",Di=!0)})}function Lv(){F.phase="draft",Di=!1,F.victory=!0,mt.playSfx("victory"),Ta.open(Bf(),t=>{if(Ta.close(),Uf(F,t.id==="walk-on"?"walk-on":"rest")==="continue")Il(),F.phase="playing",Di=!0;else{let[i,r]=Md();kt.update(F,i,r),Iv(F.score,!0,"You endured all six nights and greeted the Venetian dawn.")}},{title:"DAWN \u2014 NIGHT VI SURVIVED",subtitle:"The fog does not lift. Walk on, or rest."})}function yd(){let t=LT();if(t)return DT(t),NT(t),!0;F.score+=25;let e=xe?.pos.x??0,i=xe?.pos.z??0;xe&&ki.spawn(xe.group.position,"+25 SCORE","crit");let r=["small","small","small","medium","medium","large"];for(let a of r)yi?.spawn(Et.clamp(e+(Math.random()-.5)*5,Ve.minX,Ve.maxX),Et.clamp(i+(Math.random()-.5)*5,Ve.minZ,Ve.maxZ),a);return!1}var HT=[{damage:1,cooldown:4,radius:4},{damage:1,cooldown:3.6,radius:4.5},{damage:2,cooldown:3.2,radius:5},{damage:2,cooldown:2.8,radius:5.5},{damage:3,cooldown:2.4,radius:6}],OT=[{damage:1,interval:.55,radius:.7,duration:5},{damage:1,interval:.5,radius:.8,duration:6},{damage:2,interval:.45,radius:.9,duration:6},{damage:2,interval:.4,radius:1,duration:7},{damage:3,interval:.35,radius:1.1,duration:8}];function UT(){let t=[],e=F.lantern;e.level<5&&t.push({id:"lantern",title:"Lantern Aura",desc:"+0.6 radius, +1 damage per pulse",levelText:`Lv ${e.level} \u2192 ${e.level+1} (max 5)`,apply:()=>{e.level+=1,e.radius+=.6,e.damage+=1,xe?.setAuraRadius(e.radius*vn(F)*(e.evolved?1.6:1))}});let i=F.blades;i.level<5&&t.push({id:"blades",title:"Orbiting Blades",desc:i.owned?"+1 blade circling you":"2 grey blades orbit you, damaging on contact",levelText:i.owned?`Lv ${i.level} \u2192 ${i.level+1} (max 5)`:"New weapon",apply:()=>{i.owned?(i.level+=1,i.count+=1,i.level>=3&&(i.damage=2)):(i.owned=!0,i.level=1),ur?.syncBlades(F)}});let r=F.bell;r.level<5&&t.push({id:"bell",title:"Venice Bell",desc:r.owned?"Faster ring, wider shockwave":"A brass bell rings a shockwave every few seconds",levelText:r.owned?`Lv ${r.level} \u2192 ${r.level+1} (max 5)`:"New weapon",apply:()=>{r.owned?r.level+=1:(r.owned=!0,r.level=1);let s=HT[Math.min(r.level,5)-1];r.damage=s.damage,r.cooldown=s.cooldown,r.radius=s.radius,ur?.syncBell(F)}});let a=F.plague;a.level<5&&t.push({id:"plague",title:"Plague Trail",desc:a.owned?"Bigger, longer-lasting poison":"Leave poison puddles behind you as you move",levelText:a.owned?`Lv ${a.level} \u2192 ${a.level+1} (max 5)`:"New weapon",apply:()=>{a.owned?a.level+=1:(a.owned=!0,a.level=1);let s=OT[Math.min(a.level,5)-1];a.damage=s.damage,a.interval=s.interval,a.radius=s.radius,a.duration=s.duration}}),F.sunLevel<5&&t.push({id:"sun",title:"Sun",desc:"+8% area, +1 damage on all weapons",levelText:F.sunLevel===0?"New buff":`Lv ${F.sunLevel} \u2192 ${F.sunLevel+1} (max 5)`,apply:()=>{F.sunLevel+=1,xe?.setSunLevel(F.sunLevel),xe?.setAuraRadius(F.lantern.radius*vn(F)*(F.lantern.evolved?1.6:1))}}),F.bellowsLevel<5&&t.push({id:"bellows",title:"Bellows",desc:"Attack speed +8% \u2014 all weapons recharge faster",levelText:F.bellowsLevel===0?"New buff":`Lv ${F.bellowsLevel} \u2192 ${F.bellowsLevel+1} (max 5)`,apply:()=>{F.bellowsLevel+=1,xe?.setBellowsLevel(F.bellowsLevel)}}),F.echoLevel<5&&t.push({id:"echo",title:"Echo",desc:"+1 orbiting blade, +1 bell ring",levelText:F.echoLevel===0?"New buff":`Lv ${F.echoLevel} \u2192 ${F.echoLevel+1} (max 5)`,apply:()=>{F.echoLevel+=1,ur?.syncBlades(F)}}),F.bootsLevel<5&&t.push({id:"boots",title:"Swift Boots",desc:"+12% movement speed",levelText:F.bootsLevel===0?"New buff":`Lv ${F.bootsLevel} \u2192 ${F.bootsLevel+1} (max 5)`,apply:()=>{F.bootsLevel+=1,F.speedMult+=.12,xe?.setBootsLevel(F.bootsLevel)}}),F.ironHeartLevel<2?t.push({id:"iron-heart",title:"Iron Heart",desc:"+1 Max Health, +1 HP now",levelText:`Taken ${F.ironHeartLevel}/2`,apply:()=>{F.ironHeartLevel+=1,F.maxHp+=1,xe&&(xe.maxHp+=1,xe.hp=Math.min(xe.maxHp,xe.hp+1),ki.spawn(xe.group.position,"+1 MAX \u2665","heal"))}}):F.hp<F.maxHp&&t.push({id:"full-heal",title:"Full Heal",desc:"Restore HP to full. Does not raise Max Health.",levelText:"Max Health reached",apply:()=>{if(xe){let s=xe.maxHp-xe.hp;xe.hp=xe.maxHp,s>0&&ki.spawn(xe.group.position,`+${s} \u2665`,"heal")}}});for(let s=t.length-1;s>0;s--){let o=Math.floor(Math.random()*(s+1)),l=t[s];t[s]=t[o],t[o]=l}let n=t.slice(0,3);for(;n.length<3;)n.push({id:"shard",title:"Mask Shard Cache",desc:"+25 score, no build change",levelText:"Filler",apply:()=>{F.score+=25}});return n}function _v(t){At.remove(t.group),t.dispose();let e=xi.indexOf(t);e>=0&&xi.splice(e,1)}function BT(t,e,i){if(t instanceof xs||t instanceof Mn||t instanceof Yr){if(t instanceof Yr&&t.elite){F.score+=50,F.kills+=1,mt.playSfx("kill-hiss",{minIntervalMs:80}),cr?.burst(e,i,16766826),ki.spawn(t.group.position,"+50","crit"),In=.08,Rt=Math.max(Rt,.4),Math.random()<.08&&wi?.spawn(e,i),Math.random()<.1&&wi?.spawnHeart(e,i),yi?.spawn(e,i,Sn("elite")),yi?.spawn(e+.6,i+.4,Sn("elite"));let r=Et.clamp(e,Ve.minX+2,Ve.maxX-2),a=Et.clamp(i,Ve.minZ+2,Ve.maxZ-2);$i.push(new bs(At,r,a,"elite")),_v(t);return}F.score+=10,F.kills+=1,mt.playSfx("kill-hiss",{minIntervalMs:80}),Math.random()<.015&&wi?.spawn(e,i),Math.random()<.02&&wi?.spawnHeart(e,i),cr?.burst(e,i),In=.05,Rt=Math.max(Rt,.22),yi?.spawn(e,i,Sn("normal")),_v(t)}else{F.score+=100,F.bossKilled=!0,mt.playSfx("kill-hiss",{minIntervalMs:80}),cr?.burst(e,i,16734778),Ke&&ki.spawn(Ke.group.position,"+100","crit"),In=.12,Rt=Math.max(Rt,.7);let r=Et.clamp(e,Ve.minX+2,Ve.maxX-2),a=Et.clamp(i,Ve.minZ+2,Ve.maxZ-2);$i.push(new bs(At,r,a,"boss")),Ke&&kt.showToast(`${Ke.name} has fallen \u2014 claim the Royal Dossier to end the night.`),wi?.spawn(r,a),wi?.spawnHeart(r,a);for(let n=0;n<8;n++)yi?.spawn(Et.clamp(r+(Math.random()-.5)*4,Ve.minX,Ve.maxX),Et.clamp(a+(Math.random()-.5)*4,Ve.minZ,Ve.maxZ),Sn("boss"));Ke&&(Ke.dispose(),At.remove(Ke.group)),Ke=null}}function Md(){return Ke&&!Ke.dead?[Ke.hp,Ke.maxHp]:F.bossSpawned&&!F.bossKilled?[0,Ms]:[null,Ms]}function FT(t){if(!xe||!ur||!_d||!yi)return;F.time+=t,F.runTime+=t;let e=xe.pos;F.intermission>0?(F.intermission-=t,F.intermission<=0&&(F.intermission=0,Av(F.night))):F.time>=F.nightLength&&!F.bossSpawned&&(F.night%2===0?PT():Il()),xe.update(t,Sv,Ve,F.speedMult);{let v=xe.pos.x-yn.x,f=xe.pos.z-yn.z,m=Math.hypot(v,f),M=yn.r+.45;if(m<M){let x=m>.001?v/m:1,y=m>.001?f/m:0;xe.pos.x=yn.x+x*M,xe.pos.z=yn.z+y*M}}for(let v of bg){let f=xe.pos.x-v.x,m=xe.pos.z-v.z,M=Math.hypot(f,m),x=v.r+.45;if(M<x){let y=M>.001?f/M:1,w=M>.001?m/M:0;xe.pos.x=v.x+y*x,xe.pos.z=v.z+w*x}}F.secretInvuln>0&&(F.secretInvuln=Math.max(0,F.secretInvuln-t),F.secretInvuln<=0&&xe.setSecretShield(!1)),F.emberTimer>0&&(F.emberTimer=Math.max(0,F.emberTimer-t)),Zt?.update(t,e,xv),Zt&&Zt.checkCollect(e)&&IT(),cr?.update(t),!F.bossSpawned&&F.intermission<=0&&_d.update(t,F.time,F.nightLength,F.night,xi.length,Ve,(v,f,m,M,x)=>{m==="shambler"?xi.push(new xs(At,v,f,M,x)):m==="stalker"?xi.push(new Mn(At,v,f,M,x)):m==="brute"?xi.push(new Yr(At,v,f,M,x)):xi.push(new Yr(At,v,f,M,x,!0))});for(let v of[...xi]){if(v.dead)continue;v.update(t,e);let f=v.group.position.x-e.x,m=v.group.position.z-e.z;if(v.applyFog(Math.sqrt(f*f+m*m),xv),f*f+m*m<1){F.secretInvuln<=0&&xe.takeHit(v.group.position)&&(kt.flashDamage(),mt.playSfx("hit"),Rt=Math.max(Rt,.55));let M=v.group.position.clone().sub(e);M.y=0,M.lengthSq()>.001&&(M.normalize(),v.group.position.addScaledVector(M,.6))}}if(Ke&&!Ke.dead){Ke.update(t,e);let v=Ke.group.position.x-e.x,f=Ke.group.position.z-e.z;v*v+f*f<1.7*1.7&&F.secretInvuln<=0&&xe.takeHit(Ke.group.position)&&(kt.flashDamage(),mt.playSfx("hit"),Rt=Math.max(Rt,.55)),Ke.throwAtk.landed&&(mt.playSfx("sweep",{minIntervalMs:200}),bd+=1),Ke.throwAtk.landed&&Ke.throwAtk.hitPlayer&&F.secretInvuln<=0&&xe.takeHit(Ke.group.position)&&(kt.flashDamage(),mt.playSfx("hit"),Rt=Math.max(Rt,.7))}let i=new Map;for(let v of xi)v.dead||i.set(v,v.hp);Ke&&!Ke.dead&&i.set(Ke,Ke.hp);let r=ur.update(t,F.runTime,F,e,xi,Ke),a=F.lantern.evolved||F.blades.evolved||F.bell.evolved||F.plague.evolved;for(let[v,f]of i){let m=v.dead?0:v.hp,M=f-m;if(M>0){let x=F.emberTimer>0||a||M>=3;ki.spawn(v.group.position,`${Math.round(M)}`,x?"crit":"damage")}}for(let v of r)BT(v,v.group.position.x,v.group.position.z);xe.setAuraRadius(F.lantern.radius*vn(F)*(F.lantern.evolved?1.6:1));let n=yi.update(t,e);if(n>0)for(mt.playSfx("gem",{rate:.95+Math.random()*.13,minIntervalMs:60}),F.xp+=n;F.xp>=F.xpNeeded;)F.xp-=F.xpNeeded,F.level+=1,F.xpNeeded=Qc(F.level),F.score+=25,Cn+=1;let s=wi?wi.update(t,e,xe.hp,xe.maxHp):{attack:0,vacuum:0,heal:0};if(s.attack>0&&(F.emberTimer=15,mt.playSfx("chest"),cr?.burst(e.x,e.z,16747050),ki.spawn(xe.group.position,"EMBER +50%","crit"),Rt=Math.max(Rt,.3),kt.showToast("Dawn Ember! +50% damage for 15s.")),s.vacuum>0){let v=yi.vacuum();mt.playSfx("chest"),cr?.burst(e.x,e.z,2806980),ki.spawn(xe.group.position,`VACUUM (${v})`,"secret"),Rt=Math.max(Rt,.3),kt.showToast(`Vacuum Mask! ${v} shards fly to you.`)}s.heal>0&&(xe.hp=Math.min(xe.maxHp,xe.hp+s.heal),mt.playSfx("chest"),cr?.burst(e.x,e.z,4644990),ki.spawn(xe.group.position,`+${s.heal} \u2665`,"heal"),Rt=Math.max(Rt,.3),kt.showToast("Lagoon Heart! +1 HP."));for(let v=$i.length-1;v>=0;v--){let f=$i[v];f.checkCollect(e)&&(At.remove(f.group),$i.splice(v,1),mt.playSfx("chest"),f.kind==="boss"?(F.score+=50,F.night===6&&!F.endless?yd()?Cl=!0:Lv():(Rs=!0,yd()||(Rs=!1,Il()))):(F.score+=25,yd()))}if(xe.hp<=0){mt.playSfx("defeat"),F.hp=xe.hp;let[v,f]=Md();kt.update(F,v,f),Iv(F.score,!1);return}mt.updateWhisper(t,xi.length>0),Cn>0&&F.phase==="playing"&&Pv(),Rt=Math.max(0,Rt-t*1.4);let o=Et.clamp(xe.vel.x*.35,-1.2,1.2),l=Et.clamp(xe.vel.z*.35,-1.2,1.2),h=1-Math.exp(-8*t);Dr.x+=(e.x+o-Dr.x)*h,Dr.z+=(e.z+l-Dr.z)*h;let c=Rt*Rt*.5,u=c>0?(Math.random()-.5)*c:0,d=c>0?(Math.random()-.5)*c:0;hr.position.set(Dr.x+u,10,Dr.z+14+d),hr.lookAt(Dr.x+u,1.5,Dr.z-1+d),F.hp=xe.hp;let[p,g]=Md();kt.update(F,p,g)}var wl=new cf;wl.connect(document);_i.setAnimationLoop(()=>{wl.update();let t=Math.min(wl.getDelta(),.1),e=t;In>0&&(In-=e,e=0),Di&&FT(e),ki.update(t,hr),Ff(wl.getElapsed()),_i.render(dr,hr)});var kT=await ST;or.onPlayAgain(t=>{As(t?.levelIndex??Pn)});As(kT.levelBased?.progress.currentLevelIndex??1);or.keepPlace({save:()=>({level:Pn}),restore:t=>As(t.level)});function zT(t){t.traverse(e=>{if(e instanceof P){e.geometry.userData.shared||e.geometry.dispose();for(let i of[e.material].flat())i.userData.shared||i.dispose()}}),t.clear()}
