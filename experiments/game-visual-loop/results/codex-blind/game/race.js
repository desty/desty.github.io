/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
var mW="188";var lW=0,NQ=1,dW=2;var $7=1,uW=2,b8=3,x8=0,PJ=1,dJ=2,K8=0,K7=1,H7=2,EQ=3,qQ=4,cW=5;var g8=100,nW=101,sW=102,iW=103,oW=104,aW=200,rW=201,tW=202,eW=203,J$=204,Q$=205,Z$=206,W$=207,$$=208,K$=209,H$=210,Y$=211,U$=212,X$=213,G$=214,N$=0,E$=1,q$=2,FQ=3,F$=4,D$=5,O$=6,R$=7,M$=0,L$=1,k$=2,E9=0,DQ=1,OQ=2,RQ=3,MQ=4,LQ=5,kQ=6,VQ=7;var H8=301,u9=302,Y7=303,U7=304,V$=1000,Z6=1001,B$=1002,bJ=1003,W6=1004;var BQ=1005;var uJ=1006,z$=1007;var p8=1008;var Z9=1009,I$=1010,A$=1011,X7=1012,zQ=1013,c9=1014,q9=1015,F9=1016,IQ=1017,AQ=1018,Y8=1020,_$=35902,P$=35899,C$=1021,w$=1022,C9=1023,U8=1026,w9=1027,T$=1028,_Q=1029,X8=1030,PQ=1031;var CQ=1033,$6=33776,K6=33777,H6=33778,Y6=33779,wQ=35840,TQ=35841,SQ=35842,jQ=35843,yQ=36196,vQ=37492,fQ=37496,hQ=37488,bQ=37489,U6=37490,xQ=37491,gQ=37808,pQ=37809,mQ=37810,lQ=37811,dQ=37812,uQ=37813,cQ=37814,nQ=37815,sQ=37816,iQ=37817,oQ=37818,aQ=37819,rQ=37820,tQ=37821,eQ=36492,JZ=36494,QZ=36495,ZZ=36283,WZ=36284,X6=36285,$Z=36286;var KZ=0,S$=1,G8="",G7="srgb",HZ="srgb-linear",YZ="linear",t0="srgb";var j$=512,y$=513,v$=514,UZ=515,f$=516,h$=517,XZ=518,GZ=519;var NZ="300 es",EZ=2000;function oK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var aK={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")aK.Float16Array=Float16Array;function rK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function W7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function b$(){let J=W7("canvas");return J.style.display="block",J}var DW={},f8=null;function qZ(...J){let Q="THREE."+J.shift();if(f8)f8("log",Q,...J);else console.log(Q,...J)}function x$(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let Z=J[1];if(Z&&Z.isStackTrace)J[0]+=" "+Z.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function w0(...J){J=x$(J);let Q="THREE."+J.shift();if(f8)f8("warn",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.warn(Z.getError(Q));else console.warn(Q,...J)}}function C0(...J){J=x$(J);let Q="THREE."+J.shift();if(f8)f8("error",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.error(Z.getError(Q));else console.error(Q,...J)}}function N9(...J){let Q=J.join(" ");if(Q in DW)return;DW[Q]=!0,w0(...J)}function g$(J,Q,Z){return new Promise(function(W,$){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:$();break;case J.TIMEOUT_EXPIRED:setTimeout(K,Z);break;default:W()}}setTimeout(K,Z)})}var p$={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class T9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let W=Z[J];if(W!==void 0){let $=W.indexOf(Q);if($!==-1)W.splice($,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let W=Z.slice(0);for(let $=0,K=W.length;$<K;$++)W[$].call(this,J);J.target=null}}}var AJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var g6=Math.PI/180,Q6=180/Math.PI;function N7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(AJ[J&255]+AJ[J>>8&255]+AJ[J>>16&255]+AJ[J>>24&255]+"-"+AJ[Q&255]+AJ[Q>>8&255]+"-"+AJ[Q>>16&15|64]+AJ[Q>>24&255]+"-"+AJ[Z&63|128]+AJ[Z>>8&255]+"-"+AJ[Z>>16&255]+AJ[Z>>24&255]+AJ[W&255]+AJ[W>>8&255]+AJ[W>>16&255]+AJ[W>>24&255]).toLowerCase()}function p0(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function tK(J,Q){return(J%Q+Q)%Q}function p6(J,Q,Z){return(1-Z)*J+Z*Q}function G6(J){return Math.pow(2,Math.floor(Math.log2(J)))}function FZ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=FZ(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/Z,-1)}function JH(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=FZ(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*Z)}class d0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6],this.y=W[1]*Q+W[4]*Z+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=p0(this.x,J.x,Q.x),this.y=p0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=p0(this.x,J,Q),this.y=p0(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(p0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(p0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),$=this.x-J.x,K=this.y-J.y;return this.x=$*Z-K*W+J.x,this.y=$*W+K*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class S9{constructor(J=0,Q=0,Z=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=W}static slerpFlat(J,Q,Z,W,$,K,H){let Y=Z[W+0],U=Z[W+1],X=Z[W+2],G=Z[W+3],E=$[K+0],N=$[K+1],D=$[K+2],L=$[K+3];if(G!==L||Y!==E||U!==N||X!==D){let B=Y*E+U*N+X*D+G*L;if(B<0)E=-E,N=-N,D=-D,L=-L,B=-B;let F=1-H;if(B<0.9995){let O=Math.acos(B),z=Math.sin(O);F=Math.sin(F*O)/z,H=Math.sin(H*O)/z,Y=Y*F+E*H,U=U*F+N*H,X=X*F+D*H,G=G*F+L*H}else{Y=Y*F+E*H,U=U*F+N*H,X=X*F+D*H,G=G*F+L*H;let O=1/Math.sqrt(Y*Y+U*U+X*X+G*G);Y*=O,U*=O,X*=O,G*=O}}J[Q]=Y,J[Q+1]=U,J[Q+2]=X,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,Z,W,$,K){let H=Z[W],Y=Z[W+1],U=Z[W+2],X=Z[W+3],G=$[K],E=$[K+1],N=$[K+2],D=$[K+3];return J[Q]=H*D+X*G+Y*N-U*E,J[Q+1]=Y*D+X*E+U*G-H*N,J[Q+2]=U*D+X*N+H*E-Y*G,J[Q+3]=X*D-H*G-Y*E-U*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,W){return this._x=J,this._y=Q,this._z=Z,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:W,_z:$,_order:K}=J,H=Math.cos,Y=Math.sin,U=H(Z/2),X=H(W/2),G=H($/2),E=Y(Z/2),N=Y(W/2),D=Y($/2);switch(K){case"XYZ":this._x=E*X*G+U*N*D,this._y=U*N*G-E*X*D,this._z=U*X*D+E*N*G,this._w=U*X*G-E*N*D;break;case"YXZ":this._x=E*X*G+U*N*D,this._y=U*N*G-E*X*D,this._z=U*X*D-E*N*G,this._w=U*X*G+E*N*D;break;case"ZXY":this._x=E*X*G-U*N*D,this._y=U*N*G+E*X*D,this._z=U*X*D+E*N*G,this._w=U*X*G-E*N*D;break;case"ZYX":this._x=E*X*G-U*N*D,this._y=U*N*G+E*X*D,this._z=U*X*D-E*N*G,this._w=U*X*G+E*N*D;break;case"YZX":this._x=E*X*G+U*N*D,this._y=U*N*G+E*X*D,this._z=U*X*D-E*N*G,this._w=U*X*G-E*N*D;break;case"XZY":this._x=E*X*G-U*N*D,this._y=U*N*G-E*X*D,this._z=U*X*D+E*N*G,this._w=U*X*G+E*N*D;break;default:w0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,W=Math.sin(Z);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],W=Q[4],$=Q[8],K=Q[1],H=Q[5],Y=Q[9],U=Q[2],X=Q[6],G=Q[10],E=Z+H+G;if(E>0){let N=0.5/Math.sqrt(E+1);this._w=0.25/N,this._x=(X-Y)*N,this._y=($-U)*N,this._z=(K-W)*N}else if(Z>H&&Z>G){let N=2*Math.sqrt(1+Z-H-G);this._w=(X-Y)/N,this._x=0.25*N,this._y=(W+K)/N,this._z=($+U)/N}else if(H>G){let N=2*Math.sqrt(1+H-Z-G);this._w=($-U)/N,this._x=(W+K)/N,this._y=0.25*N,this._z=(Y+X)/N}else{let N=2*Math.sqrt(1+G-Z-H);this._w=(K-W)/N,this._x=($+U)/N,this._y=(Y+X)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(p0(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let W=Math.min(1,Q/Z);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:W,_z:$,_w:K}=J,H=Q._x,Y=Q._y,U=Q._z,X=Q._w;return this._x=Z*X+K*H+W*U-$*Y,this._y=W*X+K*Y+$*H-Z*U,this._z=$*X+K*U+Z*Y-W*H,this._w=K*X-Z*H-W*Y-$*U,this._onChangeCallback(),this}slerp(J,Q){let{_x:Z,_y:W,_z:$,_w:K}=J,H=this.dot(J);if(H<0)Z=-Z,W=-W,$=-$,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let U=Math.acos(H),X=Math.sin(U);Y=Math.sin(Y*U)/X,Q=Math.sin(Q*U)/X,this._x=this._x*Y+Z*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+$*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+Z*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+$*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),W=Math.sqrt(1-Z),$=Math.sqrt(Z);return this.set(W*Math.sin(J),W*Math.cos(J),$*Math.sin(Q),$*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class p{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,Z=0){this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(OW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(OW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,W=this.z,$=J.elements;return this.x=$[0]*Q+$[3]*Z+$[6]*W,this.y=$[1]*Q+$[4]*Z+$[7]*W,this.z=$[2]*Q+$[5]*Z+$[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,$=J.elements,K=1/($[3]*Q+$[7]*Z+$[11]*W+$[15]);return this.x=($[0]*Q+$[4]*Z+$[8]*W+$[12])*K,this.y=($[1]*Q+$[5]*Z+$[9]*W+$[13])*K,this.z=($[2]*Q+$[6]*Z+$[10]*W+$[14])*K,this}applyQuaternion(J){let Q=this.x,Z=this.y,W=this.z,$=J.x,K=J.y,H=J.z,Y=J.w,U=2*(K*W-H*Z),X=2*(H*Q-$*W),G=2*($*Z-K*Q);return this.x=Q+Y*U+K*G-H*X,this.y=Z+Y*X+H*U-$*G,this.z=W+Y*G+$*X-K*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,W=this.z,$=J.elements;return this.x=$[0]*Q+$[4]*Z+$[8]*W,this.y=$[1]*Q+$[5]*Z+$[9]*W,this.z=$[2]*Q+$[6]*Z+$[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=p0(this.x,J.x,Q.x),this.y=p0(this.y,J.y,Q.y),this.z=p0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=p0(this.x,J,Q),this.y=p0(this.y,J,Q),this.z=p0(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(p0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:W,z:$}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=W*Y-$*H,this.y=$*K-Z*Y,this.z=Z*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return m6.copy(this).projectOnVector(J),this.sub(m6)}reflect(J){return this.sub(m6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(p0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,W=this.z-J.z;return Q*Q+Z*Z+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let W=Math.sin(Q)*J;return this.x=W*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=W*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var m6=new p,OW=new S9;class j0{static{this.prototype.isMatrix3=!0}constructor(J,Q,Z,W,$,K,H,Y,U){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,$,K,H,Y,U)}set(J,Q,Z,W,$,K,H,Y,U){let X=this.elements;return X[0]=J,X[1]=W,X[2]=H,X[3]=Q,X[4]=$,X[5]=Y,X[6]=Z,X[7]=K,X[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,$=this.elements,K=Z[0],H=Z[3],Y=Z[6],U=Z[1],X=Z[4],G=Z[7],E=Z[2],N=Z[5],D=Z[8],L=W[0],B=W[3],F=W[6],O=W[1],z=W[4],C=W[7],I=W[2],P=W[5],A=W[8];return $[0]=K*L+H*O+Y*I,$[3]=K*B+H*z+Y*P,$[6]=K*F+H*C+Y*A,$[1]=U*L+X*O+G*I,$[4]=U*B+X*z+G*P,$[7]=U*F+X*C+G*A,$[2]=E*L+N*O+D*I,$[5]=E*B+N*z+D*P,$[8]=E*F+N*C+D*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],$=J[3],K=J[4],H=J[5],Y=J[6],U=J[7],X=J[8];return Q*K*X-Q*H*U-Z*$*X+Z*H*Y+W*$*U-W*K*Y}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],$=J[3],K=J[4],H=J[5],Y=J[6],U=J[7],X=J[8],G=X*K-H*U,E=H*Y-X*$,N=U*$-K*Y,D=Q*G+Z*E+W*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/D;return J[0]=G*L,J[1]=(W*U-X*Z)*L,J[2]=(H*Z-W*K)*L,J[3]=E*L,J[4]=(X*Q-W*Y)*L,J[5]=(W*$-H*Q)*L,J[6]=N*L,J[7]=(Z*Y-U*Q)*L,J[8]=(K*Q-Z*$)*L,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,W,$,K,H){let Y=Math.cos($),U=Math.sin($);return this.set(Z*Y,Z*U,-Z*(Y*K+U*H)+K+J,-W*U,W*Y,-W*(-U*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return N9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(l6.makeScale(J,Q)),this}rotate(J){return N9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(l6.makeRotation(-J)),this}translate(J,Q){return N9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(l6.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<9;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var l6=new j0,RW=new j0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),MW=new j0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function QH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,K,H){if(this.enabled===!1||K===H||!K||!H)return $;if(this.spaces[K].transfer==="srgb")$.r=_9($.r),$.g=_9($.g),$.b=_9($.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)$.applyMatrix3(this.spaces[K].toXYZ),$.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")$.r=v8($.r),$.g=v8($.g),$.b=v8($.b);return $},workingToColorSpace:function($,K){return this.convert($,this.workingColorSpace,K)},colorSpaceToWorking:function($,K){return this.convert($,K,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getToneMappingMode:function($){return this.spaces[$].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function($,K=this.workingColorSpace){return $.fromArray(this.spaces[K].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,K,H){return $.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:RW,fromXYZ:MW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:RW,fromXYZ:MW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var l0=QH();function _9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function v8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var V8;class DZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(V8===void 0)V8=W7("canvas");V8.width=J.width,V8.height=J.height;let W=V8.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);Z=V8}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=W7("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let W=Z.getImageData(0,0,J.width,J.height),$=W.data;for(let K=0;K<$.length;K++)$[K]=_9($[K]/255)*255;return Z.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(_9(Q[Z]/255)*255);else Q[Z]=_9(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return w0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var ZH=0;class E7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ZH++}),this.uuid=N7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},W=this.data;if(W!==null){let $;if(Array.isArray(W)){$=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)$.push(d6(W[K].image));else $.push(d6(W[K]))}else $=d6(W);Z.url=$}if(!Q)J.images[this.uuid]=Z;return Z}}function d6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return DZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return w0("Texture: Unable to serialize Texture."),{}}var WH=0,u6=new p;class LJ extends T9{constructor(J=LJ.DEFAULT_IMAGE,Q=LJ.DEFAULT_MAPPING,Z=1001,W=1001,$=1006,K=1008,H=1023,Y=1009,U=LJ.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:WH++}),this.uuid=N7(),this.name="",this.source=new E7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=W,this.magFilter=$,this.minFilter=K,this.anisotropy=U,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new d0(0,0),this.repeat=new d0(1,1),this.center=new d0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new j0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(u6).x}get height(){return this.source.getSize(u6).y}get depth(){return this.source.getSize(u6).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){w0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){w0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&Z&&(W.isVector2&&Z.isVector2))W.copy(Z);else if(W&&Z&&(W.isVector3&&Z.isVector3))W.copy(Z);else if(W&&Z&&(W.isMatrix3&&Z.isMatrix3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}LJ.DEFAULT_IMAGE=null;LJ.DEFAULT_MAPPING=300;LJ.DEFAULT_ANISOTROPY=1;class WJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,Z=0,W=1){this.x=J,this.y=Q,this.z=Z,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,W){return this.x=J,this.y=Q,this.z=Z,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,$=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*Z+K[8]*W+K[12]*$,this.y=K[1]*Q+K[5]*Z+K[9]*W+K[13]*$,this.z=K[2]*Q+K[6]*Z+K[10]*W+K[14]*$,this.w=K[3]*Q+K[7]*Z+K[11]*W+K[15]*$,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=p0(J.w,-1,1);this.w=2*Math.acos(Q);let Z=Math.sqrt(1-Q*Q);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,W,$,K=0.01,H=0.1,Y=J.elements,U=Y[0],X=Y[4],G=Y[8],E=Y[1],N=Y[5],D=Y[9],L=Y[2],B=Y[6],F=Y[10];if(Math.abs(X-E)<0.01&&Math.abs(G-L)<0.01&&Math.abs(D-B)<0.01){if(Math.abs(X+E)<0.1&&Math.abs(G+L)<0.1&&Math.abs(D+B)<0.1&&Math.abs(U+N+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(U+1)/2,C=(N+1)/2,I=(F+1)/2,P=(X+E)/4,A=(G+L)/4,q=(D+B)/4;if(z>C&&z>I)if(z<0.01)Z=0,W=0.707106781,$=0.707106781;else Z=Math.sqrt(z),W=P/Z,$=A/Z;else if(C>I)if(C<0.01)Z=0.707106781,W=0,$=0.707106781;else W=Math.sqrt(C),Z=P/W,$=q/W;else if(I<0.01)Z=0.707106781,W=0.707106781,$=0;else $=Math.sqrt(I),Z=A/$,W=q/$;return this.set(Z,W,$,Q),this}let O=Math.sqrt((B-D)*(B-D)+(G-L)*(G-L)+(E-X)*(E-X));if(Math.abs(O)<0.001)O=1;return this.x=(B-D)/O,this.y=(G-L)/O,this.z=(E-X)/O,this.w=Math.acos((U+N+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=p0(this.x,J.x,Q.x),this.y=p0(this.y,J.y,Q.y),this.z=p0(this.z,J.z,Q.z),this.w=p0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=p0(this.x,J,Q),this.y=p0(this.y,J,Q),this.z=p0(this.z,J,Q),this.w=p0(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(p0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class OZ extends T9{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new WJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new WJ(0,0,J,Q),this.textures=[];let W=Z.count;for(let $=0;$<W;$++)this.textures[$]=new LJ({width:J,height:Q,depth:Z.depth}),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let $=0,K=this.textures.length;$<K;$++){let H=this.textures[$],Y=H.images?H.images[0]:H.image;if(Y.width=J,Y.height=Q,Y.depth=Z,H.isData3DTexture!==!0)H.isArrayTexture=Y.depth>1}let W=this._depthTexture;if(this.textures.length===0&&W!==null&&W.renderTarget===this)W.image.width=J,W.image.height=Q,W.image.depth=Z;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new E7(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cJ extends OZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class N6 extends LJ{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class RZ extends LJ{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class $J{static{this.prototype.isMatrix4=!0}constructor(J,Q,Z,W,$,K,H,Y,U,X,G,E,N,D,L,B){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,$,K,H,Y,U,X,G,E,N,D,L,B)}set(J,Q,Z,W,$,K,H,Y,U,X,G,E,N,D,L,B){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=Z,F[12]=W,F[1]=$,F[5]=K,F[9]=H,F[13]=Y,F[2]=U,F[6]=X,F[10]=G,F[14]=E,F[3]=N,F[7]=D,F[11]=L,F[15]=B,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $J().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),Z.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,Z=J.elements,W=1/B8.setFromMatrixColumn(J,0).length(),$=1/B8.setFromMatrixColumn(J,1).length(),K=1/B8.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*W,Q[1]=Z[1]*W,Q[2]=Z[2]*W,Q[3]=0,Q[4]=Z[4]*$,Q[5]=Z[5]*$,Q[6]=Z[6]*$,Q[7]=0,Q[8]=Z[8]*K,Q[9]=Z[9]*K,Q[10]=Z[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,W=J.y,$=J.z,K=Math.cos(Z),H=Math.sin(Z),Y=Math.cos(W),U=Math.sin(W),X=Math.cos($),G=Math.sin($);if(J.order==="XYZ"){let E=K*X,N=K*G,D=H*X,L=H*G;Q[0]=Y*X,Q[4]=-Y*G,Q[8]=U,Q[1]=N+D*U,Q[5]=E-L*U,Q[9]=-H*Y,Q[2]=L-E*U,Q[6]=D+N*U,Q[10]=K*Y}else if(J.order==="YXZ"){let E=Y*X,N=Y*G,D=U*X,L=U*G;Q[0]=E+L*H,Q[4]=D*H-N,Q[8]=K*U,Q[1]=K*G,Q[5]=K*X,Q[9]=-H,Q[2]=N*H-D,Q[6]=L+E*H,Q[10]=K*Y}else if(J.order==="ZXY"){let E=Y*X,N=Y*G,D=U*X,L=U*G;Q[0]=E-L*H,Q[4]=-K*G,Q[8]=D+N*H,Q[1]=N+D*H,Q[5]=K*X,Q[9]=L-E*H,Q[2]=-K*U,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let E=K*X,N=K*G,D=H*X,L=H*G;Q[0]=Y*X,Q[4]=D*U-N,Q[8]=E*U+L,Q[1]=Y*G,Q[5]=L*U+E,Q[9]=N*U-D,Q[2]=-U,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let E=K*Y,N=K*U,D=H*Y,L=H*U;Q[0]=Y*X,Q[4]=L-E*G,Q[8]=D*G+N,Q[1]=G,Q[5]=K*X,Q[9]=-H*X,Q[2]=-U*X,Q[6]=N*G+D,Q[10]=E-L*G}else if(J.order==="XZY"){let E=K*Y,N=K*U,D=H*Y,L=H*U;Q[0]=Y*X,Q[4]=-G,Q[8]=U*X,Q[1]=E*G+L,Q[5]=K*X,Q[9]=N*G-D,Q[2]=D*G-N,Q[6]=H*X,Q[10]=L*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose($H,J,KH)}lookAt(J,Q,Z){let W=this.elements;if(fJ.subVectors(J,Q),fJ.lengthSq()===0)fJ.z=1;if(fJ.normalize(),x9.crossVectors(Z,fJ),x9.lengthSq()===0){if(Math.abs(Z.z)===1)fJ.x+=0.0001;else fJ.z+=0.0001;fJ.normalize(),x9.crossVectors(Z,fJ)}return x9.normalize(),T7.crossVectors(fJ,x9),W[0]=x9.x,W[4]=T7.x,W[8]=fJ.x,W[1]=x9.y,W[5]=T7.y,W[9]=fJ.y,W[2]=x9.z,W[6]=T7.z,W[10]=fJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,$=this.elements,K=Z[0],H=Z[4],Y=Z[8],U=Z[12],X=Z[1],G=Z[5],E=Z[9],N=Z[13],D=Z[2],L=Z[6],B=Z[10],F=Z[14],O=Z[3],z=Z[7],C=Z[11],I=Z[15],P=W[0],A=W[4],q=W[8],k=W[12],T=W[1],g=W[5],j=W[9],l=W[13],h=W[2],f=W[6],s=W[10],t=W[14],b=W[3],J0=W[7],c=W[11],r=W[15];return $[0]=K*P+H*T+Y*h+U*b,$[4]=K*A+H*g+Y*f+U*J0,$[8]=K*q+H*j+Y*s+U*c,$[12]=K*k+H*l+Y*t+U*r,$[1]=X*P+G*T+E*h+N*b,$[5]=X*A+G*g+E*f+N*J0,$[9]=X*q+G*j+E*s+N*c,$[13]=X*k+G*l+E*t+N*r,$[2]=D*P+L*T+B*h+F*b,$[6]=D*A+L*g+B*f+F*J0,$[10]=D*q+L*j+B*s+F*c,$[14]=D*k+L*l+B*t+F*r,$[3]=O*P+z*T+C*h+I*b,$[7]=O*A+z*g+C*f+I*J0,$[11]=O*q+z*j+C*s+I*c,$[15]=O*k+z*l+C*t+I*r,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],W=J[8],$=J[12],K=J[1],H=J[5],Y=J[9],U=J[13],X=J[2],G=J[6],E=J[10],N=J[14],D=J[3],L=J[7],B=J[11],F=J[15],O=Y*N-U*E,z=H*N-U*G,C=H*E-Y*G,I=K*N-U*X,P=K*E-Y*X,A=K*G-H*X;return Q*(L*O-B*z+F*C)-Z*(D*O-B*I+F*P)+W*(D*z-L*I+F*A)-$*(D*C-L*P+B*A)}determinantAffine(){let J=this.elements,Q=J[0],Z=J[4],W=J[8],$=J[1],K=J[5],H=J[9],Y=J[2],U=J[6],X=J[10];return Q*(K*X-H*U)-Z*($*X-H*Y)+W*($*U-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],$=J[3],K=J[4],H=J[5],Y=J[6],U=J[7],X=J[8],G=J[9],E=J[10],N=J[11],D=J[12],L=J[13],B=J[14],F=J[15],O=Q*H-Z*K,z=Q*Y-W*K,C=Q*U-$*K,I=Z*Y-W*H,P=Z*U-$*H,A=W*U-$*Y,q=X*L-G*D,k=X*B-E*D,T=X*F-N*D,g=G*B-E*L,j=G*F-N*L,l=E*F-N*B,h=O*l-z*j+C*g+I*T-P*k+A*q;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/h;return J[0]=(H*l-Y*j+U*g)*f,J[1]=(W*j-Z*l-$*g)*f,J[2]=(L*A-B*P+F*I)*f,J[3]=(E*P-G*A-N*I)*f,J[4]=(Y*T-K*l-U*k)*f,J[5]=(Q*l-W*T+$*k)*f,J[6]=(B*C-D*A-F*z)*f,J[7]=(X*A-E*C+N*z)*f,J[8]=(K*j-H*T+U*q)*f,J[9]=(Z*T-Q*j-$*q)*f,J[10]=(D*P-L*C+F*O)*f,J[11]=(G*C-X*P-N*O)*f,J[12]=(H*k-K*g-Y*q)*f,J[13]=(Q*g-Z*k+W*q)*f,J[14]=(L*z-D*I-B*O)*f,J[15]=(X*I-G*z+E*O)*f,this}scale(J){let Q=this.elements,Z=J.x,W=J.y,$=J.z;return Q[0]*=Z,Q[4]*=W,Q[8]*=$,Q[1]*=Z,Q[5]*=W,Q[9]*=$,Q[2]*=Z,Q[6]*=W,Q[10]*=$,Q[3]*=Z,Q[7]*=W,Q[11]*=$,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,W))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),$=1-Z,K=J.x,H=J.y,Y=J.z,U=$*K,X=$*H;return this.set(U*K+Z,U*H-W*Y,U*Y+W*H,0,U*H+W*Y,X*H+Z,X*Y-W*K,0,U*Y-W*H,X*Y+W*K,$*Y*Y+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,W,$,K){return this.set(1,Z,$,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,Z){let W=this.elements,$=Q._x,K=Q._y,H=Q._z,Y=Q._w,U=$+$,X=K+K,G=H+H,E=$*U,N=$*X,D=$*G,L=K*X,B=K*G,F=H*G,O=Y*U,z=Y*X,C=Y*G,I=Z.x,P=Z.y,A=Z.z;return W[0]=(1-(L+F))*I,W[1]=(N+C)*I,W[2]=(D-z)*I,W[3]=0,W[4]=(N-C)*P,W[5]=(1-(E+F))*P,W[6]=(B+O)*P,W[7]=0,W[8]=(D+z)*A,W[9]=(B-O)*A,W[10]=(1-(E+L))*A,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,Z){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let $=this.determinantAffine();if($===0)return Z.set(1,1,1),Q.identity(),this;let K=B8.set(W[0],W[1],W[2]).length(),H=B8.set(W[4],W[5],W[6]).length(),Y=B8.set(W[8],W[9],W[10]).length();if($<0)K=-K;tJ.copy(this);let U=1/K,X=1/H,G=1/Y;return tJ.elements[0]*=U,tJ.elements[1]*=U,tJ.elements[2]*=U,tJ.elements[4]*=X,tJ.elements[5]*=X,tJ.elements[6]*=X,tJ.elements[8]*=G,tJ.elements[9]*=G,tJ.elements[10]*=G,Q.setFromRotationMatrix(tJ),Z.x=K,Z.y=H,Z.z=Y,this}makePerspective(J,Q,Z,W,$,K,H=2000,Y=!1){let U=this.elements,X=2*$/(Q-J),G=2*$/(Z-W),E=(Q+J)/(Q-J),N=(Z+W)/(Z-W),D,L;if(Y)D=$/(K-$),L=K*$/(K-$);else if(H===2000)D=-(K+$)/(K-$),L=-2*K*$/(K-$);else if(H===2001)D=-K/(K-$),L=-K*$/(K-$);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return U[0]=X,U[4]=0,U[8]=E,U[12]=0,U[1]=0,U[5]=G,U[9]=N,U[13]=0,U[2]=0,U[6]=0,U[10]=D,U[14]=L,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,Z,W,$,K,H=2000,Y=!1){let U=this.elements,X=2/(Q-J),G=2/(Z-W),E=-(Q+J)/(Q-J),N=-(Z+W)/(Z-W),D,L;if(Y)D=1/(K-$),L=K/(K-$);else if(H===2000)D=-2/(K-$),L=-(K+$)/(K-$);else if(H===2001)D=-1/(K-$),L=-$/(K-$);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return U[0]=X,U[4]=0,U[8]=0,U[12]=E,U[1]=0,U[5]=G,U[9]=0,U[13]=N,U[2]=0,U[6]=0,U[10]=D,U[14]=L,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<16;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var B8=new p,tJ=new $J,$H=new p(0,0,0),KH=new p(1,1,1),x9=new p,T7=new p,fJ=new p,LW=new $J,kW=new S9;class d9{constructor(J=0,Q=0,Z=0,W=d9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,W=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let W=J.elements,$=W[0],K=W[4],H=W[8],Y=W[1],U=W[5],X=W[9],G=W[2],E=W[6],N=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(p0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-X,N),this._z=Math.atan2(-K,$);else this._x=Math.atan2(E,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-p0(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(H,N),this._z=Math.atan2(Y,U);else this._y=Math.atan2(-G,$),this._z=0;break;case"ZXY":if(this._x=Math.asin(p0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,N),this._z=Math.atan2(-K,U);else this._y=0,this._z=Math.atan2(Y,$);break;case"ZYX":if(this._y=Math.asin(-p0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,N),this._z=Math.atan2(Y,$);else this._x=0,this._z=Math.atan2(-K,U);break;case"YZX":if(this._z=Math.asin(p0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-X,U),this._y=Math.atan2(-G,$);else this._x=0,this._y=Math.atan2(H,N);break;case"XZY":if(this._z=Math.asin(-p0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(E,U),this._y=Math.atan2(H,$);else this._x=Math.atan2(-X,N),this._y=0;break;default:w0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return LW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(LW,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return kW.setFromEuler(this),this.setFromQuaternion(kW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}d9.DEFAULT_ORDER="XYZ";class E6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var HH=0,VW=new p,z8=new S9,k9=new $J,S7=new p,e8=new p,YH=new p,UH=new S9,BW=new p(1,0,0),zW=new p(0,1,0),IW=new p(0,0,1),AW={type:"added"},XH={type:"removed"},I8={type:"childadded",child:null},c6={type:"childremoved",child:null},n6=!0,s6=!0;class D9 extends T9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:HH++}),this.uuid=N7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=D9.DEFAULT_UP.clone();let J=new p,Q=new d9,Z=new S9,W=new p(1,1,1);function $(){Z.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange($),Z._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new $J},normalMatrix:{value:new j0}}),this.matrix=new $J,this.matrixWorld=new $J,this.matrixAutoUpdate=n6,this.matrixWorldAutoUpdate=s6,this.matrixWorldNeedsUpdate=!1,this.layers=new E6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return z8.setFromAxisAngle(J,Q),this.quaternion.multiply(z8),this}rotateOnWorldAxis(J,Q){return z8.setFromAxisAngle(J,Q),this.quaternion.premultiply(z8),this}rotateX(J){return this.rotateOnAxis(BW,J)}rotateY(J){return this.rotateOnAxis(zW,J)}rotateZ(J){return this.rotateOnAxis(IW,J)}translateOnAxis(J,Q){return VW.copy(J).applyQuaternion(this.quaternion),this.position.add(VW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(BW,J)}translateY(J){return this.translateOnAxis(zW,J)}translateZ(J){return this.translateOnAxis(IW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(k9.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)S7.copy(J);else S7.set(J,Q,Z);let W=this.parent;if(this.updateWorldMatrix(!0,!1),e8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)k9.lookAt(e8,S7,this.up);else k9.lookAt(S7,e8,this.up);if(this.quaternion.setFromRotationMatrix(k9),W)k9.extractRotation(W.matrixWorld),z8.setFromRotationMatrix(k9),this.quaternion.premultiply(z8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return C0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(AW),I8.child=J,this.dispatchEvent(I8),I8.child=null;else C0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(XH),c6.child=J,this.dispatchEvent(c6),c6.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),k9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),k9.multiply(J.parent.matrixWorld);return J.applyMatrix4(k9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(AW),I8.child=J,this.dispatchEvent(I8),I8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,W=this.children.length;Z<W;Z++){let K=this.children[Z].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let W=this.children;for(let $=0,K=W.length;$<K;$++)W[$].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(e8,J,YH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(e8,UH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:Z,z:W}=J,$=this.matrix.elements;$[12]+=Q-$[0]*Q-$[4]*Z-$[8]*W,$[13]+=Z-$[1]*Q-$[5]*Z-$[9]*W,$[14]+=W-$[2]*Q-$[6]*Z-$[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q,Z=!1){let W=this.parent;if(J===!0&&W!==null){if(W.updateWorldMatrix(!0,!1)===!0)Z=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if(Q===!0){let $=this.children;for(let K=0,H=$.length;K<H;K++)$[K].updateWorldMatrix(!1,!0,Z)}return Z}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,W.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)W.count=this.count;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)W.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function $(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=$(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let U=0,X=Y.length;U<X;U++){let G=Y[U];$(J.shapes,G)}else $(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)$(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,U=this.material.length;Y<U;Y++)H.push($(J.materials,this.material[Y]));W.material=H}else W.material=$(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];W.animations.push($(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),U=K(J.textures),X=K(J.images),G=K(J.shapes),E=K(J.skeletons),N=K(J.animations),D=K(J.nodes);if(H.length>0)Z.geometries=H;if(Y.length>0)Z.materials=Y;if(U.length>0)Z.textures=U;if(X.length>0)Z.images=X;if(G.length>0)Z.shapes=G;if(E.length>0)Z.skeletons=E;if(N.length>0)Z.animations=N;if(D.length>0)Z.nodes=D}return Z.object=W,Z;function K(H){let Y=[];for(let U in H){let X=H[U];delete X.metadata,Y.push(X)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let W=J.children[Z];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return N9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),n6}static set DEFAULT_MATRIX_AUTO_UPDATE(J){N9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),n6=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return N9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),s6}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){N9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),s6=J}}D9.DEFAULT_UP=new p(0,1,0);class l9 extends D9{constructor(){super();this.isGroup=!0,this.type="Group"}}var GH={type:"move"};class q7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new l9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new l9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new p,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new p;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new l9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new p,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new p,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let W=null,$=null,K=null,H=this._targetRay,Y=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){K=!0;for(let L of J.hand.values()){let B=Q.getJointPose(L,Z),F=this._getHandJoint(U,L);if(B!==null)F.matrix.fromArray(B.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=B.radius;F.visible=B!==null}let X=U.joints["index-finger-tip"],G=U.joints["thumb-tip"],E=X.position.distanceTo(G.position),N=0.02,D=0.005;if(U.inputState.pinching&&E>N+D)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&E<=N-D)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if($=Q.getPose(J.gripSpace,Z),$!==null){if(Y.matrix.fromArray($.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,$.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy($.linearVelocity);else Y.hasLinearVelocity=!1;if($.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy($.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,Z),W===null&&$!==null)W=$;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(GH)}}}if(H!==null)H.visible=W!==null;if(Y!==null)Y.visible=$!==null;if(U!==null)U.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new l9;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var m$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},eJ={h:0,s:0,l:0},J8={h:0,s:0,l:0};function i6(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class u0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,l0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,W=l0.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,l0.colorSpaceToWorking(this,W),this}setHSL(J,Q,Z,W=l0.workingColorSpace){if(J=tK(J,1),Q=p0(Q,0,1),Z=p0(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let $=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,K=2*Z-$;this.r=i6(K,$,J+0.3333333333333333),this.g=i6(K,$,J),this.b=i6(K,$,J-0.3333333333333333)}return l0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function Z($){if($===void 0)return;if(parseFloat($)<1)w0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let $,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,Q);if($=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z($[4]),this.setRGB(Math.min(100,parseFloat($[1]))/100,Math.min(100,parseFloat($[2]))/100,Math.min(100,parseFloat($[3]))/100,Q);break;case"hsl":case"hsla":if($=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,Q);break;default:w0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let $=W[1],K=$.length;if(K===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt($,16),Q);else w0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=m$[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else w0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=_9(J.r),this.g=_9(J.g),this.b=_9(J.b),this}copyLinearToSRGB(J){return this.r=v8(J.r),this.g=v8(J.g),this.b=v8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return l0.workingToColorSpace(_J.copy(this),J),Math.round(p0(_J.r*255,0,255))*65536+Math.round(p0(_J.g*255,0,255))*256+Math.round(p0(_J.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=l0.workingColorSpace){l0.workingToColorSpace(_J.copy(this),Q);let{r:Z,g:W,b:$}=_J,K=Math.max(Z,W,$),H=Math.min(Z,W,$),Y,U,X=(H+K)/2;if(H===K)Y=0,U=0;else{let G=K-H;switch(U=X<=0.5?G/(K+H):G/(2-K-H),K){case Z:Y=(W-$)/G+(W<$?6:0);break;case W:Y=($-Z)/G+2;break;case $:Y=(Z-W)/G+4;break}Y/=6}return J.h=Y,J.s=U,J.l=X,J}getRGB(J,Q=l0.workingColorSpace){return l0.workingToColorSpace(_J.copy(this),Q),J.r=_J.r,J.g=_J.g,J.b=_J.b,J}getStyle(J="srgb"){l0.workingToColorSpace(_J.copy(this),J);let{r:Q,g:Z,b:W}=_J;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(W*255)})`}offsetHSL(J,Q,Z){return this.getHSL(eJ),this.setHSL(eJ.h+J,eJ.s+Q,eJ.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){if(this.getHSL(eJ),J.getHSL(J8),eJ.s===0)eJ.h=J8.h;if(J8.s===0)J8.h=eJ.h;let Z=p6(eJ.h,J8.h,Q),W=p6(eJ.s,J8.s,Q),$=p6(eJ.l,J8.l,Q);return this.setHSL(Z,W,$),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,W=this.b,$=J.elements;return this.r=$[0]*Q+$[3]*Z+$[6]*W,this.g=$[1]*Q+$[4]*Z+$[7]*W,this.b=$[2]*Q+$[5]*Z+$[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var _J=new u0;u0.NAMES=m$;class F7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new u0(J),this.density=Q}clone(){return new F7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class q6 extends D9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new d9,this.environmentIntensity=1,this.environmentRotation=new d9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var J9=new p,V9=new p,o6=new p,B9=new p,A8=new p,_8=new p,_W=new p,a6=new p,r6=new p,t6=new p,e6=new WJ,JQ=new WJ,QQ=new WJ;class A9{constructor(J=new p,Q=new p,Z=new p){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,W){W.subVectors(Z,Q),J9.subVectors(J,Q),W.cross(J9);let $=W.lengthSq();if($>0)return W.multiplyScalar(1/Math.sqrt($));return W.set(0,0,0)}static getBarycoord(J,Q,Z,W,$){J9.subVectors(W,Q),V9.subVectors(Z,Q),o6.subVectors(J,Q);let K=J9.dot(J9),H=J9.dot(V9),Y=J9.dot(o6),U=V9.dot(V9),X=V9.dot(o6),G=K*U-H*H;if(G===0)return $.set(0,0,0),null;let E=1/G,N=(U*Y-H*X)*E,D=(K*X-H*Y)*E;return $.set(1-N-D,D,N)}static containsPoint(J,Q,Z,W){if(this.getBarycoord(J,Q,Z,W,B9)===null)return!1;return B9.x>=0&&B9.y>=0&&B9.x+B9.y<=1}static getInterpolation(J,Q,Z,W,$,K,H,Y){if(this.getBarycoord(J,Q,Z,W,B9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector($,B9.x),Y.addScaledVector(K,B9.y),Y.addScaledVector(H,B9.z),Y}static getInterpolatedAttribute(J,Q,Z,W,$,K){return e6.setScalar(0),JQ.setScalar(0),QQ.setScalar(0),e6.fromBufferAttribute(J,Q),JQ.fromBufferAttribute(J,Z),QQ.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(e6,$.x),K.addScaledVector(JQ,$.y),K.addScaledVector(QQ,$.z),K}static isFrontFacing(J,Q,Z,W){return J9.subVectors(Z,Q),V9.subVectors(J,Q),J9.cross(V9).dot(W)<0}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,W){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,Z,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return J9.subVectors(this.c,this.b),V9.subVectors(this.a,this.b),J9.cross(V9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return A9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return A9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,W,$){return A9.getInterpolation(J,this.a,this.b,this.c,Q,Z,W,$)}containsPoint(J){return A9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return A9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,W=this.b,$=this.c,K,H;A8.subVectors(W,Z),_8.subVectors($,Z),a6.subVectors(J,Z);let Y=A8.dot(a6),U=_8.dot(a6);if(Y<=0&&U<=0)return Q.copy(Z);r6.subVectors(J,W);let X=A8.dot(r6),G=_8.dot(r6);if(X>=0&&G<=X)return Q.copy(W);let E=Y*G-X*U;if(E<=0&&Y>=0&&X<=0&&Y-X>0)return K=Y/(Y-X),Q.copy(Z).addScaledVector(A8,K);t6.subVectors(J,$);let N=A8.dot(t6),D=_8.dot(t6);if(D>=0&&N<=D)return Q.copy($);let L=N*U-Y*D;if(L<=0&&U>=0&&D<=0)return H=U/(U-D),Q.copy(Z).addScaledVector(_8,H);let B=X*D-N*G;if(B<=0&&G-X>=0&&N-D>=0)return _W.subVectors($,W),H=(G-X)/(G-X+(N-D)),Q.copy(W).addScaledVector(_W,H);let F=1/(B+L+E);return K=L*F,H=E*F,Q.copy(Z).addScaledVector(A8,K).addScaledVector(_8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class N8{constructor(J=new p(1/0,1/0,1/0),Q=new p(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(Q9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(Q9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=Q9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let $=Z.getAttribute("position");if(Q===!0&&$!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=$.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,Q9);else Q9.fromBufferAttribute($,K);Q9.applyMatrix4(J.matrixWorld),this.expandByPoint(Q9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();j7.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();j7.copy(Z.boundingBox)}j7.applyMatrix4(J.matrixWorld),this.union(j7)}}let W=J.children;for(let $=0,K=W.length;$<K;$++)this.expandByObject(W[$],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,Q9),Q9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(J7),y7.subVectors(this.max,J7),P8.subVectors(J.a,J7),C8.subVectors(J.b,J7),w8.subVectors(J.c,J7),!ZQ(NH,P8,C8,w8,y7))return!1;g9.subVectors(C8,P8),p9.subVectors(w8,C8),Q8.subVectors(P8,w8);let Q=[0,-g9.z,g9.y,0,-p9.z,p9.y,0,-Q8.z,Q8.y,g9.z,0,-g9.x,p9.z,0,-p9.x,Q8.z,0,-Q8.x,-g9.y,g9.x,0,-p9.y,p9.x,0,-Q8.y,Q8.x,0];if(!ZQ(Q,P8,C8,w8,y7))return!1;return v7.crossVectors(g9,p9),Q=[v7.x,v7.y,v7.z],ZQ(Q,P8,C8,w8,y7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,Q9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(Q9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return z9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),z9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),z9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),z9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),z9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),z9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),z9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),z9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(z9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var z9=[new p,new p,new p,new p,new p,new p,new p,new p],Q9=new p,j7=new N8,P8=new p,C8=new p,w8=new p,g9=new p,p9=new p,Q8=new p,J7=new p,y7=new p,v7=new p,Z8=new p,NH=[1,0,0,0,1,0,0,0,1];function ZQ(J,Q,Z,W,$){for(let K=0,H=J.length-3;K<=H;K+=3){Z8.fromArray(J,K);let Y=$.x*Math.abs(Z8.x)+$.y*Math.abs(Z8.y)+$.z*Math.abs(Z8.z),U=Q.dot(Z8),X=Z.dot(Z8),G=W.dot(Z8);if(Math.max(-Math.max(U,X,G),Math.min(U,X,G))>Y)return!1}return!0}var NJ=new p,f7=new d0,EH=0;class P9 extends T9{constructor(J,Q,Z=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:EH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?FZ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let W=0,$=this.itemSize;W<$;W++)this.array[J+W]=Q.array[Z+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)f7.fromBufferAttribute(this,Q),f7.applyMatrix3(J),this.setXY(Q,f7.x,f7.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)NJ.fromBufferAttribute(this,Q),NJ.applyMatrix3(J),this.setXYZ(Q,NJ.x,NJ.y,NJ.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)NJ.fromBufferAttribute(this,Q),NJ.applyMatrix4(J),this.setXYZ(Q,NJ.x,NJ.y,NJ.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)NJ.fromBufferAttribute(this,Q),NJ.applyNormalMatrix(J),this.setXYZ(Q,NJ.x,NJ.y,NJ.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)NJ.fromBufferAttribute(this,Q),NJ.transformDirection(J),this.setXYZ(Q,NJ.x,NJ.y,NJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this}setXYZW(J,Q,Z,W,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),W=this._normalize(W),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this.array[J+3]=$,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):eK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):JH(J,this.array)}}class F6 extends P9{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class D6 extends P9{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class kJ extends P9{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var qH=new N8,Q7=new p,WQ=new p;class D7{constructor(J=new p,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else qH.setFromPoints(J).getCenter(Z);let W=0;for(let $=0,K=J.length;$<K;$++)W=Math.max(W,Z.distanceToSquared(J[$]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;Q7.subVectors(J,this.center);let Q=Q7.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),W=(Z-this.radius)*0.5;this.center.addScaledVector(Q7,W/Z),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else WQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(Q7.copy(J.center).add(WQ)),this.expandByPoint(Q7.copy(J.center).sub(WQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var FH=0,lJ=new $J,$Q=new D9,T8=new p,hJ=new N8,Z7=new N8,U9=new p,h7=new p,b7=new p;class W9 extends T9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FH++}),this.uuid=N7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((oK(J))?D6:F6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let $=new j0().getNormalMatrix(J);Z.applyNormalMatrix($),Z.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return lJ.makeRotationFromQuaternion(J),this.applyMatrix4(lJ),this}rotateX(J){return lJ.makeRotationX(J),this.applyMatrix4(lJ),this}rotateY(J){return lJ.makeRotationY(J),this.applyMatrix4(lJ),this}rotateZ(J){return lJ.makeRotationZ(J),this.applyMatrix4(lJ),this}translate(J,Q,Z){return lJ.makeTranslation(J,Q,Z),this.applyMatrix4(lJ),this}scale(J,Q,Z){return lJ.makeScale(J,Q,Z),this.applyMatrix4(lJ),this}lookAt(J){return $Q.lookAt(J),$Q.updateMatrix(),this.applyMatrix4($Q.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(T8).negate(),this.translate(T8.x,T8.y,T8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let W=0,$=J.length;W<$;W++){let K=J[W];Z.push(K.x,K.y,K.z||0)}this.setAttribute("position",new kJ(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let W=0;W<Z;W++){let $=J[W];Q.setXYZ(W,$.x,$.y,$.z||0)}if(J.length>Q.count)w0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new N8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){C0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new p(-1/0,-1/0,-1/0),new p(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let $=Q[Z];if(hJ.setFromBufferAttribute($),this.morphTargetsRelative)h7.addVectors(this.boundingBox.min,hJ.min),b7.addVectors(this.boundingBox.max,hJ.max),this.boundingBox.expandByPoint(h7),this.boundingBox.expandByPoint(b7);else this.boundingBox.expandByPoint(hJ.min),this.boundingBox.expandByPoint(hJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))C0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new D7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){C0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new p,1/0);return}if(J){let Z=this.boundingSphere.center;if(hJ.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let H=Q[$];if(Z7.setFromBufferAttribute(H),this.morphTargetsRelative)h7.addVectors(hJ.min,Z7.min),b7.addVectors(hJ.max,Z7.max),hJ.expandByPoint(h7),hJ.expandByPoint(b7);else hJ.expandByPoint(Z7.min),hJ.expandByPoint(Z7.max)}hJ.getCenter(Z);let W=0;for(let $=0,K=J.count;$<K;$++)U9.fromBufferAttribute(J,$),W=Math.max(W,Z.distanceToSquared(U9));if(Q)for(let $=0,K=Q.length;$<K;$++){let H=Q[$],Y=this.morphTargetsRelative;for(let U=0,X=H.count;U<X;U++){if(U9.fromBufferAttribute(H,U),Y)T8.fromBufferAttribute(J,U),U9.add(T8);W=Math.max(W,Z.distanceToSquared(U9))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))C0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){C0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:W,uv:$}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==Z.count)K=new P9(new Float32Array(4*Z.count),4),this.setAttribute("tangent",K);let H=[],Y=[],U=new Uint8Array(Z.count);for(let k=0;k<Z.count;k++)H[k]=new p,Y[k]=new p;let X=new p,G=new p,E=new p,N=new d0,D=new d0,L=new d0,B=new p,F=new p;function O(k,T,g){U[k]=U[T]=U[g]=1,X.fromBufferAttribute(Z,k),G.fromBufferAttribute(Z,T),E.fromBufferAttribute(Z,g),N.fromBufferAttribute($,k),D.fromBufferAttribute($,T),L.fromBufferAttribute($,g),G.sub(X),E.sub(X),D.sub(N),L.sub(N);let j=1/(D.x*L.y-L.x*D.y);if(!isFinite(j))return;B.copy(G).multiplyScalar(L.y).addScaledVector(E,-D.y).multiplyScalar(j),F.copy(E).multiplyScalar(D.x).addScaledVector(G,-L.x).multiplyScalar(j),H[k].add(B),H[T].add(B),H[g].add(B),Y[k].add(F),Y[T].add(F),Y[g].add(F)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let k=0,T=z.length;k<T;++k){let g=z[k],j=g.start,l=g.count;for(let h=j,f=Math.min(J.count,j+l);h<f;h+=3)O(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let C=new p,I=new p,P=new p,A=new p;function q(k){P.fromBufferAttribute(W,k),A.copy(P);let T=H[k];if(C.copy(T),C.sub(P.multiplyScalar(P.dot(T))).normalize(),C.lengthSq()===0){if(Math.abs(A.x)<0.9)C.set(1,0,0);else C.set(0,1,0);C.crossVectors(A,C).normalize()}I.crossVectors(A,T);let j=I.dot(Y[k])<0?-1:1;K.setXYZW(k,C.x,C.y,C.z,j)}for(let k=0,T=Z.count;k<T;++k)if(U[k])q(k);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==Q.count)Z=new P9(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let E=0,N=Z.count;E<N;E++)Z.setXYZ(E,0,0,0);let W=new p,$=new p,K=new p,H=new p,Y=new p,U=new p,X=new p,G=new p;if(J)for(let E=0,N=J.count;E<N;E+=3){let D=J.getX(E+0),L=J.getX(E+1),B=J.getX(E+2);W.fromBufferAttribute(Q,D),$.fromBufferAttribute(Q,L),K.fromBufferAttribute(Q,B),X.subVectors(K,$),G.subVectors(W,$),X.cross(G),H.fromBufferAttribute(Z,D),Y.fromBufferAttribute(Z,L),U.fromBufferAttribute(Z,B),H.add(X),Y.add(X),U.add(X),Z.setXYZ(D,H.x,H.y,H.z),Z.setXYZ(L,Y.x,Y.y,Y.z),Z.setXYZ(B,U.x,U.y,U.z)}else for(let E=0,N=Q.count;E<N;E+=3)W.fromBufferAttribute(Q,E+0),$.fromBufferAttribute(Q,E+1),K.fromBufferAttribute(Q,E+2),X.subVectors(K,$),G.subVectors(W,$),X.cross(G),Z.setXYZ(E+0,X.x,X.y,X.z),Z.setXYZ(E+1,X.x,X.y,X.z),Z.setXYZ(E+2,X.x,X.y,X.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)U9.fromBufferAttribute(J,Q),U9.normalize(),J.setXYZ(Q,U9.x,U9.y,U9.z)}toNonIndexed(){function J(H,Y){let{array:U,itemSize:X,normalized:G}=H,E=new U.constructor(Y.length*X),N=0,D=0;for(let L=0,B=Y.length;L<B;L++){if(H.isInterleavedBufferAttribute)N=Y[L]*H.data.stride+H.offset;else N=Y[L]*X;for(let F=0;F<X;F++)E[D++]=U[N++]}return new P9(E,X,G)}if(this.index===null)return w0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new W9,Z=this.index.array,W=this.attributes;for(let H in W){let Y=W[H],U=J(Y,Z);Q.setAttribute(H,U)}let $=this.morphAttributes;for(let H in $){let Y=[],U=$[H];for(let X=0,G=U.length;X<G;X++){let E=U[X],N=J(E,Z);Y.push(N)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let U=K[H];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let U in Y)if(Y[U]!==void 0)J[U]=Y[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let Y in Z){let U=Z[Y];J.data.attributes[Y]=U.toJSON(J.data)}let W={},$=!1;for(let Y in this.morphAttributes){let U=this.morphAttributes[Y],X=[];for(let G=0,E=U.length;G<E;G++){let N=U[G];X.push(N.toJSON(J.data))}if(X.length>0)W[Y]=X,$=!0}if($)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let W=J.attributes;for(let U in W){let X=W[U];this.setAttribute(U,X.clone(Q))}let $=J.morphAttributes;for(let U in $){let X=[],G=$[U];for(let E=0,N=G.length;E<N;E++)X.push(G[E].clone(Q));this.morphAttributes[U]=X}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let U=0,X=K.length;U<X;U++){let G=K[U];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var KQ=new p,DH=new p,OH=new j0;class G9{constructor(J=new p(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,W){return this.normal.set(J,Q,Z),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let W=KQ.subVectors(Z,Q).cross(DH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,Z=!0){let W=J.delta(KQ),$=this.normal.dot(W);if($===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/$;if(Z===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||OH.getNormalMatrix(J),W=this.coplanarPoint(KQ).applyMatrix4(J),$=this.normal.applyMatrix3(Z).normalize();return this.constant=-W.dot($),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var RH=0;class m8 extends T9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:RH++}),this.uuid=N7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new u0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){w0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){w0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set(Z);else if(W&&W.isVector2&&(Z&&Z.isVector2)||W&&W.isEuler&&(Z&&Z.isEuler)||W&&W.isVector3&&(Z&&Z.isVector3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map(($)=>$.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function W($){let K=[];for(let H in $){let Y=$[H];delete Y.metadata,K.push(Y)}return K}if(Q){let $=W(J.textures),K=W(J.images);if($.length>0)Z.textures=$;if(K.length>0)Z.images=K}return Z}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new u0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((Z)=>new G9().fromJSON(Z));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let Z=J.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new d0().fromArray(Z)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new d0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let W=Q.length;Z=Array(W);for(let $=0;$!==W;++$)Z[$]=Q[$].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var I9=new p,HQ=new p,x7=new p,g7=new p;class MZ{constructor(J=new p,Q=new p(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,I9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=I9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return I9.copy(this.origin).addScaledVector(this.direction,Q),I9.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,W){HQ.copy(J).add(Q).multiplyScalar(0.5),x7.copy(Q).sub(J).normalize(),g7.copy(this.origin).sub(HQ);let $=J.distanceTo(Q)*0.5,K=-this.direction.dot(x7),H=g7.dot(this.direction),Y=-g7.dot(x7),U=g7.lengthSq(),X=Math.abs(1-K*K),G,E,N,D;if(X>0)if(G=K*Y-H,E=K*H-Y,D=$*X,G>=0)if(E>=-D)if(E<=D){let L=1/X;G*=L,E*=L,N=G*(G+K*E+2*H)+E*(K*G+E+2*Y)+U}else E=$,G=Math.max(0,-(K*E+H)),N=-G*G+E*(E+2*Y)+U;else E=-$,G=Math.max(0,-(K*E+H)),N=-G*G+E*(E+2*Y)+U;else if(E<=-D)G=Math.max(0,-(-K*$+H)),E=G>0?-$:Math.min(Math.max(-$,-Y),$),N=-G*G+E*(E+2*Y)+U;else if(E<=D)G=0,E=Math.min(Math.max(-$,-Y),$),N=E*(E+2*Y)+U;else G=Math.max(0,-(K*$+H)),E=G>0?$:Math.min(Math.max(-$,-Y),$),N=-G*G+E*(E+2*Y)+U;else E=K>0?-$:$,G=Math.max(0,-(K*E+H)),N=-G*G+E*(E+2*Y)+U;if(Z)Z.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(HQ).addScaledVector(x7,E);return N}intersectSphere(J,Q){if(J.radius<0)return null;I9.subVectors(J.center,this.origin);let Z=I9.dot(this.direction),W=I9.dot(I9)-Z*Z,$=J.radius*J.radius;if(W>$)return null;let K=Math.sqrt($-W),H=Z-K,Y=Z+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,W,$,K,H,Y,U=1/this.direction.x,X=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(U>=0)Z=(J.min.x-E.x)*U,W=(J.max.x-E.x)*U;else Z=(J.max.x-E.x)*U,W=(J.min.x-E.x)*U;if(X>=0)$=(J.min.y-E.y)*X,K=(J.max.y-E.y)*X;else $=(J.max.y-E.y)*X,K=(J.min.y-E.y)*X;if(Z>K||$>W)return null;if($>Z||isNaN(Z))Z=$;if(K<W||isNaN(W))W=K;if(G>=0)H=(J.min.z-E.z)*G,Y=(J.max.z-E.z)*G;else H=(J.max.z-E.z)*G,Y=(J.min.z-E.z)*G;if(Z>Y||H>W)return null;if(H>Z||Z!==Z)Z=H;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at(Z>=0?Z:W,Q)}intersectsBox(J){return this.intersectBox(J,I9)!==null}intersectTriangle(J,Q,Z,W,$){let K=this.origin,H=this.direction,Y=H.x,U=H.y,X=H.z,G=J.x-K.x,E=J.y-K.y,N=J.z-K.z,D=Q.x-K.x,L=Q.y-K.y,B=Q.z-K.z,F=Z.x-K.x,O=Z.y-K.y,z=Z.z-K.z,C=Math.abs(Y),I=Math.abs(U),P=Math.abs(X),A,q,k,T,g,j,l,h,f,s,t,b;if(C>=I&&C>=P)if(k=Y,j=G,f=D,b=F,Y>=0)A=U,q=X,T=E,g=N,l=L,h=B,s=O,t=z;else A=X,q=U,T=N,g=E,l=B,h=L,s=z,t=O;else if(I>=P)if(k=U,j=E,f=L,b=O,U>=0)A=X,q=Y,T=N,g=G,l=B,h=D,s=z,t=F;else A=Y,q=X,T=G,g=N,l=D,h=B,s=F,t=z;else if(k=X,j=N,f=B,b=z,X>=0)A=Y,q=U,T=G,g=E,l=D,h=L,s=F,t=O;else A=U,q=Y,T=E,g=G,l=L,h=D,s=O,t=F;if(k===0)return null;let J0=A/k,c=q/k,r=1/k,V0=T-J0*j,O0=g-c*j,o=l-J0*f,Q0=h-c*f,L0=s-J0*b,_0=t-c*b,P0=L0*Q0-_0*o,k0=V0*_0-O0*L0,i0=o*O0-Q0*V0;if(W){if(P0<0||k0<0||i0<0)return null}else if((P0<0||k0<0||i0<0)&&(P0>0||k0>0||i0>0))return null;let x0=P0+k0+i0;if(x0===0)return null;let v0=r*(P0*j+k0*f+i0*b);if(x0>0?v0<0:v0>0)return null;return this.at(v0/x0,$)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class j9 extends m8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new u0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new d9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var PW=new $J,W8=new MZ,p7=new D7,CW=new p,m7=new p,l7=new p,d7=new p,wW=new p,TW=new p,SW=new p,u7=new d0,c7=new d0,n7=new d0,YQ=new WJ,s7=new WJ,jW=new p,i7=new p;class CJ extends D9{constructor(J=new W9,Q=new j9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let W=Q[Z[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,K=W.length;$<K;$++){let H=W[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=$}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,Z){let W=this.geometry,$=W.attributes[J],K=W.morphAttributes[J],H=W.morphTargetsRelative;Z.fromBufferAttribute($,Q);let Y=this.morphTargetInfluences;if(K&&Y){s7.setScalar(0);for(let U=0,X=K.length;U<X;U++){let G=Y[U];if(G===0)continue;if(YQ.fromBufferAttribute(K[U],Q),H)s7.addScaledVector(YQ,G);else s7.addScaledVector(YQ.sub(Z),G)}Z.add(s7)}return Z}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,W=this.material,$=this.matrixWorld;if(W===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(p7.copy(Z.boundingSphere),p7.applyMatrix4($),W8.copy(J.ray).recast(J.near),p7.containsPoint(W8.origin)===!1){if(W8.intersectSphere(p7,CW)===null)return;if(W8.origin.distanceToSquared(CW)>(J.far-J.near)**2)return}if(PW.copy($).invert(),W8.copy(J.ray).applyMatrix4(PW),Z.boundingBox!==null){if(W8.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,W8)}_computeIntersections(J,Q,Z){let W,$=this.geometry,K=this.material,H=$.index,Y=$.attributes.position,U=$.attributes.uv,X=$.attributes.uv1,G=$.attributes.normal,E=$.groups,N=$.drawRange;if(H!==null)if(Array.isArray(K))for(let D=0,L=E.length;D<L;D++){let B=E[D],F=K[B.materialIndex],O=Math.max(B.start,N.start),z=Math.min(H.count,Math.min(B.start+B.count,N.start+N.count));for(let C=O,I=z;C<I;C+=3){let P=H.getX(C),A=H.getX(C+1),q=H.getX(C+2);if(W=o7(this,F,J,Z,U,X,G,P,A,q),W)W.faceIndex=Math.floor(C/3),W.face.materialIndex=B.materialIndex,Q.push(W)}}else{let D=Math.max(0,N.start),L=Math.min(H.count,N.start+N.count);for(let B=D,F=L;B<F;B+=3){let O=H.getX(B),z=H.getX(B+1),C=H.getX(B+2);if(W=o7(this,K,J,Z,U,X,G,O,z,C),W)W.faceIndex=Math.floor(B/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(K))for(let D=0,L=E.length;D<L;D++){let B=E[D],F=K[B.materialIndex],O=Math.max(B.start,N.start),z=Math.min(Y.count,Math.min(B.start+B.count,N.start+N.count));for(let C=O,I=z;C<I;C+=3){let P=C,A=C+1,q=C+2;if(W=o7(this,F,J,Z,U,X,G,P,A,q),W)W.faceIndex=Math.floor(C/3),W.face.materialIndex=B.materialIndex,Q.push(W)}}else{let D=Math.max(0,N.start),L=Math.min(Y.count,N.start+N.count);for(let B=D,F=L;B<F;B+=3){let O=B,z=B+1,C=B+2;if(W=o7(this,K,J,Z,U,X,G,O,z,C),W)W.faceIndex=Math.floor(B/3),Q.push(W)}}}}function MH(J,Q,Z,W,$,K,H,Y){let U;if(Q.side===1)U=W.intersectTriangle(H,K,$,!0,Y);else U=W.intersectTriangle($,K,H,Q.side===0,Y);if(U===null)return null;i7.copy(Y),i7.applyMatrix4(J.matrixWorld);let X=Z.ray.origin.distanceTo(i7);if(X<Z.near||X>Z.far)return null;return{distance:X,point:i7.clone(),object:J}}function o7(J,Q,Z,W,$,K,H,Y,U,X){J.getVertexAttribute("position",Y,m7),J.getVertexAttribute("position",U,l7),J.getVertexAttribute("position",X,d7);let G=MH(J,Q,Z,W,m7,l7,d7,jW);if(G){let E=new p;if(A9.getBarycoord(jW,m7,l7,d7,E),$)J.getVertexAttribute("uv",Y,u7),J.getVertexAttribute("uv",U,c7),J.getVertexAttribute("uv",X,n7),G.uv=new d0().addScaledVector(u7,E.x).addScaledVector(c7,E.y).addScaledVector(n7,E.z);if(K)J.getVertexAttribute("uv1",Y,u7),J.getVertexAttribute("uv1",U,c7),J.getVertexAttribute("uv1",X,n7),G.uv1=new d0().addScaledVector(u7,E.x).addScaledVector(c7,E.y).addScaledVector(n7,E.z);if(H){if(J.getVertexAttribute("normal",Y,wW),J.getVertexAttribute("normal",U,TW),J.getVertexAttribute("normal",X,SW),G.normal=new p().addScaledVector(wW,E.x).addScaledVector(TW,E.y).addScaledVector(SW,E.z),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let N={a:Y,b:U,c:X,normal:new p,materialIndex:0};A9.getNormal(m7,l7,d7,N.normal),G.face=N,G.barycoord=E}return G}class LZ extends LJ{constructor(J=null,Q=1,Z=1,W,$,K,H,Y,U=1003,X=1003,G,E){super(null,K,H,Y,U,X,W,$,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var $8=new D7,LH=new d0(0.5,0.5),a7=new p;class h8{constructor(J=new G9,Q=new G9,Z=new G9,W=new G9,$=new G9,K=new G9){this.planes=[J,Q,Z,W,$,K]}set(J,Q,Z,W,$,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy(Z),H[3].copy(W),H[4].copy($),H[5].copy(K),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let W=this.planes,$=J.elements,K=$[0],H=$[1],Y=$[2],U=$[3],X=$[4],G=$[5],E=$[6],N=$[7],D=$[8],L=$[9],B=$[10],F=$[11],O=$[12],z=$[13],C=$[14],I=$[15];if(W[0].setComponents(U-K,N-X,F-D,I-O).normalize(),W[1].setComponents(U+K,N+X,F+D,I+O).normalize(),W[2].setComponents(U+H,N+G,F+L,I+z).normalize(),W[3].setComponents(U-H,N-G,F-L,I-z).normalize(),Z)W[4].setComponents(Y,E,B,C).normalize(),W[5].setComponents(U-Y,N-E,F-B,I-C).normalize();else if(W[4].setComponents(U-Y,N-E,F-B,I-C).normalize(),Q===2000)W[5].setComponents(U+Y,N+E,F+B,I+C).normalize();else if(Q===2001)W[5].setComponents(Y,E,B,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();$8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();$8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere($8)}intersectsSprite(J){$8.center.set(0,0,0);let Q=LH.distanceTo(J.center);return $8.radius=0.7071067811865476+Q,$8.applyMatrix4(J.matrixWorld),this.intersectsSphere($8)}intersectsSphere(J){let Q=this.planes,Z=J.center,W=-J.radius;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(Z)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let W=Q[Z];if(a7.x=W.normal.x>0?J.max.x:J.min.x,a7.y=W.normal.y>0?J.max.y:J.min.y,a7.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(a7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var yW=new $J;class O6{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,Z=this._frustums;for(let W=0;W<Q.length;W++){let $=Q[W];if(yW.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Z[W]===void 0)Z[W]=new h8;Z[W].setFromProjectionMatrix(yW,$.coordinateSystem,$.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,Z=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new h8;Q[W].copy(Z[W])}return this._count=J._count,this}clone(){return new O6().copy(this)}}class R6 extends LJ{constructor(J=[],Q=301,Z,W,$,K,H,Y,U,X){super(J,Q,Z,W,$,K,H,Y,U,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class O7 extends LJ{constructor(J,Q,Z,W,$,K,H,Y,U){super(J,Q,Z,W,$,K,H,Y,U);this.isCanvasTexture=!0,this.needsUpdate=!0}}class n9 extends LJ{constructor(J,Q,Z=1014,W,$,K,H=1003,Y=1003,U,X=1026,G=1){if(X!==1026&&X!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,W,$,K,H,Y,X,Z,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new E7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class M6 extends n9{constructor(J,Q=1014,Z=301,W,$,K=1003,H=1003,Y,U=1026){let X={width:J,height:J,depth:1},G=[X,X,X,X,X,X];super(J,J,Q,Z,W,$,K,H,Y,U);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class L6 extends LJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class s9 extends W9{constructor(J=1,Q=1,Z=1,W=1,$=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:W,heightSegments:$,depthSegments:K};let H=this;W=Math.floor(W),$=Math.floor($),K=Math.floor(K);let Y=[],U=[],X=[],G=[],E=0,N=0;D("z","y","x",-1,-1,Z,Q,J,K,$,0),D("z","y","x",1,-1,Z,Q,-J,K,$,1),D("x","z","y",1,1,J,Z,Q,W,K,2),D("x","z","y",1,-1,J,Z,-Q,W,K,3),D("x","y","z",1,-1,J,Q,Z,W,$,4),D("x","y","z",-1,-1,J,Q,-Z,W,$,5),this.setIndex(Y),this.setAttribute("position",new kJ(U,3)),this.setAttribute("normal",new kJ(X,3)),this.setAttribute("uv",new kJ(G,2));function D(L,B,F,O,z,C,I,P,A,q,k){let T=C/A,g=I/q,j=C/2,l=I/2,h=P/2,f=A+1,s=q+1,t=0,b=0,J0=new p;for(let c=0;c<s;c++){let r=c*g-l;for(let V0=0;V0<f;V0++){let O0=V0*T-j;J0[L]=O0*O,J0[B]=r*z,J0[F]=h,U.push(J0.x,J0.y,J0.z),J0[L]=0,J0[B]=0,J0[F]=P>0?1:-1,X.push(J0.x,J0.y,J0.z),G.push(V0/A),G.push(1-c/q),t+=1}}for(let c=0;c<q;c++)for(let r=0;r<A;r++){let V0=E+r+f*c,O0=E+r+f*(c+1),o=E+(r+1)+f*(c+1),Q0=E+(r+1)+f*c;Y.push(V0,O0,Q0),Y.push(O0,o,Q0),b+=6}H.addGroup(N,b,k),N+=b,E+=t}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class kZ{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){w0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,W=this.getPoint(0),$=0;Q.push(0);for(let K=1;K<=J;K++)Z=this.getPoint(K/J),$+=Z.distanceTo(W),Q.push($),W=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let Z=this.getLengths(),W=0,$=Z.length,K;if(Q)K=Q;else K=J*Z[$-1];let H=0,Y=$-1,U;while(H<=Y)if(W=Math.floor(H+(Y-H)/2),U=Z[W]-K,U<0)H=W+1;else if(U>0)Y=W-1;else{Y=W;break}if(W=Y,Z[W]===K)return W/($-1);let X=Z[W],E=Z[W+1]-X,N=(K-X)/E;return(W+N)/($-1)}getTangent(J,Q){let W=J-0.0001,$=J+0.0001;if(W<0)W=0;if($>1)$=1;let K=this.getPoint(W),H=this.getPoint($),Y=Q||(K.isVector2?new d0:new p);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q=!1){let Z=new p,W=[],$=[],K=[],H=new p,Y=new $J;for(let N=0;N<=J;N++){let D=N/J;W[N]=this.getTangentAt(D,new p)}$[0]=new p,K[0]=new p;let U=Number.MAX_VALUE,X=Math.abs(W[0].x),G=Math.abs(W[0].y),E=Math.abs(W[0].z);if(X<=U)U=X,Z.set(1,0,0);if(G<=U)U=G,Z.set(0,1,0);if(E<=U)Z.set(0,0,1);H.crossVectors(W[0],Z).normalize(),$[0].crossVectors(W[0],H),K[0].crossVectors(W[0],$[0]);for(let N=1;N<=J;N++){if($[N]=$[N-1].clone(),K[N]=K[N-1].clone(),H.crossVectors(W[N-1],W[N]),H.length()>Number.EPSILON){H.normalize();let D=Math.acos(p0(W[N-1].dot(W[N]),-1,1));$[N].applyMatrix4(Y.makeRotationAxis(H,D))}K[N].crossVectors(W[N],$[N])}if(Q===!0){let N=Math.acos(p0($[0].dot($[J]),-1,1));if(N/=J,W[0].dot(H.crossVectors($[0],$[J]))>0)N=-N;for(let D=1;D<=J;D++)$[D].applyMatrix4(Y.makeRotationAxis(W[D],N*D)),K[D].crossVectors(W[D],$[D])}return{tangents:W,normals:$,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}function VZ(){let J=0,Q=0,Z=0,W=0;function $(K,H,Y,U){J=K,Q=Y,Z=-3*K+3*H-2*Y-U,W=2*K-2*H+Y+U}return{initCatmullRom:function(K,H,Y,U,X){$(H,Y,X*(Y-K),X*(U-H))},initNonuniformCatmullRom:function(K,H,Y,U,X,G,E){let N=(H-K)/X-(Y-K)/(X+G)+(Y-H)/G,D=(Y-H)/G-(U-H)/(G+E)+(U-Y)/E;N*=G,D*=G,$(H,Y,N,D)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+Z*H+W*Y}}}var vW=new p,fW=new p,UQ=new VZ,XQ=new VZ,GQ=new VZ;class k6 extends kZ{constructor(J=[],Q=!1,Z="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=W}getPoint(J,Q=new p){let Z=Q,W=this.points,$=W.length,K=($-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/$)+1)*$;else if(Y===0&&H===$-1)H=$-2,Y=1;let U,X;if(this.closed||H>0)U=W[(H-1)%$];else fW.subVectors(W[0],W[1]).add(W[0]),U=fW;let G=W[H%$],E=W[(H+1)%$];if(this.closed||H+2<$)X=W[(H+2)%$];else vW.subVectors(W[$-1],W[$-2]).add(W[$-1]),X=vW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let N=this.curveType==="chordal"?0.5:0.25,D=Math.pow(U.distanceToSquared(G),N),L=Math.pow(G.distanceToSquared(E),N),B=Math.pow(E.distanceToSquared(X),N);if(L<0.0001)L=1;if(D<0.0001)D=L;if(B<0.0001)B=L;UQ.initNonuniformCatmullRom(U.x,G.x,E.x,X.x,D,L,B),XQ.initNonuniformCatmullRom(U.y,G.y,E.y,X.y,D,L,B),GQ.initNonuniformCatmullRom(U.z,G.z,E.z,X.z,D,L,B)}else if(this.curveType==="catmullrom")UQ.initCatmullRom(U.x,G.x,E.x,X.x,this.tension),XQ.initCatmullRom(U.y,G.y,E.y,X.y,this.tension),GQ.initCatmullRom(U.z,G.z,E.z,X.z,this.tension);return Z.set(UQ.calc(Y),XQ.calc(Y),GQ.calc(Y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(new p().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}class y9 extends W9{constructor(J=1,Q=1,Z=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:W};let $=J/2,K=Q/2,H=Math.floor(Z),Y=Math.floor(W),U=H+1,X=Y+1,G=J/H,E=Q/Y,N=[],D=[],L=[],B=[];for(let F=0;F<X;F++){let O=F*E-K;for(let z=0;z<U;z++){let C=z*G-$;D.push(C,-O,0),L.push(0,0,1),B.push(z/H),B.push(1-F/Y)}}for(let F=0;F<Y;F++)for(let O=0;O<H;O++){let z=O+U*F,C=O+U*(F+1),I=O+1+U*(F+1),P=O+1+U*F;N.push(z,C,P),N.push(C,I,P)}this.setIndex(N),this.setAttribute("position",new kJ(D,3)),this.setAttribute("normal",new kJ(L,3)),this.setAttribute("uv",new kJ(B,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y9(J.width,J.height,J.widthSegments,J.heightSegments)}}class R7 extends W9{constructor(J=1,Q=32,Z=16,W=0,$=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:W,phiLength:$,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let Y=Math.min(K+H,Math.PI),U=0,X=[],G=new p,E=new p,N=[],D=[],L=[],B=[];for(let F=0;F<=Z;F++){let O=[],z=F/Z,C=K+z*H,I=J*Math.cos(C),P=Math.sqrt(J*J-I*I),A=0;if(F===0&&K===0)A=0.5/Q;else if(F===Z&&Y===Math.PI)A=-0.5/Q;for(let q=0;q<=Q;q++){let k=q/Q,T=W+k*$;G.x=-P*Math.cos(T),G.y=I,G.z=P*Math.sin(T),D.push(G.x,G.y,G.z),E.copy(G).normalize(),L.push(E.x,E.y,E.z),B.push(k+A,1-z),O.push(U++)}X.push(O)}for(let F=0;F<Z;F++)for(let O=0;O<Q;O++){let z=X[F][O+1],C=X[F][O],I=X[F+1][O],P=X[F+1][O+1];if(F!==0||K>0)N.push(z,C,P);if(F!==Z-1||Y<Math.PI)N.push(C,I,P)}this.setIndex(N),this.setAttribute("position",new kJ(D,3)),this.setAttribute("normal",new kJ(L,3)),this.setAttribute("uv",new kJ(B,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}function E8(J){let Q={};for(let Z in J){Q[Z]={};for(let W in J[Z]){let $=J[Z][W];if(hW($))if($.isRenderTargetTexture)w0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][W]=null;else Q[Z][W]=$.clone();else if(Array.isArray($))if(hW($[0])){let K=[];for(let H=0,Y=$.length;H<Y;H++)K[H]=$[H].clone();Q[Z][W]=K}else Q[Z][W]=$.slice();else Q[Z][W]=$}}return Q}function wJ(J){let Q={};for(let Z=0;Z<J.length;Z++){let W=E8(J[Z]);for(let $ in W)Q[$]=W[$]}return Q}function hW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function kH(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function BZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return l0.workingColorSpace}var l$={clone:E8,merge:wJ},VH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $9 extends m8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VH,this.fragmentShader=BH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=E8(J.uniforms),this.uniformsGroups=kH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let W in this.extensions)if(this.extensions[W]===!0)Z[W]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let Z in J.uniforms){let W=J.uniforms[Z];switch(this.uniforms[Z]={},W.type){case"t":this.uniforms[Z].value=Q[W.value]||null;break;case"c":this.uniforms[Z].value=new u0().setHex(W.value);break;case"v2":this.uniforms[Z].value=new d0().fromArray(W.value);break;case"v3":this.uniforms[Z].value=new p().fromArray(W.value);break;case"v4":this.uniforms[Z].value=new WJ().fromArray(W.value);break;case"m3":this.uniforms[Z].value=new j0().fromArray(W.value);break;case"m4":this.uniforms[Z].value=new $J().fromArray(W.value);break;default:this.uniforms[Z].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let Z in J.extensions)this.extensions[Z]=J.extensions[Z];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class zZ extends $9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class IZ extends m8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class AZ extends m8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function S8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function r7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class q8{constructor(J,Q,Z,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,W=Q[Z],$=Q[Z-1];Z:{J:{let K;Q:{W:if(!(J<W)){for(let H=Z+2;;){if(W===void 0){if(J<$)break W;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===H)break;if($=W,W=Q[++Z],J<W)break J}K=Q.length;break Q}if(!(J>=$)){let H=Q[1];if(J<H)Z=2,$=H;for(let Y=Z-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===Y)break;if(W=$,$=Q[--Z-1],J>=$)break J}K=Z,Z=0;break Q}break Z}while(Z<K){let H=Z+K>>>1;if(J<Q[H])K=H;else Z=H+1}if(W=Q[Z],$=Q[Z-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,$,W)}return this.interpolate_(Z,$,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,W=this.valueSize,$=J*W;for(let K=0;K!==W;++K)Q[K]=Z[$+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class _Z extends q8{constructor(J,Q,Z,W){super(J,Q,Z,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let W=this.parameterPositions,$=J-2,K=J+1,H=W[$],Y=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:$=J,H=2*Q-Z;break;case 2402:$=W.length-2,H=Q+W[$]-W[$+1];break;default:$=J,H=Z}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*Z-Q;break;case 2402:K=1,Y=Z+W[1]-W[0];break;default:K=J-1,Y=Q}let U=(Z-Q)*0.5,X=this.valueSize;this._weightPrev=U/(Q-H),this._weightNext=U/(Y-Z),this._offsetPrev=$*X,this._offsetNext=K*X}interpolate_(J,Q,Z,W){let $=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,U=Y-H,X=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,N=this._weightNext,D=(Z-Q)/(W-Q),L=D*D,B=L*D,F=-E*B+2*E*L-E*D,O=(1+E)*B+(-1.5-2*E)*L+(-0.5+E)*D+1,z=(-1-N)*B+(1.5+N)*L+0.5*D,C=N*B-N*L;for(let I=0;I!==H;++I)$[I]=F*K[X+I]+O*K[U+I]+z*K[Y+I]+C*K[G+I];return $}}class PZ extends q8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let $=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,U=Y-H,X=(Z-Q)/(W-Q),G=1-X;for(let E=0;E!==H;++E)$[E]=K[U+E]*G+K[Y+E]*X;return $}}class CZ extends q8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class wZ extends q8{interpolate_(J,Q,Z,W){let $=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,U=Y-H,X=this.inTangents,G=this.outTangents;if(!X||!G){let D=(Z-Q)/(W-Q),L=1-D;for(let B=0;B!==H;++B)$[B]=K[U+B]*L+K[Y+B]*D;return $}let E=H*2,N=J-1;for(let D=0;D!==H;++D){let L=K[U+D],B=K[Y+D],F=N*E+D*2,O=G[F],z=G[F+1],C=J*E+D*2,I=X[C],P=X[C+1],A=IH(Z,Q,O,I,W);$[D]=d$(A,L,z,P,B)}return $}}function d$(J,Q,Z,W,$){let K=1-J;return K*K*K*Q+3*K*K*J*Z+3*K*J*J*W+J*J*J*$}function zH(J,Q,Z,W,$){let K=1-J;return 3*K*K*(Z-Q)+6*K*J*(W-Z)+3*J*J*($-W)}function IH(J,Q,Z,W,$){let K=(J-Q)/($-Q);for(let H=0;H<8;H++){let Y=d$(K,Q,Z,W,$)-J;if(Math.abs(Y)<0.0000000001)break;let U=zH(K,Q,Z,W,$);if(Math.abs(U)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/U))}return K}class nJ{constructor(J,Q,Z,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=S8(Q,this.TimeBufferType),this.values=S8(Z,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:S8(J.times,Array),values:S8(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)Z.interpolation=W;if(r7(J.settings))Z.settings={inTangents:S8(J.settings.inTangents,Array),outTangents:S8(J.settings.outTangents,Array)}}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new CZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new PZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new _Z(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new wZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return w0("KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]+=J;if(r7(this.settings))bW(this.settings.inTangents,J),bW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]*=J;if(r7(this.settings))xW(this.settings.inTangents,J),xW(this.settings.outTangents,J)}return this}trim(J,Q){let Z=this.times,W=Z.length,$=0,K=W-1;while($!==W&&Z[$]<J)++$;while(K!==-1&&Z[K]>Q)--K;if(++K,$!==0||K!==W){if($>=K)K=Math.max(K,1),$=K-1;let H=this.getValueSize();this.times=Z.slice($,K),this.values=this.values.slice($*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)C0("KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,W=this.values,$=Z.length;if($===0)C0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==$;H++){let Y=Z[H];if(typeof Y==="number"&&isNaN(Y)){C0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){C0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(W!==void 0){if(rK(W))for(let H=0,Y=W.length;H!==Y;++H){let U=W[H];if(isNaN(U)){C0("KeyframeTrack: Value is not a valid number.",this,H,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),W=this.getInterpolation()===2302,$=J.length-1,K=1;for(let H=1;H<$;++H){let Y=!1,U=J[H],X=J[H+1];if(U!==X&&(H!==1||U!==J[0]))if(!W){let G=H*Z,E=G-Z,N=G+Z;for(let D=0;D!==Z;++D){let L=Q[G+D];if(L!==Q[E+D]||L!==Q[N+D]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let G=H*Z,E=K*Z;for(let N=0;N!==Z;++N)Q[E+N]=Q[G+N]}++K}}if($>0){J[K]=J[$];for(let H=$*Z,Y=K*Z,U=0;U!==Z;++U)Q[Y+U]=Q[H+U];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,r7(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function bW(J,Q){for(let Z=0,W=J.length;Z!==W;Z+=2)J[Z]+=Q}function xW(J,Q){for(let Z=0,W=J.length;Z!==W;Z+=2)J[Z]*=Q}nJ.prototype.ValueTypeName="";nJ.prototype.TimeBufferType=Float32Array;nJ.prototype.ValueBufferType=Float32Array;nJ.prototype.DefaultInterpolation=2301;class F8 extends nJ{constructor(J,Q,Z){super(J,Q,Z)}}F8.prototype.ValueTypeName="bool";F8.prototype.ValueBufferType=Array;F8.prototype.DefaultInterpolation=2300;F8.prototype.InterpolantFactoryMethodLinear=void 0;F8.prototype.InterpolantFactoryMethodSmooth=void 0;class TZ extends nJ{constructor(J,Q,Z,W){super(J,Q,Z,W)}}TZ.prototype.ValueTypeName="color";class SZ extends nJ{constructor(J,Q,Z,W){super(J,Q,Z,W)}}SZ.prototype.ValueTypeName="number";class jZ extends q8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let $=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=(Z-Q)/(W-Q),U=J*H;for(let X=U+H;U!==X;U+=4)S9.slerpFlat($,0,K,U-H,K,U,Y);return $}}class V6 extends nJ{constructor(J,Q,Z,W){super(J,Q,Z,W)}InterpolantFactoryMethodLinear(J){return new jZ(this.times,this.values,this.getValueSize(),J)}}V6.prototype.ValueTypeName="quaternion";V6.prototype.InterpolantFactoryMethodSmooth=void 0;class D8 extends nJ{constructor(J,Q,Z){super(J,Q,Z)}}D8.prototype.ValueTypeName="string";D8.prototype.ValueBufferType=Array;D8.prototype.DefaultInterpolation=2300;D8.prototype.InterpolantFactoryMethodLinear=void 0;D8.prototype.InterpolantFactoryMethodSmooth=void 0;class yZ extends nJ{constructor(J,Q,Z,W){super(J,Q,Z,W)}}yZ.prototype.ValueTypeName="vector";class vZ{constructor(J,Q,Z){let W=this,$=!1,K=0,H=0,Y=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this._abortController=null,this.itemStart=function(X){if(H++,$===!1){if(W.onStart!==void 0)W.onStart(X,K,H)}$=!0},this.itemEnd=function(X){if(K++,W.onProgress!==void 0)W.onProgress(X,K,H);if(K===H){if($=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(X){if(W.onError!==void 0)W.onError(X)},this.resolveURL=function(X){if(X=X.normalize("NFC"),Y)return Y(X);return X},this.setURLModifier=function(X){return Y=X,this},this.addHandler=function(X,G){return U.push(X,G),this},this.removeHandler=function(X){let G=U.indexOf(X);if(G!==-1)U.splice(G,2);return this},this.getHandler=function(X){for(let G=0,E=U.length;G<E;G+=2){let N=U[G],D=U[G+1];if(N.global)N.lastIndex=0;if(N.test(X))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var u$=new vZ;class fZ{constructor(J){if(this.manager=J!==void 0?J:u$,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(W,$){Z.load(J,W,Q,$)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}fZ.DEFAULT_MATERIAL_NAME="__DEFAULT";var t7=new p,e7=new S9,X9=new p;class B6 extends D9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $J,this.projectionMatrix=new $J,this.projectionMatrixInverse=new $J,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(t7,e7,X9),X9.x===1&&X9.y===1&&X9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(t7,e7,X9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,Z=!1){let W=super.updateWorldMatrix(J,Q,Z);if(this.matrixWorld.decompose(t7,e7,X9),X9.x===1&&X9.y===1&&X9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(t7,e7,X9.set(1,1,1)).invert();return W}clone(){return new this.constructor().copy(this)}}var m9=new p,gW=new d0,pW=new d0;class jJ extends B6{constructor(J=50,Q=1,Z=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=Q6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(g6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return Q6*2*Math.atan(Math.tan(g6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){m9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(m9.x,m9.y).multiplyScalar(-J/m9.z),m9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(m9.x,m9.y).multiplyScalar(-J/m9.z)}getViewSize(J,Q){return this.getViewBounds(J,gW,pW),Q.subVectors(pW,gW)}setViewOffset(J,Q,Z,W,$,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=$,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(g6*0.5*this.fov)/this.zoom,Z=2*Q,W=this.aspect*Z,$=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:U}=K;$+=K.offsetX*W/Y,Q-=K.offsetY*Z/U,W*=K.width/Y,Z*=K.height/U}let H=this.filmOffset;if(H!==0)$+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective($,$+W,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class hZ extends B6{constructor(J=-1,Q=1,Z=1,W=-1,$=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=W,this.near=$,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,W,$,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=$,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,W=(this.top+this.bottom)/2,$=Z-J,K=Z+J,H=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=U*this.view.offsetX,K=$+U*this.view.width,H-=X*this.view.offsetY,Y=H-X*this.view.height}this.projectionMatrix.makeOrthographic($,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var j8=-90,y8=1;class M7 extends D9{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new jJ(j8,y8,J,Q);W.layers=this.layers,this.add(W);let $=new jJ(j8,y8,J,Q);$.layers=this.layers,this.add($);let K=new jJ(j8,y8,J,Q);K.layers=this.layers,this.add(K);let H=new jJ(j8,y8,J,Q);H.layers=this.layers,this.add(H);let Y=new jJ(j8,y8,J,Q);Y.layers=this.layers,this.add(Y);let U=new jJ(j8,y8,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,W,$,K,H,Y]=Q;for(let U of Q)this.remove(U);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[$,K,H,Y,U,X]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let L=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let B=!1;if(J.isWebGLRenderer===!0)B=J.state.buffers.depth.getReversed();else B=J.reversedDepthBuffer;if(J.setRenderTarget(Z,0,W),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,$),J.setRenderTarget(Z,1,W),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(Z,2,W),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(Z,3,W),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(Z,4,W),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),Z.texture.mipmapsAutoUpdate=L,J.setRenderTarget(Z,5,W),B&&J.autoClear===!1)J.clearDepth();J.render(Q,X),J.setRenderTarget(G,E,N),J.xr.enabled=D,Z.texture.needsPMREMUpdate=!0}}class bZ extends jJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var xZ="\\[\\]\\.:\\/",AH=new RegExp("["+xZ+"]","g"),gZ="[^"+xZ+"]",_H="[^"+xZ.replace("\\.","")+"]",PH=/((?:WC+[\/:])*)/.source.replace("WC",gZ),CH=/(WCOD+)?/.source.replace("WCOD",_H),wH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gZ),TH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gZ),SH=new RegExp("^"+PH+CH+wH+TH+"$"),jH=["material","materials","bones","map"],J6=["__proto__","constructor","prototype"];class c${constructor(J,Q,Z){let W=Z||o0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,W=this._bindings[Z];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let W=this._targetGroup.nCachedObjects_,$=Z.length;W!==$;++W)Z[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class o0{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||o0.parseTrackName(Q),this.node=o0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new o0(J,Q,Z);else return new o0.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(AH,"")}static parseTrackName(J){let Q=SH.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let $=Z.nodeName.substring(W+1);if(jH.indexOf($)!==-1)Z.nodeName=Z.nodeName.substring(0,W),Z.objectName=$}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function($){for(let K=0;K<$.length;K++){let H=$[K];if(H.name===Q||H.uuid===Q)return H;let Y=Z(H.children);if(Y)return Y}return null},W=Z(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)J[Q++]=Z[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)Z[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)Z[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)Z[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,W=Q.propertyName,$=Q.propertyIndex;if(!J)J=o0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){w0("PropertyBinding: No target node found for track: "+this.path+".");return}if(J6.includes(Z)||J6.includes(Q.objectIndex)||J6.includes(W)||J6.includes($)){C0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(Z){let U=Q.objectIndex;switch(Z){case"materials":if(!J.material){C0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){C0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){C0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===U){U=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){C0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){C0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){C0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(U!==void 0){if(J[U]===void 0){C0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let K=J[W];if(K===void 0){let U=Q.nodeName;C0("PropertyBinding: Trying to update property for track: "+U+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if($!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){C0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){C0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[$]!==void 0)$=J.morphTargetDictionary[$]}if(K[$]===void 0){C0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=$}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}o0.Composite=c$;o0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};o0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};o0.prototype.GetterByBindingType=[o0.prototype._getValue_direct,o0.prototype._getValue_array,o0.prototype._getValue_arrayElement,o0.prototype._getValue_toArray];o0.prototype.SetterByBindingTypeAndVersioning=[[o0.prototype._setValue_direct,o0.prototype._setValue_direct_setNeedsUpdate,o0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[o0.prototype._setValue_array,o0.prototype._setValue_array_setNeedsUpdate,o0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[o0.prototype._setValue_arrayElement,o0.prototype._setValue_arrayElement_setNeedsUpdate,o0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[o0.prototype._setValue_fromArray,o0.prototype._setValue_fromArray_setNeedsUpdate,o0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TN=new Float32Array(1);class n${static{this.prototype.isMatrix2=!0}constructor(J,Q,Z,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,Z,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let Z=0;Z<4;Z++)this.elements[Z]=J[Z+Q];return this}set(J,Q,Z,W){let $=this.elements;return $[0]=J,$[2]=Q,$[1]=Z,$[3]=W,this}}function pZ(J,Q,Z,W){let $=yH(W);switch(Z){case 1021:return J*Q;case 1028:return J*Q/$.components*$.byteLength;case 1029:return J*Q/$.components*$.byteLength;case 1030:return J*Q*2/$.components*$.byteLength;case 1031:return J*Q*2/$.components*$.byteLength;case 1022:return J*Q*3/$.components*$.byteLength;case 1023:return J*Q*4/$.components*$.byteLength;case 1033:return J*Q*4/$.components*$.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function yH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)w0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function FK(){let J=null,Q=!1,Z=null,W=null;function $(K,H){W=J.requestAnimationFrame($),Z(K,H)}return{start:function(){if(Q===!0)return;if(Z===null)return;if(J===null)return;W=J.requestAnimationFrame($),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){Z=K},setContext:function(K){J=K}}}function vH(J){let Q=new WeakMap;function Z(U,X){let{array:G,usage:E}=U,N=G.byteLength,D=J.createBuffer();J.bindBuffer(X,D),J.bufferData(X,G,E),U.onUploadCallback();let L;if(G instanceof Float32Array)L=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)L=J.HALF_FLOAT;else if(G instanceof Uint16Array)L=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)L=J.SHORT;else if(G instanceof Uint32Array)L=J.UNSIGNED_INT;else if(G instanceof Int32Array)L=J.INT;else if(G instanceof Int8Array)L=J.BYTE;else if(G instanceof Uint8Array)L=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)L=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:D,type:L,bytesPerElement:G.BYTES_PER_ELEMENT,version:U.version,size:N}}function W(U,X,G){let{array:E,updateRanges:N}=X;if(J.bindBuffer(G,U),N.length===0)J.bufferSubData(G,0,E);else{N.sort($);let D=0;for(let L=1;L<N.length;L++){let B=N[D],F=N[L];if(F.start<=B.start+B.count+1)B.count=Math.max(B.count,F.start+F.count-B.start);else++D,N[D]=F}N.length=D+1;for(let L=0,B=N.length;L<B;L++){let F=N[L];J.bufferSubData(G,F.start*E.BYTES_PER_ELEMENT,E,F.start,F.count)}X.clearUpdateRanges()}X.onUploadCallback()}function $(U,X){return U.start-X.start}function K(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function H(U){if(U.isInterleavedBufferAttribute)U=U.data;let X=Q.get(U);if(X)J.deleteBuffer(X.buffer),Q.delete(U)}function Y(U,X){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let E=Q.get(U);if(!E||E.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let G=Q.get(U);if(G===void 0)Q.set(U,Z(U,X));else if(G.version<U.version){if(G.size!==U.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(G.buffer,U,X),G.version=U.version}}return{get:K,remove:H,update:Y}}var fH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hH=`#ifdef USE_ALPHAHASH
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
#endif`,bH=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xH=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gH=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pH=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mH=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,lH=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dH=`#ifdef USE_BATCHING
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
#endif`,uH=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cH=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nH=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sH=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iH=`#ifdef USE_IRIDESCENCE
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
#endif`,oH=`#ifdef USE_BUMPMAP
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
#endif`,aH=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eH=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ZY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$Y=`#define PI 3.141592653589793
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
} // validated`,KY=`vec3 transformedNormal = objectNormal;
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
#endif`,HY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GY="gl_FragColor = linearToOutputTexel( gl_FragColor );",NY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EY=`#ifdef USE_ENVMAP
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
#endif`,qY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,FY=`#ifdef USE_ENVMAP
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
#endif`,DY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OY=`#ifdef USE_ENVMAP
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
#endif`,RY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,MY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VY=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,BY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,IY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AY=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_Y=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,PY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,CY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SY=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,jY=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yY=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vY=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hY=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,bY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uY=`#if defined( USE_POINTS_UV )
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
#endif`,cY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iY=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aY=`#ifdef USE_MORPHTARGETS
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
#endif`,rY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WU=`#ifdef USE_NORMALMAP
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
#endif`,$U=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,GU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OU=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,RU=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,MU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,LU=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,kU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VU=`#ifdef USE_SKINNING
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
#endif`,BU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zU=`#ifdef USE_SKINNING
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
#endif`,IU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_U=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CU=`#ifdef USE_TRANSMISSION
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
#endif`,wU=`#ifdef USE_TRANSMISSION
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
#endif`,TU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,SU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,yU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fU=`uniform sampler2D t2D;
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
}`,hU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bU=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pU=`#include <common>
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
}`,mU=`#if DEPTH_PACKING == 3200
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
}`,lU=`#define DISTANCE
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
}`,dU=`#define DISTANCE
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
}`,uU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nU=`uniform float scale;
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
}`,sU=`uniform vec3 diffuse;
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
}`,iU=`#include <common>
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
}`,oU=`uniform vec3 diffuse;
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
}`,aU=`#define LAMBERT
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
}`,rU=`#define LAMBERT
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
}`,tU=`#define MATCAP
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
}`,eU=`#define MATCAP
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
}`,JX=`#define NORMAL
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
}`,QX=`#define NORMAL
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
}`,ZX=`#define PHONG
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
}`,WX=`#define PHONG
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
}`,$X=`#define STANDARD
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
}`,KX=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,HX=`#define TOON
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
}`,YX=`#define TOON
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
}`,UX=`uniform float size;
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
}`,XX=`uniform vec3 diffuse;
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
}`,GX=`#include <common>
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
}`,NX=`uniform vec3 color;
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
}`,EX=`uniform float rotation;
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
}`,qX=`uniform vec3 diffuse;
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
}`,h0={alphahash_fragment:fH,alphahash_pars_fragment:hH,alphamap_fragment:bH,alphamap_pars_fragment:xH,alphatest_fragment:gH,alphatest_pars_fragment:pH,aomap_fragment:mH,aomap_pars_fragment:lH,batching_pars_vertex:dH,batching_vertex:uH,begin_vertex:cH,beginnormal_vertex:nH,bsdfs:sH,iridescence_fragment:iH,bumpmap_pars_fragment:oH,clipping_planes_fragment:aH,clipping_planes_pars_fragment:rH,clipping_planes_pars_vertex:tH,clipping_planes_vertex:eH,color_fragment:JY,color_pars_fragment:QY,color_pars_vertex:ZY,color_vertex:WY,common:$Y,defaultnormal_vertex:KY,displacementmap_pars_vertex:HY,displacementmap_vertex:YY,emissivemap_fragment:UY,emissivemap_pars_fragment:XY,colorspace_fragment:GY,colorspace_pars_fragment:NY,envmap_fragment:EY,envmap_common_pars_fragment:qY,envmap_pars_fragment:FY,envmap_pars_vertex:DY,envmap_physical_pars_fragment:_Y,envmap_vertex:OY,fog_vertex:RY,fog_pars_vertex:MY,fog_fragment:LY,fog_pars_fragment:kY,gradientmap_pars_fragment:VY,lightmap_pars_fragment:BY,lights_lambert_fragment:zY,lights_lambert_pars_fragment:IY,lights_pars_begin:AY,lights_toon_fragment:PY,lights_toon_pars_fragment:CY,lights_phong_fragment:wY,lights_phong_pars_fragment:TY,lights_physical_fragment:SY,lights_physical_pars_fragment:jY,lights_fragment_begin:yY,lights_fragment_maps:vY,lights_fragment_end:fY,lightprobes_pars_fragment:hY,logdepthbuf_fragment:bY,logdepthbuf_pars_fragment:xY,logdepthbuf_pars_vertex:gY,logdepthbuf_vertex:pY,map_fragment:mY,map_pars_fragment:lY,map_particle_fragment:dY,map_particle_pars_fragment:uY,metalnessmap_fragment:cY,metalnessmap_pars_fragment:nY,morphinstance_vertex:sY,morphcolor_vertex:iY,morphnormal_vertex:oY,morphtarget_pars_vertex:aY,morphtarget_vertex:rY,normal_fragment_begin:tY,normal_fragment_maps:eY,normal_pars_fragment:JU,normal_pars_vertex:QU,normal_vertex:ZU,normalmap_pars_fragment:WU,clearcoat_normal_fragment_begin:$U,clearcoat_normal_fragment_maps:KU,clearcoat_pars_fragment:HU,iridescence_pars_fragment:YU,opaque_fragment:UU,packing:XU,premultiplied_alpha_fragment:GU,project_vertex:NU,dithering_fragment:EU,dithering_pars_fragment:qU,roughnessmap_fragment:FU,roughnessmap_pars_fragment:DU,shadowmap_pars_fragment:OU,shadowmap_pars_vertex:RU,shadowmap_vertex:MU,shadowmask_pars_fragment:LU,skinbase_vertex:kU,skinning_pars_vertex:VU,skinning_vertex:BU,skinnormal_vertex:zU,specularmap_fragment:IU,specularmap_pars_fragment:AU,tonemapping_fragment:_U,tonemapping_pars_fragment:PU,transmission_fragment:CU,transmission_pars_fragment:wU,uv_pars_fragment:TU,uv_pars_vertex:SU,uv_vertex:jU,worldpos_vertex:yU,background_vert:vU,background_frag:fU,backgroundCube_vert:hU,backgroundCube_frag:bU,cube_vert:xU,cube_frag:gU,depth_vert:pU,depth_frag:mU,distance_vert:lU,distance_frag:dU,equirect_vert:uU,equirect_frag:cU,linedashed_vert:nU,linedashed_frag:sU,meshbasic_vert:iU,meshbasic_frag:oU,meshlambert_vert:aU,meshlambert_frag:rU,meshmatcap_vert:tU,meshmatcap_frag:eU,meshnormal_vert:JX,meshnormal_frag:QX,meshphong_vert:ZX,meshphong_frag:WX,meshphysical_vert:$X,meshphysical_frag:KX,meshtoon_vert:HX,meshtoon_frag:YX,points_vert:UX,points_frag:XX,shadow_vert:GX,shadow_frag:NX,sprite_vert:EX,sprite_frag:qX};class P6 extends cJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},W=[Z,Z,Z,Z,Z,Z];this.texture=new R6(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new s9(5,5,5),$=new $9({name:"CubemapFromEquirect",uniforms:E8(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:PJ,blending:K8});$.uniforms.tEquirect.value=Q;let K=new CJ(W,$),H=Q.minFilter;if(Q.minFilter===p8)Q.minFilter=uJ;return new M7(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,Z=!0,W=!0){let $=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,Z,W);J.setRenderTarget($)}}class uZ{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new M7(1,10,null),this._boxMesh=new CJ(new s9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let Z;if(J.mapping===H8||J.mapping===u9){if(this._cubemapMaterial===null)this._cubemapMaterial=i$(this._name);Z=this._cubemapMaterial,Z.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=s$(this._name);Z=this._equirectMaterial}return Z.uniforms.envMap.value=J,this.render(Q,0,Z),Q}render(J,Q,Z){let W=this._boxMesh,$=this._cubeCamera;W.material=Z,$.renderTarget=J,$.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),$.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=i$(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=s$(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function A6(J,Q,Z){return new P6(J,{minFilter:p8,generateMipmaps:Q,type:F9,colorSpace:HZ,depthBuffer:Z})}function l8(J,Q,Z){return new $9({name:J,uniforms:Q,vertexShader:h0.cube_vert,fragmentShader:Z,side:PJ,blending:K8,depthTest:!1,depthWrite:!1})}function s$(J){return l8(J+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function i$(J){return l8(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var FX=256,o$=256,DX=512;class DK{constructor(J){this._cubeMapGenerator=new uZ(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,Z=null){let W=Q*9-1,$=(W<0?Math.max(W+1,0):Math.pow(2,W))/64,K=Math.min(Math.max(G6(6/$),16),FX),H=Math.min(2*K,o$),Y=2/H,U=2/K,X=Math.max(Math.sqrt(Math.max($*$-U*U/3-Y*Y/6,0)),0.25*U);if(Z!==null&&Z.width!==K)Z.dispose(),Z=null;if(Z===null)Z=A6(K,!1,!1),Z.texture.minFilter=uJ;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=OX();let E=this._blurMaterial.uniforms;return E.envMap.value=G.texture,E.falloff.value=-0.5/(X*X),E.level.value=Math.log2(G.width/H),E.sourceSize.value=H,E.radius.value=K>16?Math.ceil(4*X/Y):0,this._cubeMapGenerator.render(Z,0,this._blurMaterial),Z}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,W=J.mapping===H8||J.mapping===u9?Q[0].width||Q[0].image.width:Q.width/8,$=Math.min(Math.max(G6(W),o$),DX);if(this._sourceTarget!==null&&this._sourceTarget.width!==$)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=A6($,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function OX(){return l8("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var E0={common:{diffuse:{value:new u0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new j0},alphaMap:{value:null},alphaMapTransform:{value:new j0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new j0}},envmap:{envMap:{value:null},envMapRotation:{value:new j0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new j0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new j0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new j0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new j0},normalScale:{value:new d0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new j0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new j0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new j0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new j0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new u0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new u0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new j0},alphaTest:{value:0},uvTransform:{value:new j0}},sprite:{diffuse:{value:new u0(16777215)},opacity:{value:1},center:{value:new d0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new j0},alphaMap:{value:null},alphaMapTransform:{value:new j0},alphaTest:{value:0}}},R9={basic:{uniforms:wJ([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.fog]),vertexShader:h0.meshbasic_vert,fragmentShader:h0.meshbasic_frag},lambert:{uniforms:wJ([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new u0(0)},envMapIntensity:{value:1}}]),vertexShader:h0.meshlambert_vert,fragmentShader:h0.meshlambert_frag},phong:{uniforms:wJ([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new u0(0)},specular:{value:new u0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:h0.meshphong_vert,fragmentShader:h0.meshphong_frag},standard:{uniforms:wJ([E0.common,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.roughnessmap,E0.metalnessmap,E0.fog,E0.lights,{emissive:{value:new u0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:h0.meshphysical_vert,fragmentShader:h0.meshphysical_frag},toon:{uniforms:wJ([E0.common,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.gradientmap,E0.fog,E0.lights,{emissive:{value:new u0(0)}}]),vertexShader:h0.meshtoon_vert,fragmentShader:h0.meshtoon_frag},matcap:{uniforms:wJ([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,{matcap:{value:null}}]),vertexShader:h0.meshmatcap_vert,fragmentShader:h0.meshmatcap_frag},points:{uniforms:wJ([E0.points,E0.fog]),vertexShader:h0.points_vert,fragmentShader:h0.points_frag},dashed:{uniforms:wJ([E0.common,E0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:h0.linedashed_vert,fragmentShader:h0.linedashed_frag},depth:{uniforms:wJ([E0.common,E0.displacementmap]),vertexShader:h0.depth_vert,fragmentShader:h0.depth_frag},normal:{uniforms:wJ([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,{opacity:{value:1}}]),vertexShader:h0.meshnormal_vert,fragmentShader:h0.meshnormal_frag},sprite:{uniforms:wJ([E0.sprite,E0.fog]),vertexShader:h0.sprite_vert,fragmentShader:h0.sprite_frag},background:{uniforms:{uvTransform:{value:new j0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:h0.background_vert,fragmentShader:h0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new j0}},vertexShader:h0.backgroundCube_vert,fragmentShader:h0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:h0.cube_vert,fragmentShader:h0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:h0.equirect_vert,fragmentShader:h0.equirect_frag},distance:{uniforms:wJ([E0.common,E0.displacementmap,{referencePosition:{value:new p},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:h0.distance_vert,fragmentShader:h0.distance_frag},shadow:{uniforms:wJ([E0.lights,E0.fog,{color:{value:new u0(0)},opacity:{value:1}}]),vertexShader:h0.shadow_vert,fragmentShader:h0.shadow_frag}};R9.physical={uniforms:wJ([R9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new j0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new j0},clearcoatNormalScale:{value:new d0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new j0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new j0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new j0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new j0},sheen:{value:0},sheenColor:{value:new u0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new j0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new j0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new j0},transmissionSamplerSize:{value:new d0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new j0},attenuationDistance:{value:0},attenuationColor:{value:new u0(0)},specularColor:{value:new u0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new j0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new j0},anisotropyVector:{value:new d0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new j0}}]),vertexShader:h0.meshphysical_vert,fragmentShader:h0.meshphysical_frag};var z6={r:0,b:0,g:0},RX=new $J,OK=new j0;OK.set(-1,0,0,0,1,0,0,0,1);function MX(J,Q,Z,W,$,K){let H=new u0(0),Y=$===!0?0:1,U,X,G=null,E=0,N=null,D=new WeakMap,L=null;function B(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let q=A.mapping;if((q===H8||q===u9||q===Y7||q===U7)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=F(P);else A=Q.get(A)}return A}function F(P){let A=P.background,q=D.get(P);if(q===void 0)q={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){q.texture.removeEventListener("dispose",q.onTextureDispose),q.texture=null,q.renderTarget.dispose(),q.renderTarget=null}},D.set(P,q);let k=P.backgroundBlurriness;if(q.texture!==A||q.version!==A.pmremVersion||q.blurriness!==k){let T=A.image;if(!(T&&(A.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(L===null)L=new DK(J);if(q.renderTarget=L.fromTexture(A,k,q.renderTarget),q.texture!==A){if(q.texture!==null)q.texture.removeEventListener("dispose",q.onTextureDispose);A.addEventListener("dispose",q.onTextureDispose),q.texture=A}q.version=A.pmremVersion,q.blurriness=k}return q.renderTarget.texture}function O(P){let A=!1,q=B(P);if(q===null)C(H,Y);else if(q&&q.isColor)C(q,1),A=!0;let k=J.xr.getEnvironmentBlendMode();if(k==="additive")Z.buffers.color.setClear(0,0,0,1,K);else if(k==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||A)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function z(P,A){let q=B(A);if(q&&q.isCubeTexture){if(X===void 0)X=new CJ(new s9(1,1,1),new $9({name:"BackgroundCubeMaterial",uniforms:E8(R9.backgroundCube.uniforms),vertexShader:R9.backgroundCube.vertexShader,fragmentShader:R9.backgroundCube.fragmentShader,side:PJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(k,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(X);if(X.material.uniforms.envMap.value=q,X.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4(RX.makeRotationFromEuler(A.backgroundRotation)).transpose(),q.isRenderTargetTexture===!1)X.material.uniforms.backgroundRotation.value.premultiply(OK);if(X.material.toneMapped=l0.getTransfer(q.colorSpace)!==t0,G!==q||E!==q.version||N!==J.toneMapping)X.material.needsUpdate=!0,G=q,E=q.version,N=J.toneMapping;X.layers.enableAll(),P.unshift(X,X.geometry,X.material,0,0,null)}else if(q&&q.isTexture){if(U===void 0)U=new CJ(new y9(2,2),new $9({name:"BackgroundMaterial",uniforms:E8(R9.background.uniforms),vertexShader:R9.background.vertexShader,fragmentShader:R9.background.fragmentShader,side:x8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(U);if(U.material.uniforms.t2D.value=q,U.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,U.material.toneMapped=l0.getTransfer(q.colorSpace)!==t0,q.matrixAutoUpdate===!0)q.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(q.matrix),G!==q||E!==q.version||N!==J.toneMapping)U.material.needsUpdate=!0,G=q,E=q.version,N=J.toneMapping;U.layers.enableAll(),P.unshift(U,U.geometry,U.material,0,0,null)}}function C(P,A){P.getRGB(z6,BZ(J)),Z.buffers.color.setClear(z6.r,z6.g,z6.b,A,K)}function I(){if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(D=new WeakMap,L!==null)L.dispose(),L=null}return{getClearColor:function(){return H},setClearColor:function(P,A=1){H.set(P),Y=A,C(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(P){Y=P,C(H,Y)},render:O,addToRenderList:z,dispose:I}}function LX(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},$=N(null),K=$,H=!1;function Y(j,l,h,f,s){let t=!1,b=E(j,f,h,l);if(K!==b)K=b,X(K.object);if(t=D(j,f,h,s),t)L(j,f,h,s);if(s!==null)Q.update(s,J.ELEMENT_ARRAY_BUFFER);if(t||H){if(H=!1,I(j,l,h,f),s!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(s).buffer)}}function U(){return J.createVertexArray()}function X(j){return J.bindVertexArray(j)}function G(j){return J.deleteVertexArray(j)}function E(j,l,h,f){let s=f.wireframe===!0,t=W[l.id];if(t===void 0)t={},W[l.id]=t;let b=j.isInstancedMesh===!0?j.id:0,J0=t[b];if(J0===void 0)J0={},t[b]=J0;let c=J0[h.id];if(c===void 0)c={},J0[h.id]=c;let r=c[s];if(r===void 0)r=N(U()),c[s]=r;return r}function N(j){let l=[],h=[],f=[];for(let s=0;s<Z;s++)l[s]=0,h[s]=0,f[s]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:l,enabledAttributes:h,attributeDivisors:f,object:j,attributes:{},index:null}}function D(j,l,h,f){let s=K.attributes,t=l.attributes,b=0,J0=h.getAttributes();for(let c in J0)if(J0[c].location>=0){let V0=s[c],O0=t[c];if(O0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)O0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)O0=j.instanceColor}if(V0===void 0)return!0;if(V0.attribute!==O0)return!0;if(O0&&V0.data!==O0.data)return!0;b++}if(K.attributesNum!==b)return!0;if(K.index!==f)return!0;return!1}function L(j,l,h,f){let s={},t=l.attributes,b=0,J0=h.getAttributes();for(let c in J0)if(J0[c].location>=0){let V0=t[c];if(V0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)V0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)V0=j.instanceColor}let O0={};if(O0.attribute=V0,V0&&V0.data)O0.data=V0.data;s[c]=O0,b++}K.attributes=s,K.attributesNum=b,K.index=f}function B(){let j=K.newAttributes;for(let l=0,h=j.length;l<h;l++)j[l]=0}function F(j){O(j,0)}function O(j,l){let{newAttributes:h,enabledAttributes:f,attributeDivisors:s}=K;if(h[j]=1,f[j]===0)J.enableVertexAttribArray(j),f[j]=1;if(s[j]!==l)J.vertexAttribDivisor(j,l),s[j]=l}function z(){let{newAttributes:j,enabledAttributes:l}=K;for(let h=0,f=l.length;h<f;h++)if(l[h]!==j[h])J.disableVertexAttribArray(h),l[h]=0}function C(j,l,h,f,s,t,b){if(b===!0)J.vertexAttribIPointer(j,l,h,s,t);else J.vertexAttribPointer(j,l,h,f,s,t)}function I(j,l,h,f){B();let s=f.attributes,t=h.getAttributes(),b=l.defaultAttributeValues;for(let J0 in t){let c=t[J0];if(c.location>=0){let r=s[J0];if(r===void 0){if(J0==="instanceMatrix"&&j.instanceMatrix)r=j.instanceMatrix;if(J0==="instanceColor"&&j.instanceColor)r=j.instanceColor}if(r!==void 0){let{normalized:V0,itemSize:O0}=r,o=Q.get(r);if(o===void 0)continue;let{buffer:Q0,type:L0,bytesPerElement:_0}=o,P0=L0===J.INT||L0===J.UNSIGNED_INT||r.gpuType===zQ;if(r.isInterleavedBufferAttribute){let k0=r.data,i0=k0.isInterleavedBuffer===!0?k0.stride:k0.itemSize,x0=r.offset;if(k0.isInstancedInterleavedBuffer||k0.isInstancedBufferAttribute){for(let v0=0;v0<c.locationSize;v0++)O(c.location+v0,k0.meshPerAttribute);if(j.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=k0.meshPerAttribute*k0.count}else for(let v0=0;v0<c.locationSize;v0++)F(c.location+v0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let v0=0;v0<c.locationSize;v0++)C(c.location+v0,O0/c.locationSize,L0,V0,i0*_0,(x0+O0/c.locationSize*v0)*_0,P0)}else{if(r.isInstancedBufferAttribute){for(let k0=0;k0<c.locationSize;k0++)O(c.location+k0,r.meshPerAttribute);if(j.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=r.meshPerAttribute*r.count}else for(let k0=0;k0<c.locationSize;k0++)F(c.location+k0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let k0=0;k0<c.locationSize;k0++)C(c.location+k0,O0/c.locationSize,L0,V0,O0*_0,O0/c.locationSize*k0*_0,P0)}}else if(b!==void 0){let V0=b[J0];if(V0!==void 0)switch(V0.length){case 2:J.vertexAttrib2fv(c.location,V0);break;case 3:J.vertexAttrib3fv(c.location,V0);break;case 4:J.vertexAttrib4fv(c.location,V0);break;default:J.vertexAttrib1fv(c.location,V0)}}}}z()}function P(){T();for(let j in W){let l=W[j];for(let h in l){let f=l[h];for(let s in f){let t=f[s];for(let b in t)G(t[b].object),delete t[b];delete f[s]}}delete W[j]}}function A(j){if(W[j.id]===void 0)return;let l=W[j.id];for(let h in l){let f=l[h];for(let s in f){let t=f[s];for(let b in t)G(t[b].object),delete t[b];delete f[s]}}delete W[j.id]}function q(j){for(let l in W){let h=W[l];for(let f in h){let s=h[f];if(s[j.id]===void 0)continue;let t=s[j.id];for(let b in t)G(t[b].object),delete t[b];delete s[j.id]}}}function k(j){for(let l in W){let h=W[l],f=j.isInstancedMesh===!0?j.id:0,s=h[f];if(s===void 0)continue;for(let t in s){let b=s[t];for(let J0 in b)G(b[J0].object),delete b[J0];delete s[t]}if(delete h[f],Object.keys(h).length===0)delete W[l]}}function T(){if(g(),H=!0,K===$)return;K=$,X(K.object)}function g(){$.geometry=null,$.program=null,$.wireframe=!1}return{setup:Y,reset:T,resetDefaultState:g,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:k,releaseStatesOfProgram:q,initAttributes:B,enableAttribute:F,disableUnusedAttributes:z}}function kX(J,Q,Z){let W;function $(U){W=U}function K(U,X){J.drawArrays(W,U,X),Z.update(X,W,1)}function H(U,X,G){if(G===0)return;J.drawArraysInstanced(W,U,X,G),Z.update(X,W,G)}function Y(U,X,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,U,0,X,0,G);let N=0;for(let D=0;D<G;D++)N+=X[D];Z.update(N,W,1)}this.setMode=$,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function VX(J,Q,Z,W){let $;function K(){if($!==void 0)return $;if(Q.has("EXT_texture_filter_anisotropic")===!0){let q=Q.get("EXT_texture_filter_anisotropic");$=J.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else $=0;return $}function H(q){if(q!==C9&&W.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(q){let k=q===F9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(q!==Z9&&q!==q9&&!k&&W.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function U(q){if(q==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";q="mediump"}if(q==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=Z.precision!==void 0?Z.precision:"highp",G=U(X);if(G!==X)w0("WebGLRenderer:",X,"not supported, using",G,"instead."),X=G;let E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=Z.logarithmicDepthBuffer===!0&&E===!1;if(Z.reversedDepthBuffer===!0&&E===!1)w0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&E===!0)w0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),C=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:U,textureFormatReadable:H,textureTypeReadable:Y,precision:X,logarithmicDepthBuffer:N,reversedDepthBuffer:E,maxTextures:D,maxVertexTextures:L,maxTextureSize:B,maxCubemapSize:F,maxAttributes:O,maxVertexUniforms:z,maxVaryings:C,maxFragmentUniforms:I,maxSamples:P,samples:A}}function BX(J){let Q=this,Z=null,W=0,$=!1,K=!1,H=new G9,Y=new j0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(E,N){let D=E.length!==0||N||W!==0||$;return $=N,W=E.length,D},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(E,N){Z=G(E,N,0)},this.setState=function(E,N,D){let{clippingPlanes:L,clipIntersection:B,clipShadows:F}=E,O=J.get(E);if(!$||L===null||L.length===0||K&&!F)if(K)G(null);else X();else{let z=K?0:W,C=z*4,I=O.clippingState||null;U.value=I,I=G(L,N,C,D);for(let P=0;P!==C;++P)I[P]=Z[P];O.clippingState=I,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=z}};function X(){if(U.value!==Z)U.value=Z,U.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(E,N,D,L){let B=E!==null?E.length:0,F=null;if(B!==0){if(F=U.value,L!==!0||F===null){let O=D+B*4,z=N.matrixWorldInverse;if(Y.getNormalMatrix(z),F===null||F.length<O)F=new Float32Array(O);for(let C=0,I=D;C!==B;++C,I+=4)H.copy(E[C]).applyMatrix4(z,Y),H.normal.toArray(F,I),F[I+3]=H.constant}U.value=F,U.needsUpdate=!0}return Q.numPlanes=B,Q.numIntersection=0,F}}var a$=256,zX=3,IX=20,RK=256,MK=16,AX=3,_X=new p,PX=new u0;class _6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uZ(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,Z=0.1,W=100,$={}){let{size:K=256,position:H=_X}=$,Y=this._renderer;this._setSize(K);let U=this._allocateTarget(),X=this._getSourceTarget(!0);if(Q>0)X.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:E,autoClearDepth:N,autoClearStencil:D}=Y,L=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,L===null)J.background=Y.getClearColor(PX);let B=new M7(Z,W,X);if(B.position.copy(H),B.update(Y,J),Y.autoClear=G,Y.autoClearColor=E,Y.autoClearDepth=N,Y.autoClearStencil=D,J.background=L,Q>0)X.texture.mipmapsAutoUpdate=!0,this._blur(U,Q);return this._applyPMREM(U),U}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(a$,G6(J))}_fromTexture(J,Q){if(J.mapping===H8||J.mapping===u9)this._setSize(J.image.length===0?a$:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let Z=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM(Z),Z}_allocateTarget(){let J=this._cubeSize,Q=A6(J,!1,!1),Z=Math.log2(J)-zX;for(let W=0;W<=Z;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==Q||J&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=A6(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=CX(),this._integrationMaterial=wX();let Q=this._cubeSize,Z=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let $=this._integrationMaterial.uniforms;$.envMap.value=this._sourceTarget.texture,$.sourceLod.value=Math.log2(Q/MK);for(let K=0;K<=Z;K++){let H=_6.lodToRoughness(K,Z);if(K>Z-AX)$.roughness.value=H,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(RK*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=Y,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=TX();let Z=this._blurMaterial,W=Z.uniforms,$=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=$.texture,this._cubeMapGenerator.render(J,0,Z),W.envMap.value=J.texture,this._cubeMapGenerator.render($,0,Z)}}function CX(){return l8("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${RK}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wX(){return l8("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:MK}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function TX(){return l8("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IX}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function SX(J){let Q=new WeakMap,Z=new WeakMap,W=null;function $(N,D=!1){if(N===null||N===void 0)return null;if(D)return H(N);return K(N)}function K(N){if(N&&N.isTexture){let D=N.mapping;if(D===Y7||D===U7)if(Q.has(N)){let L=Q.get(N).texture;return Y(L,N.mapping)}else{let L=N.image;if(L&&L.height>0){let B=new P6(L.height);return B.fromEquirectangularTexture(J,N),Q.set(N,B),N.addEventListener("dispose",X),Y(B.texture,N.mapping)}else return null}}return N}function H(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let D=N.mapping,L=D===Y7||D===U7,B=D===H8||D===u9;if(L||B){let F=Z.get(N),O=F!==void 0?F.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==O){if(W===null)W=new _6(J);return F=L?W.fromEquirectangular(N,F):W.fromCubemap(N,F),F.texture.pmremVersion=N.pmremVersion,Z.set(N,F),F.texture}else if(F!==void 0)return F.texture;else{let z=N.image;if(L&&z&&z.height>0||B&&z&&U(z)){if(W===null)W=new _6(J);return F=L?W.fromEquirectangular(N):W.fromCubemap(N),F.texture.pmremVersion=N.pmremVersion,Z.set(N,F),N.addEventListener("dispose",G),F.texture}else return null}}}return N}function Y(N,D){if(D===Y7)N.mapping=H8;else if(D===U7)N.mapping=u9;return N}function U(N){let D=0,L=6;for(let B=0;B<L;B++)if(N[B]!==void 0)D++;return D===L}function X(N){let D=N.target;D.removeEventListener("dispose",X);let L=Q.get(D);if(L!==void 0)Q.delete(D),L.dispose()}function G(N){let D=N.target;D.removeEventListener("dispose",G);let L=Z.get(D);if(L!==void 0)Z.delete(D),L.dispose()}function E(){if(Q=new WeakMap,Z=new WeakMap,W!==null)W.dispose(),W=null}return{get:$,dispose:E}}function jX(J){let Q={};function Z(W){if(Q[W]!==void 0)return Q[W];let $=J.getExtension(W);return Q[W]=$,$}return{has:function(W){return Z(W)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(W){let $=Z(W);if($===null)N9("WebGLRenderer: "+W+" extension not supported.");return $}}}function yX(J,Q,Z,W){let $={},K=new WeakMap,H=new FinalizationRegistry((L)=>delete $[L]);function Y(L){U(L.target)}function U(L){if(L.index!==null)Q.remove(L.index);for(let F in L.attributes)Q.remove(L.attributes[F]);L.removeEventListener("dispose",Y),delete $[L.id],H.unregister(L);let B=K.get(L);if(B)Q.remove(B),K.delete(L);if(W.releaseStatesOfGeometry(L),L.isInstancedBufferGeometry===!0)delete L._maxInstanceCount;Z.memory.geometries--}function X(L,B){if($[B.id]!==void 0)return B;return B.addEventListener("dispose",Y),$[B.id]=new WeakRef(B),H.register(B,B.id,B),Z.memory.geometries++,B}function G(L){let B=L.attributes;for(let F in B)Q.update(B[F],J.ARRAY_BUFFER)}function E(L){let B=L.index,F=L.attributes.position,O=0;if(F===void 0)return;let z=B!==null?B.count:F.count-1,I=new(F.count>=65535?D6:F6)(Math.ceil(z/3)*6,1),P=I.array;if(B!==null){let q=B.array;O=B.version;for(let k=0,T=0;k<z;k+=3){let g=q[k+0],j=q[k+1],l=q[k+2];P[T++]=g,P[T++]=j,P[T++]=j,P[T++]=l,P[T++]=l,P[T++]=g}}else{O=F.version;for(let q=0,k=0;q<z;q+=3){let T=q+0,g=q+1,j=q+2;P[k++]=T,P[k++]=g,P[k++]=g,P[k++]=j,P[k++]=j,P[k++]=T}}I.version=O;let A=K.get(L);if(A)Q.remove(A);K.set(L,I)}function N(L){let B=K.get(L);if(B){let F=L.index;if(F!==null){if(B.version<F.version)E(L)}}else E(L);return K.get(L)}function D(){for(let L in $){let B=$[L].deref();if(B!==void 0)U(B)}}return{get:X,update:G,getWireframeAttribute:N,dispose:D}}function vX(J,Q,Z){let W;function $(E){W=E}let K,H;function Y(E){K=E.type,H=E.bytesPerElement}function U(E,N){J.drawElements(W,N,K,E*H),Z.update(N,W,1)}function X(E,N,D){if(D===0)return;J.drawElementsInstanced(W,N,K,E*H,D),Z.update(N,W,D)}function G(E,N,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,N,0,K,E,0,D);let B=0;for(let F=0;F<D;F++)B+=N[F];Z.update(B,W,1)}this.setMode=$,this.setIndex=Y,this.render=U,this.renderInstances=X,this.renderMultiDraw=G}function fX(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,Y){switch(Z.calls++,H){case J.TRIANGLES:Z.triangles+=Y*(K/3);break;case J.LINES:Z.lines+=Y*(K/2);break;case J.LINE_STRIP:Z.lines+=Y*(K-1);break;case J.LINE_LOOP:Z.lines+=Y*K;break;case J.POINTS:Z.points+=Y*K;break;default:C0("WebGLInfo: Unknown draw mode:",H);break}}function $(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:$,update:W}}function hX(J,Q,Z){let W=new WeakMap,$=new WJ;function K(H,Y,U){let X=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,E=G!==void 0?G.length:0,N=W.get(Y);if(N===void 0||N.count!==E){let T=function(){q.dispose(),W.delete(Y),Y.removeEventListener("dispose",T)};if(N!==void 0)N.texture.dispose();let D=Y.morphAttributes.position!==void 0,L=Y.morphAttributes.normal!==void 0,B=Y.morphAttributes.color!==void 0,F=Y.morphAttributes.position||[],O=Y.morphAttributes.normal||[],z=Y.morphAttributes.color||[],C=0;if(D===!0)C=1;if(L===!0)C=2;if(B===!0)C=3;let I=Y.attributes.position.count*C,P=1;if(I>Q.maxTextureSize)P=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let A=new Float32Array(I*P*4*E),q=new N6(A,I,P,E);q.type=q9,q.needsUpdate=!0;let k=C*4;for(let g=0;g<E;g++){let j=F[g],l=O[g],h=z[g],f=I*P*4*g;for(let s=0;s<j.count;s++){let t=s*k;if(D===!0)$.fromBufferAttribute(j,s),A[f+t+0]=$.x,A[f+t+1]=$.y,A[f+t+2]=$.z,A[f+t+3]=0;if(L===!0)$.fromBufferAttribute(l,s),A[f+t+4]=$.x,A[f+t+5]=$.y,A[f+t+6]=$.z,A[f+t+7]=0;if(B===!0)$.fromBufferAttribute(h,s),A[f+t+8]=$.x,A[f+t+9]=$.y,A[f+t+10]=$.z,A[f+t+11]=h.itemSize===4?$.w:1}}N={count:E,texture:q,size:new d0(I,P)},W.set(Y,N),Y.addEventListener("dispose",T)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",H.morphTexture,Z);else{let D=0;for(let B=0;B<X.length;B++)D+=X[B];let L=Y.morphTargetsRelative?1:1-D;U.getUniforms().setValue(J,"morphTargetBaseInfluence",L),U.getUniforms().setValue(J,"morphTargetInfluences",X)}U.getUniforms().setValue(J,"morphTargetsTexture",N.texture,Z),U.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:K}}function bX(J,Q,Z,W,$){let K=new WeakMap;function H(X){let G=$.render.frame,E=X.geometry,N=Q.get(X,E);if(K.get(N)!==G)Q.update(N),K.set(N,G);if(X.isInstancedMesh){if(X.hasEventListener("dispose",U)===!1)X.addEventListener("dispose",U);if(K.get(X)!==G){if(Z.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)Z.update(X.instanceColor,J.ARRAY_BUFFER);K.set(X,G)}}if(X.isSkinnedMesh){let D=X.skeleton;if(K.get(D)!==G)D.update(),K.set(D,G)}return N}function Y(){K=new WeakMap}function U(X){let G=X.target;if(G.removeEventListener("dispose",U),W.releaseStatesOfObject(G),Z.remove(G.instanceMatrix),G.instanceColor!==null)Z.remove(G.instanceColor)}return{update:H,dispose:Y}}var xX={[DQ]:"LINEAR_TONE_MAPPING",[OQ]:"REINHARD_TONE_MAPPING",[RQ]:"CINEON_TONE_MAPPING",[MQ]:"ACES_FILMIC_TONE_MAPPING",[kQ]:"AGX_TONE_MAPPING",[VQ]:"NEUTRAL_TONE_MAPPING",[LQ]:"CUSTOM_TONE_MAPPING"};function gX(J,Q,Z,W,$,K){let H=new cJ(Q,Z,{type:J,depthBuffer:$,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,U=null,X=null,G=new W9;G.setAttribute("position",new kJ([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new kJ([0,2,0,0,2,0],2));let E=new zZ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new CJ(G,E),D=new hZ(-1,1,1,-1,0,1),L=null,B=null,F=!1,O,z=null,C=[],I=!1,P=performance.now();this.setSize=function(A,q){if(H.setSize(A,q),Y!==null)Y.setSize(A,q);if(U!==null)U.setSize(A,q);for(let k=0;k<C.length;k++){let T=C[k];if(T.setSize)T.setSize(A,q)}},this.setEffects=function(A){C=A,I=C.length>0&&C[0].isRenderPass===!0;let{width:q,height:k}=H;if(C.length>0&&Y===null)Y=new cJ(q,k,{type:F9,depthBuffer:!1,stencilBuffer:!1}),U=new cJ(q,k,{type:F9,depthBuffer:!1,stencilBuffer:!1});let T=$===!0&&C.some((g)=>g.needsDepthTexture===!0);if(T!==(H.depthTexture!==null)){if(T===!0&&X===null){if(X=new n9(q,k),K===!0)X.format=w9,X.type=Y8}H.dispose(),H.depthTexture=T?X:null,H.resolveDepthBuffer=T,H.storeMultisampledDepthBuffer=T}for(let g=0;g<C.length;g++){let j=C[g];if(j.setSize)j.setSize(q,k);if(T&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(X)}},this.begin=function(A,q){if(F)return!1;if(A.toneMapping===E9&&C.length===0)return!1;if(z=q,q!==null){let{width:k,height:T}=q;if(H.width!==k||H.height!==T)this.setSize(k,T)}if(I===!1)A.setRenderTarget(H);return O=A.toneMapping,A.toneMapping=E9,!0},this.hasRenderPass=function(){return I},this.end=function(A){A.toneMapping=O,F=!0;let q=performance.now(),k=(q-P)/1000;P=q;let T=H,g=Y;for(let j=0;j<C.length;j++){let l=C[j];if(l.enabled===!1)continue;if(l.render(A,g,T,k),l.needsSwap!==!1)T=g,g=g===Y?U:Y}if(L!==A.outputColorSpace||B!==A.toneMapping){if(L=A.outputColorSpace,B=A.toneMapping,E.defines={},l0.getTransfer(L)===t0)E.defines.SRGB_TRANSFER="";let j=xX[B];if(j)E.defines[j]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=T.texture,A.setRenderTarget(z),A.render(N,D),z=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(U!==null)U.dispose();if(X!==null)X.dispose();G.dispose(),E.dispose()}}var LK=new LJ,kK=new n9(1,1),VK=new M6(1),BK=new N6,zK=new RZ,IK=new R6,r$=[],t$=[],e$=new Float32Array(16),JK=new Float32Array(9),QK=new Float32Array(4);function d8(J,Q,Z){let W=J[0];if(W<=0||W>0)return J;let $=Q*Z,K=r$[$];if(K===void 0)K=new Float32Array($),r$[$]=K;if(Q!==0){W.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=Z,J[H].toArray(K,Y)}return K}function qJ(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,W=J.length;Z<W;Z++)if(J[Z]!==Q[Z])return!1;return!0}function FJ(J,Q){for(let Z=0,W=Q.length;Z<W;Z++)J[Z]=Q[Z]}function C6(J,Q){let Z=t$[Q];if(Z===void 0)Z=new Int32Array(Q),t$[Q]=Z;for(let W=0;W!==Q;++W)Z[W]=J.allocateTextureUnit();return Z}function pX(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function mX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(qJ(Z,Q))return;J.uniform2fv(this.addr,Q),FJ(Z,Q)}}function lX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(qJ(Z,Q))return;J.uniform3fv(this.addr,Q),FJ(Z,Q)}}function dX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(qJ(Z,Q))return;J.uniform4fv(this.addr,Q),FJ(Z,Q)}}function uX(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(qJ(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),FJ(Z,Q)}else{if(qJ(Z,W))return;QK.set(W),J.uniformMatrix2fv(this.addr,!1,QK),FJ(Z,W)}}function cX(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(qJ(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),FJ(Z,Q)}else{if(qJ(Z,W))return;JK.set(W),J.uniformMatrix3fv(this.addr,!1,JK),FJ(Z,W)}}function nX(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(qJ(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),FJ(Z,Q)}else{if(qJ(Z,W))return;e$.set(W),J.uniformMatrix4fv(this.addr,!1,e$),FJ(Z,W)}}function sX(J,Q){let Z=this.cache;if(Q=Number(Q),Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function iX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(qJ(Z,Q))return;J.uniform2iv(this.addr,Q),FJ(Z,Q)}}function oX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(qJ(Z,Q))return;J.uniform3iv(this.addr,Q),FJ(Z,Q)}}function aX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(qJ(Z,Q))return;J.uniform4iv(this.addr,Q),FJ(Z,Q)}}function rX(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function tX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(qJ(Z,Q))return;J.uniform2uiv(this.addr,Q),FJ(Z,Q)}}function eX(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(qJ(Z,Q))return;J.uniform3uiv(this.addr,Q),FJ(Z,Q)}}function JG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(qJ(Z,Q))return;J.uniform4uiv(this.addr,Q),FJ(Z,Q)}}function w6(J){if(J.version===0)J.compareFunction=GZ,J.needsUpdate=!0;return J}function QG(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=w6(kK);else K=LK;Z.setTexture2D(Q||K,$)}function ZG(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;Z.setTexture3D(Q||zK,$)}function WG(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=w6(VK);else K=IK;Z.setTextureCube(Q||K,$)}function $G(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;Z.setTexture2DArray(Q||BK,$)}function KG(J){switch(J){case 5126:return pX;case 35664:return mX;case 35665:return lX;case 35666:return dX;case 35674:return uX;case 35675:return cX;case 35676:return nX;case 5124:case 35670:return sX;case 35667:case 35671:return iX;case 35668:case 35672:return oX;case 35669:case 35673:return aX;case 5125:return rX;case 36294:return tX;case 36295:return eX;case 36296:return JG;case 35678:case 36198:case 36298:case 36306:case 35682:return QG;case 35679:case 36299:case 36307:return ZG;case 35680:case 36300:case 36308:case 36293:return WG;case 36289:case 36303:case 36311:case 36292:return $G}}function HG(J,Q){J.uniform1fv(this.addr,Q)}function YG(J,Q){let Z=d8(Q,this.size,2);J.uniform2fv(this.addr,Z)}function UG(J,Q){let Z=d8(Q,this.size,3);J.uniform3fv(this.addr,Z)}function XG(J,Q){let Z=d8(Q,this.size,4);J.uniform4fv(this.addr,Z)}function GG(J,Q){let Z=d8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function NG(J,Q){let Z=d8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function EG(J,Q){let Z=d8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function qG(J,Q){J.uniform1iv(this.addr,Q)}function FG(J,Q){J.uniform2iv(this.addr,Q)}function DG(J,Q){J.uniform3iv(this.addr,Q)}function OG(J,Q){J.uniform4iv(this.addr,Q)}function RG(J,Q){J.uniform1uiv(this.addr,Q)}function MG(J,Q){J.uniform2uiv(this.addr,Q)}function LG(J,Q){J.uniform3uiv(this.addr,Q)}function kG(J,Q){J.uniform4uiv(this.addr,Q)}function VG(J,Q,Z){let W=this.cache,$=Q.length,K=C6(Z,$);if(!qJ(W,K))J.uniform1iv(this.addr,K),FJ(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=w6(kK);else H=LK;for(let Y=0;Y!==$;++Y)Z.setTexture2D(Q[Y]||H,K[Y])}function BG(J,Q,Z){let W=this.cache,$=Q.length,K=C6(Z,$);if(!qJ(W,K))J.uniform1iv(this.addr,K),FJ(W,K);for(let H=0;H!==$;++H)Z.setTexture3D(Q[H]||zK,K[H])}function zG(J,Q,Z){let W=this.cache,$=Q.length,K=C6(Z,$);if(!qJ(W,K))J.uniform1iv(this.addr,K),FJ(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=w6(VK);else H=IK;for(let Y=0;Y!==$;++Y)Z.setTextureCube(Q[Y]||H,K[Y])}function IG(J,Q,Z){let W=this.cache,$=Q.length,K=C6(Z,$);if(!qJ(W,K))J.uniform1iv(this.addr,K),FJ(W,K);for(let H=0;H!==$;++H)Z.setTexture2DArray(Q[H]||BK,K[H])}function AG(J){switch(J){case 5126:return HG;case 35664:return YG;case 35665:return UG;case 35666:return XG;case 35674:return GG;case 35675:return NG;case 35676:return EG;case 5124:case 35670:return qG;case 35667:case 35671:return FG;case 35668:case 35672:return DG;case 35669:case 35673:return OG;case 5125:return RG;case 36294:return MG;case 36295:return LG;case 36296:return kG;case 35678:case 36198:case 36298:case 36306:case 35682:return VG;case 35679:case 36299:case 36307:return BG;case 35680:case 36300:case 36308:case 36293:return zG;case 36289:case 36303:case 36311:case 36292:return IG}}class AK{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=KG(Q.type)}}class _K{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=AG(Q.type)}}class PK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let W=this.seq;for(let $=0,K=W.length;$!==K;++$){let H=W[$];H.setValue(J,Q[H.id],Z)}}}var mZ=/(\w+)(\])?(\[|\.)?/g;function ZK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function _G(J,Q,Z){let W=J.name,$=W.length;mZ.lastIndex=0;while(!0){let K=mZ.exec(W),H=mZ.lastIndex,Y=K[1],U=K[2]==="]",X=K[3];if(U)Y=Y|0;if(X===void 0||X==="["&&H+2===$){ZK(Z,X===void 0?new AK(Y,J,Q):new _K(Y,J,Q));break}else{let E=Z.map[Y];if(E===void 0)E=new PK(Y),ZK(Z,E);Z=E}}}class V7{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<Z;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);_G(H,Y,this)}let W=[],$=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else $.push(K);if(W.length>0)this.seq=W.concat($)}setValue(J,Q,Z,W){let $=this.map[Q];if($!==void 0)$.setValue(J,Z,W)}setOptional(J,Q,Z){let W=Q[Z];if(W!==void 0)this.setValue(J,Z,W)}static upload(J,Q,Z,W){for(let $=0,K=Q.length;$!==K;++$){let H=Q[$],Y=Z[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let Z=[];for(let W=0,$=J.length;W!==$;++W){let K=J[W];if(K.id in Q)Z.push(K)}return Z}}function WK(J,Q,Z){let W=J.createShader(Q);return J.shaderSource(W,Z),J.compileShader(W),W}var PG=37297,CG=0;function wG(J,Q){let Z=J.split(`
`),W=[],$=Math.max(Q-6,0),K=Math.min(Q+6,Z.length);for(let H=$;H<K;H++){let Y=H+1;W.push(`${Y===Q?">":" "} ${Y}: ${Z[H]}`)}return W.join(`
`)}var $K=new j0;function TG(J){l0._getMatrix($K,l0.workingColorSpace,J);let Q=`mat3( ${$K.elements.map((Z)=>Z.toFixed(4))} )`;switch(l0.getTransfer(J)){case YZ:return[Q,"LinearTransferOETF"];case t0:return[Q,"sRGBTransferOETF"];default:return w0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function KK(J,Q,Z){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return Z.toUpperCase()+`

`+K+`

`+wG(J.getShaderSource(Q),Y)}else return K}function SG(J,Q){let Z=TG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jG={[DQ]:"Linear",[OQ]:"Reinhard",[RQ]:"Cineon",[MQ]:"ACESFilmic",[kQ]:"AgX",[VQ]:"Neutral",[LQ]:"Custom"};function yG(J,Q){let Z=jG[Q];if(Z===void 0)return w0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var I6=new p;function vG(){l0.getLuminanceCoefficients(I6);let J=I6.x.toFixed(4),Q=I6.y.toFixed(4),Z=I6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function fG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(k7).join(`
`)}function hG(J){let Q=[];for(let Z in J){let W=J[Z];if(W===!1)continue;Q.push("#define "+Z+" "+W)}return Q.join(`
`)}function bG(J,Q){let Z={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let $=0;$<W;$++){let K=J.getActiveAttrib(Q,$),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;Z[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return Z}function k7(J){return J!==""}function HK(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function YK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var xG=/^[ \t]*#include +<([\w\d./]+)>/gm;function dZ(J){return J.replace(xG,gG)}function gG(J,Q){let Z=h0[Q];if(Z===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return dZ(Z)}var pG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function UK(J){return J.replace(pG,mG)}function mG(J,Q,Z,W){let $="";for(let K=parseInt(Q);K<parseInt(Z);K++)$+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return $}function XK(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var lG={[$7]:"SHADOWMAP_TYPE_PCF",[b8]:"SHADOWMAP_TYPE_VSM"};function dG(J){return lG[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uG={[u9]:"ENVMAP_MODE_REFRACTION"};function cG(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return uG[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nG={[M$]:"ENVMAP_BLENDING_MULTIPLY",[L$]:"ENVMAP_BLENDING_MIX",[k$]:"ENVMAP_BLENDING_ADD"};function sG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return nG[J.combine]||"ENVMAP_BLENDING_NONE"}function iG(J,Q,Z,W){let $=J.getContext(),K=Z.defines,H=Z.vertexShader,Y=Z.fragmentShader,U=dG(Z),X=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=cG(Z),E=sG(Z),N=fG(Z),D=hG(K),L=$.createProgram(),B,F,O=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(B=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D].filter(k7).join(`
`),B.length>0)B+=`
`;if(F=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D].filter(k7).join(`
`),F.length>0)F+=`
`}else B=[XK(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(k7).join(`
`),F=[XK(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+X:"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+E:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==E9?"#define TONE_MAPPING":"",Z.toneMapping!==E9?h0.tonemapping_pars_fragment:"",Z.toneMapping!==E9?yG("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",h0.colorspace_pars_fragment,SG("linearToOutputTexel",Z.outputColorSpace),vG(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(k7).join(`
`);if(H=dZ(H),H=HK(H,Z),H=YK(H,Z),Y=dZ(Y),Y=HK(Y,Z),Y=YK(Y,Z),H=UK(H),Y=UK(Y),Z.isRawShaderMaterial!==!0)O=`#version 300 es
`,B=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,F=["#define varying in",Z.glslVersion===NZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===NZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let z=O+B+H,C=O+F+Y,I=WK($,$.VERTEX_SHADER,z),P=WK($,$.FRAGMENT_SHADER,C);if($.attachShader(L,I),$.attachShader(L,P),Z.index0AttributeName!==void 0)$.bindAttribLocation(L,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)$.bindAttribLocation(L,0,"position");$.linkProgram(L);function A(g){if(J.debug.checkShaderErrors){let j=$.getProgramInfoLog(L)||"",l=$.getShaderInfoLog(I)||"",h=$.getShaderInfoLog(P)||"",f=j.trim(),s=l.trim(),t=h.trim(),b=!0,J0=!0;if($.getProgramParameter(L,$.LINK_STATUS)===!1)if(b=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError($,L,I,P);else{let c=KK($,I,"vertex"),r=KK($,P,"fragment");C0("WebGLProgram: Shader Error "+$.getError()+" - VALIDATE_STATUS "+$.getProgramParameter(L,$.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+f+`
`+c+`
`+r)}else if(f!=="")w0("WebGLProgram: Program Info Log:",f);else if(s===""||t==="")J0=!1;if(J0)g.diagnostics={runnable:b,programLog:f,vertexShader:{log:s,prefix:B},fragmentShader:{log:t,prefix:F}}}$.deleteShader(I),$.deleteShader(P),q=new V7($,L),k=bG($,L)}let q;this.getUniforms=function(){if(q===void 0)A(this);return q};let k;this.getAttributes=function(){if(k===void 0)A(this);return k};let T=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=$.getProgramParameter(L,PG);return T},this.destroy=function(){W.releaseStatesOfProgram(this),$.deleteProgram(L),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=CG++,this.cacheKey=Q,this.usedTimes=1,this.program=L,this.vertexShader=I,this.fragmentShader=P,this}var oG=0;class CK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,Z){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has(Z)===!1)W.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new wK(J),Q.set(J,Z);return Z}}class wK{constructor(J){this.id=oG++,this.code=J,this.usedTimes=0}}function aG(J){return J===X8||J===U6||J===X6}function rG(J,Q,Z,W,$,K){let H=new E6,Y=new CK,U=new Set,X=[],G=new Map,E=W.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(q){if(U.add(q),q===0)return"uv";return`uv${q}`}function L(q,k,T,g,j,l){let h=g.fog,f=j.geometry,s=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?g.environment:null,t=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,b=Q.get(q.envMap||s,t),J0=N[q.type],c=W.precision;if(q.precision!==null){if(c=W.getMaxPrecision(q.precision),c!==q.precision)w0("WebGLProgram.getParameters:",q.precision,"not supported, using",c,"instead.")}let r=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,V0=r!==void 0?r.length:0,O0=0;if(f.morphAttributes.position!==void 0)O0=1;if(f.morphAttributes.normal!==void 0)O0=2;if(f.morphAttributes.color!==void 0)O0=3;let o,Q0,L0,_0;if(J0){let N0=R9[J0];o=N0.vertexShader,Q0=N0.fragmentShader}else{o=q.vertexShader,Q0=q.fragmentShader;let N0=Y.getVertexShaderStage(q),b0=Y.getFragmentShaderStage(q);Y.update(q,N0,b0),L0=N0.id,_0=b0.id}let P0=J.getRenderTarget(),k0=J.state.buffers.depth.getReversed(),i0=j.isInstancedMesh===!0,x0=j.isBatchedMesh===!0,v0=!!q.map,QJ=!!q.matcap,n0=!!b,HJ=n0&&b.isPMREMTexture===!0,XJ=!!q.aoMap,RJ=!!q.lightMap,iJ=!!q.bumpMap&&q.wireframe===!1,YJ=!!q.normalMap,MJ=!!q.displacementMap,vJ=!!q.emissiveMap,TJ=!!q.metalnessMap,oJ=!!q.roughnessMap,S=q.anisotropy>0,aJ=q.clearcoat>0,a0=q.diffuseRoughness>0,DJ=q.dispersion>0,X0=q.retroreflectivity>0,e0=q.iridescence>0,T0=q.sheen>0,y0=q.transmission>0,BJ=S&&!!q.anisotropyMap,V=aJ&&!!q.clearcoatMap,R=aJ&&!!q.clearcoatNormalMap,y=aJ&&!!q.clearcoatRoughnessMap,e=a0&&!!q.diffuseRoughnessMap,i=e0&&!!q.iridescenceMap,W0=e0&&!!q.iridescenceThicknessMap,H0=T0&&!!q.sheenColorMap,d=T0&&!!q.sheenRoughnessMap,n=!!q.specularMap,K0=!!q.specularColorMap,I0=!!q.specularIntensityMap,_=y0&&!!q.transmissionMap,u=y0&&!!q.thicknessMap,a=!!q.gradientMap,Z0=!!q.alphaMap,G0=q.alphaTest>0,q0=!!q.alphaHash,D0=!!q.extensions,$0=E9;if(q.toneMapped){if(P0===null||P0.isXRRenderTarget===!0)$0=J.toneMapping}let f0=HJ?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,z0={shaderID:J0,shaderType:q.type,shaderName:q.name,vertexShader:o,fragmentShader:Q0,defines:q.defines,customVertexShaderID:L0,customFragmentShaderID:_0,isRawShaderMaterial:q.isRawShaderMaterial===!0,glslVersion:q.glslVersion,precision:c,batching:x0,batchingColor:x0&&j._colorsTexture!==null,instancing:i0,instancingColor:i0&&j.instanceColor!==null,instancingMorph:i0&&j.morphTexture!==null,outputColorSpace:P0===null?J.outputColorSpace:P0.isXRRenderTarget===!0?P0.texture.colorSpace:l0.workingColorSpace,alphaToCoverage:!!q.alphaToCoverage,map:v0,matcap:QJ,envMap:n0,envMapMode:n0&&b.mapping,envMapPMREM:HJ,envMapMaxLod:HJ?f0.length-1:null,envMapSize:HJ?f0[0].width:null,aoMap:XJ,lightMap:RJ,bumpMap:iJ,normalMap:YJ,displacementMap:MJ,emissiveMap:vJ,normalMapObjectSpace:YJ&&q.normalMapType===S$,normalMapTangentSpace:YJ&&q.normalMapType===KZ,packedNormalMap:YJ&&q.normalMapType===KZ&&aG(q.normalMap.format),metalnessMap:TJ,roughnessMap:oJ,anisotropy:S,anisotropyMap:BJ,clearcoat:aJ,clearcoatMap:V,clearcoatNormalMap:R,clearcoatRoughnessMap:y,diffuseRoughness:a0,diffuseRoughnessMap:e,dispersion:DJ,retroreflection:X0,iridescence:e0,iridescenceMap:i,iridescenceThicknessMap:W0,sheen:T0,sheenColorMap:H0,sheenRoughnessMap:d,specularMap:n,specularColorMap:K0,specularIntensityMap:I0,transmission:y0,transmissionMap:_,thicknessMap:u,gradientMap:a,opaque:q.transparent===!1&&q.blending===K7&&q.alphaToCoverage===!1,alphaMap:Z0,alphaTest:G0,alphaHash:q0,combine:q.combine,mapUv:v0&&D(q.map.channel),aoMapUv:XJ&&D(q.aoMap.channel),lightMapUv:RJ&&D(q.lightMap.channel),bumpMapUv:iJ&&D(q.bumpMap.channel),normalMapUv:YJ&&D(q.normalMap.channel),displacementMapUv:MJ&&D(q.displacementMap.channel),emissiveMapUv:vJ&&D(q.emissiveMap.channel),metalnessMapUv:TJ&&D(q.metalnessMap.channel),roughnessMapUv:oJ&&D(q.roughnessMap.channel),anisotropyMapUv:BJ&&D(q.anisotropyMap.channel),clearcoatMapUv:V&&D(q.clearcoatMap.channel),clearcoatNormalMapUv:R&&D(q.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:y&&D(q.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e&&D(q.diffuseRoughnessMap.channel),iridescenceMapUv:i&&D(q.iridescenceMap.channel),iridescenceThicknessMapUv:W0&&D(q.iridescenceThicknessMap.channel),sheenColorMapUv:H0&&D(q.sheenColorMap.channel),sheenRoughnessMapUv:d&&D(q.sheenRoughnessMap.channel),specularMapUv:n&&D(q.specularMap.channel),specularColorMapUv:K0&&D(q.specularColorMap.channel),specularIntensityMapUv:I0&&D(q.specularIntensityMap.channel),transmissionMapUv:_&&D(q.transmissionMap.channel),thicknessMapUv:u&&D(q.thicknessMap.channel),alphaMapUv:Z0&&D(q.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(YJ||S),vertexNormals:!!f.attributes.normal,vertexColors:q.vertexColors,vertexAlphas:q.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!f.attributes.uv&&(v0||Z0),fog:!!h,useFog:q.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:q.wireframe===!1&&(q.flatShading===!0||f.attributes.normal===void 0&&YJ===!1&&(q.isMeshLambertMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isMeshPhysicalMaterial)),sizeAttenuation:q.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:k0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:f.attributes.position!==void 0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:V0,morphTextureStride:O0,numSunLights:k.sun.length,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numSunLightShadows:k.sunShadowMap.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbeGrids:l.filter((N0)=>N0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:q.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:$0,decodeVideoTexture:v0&&q.map.isVideoTexture===!0&&l0.getTransfer(q.map.colorSpace)===t0,decodeVideoTextureEmissive:vJ&&q.emissiveMap.isVideoTexture===!0&&l0.getTransfer(q.emissiveMap.colorSpace)===t0,premultipliedAlpha:q.premultipliedAlpha,doubleSided:q.side===dJ,flipSided:q.side===PJ,useDepthPacking:q.depthPacking>=0,depthPacking:q.depthPacking||0,index0AttributeName:q.index0AttributeName,extensionClipCullDistance:D0&&q.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(D0&&q.extensions.multiDraw===!0||x0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:q.customProgramCacheKey()};return z0.vertexUv1s=U.has(1),z0.vertexUv2s=U.has(2),z0.vertexUv3s=U.has(3),U.clear(),z0}function B(q){let k=[];if(q.shaderID)k.push(q.shaderID);else k.push(q.customVertexShaderID),k.push(q.customFragmentShaderID);if(q.defines!==void 0)for(let T in q.defines)k.push(T),k.push(q.defines[T]);if(q.isRawShaderMaterial===!1)F(k,q),O(k,q);return k.push(q.customProgramCacheKey),k.join()}function F(q,k){q.push(k.precision),q.push(k.outputColorSpace),q.push(k.envMapMode),q.push(k.envMapPMREM),q.push(k.envMapMaxLod),q.push(k.envMapSize),q.push(k.mapUv),q.push(k.alphaMapUv),q.push(k.lightMapUv),q.push(k.aoMapUv),q.push(k.bumpMapUv),q.push(k.normalMapUv),q.push(k.displacementMapUv),q.push(k.emissiveMapUv),q.push(k.metalnessMapUv),q.push(k.roughnessMapUv),q.push(k.anisotropyMapUv),q.push(k.clearcoatMapUv),q.push(k.clearcoatNormalMapUv),q.push(k.clearcoatRoughnessMapUv),q.push(k.diffuseRoughnessMapUv),q.push(k.iridescenceMapUv),q.push(k.iridescenceThicknessMapUv),q.push(k.sheenColorMapUv),q.push(k.sheenRoughnessMapUv),q.push(k.specularMapUv),q.push(k.specularColorMapUv),q.push(k.specularIntensityMapUv),q.push(k.transmissionMapUv),q.push(k.thicknessMapUv),q.push(k.combine),q.push(k.fogExp2),q.push(k.sizeAttenuation),q.push(k.morphTargetsCount),q.push(k.numSunLights),q.push(k.numDirLights),q.push(k.numPointLights),q.push(k.numSpotLights),q.push(k.numSpotLightMaps),q.push(k.numHemiLights),q.push(k.numRectAreaLights),q.push(k.numSunLightShadows),q.push(k.numDirLightShadows),q.push(k.numPointLightShadows),q.push(k.numSpotLightShadows),q.push(k.numSpotLightShadowsWithMaps),q.push(k.numLightProbeGrids),q.push(k.shadowMapType),q.push(k.toneMapping),q.push(k.numClippingPlanes),q.push(k.numClipIntersection),q.push(k.depthPacking)}function O(q,k){if(H.disableAll(),k.instancing)H.enable(0);if(k.instancingColor)H.enable(1);if(k.instancingMorph)H.enable(2);if(k.matcap)H.enable(3);if(k.envMap)H.enable(4);if(k.normalMapObjectSpace)H.enable(5);if(k.normalMapTangentSpace)H.enable(6);if(k.clearcoat)H.enable(7);if(k.iridescence)H.enable(8);if(k.alphaTest)H.enable(9);if(k.vertexColors)H.enable(10);if(k.vertexAlphas)H.enable(11);if(k.vertexUv1s)H.enable(12);if(k.vertexUv2s)H.enable(13);if(k.vertexUv3s)H.enable(14);if(k.vertexTangents)H.enable(15);if(k.anisotropy)H.enable(16);if(k.alphaHash)H.enable(17);if(k.batching)H.enable(18);if(k.dispersion)H.enable(19);if(k.retroreflection)H.enable(24);if(k.diffuseRoughness)H.enable(25);if(k.batchingColor)H.enable(20);if(k.gradientMap)H.enable(21);if(k.packedNormalMap)H.enable(22);if(k.vertexNormals)H.enable(23);if(q.push(H.mask),H.disableAll(),k.fog)H.enable(0);if(k.useFog)H.enable(1);if(k.flatShading)H.enable(2);if(k.logarithmicDepthBuffer)H.enable(3);if(k.reversedDepthBuffer)H.enable(4);if(k.skinning)H.enable(5);if(k.morphTargets)H.enable(6);if(k.morphNormals)H.enable(7);if(k.morphColors)H.enable(8);if(k.premultipliedAlpha)H.enable(9);if(k.shadowMapEnabled)H.enable(10);if(k.doubleSided)H.enable(11);if(k.flipSided)H.enable(12);if(k.useDepthPacking)H.enable(13);if(k.dithering)H.enable(14);if(k.transmission)H.enable(15);if(k.sheen)H.enable(16);if(k.opaque)H.enable(17);if(k.pointsUvs)H.enable(18);if(k.decodeVideoTexture)H.enable(19);if(k.decodeVideoTextureEmissive)H.enable(20);if(k.alphaToCoverage)H.enable(21);if(k.numLightProbeGrids>0)H.enable(22);if(k.hasPositionAttribute)H.enable(23);q.push(H.mask)}function z(q){let k=N[q.type],T;if(k){let g=R9[k];T=l$.clone(g.uniforms)}else T=q.uniforms;return T}function C(q,k){let T=G.get(k);if(T!==void 0)++T.usedTimes;else T=new iG(J,k,q,$),X.push(T),G.set(k,T);return T}function I(q){if(--q.usedTimes===0){let k=X.indexOf(q);X[k]=X[X.length-1],X.pop(),G.delete(q.cacheKey),q.destroy()}}function P(q){Y.remove(q)}function A(){Y.dispose()}return{getParameters:L,getProgramCacheKey:B,getUniforms:z,acquireProgram:C,releaseProgram:I,releaseShaderCache:P,programs:X,dispose:A}}function tG(){let J=new WeakMap;function Q(H){return J.has(H)}function Z(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function W(H){J.delete(H)}function $(H,Y,U){J.get(H)[Y]=U}function K(){J=new WeakMap}return{has:Q,get:Z,remove:W,update:$,dispose:K}}function eG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function GK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function NK(){let J=[],Q=0,Z=[],W=[],$=[];function K(){Q=0,Z.length=0,W.length=0,$.length=0}function H(N){let D=0;if(N.isInstancedMesh)D+=2;if(N.isSkinnedMesh)D+=1;return D}function Y(N,D,L,B,F,O){let z=J[Q];if(z===void 0)z={id:N.id,object:N,geometry:D,material:L,materialVariant:H(N),groupOrder:B,renderOrder:N.renderOrder,z:F,group:O},J[Q]=z;else z.id=N.id,z.object=N,z.geometry=D,z.material=L,z.materialVariant=H(N),z.groupOrder=B,z.renderOrder=N.renderOrder,z.z=F,z.group=O;return Q++,z}function U(N,D,L,B,F,O,z){if(z.reversedDepth===!0)F=-F;let C=Y(N,D,L,B,F,O);if(L.transmission>0)W.push(C);else if(L.transparent===!0)$.push(C);else Z.push(C)}function X(N,D,L,B,F,O){let z=Y(N,D,L,B,F,O);if(L.transmission>0)W.unshift(z);else if(L.transparent===!0)$.unshift(z);else Z.unshift(z)}function G(N,D){if(Z.length>1)Z.sort(N||eG);if(W.length>1)W.sort(D||GK);if($.length>1)$.sort(D||GK)}function E(){for(let N=Q,D=J.length;N<D;N++){let L=J[N];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:Z,transmissive:W,transparent:$,init:K,push:U,unshift:X,finish:E,sort:G}}function JN(){let J=new WeakMap;function Q(W,$){let K=J.get(W),H;if(K===void 0)H=new NK,J.set(W,[H]);else if($>=K.length)H=new NK,K.push(H);else H=K[$];return H}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function QN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={direction:new p,color:new u0};break;case"SpotLight":Z={position:new p,direction:new p,color:new u0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new p,color:new u0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new p,skyColor:new u0,groundColor:new u0};break;case"RectAreaLight":Z={color:new u0,position:new p,halfWidth:new p,halfHeight:new p};break}return J[Q.id]=Z,Z}}}function ZN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var WN=0;function $N(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function KN(J){let Q=new QN,Z=ZN(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},$=new p,K=new $J,H=new $J;function Y(X){let G=0,E=0,N=0,D=0,L=0,B=0,F=0,O=0,z=0,C=0,I=0,P=0,A=0,q=0,k=0,T=0;X.sort($N);for(let j=0,l=X.length;j<l;j++){let h=X[j],f=h.color,s=h.intensity,t=h.distance,b=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===X8)b=h.shadow.map.texture;else b=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)G+=f.r*s,E+=f.g*s,N+=f.b*s;else if(h.isSunLight){let J0=Q.get(h);if(J0.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let c=h.shadow,r=Z.get(h);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),W.sunShadow[L]=r,W.sunShadowMap[L]=b;let V0=c.getViewportCount();for(let O0=0;O0<V0;O0++)W.sunShadowMatrix[B+O0]=c.getMatrix(O0),W.sunShadowCascade[B+O0]=c._cascadeData[O0];B+=V0,L++}W.sun[D]=J0,D++}else if(h.isDirectionalLight){let J0=Q.get(h);if(J0.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let c=h.shadow,r=Z.get(h);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,W.directionalShadow[F]=r,W.directionalShadowMap[F]=b,W.directionalShadowMatrix[F]=h.shadow.matrix,P++}W.directional[F]=J0,F++}else if(h.isSpotLight){let J0=Q.get(h);J0.position.setFromMatrixPosition(h.matrixWorld),J0.color.copy(f).multiplyScalar(s),J0.distance=t,J0.coneCos=Math.cos(h.angle),J0.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),J0.decay=h.decay,W.spot[z]=J0;let c=h.shadow;if(h.map){if(W.spotLightMap[k]=h.map,k++,c.updateMatrices(h),h.castShadow)T++}if(W.spotLightMatrix[z]=c.matrix,h.castShadow){let r=Z.get(h);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,W.spotShadow[z]=r,W.spotShadowMap[z]=b,q++}z++}else if(h.isRectAreaLight){let J0=Q.get(h);J0.color.copy(f).multiplyScalar(s),J0.halfWidth.set(h.width*0.5,0,0),J0.halfHeight.set(0,h.height*0.5,0),W.rectArea[C]=J0,C++}else if(h.isPointLight){let J0=Q.get(h);if(J0.color.copy(h.color).multiplyScalar(h.intensity),J0.distance=h.distance,J0.decay=h.decay,h.castShadow){let c=h.shadow,r=Z.get(h);r.shadowIntensity=c.intensity,r.shadowBias=c.bias,r.shadowNormalBias=c.normalBias,r.shadowRadius=c.radius,r.shadowMapSize=c.mapSize,r.shadowCameraNear=c.camera.near,r.shadowCameraFar=c.camera.far,W.pointShadow[O]=r,W.pointShadowMap[O]=b,W.pointShadowMatrix[O]=h.shadow.matrix,A++}W.point[O]=J0,O++}else if(h.isHemisphereLight){let J0=Q.get(h);J0.skyColor.copy(h.color).multiplyScalar(s),J0.groundColor.copy(h.groundColor).multiplyScalar(s),W.hemi[I]=J0,I++}}if(C>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=E0.LTC_FLOAT_1,W.rectAreaLTC2=E0.LTC_FLOAT_2;else W.rectAreaLTC1=E0.LTC_HALF_1,W.rectAreaLTC2=E0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=E,W.ambient[2]=N;let g=W.hash;if(g.sunLength!==D||g.directionalLength!==F||g.pointLength!==O||g.spotLength!==z||g.rectAreaLength!==C||g.hemiLength!==I||g.numSunShadows!==L||g.numDirectionalShadows!==P||g.numPointShadows!==A||g.numSpotShadows!==q||g.numSpotMaps!==k)W.sun.length=D,W.directional.length=F,W.spot.length=z,W.rectArea.length=C,W.point.length=O,W.hemi.length=I,W.sunShadow.length=L,W.sunShadowMap.length=L,W.sunShadowMatrix.length=B,W.sunShadowCascade.length=B,W.directionalShadow.length=P,W.directionalShadowMap.length=P,W.directionalShadowMatrix.length=P,W.pointShadow.length=A,W.pointShadowMap.length=A,W.pointShadowMatrix.length=A,W.spotShadow.length=q,W.spotShadowMap.length=q,W.spotLightMatrix.length=q+k-T,W.spotLightMap.length=k,W.numSpotLightShadowsWithMaps=T,g.sunLength=D,g.directionalLength=F,g.pointLength=O,g.spotLength=z,g.rectAreaLength=C,g.hemiLength=I,g.numSunShadows=L,g.numDirectionalShadows=P,g.numPointShadows=A,g.numSpotShadows=q,g.numSpotMaps=k,W.version=WN++}function U(X,G){let E=0,N=0,D=0,L=0,B=0,F=0,O=G.matrixWorldInverse;for(let z=0,C=X.length;z<C;z++){let I=X[z];if(I.isSunLight){let P=W.sun[E];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(O),E++}else if(I.isDirectionalLight){let P=W.directional[N];P.direction.setFromMatrixPosition(I.matrixWorld),$.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub($),P.direction.transformDirection(O),N++}else if(I.isSpotLight){let P=W.spot[L];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(O),P.direction.setFromMatrixPosition(I.matrixWorld),$.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub($),P.direction.transformDirection(O),L++}else if(I.isRectAreaLight){let P=W.rectArea[B];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(O),H.identity(),K.copy(I.matrixWorld),K.premultiply(O),H.extractRotation(K),P.halfWidth.set(I.width*0.5,0,0),P.halfHeight.set(0,I.height*0.5,0),P.halfWidth.applyMatrix4(H),P.halfHeight.applyMatrix4(H),B++}else if(I.isPointLight){let P=W.point[D];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(O),D++}else if(I.isHemisphereLight){let P=W.hemi[F];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(O),F++}}}return{setup:Y,setupView:U,state:W}}function EK(J){let Q=new KN(J),Z=[],W=[],$=[];function K(E){G.camera=E,Z.length=0,W.length=0,$.length=0}function H(E){if(E.isLightProbeGrid)$.push(E);else Z.push(E)}function Y(E){W.push(E)}function U(){Q.setup(Z),$.sort((E,N)=>E.priority-N.priority||E.id-N.id)}function X(E){Q.setupView(Z,E)}let G={lightsArray:Z,shadowsArray:W,lightProbeGridArray:$,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:U,setupLightsView:X,pushLight:H,pushShadow:Y}}function HN(J){let Q=new WeakMap;function Z($,K=0){let H=Q.get($),Y;if(H===void 0)Y=new EK(J),Q.set($,[Y]);else if(K>=H.length)Y=new EK(J),H.push(Y);else Y=H[K];return Y}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var YN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UN=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XN=[new p(1,0,0),new p(-1,0,0),new p(0,1,0),new p(0,-1,0),new p(0,0,1),new p(0,0,-1)],GN=[new p(0,-1,0),new p(0,-1,0),new p(0,0,1),new p(0,0,-1),new p(0,-1,0),new p(0,-1,0)],qK=new $J,L7=new p,lZ=new p;function NN(J,Q,Z){let W=new h8,$=new d0,K=new d0,H=new WJ,Y=new IZ,U=new AZ,X={},G=Z.maxTextureSize,E={[x8]:PJ,[PJ]:x8,[dJ]:dJ},N=new $9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new d0},radius:{value:4}},vertexShader:YN,fragmentShader:UN}),D=N.clone();D.defines.HORIZONTAL_PASS=1;let L=new W9;L.setAttribute("position",new P9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let B=new CJ(L,N),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$7;let O=this.type;this.render=function(A,q,k){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(A.length===0)return;if(this.type===uW)w0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$7;let T=J.getRenderTarget(),g=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),l=J.state;if(l.setBlending(K8),l.buffers.depth.getReversed()===!0)l.buffers.color.setClear(0,0,0,0);else l.buffers.color.setClear(1,1,1,1);l.buffers.depth.setTest(!0),l.setScissorTest(!1);let h=O!==this.type;if(h)q.traverse(function(f){if(f.material)if(Array.isArray(f.material))f.material.forEach((s)=>s.needsUpdate=!0);else f.material.needsUpdate=!0});for(let f=0,s=A.length;f<s;f++){let t=A[f],b=t.shadow;if(b===void 0){w0("WebGLShadowMap:",t,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;$.copy(b.mapSize);let J0=b.getFrameExtents();if($.multiply(J0),K.copy(b.mapSize),$.x>G||$.y>G){if($.x>G)K.x=Math.floor(G/J0.x),$.x=K.x*J0.x,b.mapSize.x=K.x;if($.y>G)K.y=Math.floor(G/J0.y),$.y=K.y*J0.y,b.mapSize.y=K.y}let c=J.state.buffers.depth.getReversed();if(b.camera._reversedDepth=c,b.map===null||h===!0){if(b.map!==null){if(b.map.depthTexture!==null)b.map.depthTexture.dispose(),b.map.depthTexture=null;b.map.dispose()}if(this.type===b8){if(t.isPointLight){w0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new cJ($.x,$.y,{format:X8,type:F9,minFilter:uJ,magFilter:uJ,generateMipmaps:!1}),b.map.texture.name=t.name+".shadowMap",b.map.depthTexture=new n9($.x,$.y,q9),b.map.depthTexture.name=t.name+".shadowMapDepth",b.map.depthTexture.format=U8,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=bJ,b.map.depthTexture.magFilter=bJ}else{if(t.isPointLight)b.map=new P6($.x),b.map.depthTexture=new M6($.x,c9);else b.map=new cJ($.x,$.y),b.map.depthTexture=new n9($.x,$.y,c9);if(b.map.depthTexture.name=t.name+".shadowMap",b.map.depthTexture.format=U8,this.type===$7)b.map.depthTexture.compareFunction=c?XZ:UZ,b.map.depthTexture.minFilter=uJ,b.map.depthTexture.magFilter=uJ;else b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=bJ,b.map.depthTexture.magFilter=bJ}b.camera.updateProjectionMatrix()}if(b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==$.x||b.map.height!==$.y))b.map.setSize($.x,$.y);let r=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();if(t.isPointLight!==!0)b.updateMatrices(t,k);let V0=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:k.layers;for(let O0=0;O0<r;O0++){let o=b.getCamera(O0);if(t.isPointLight){let{camera:Q0,matrix:L0}=b,_0=t.distance||Q0.far;if(_0!==Q0.far)Q0.far=_0,Q0.updateProjectionMatrix();L7.setFromMatrixPosition(t.matrixWorld),Q0.position.copy(L7),lZ.copy(Q0.position),lZ.add(XN[O0]),Q0.up.copy(GN[O0]),Q0.lookAt(lZ),Q0.updateMatrixWorld(),L0.makeTranslation(-L7.x,-L7.y,-L7.z),qK.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),b._frustum.setFromProjectionMatrix(qK,Q0.coordinateSystem,Q0.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)J.setRenderTarget(b.map,O0),J.clear();else{if(O0===0)J.setRenderTarget(b.map),J.clear();let Q0=b.getViewport(O0);H.set(K.x*Q0.x,K.y*Q0.y,K.x*Q0.z,K.y*Q0.w),l.viewport(H)}W=b.getFrustum(O0),I(q,k,o,t,V0,this.type)}if(b.isPointLightShadow!==!0&&this.type===b8)z(b,k);b.needsUpdate=!1}O=this.type,F.needsUpdate=!1,J.setRenderTarget(T,g,j)};function z(A,q){let k=Q.update(B);if(N.defines.VSM_SAMPLES!==A.blurSamples)N.defines.VSM_SAMPLES=A.blurSamples,D.defines.VSM_SAMPLES=A.blurSamples,N.needsUpdate=!0,D.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new cJ($.x,$.y,{format:X8,type:F9});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);N.uniforms.shadow_pass.value=A.map.depthTexture,N.uniforms.resolution.value.set(A.map.width,A.map.height),N.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(q,null,k,N,B,null),D.uniforms.shadow_pass.value=A.mapPass.texture,D.uniforms.resolution.value.set(A.map.width,A.map.height),D.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(q,null,k,D,B,null)}function C(A,q,k,T){let g=null,j=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(j!==void 0)g=j;else if(g=k.isPointLight===!0?U:Y,J.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){let l=g.uuid,h=q.uuid,f=X[l];if(f===void 0)f={},X[l]=f;let s=f[h];if(s===void 0)s=g.clone(),f[h]=s,q.addEventListener("dispose",P);g=s}if(g.visible=q.visible,g.wireframe=q.wireframe,T===b8)g.side=q.shadowSide!==null?q.shadowSide:q.side;else g.side=q.shadowSide!==null?q.shadowSide:E[q.side];if(g.alphaMap=q.alphaMap,g.alphaTest=q.alphaToCoverage===!0?0.5:q.alphaTest,g.map=q.map,g.clipShadows=q.clipShadows,g.clippingPlanes=q.clippingPlanes,g.clipIntersection=q.clipIntersection,g.displacementMap=q.displacementMap,g.displacementScale=q.displacementScale,g.displacementBias=q.displacementBias,g.wireframeLinewidth=q.wireframeLinewidth,g.linewidth=q.linewidth,k.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let l=J.properties.get(g);l.light=k}return g}function I(A,q,k,T,g,j){if(A.visible===!1)return;if(A.layers.test(g)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&j===b8)&&(!A.frustumCulled||A.intersectsFrustum(W))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);let f=Q.update(A),s=A.material;if(Array.isArray(s)){let t=f.groups;for(let b=0,J0=t.length;b<J0;b++){let c=t[b],r=s[c.materialIndex];if(r&&r.visible){let V0=C(A,r,T,j);A.onBeforeShadow(J,A,q,k,f,V0,c),J.renderBufferDirect(k,null,f,V0,A,c),A.onAfterShadow(J,A,q,k,f,V0,c)}}}else if(s.visible){let t=C(A,s,T,j);A.onBeforeShadow(J,A,q,k,f,t,null),J.renderBufferDirect(k,null,f,t,A,null),A.onAfterShadow(J,A,q,k,f,t,null)}}}let h=A.children;for(let f=0,s=h.length;f<s;f++)I(h[f],q,k,T,g,j)}function P(A){A.target.removeEventListener("dispose",P);for(let k in X){let T=X[k],g=A.target.uuid;if(g in T)T[g].dispose(),delete T[g]}}}function EN(J,Q){function Z(){let _=!1,u=new WJ,a=null,Z0=new WJ(0,0,0,0);return{setMask:function(G0){if(a!==G0&&!_)J.colorMask(G0,G0,G0,G0),a=G0},setLocked:function(G0){_=G0},setClear:function(G0,q0,D0,$0,f0){if(f0===!0)G0*=$0,q0*=$0,D0*=$0;if(u.set(G0,q0,D0,$0),Z0.equals(u)===!1)J.clearColor(G0,q0,D0,$0),Z0.copy(u)},reset:function(){_=!1,a=null,Z0.set(-1,0,0,0)}}}function W(){let _=!1,u=!1,a=null,Z0=null,G0=null;return{setReversed:function(q0){if(u!==q0){let D0=Q.get("EXT_clip_control");if(q0)D0.clipControlEXT(D0.LOWER_LEFT_EXT,D0.ZERO_TO_ONE_EXT);else D0.clipControlEXT(D0.LOWER_LEFT_EXT,D0.NEGATIVE_ONE_TO_ONE_EXT);u=q0;let $0=G0;G0=null,this.setClear($0)}},getReversed:function(){return u},setTest:function(q0){if(q0)k0(J.DEPTH_TEST);else i0(J.DEPTH_TEST)},setMask:function(q0){if(a!==q0&&!_)J.depthMask(q0),a=q0},setFunc:function(q0){if(u)q0=p$[q0];if(Z0!==q0){switch(q0){case N$:J.depthFunc(J.NEVER);break;case E$:J.depthFunc(J.ALWAYS);break;case q$:J.depthFunc(J.LESS);break;case FQ:J.depthFunc(J.LEQUAL);break;case F$:J.depthFunc(J.EQUAL);break;case D$:J.depthFunc(J.GEQUAL);break;case O$:J.depthFunc(J.GREATER);break;case R$:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Z0=q0}},setLocked:function(q0){_=q0},setClear:function(q0){if(G0!==q0){if(G0=q0,u)q0=1-q0;J.clearDepth(q0)}},reset:function(){_=!1,a=null,Z0=null,G0=null,u=!1}}}function $(){let _=!1,u=null,a=null,Z0=null,G0=null,q0=null,D0=null,$0=null,f0=null;return{setTest:function(z0){if(!_)if(z0)k0(J.STENCIL_TEST);else i0(J.STENCIL_TEST)},setMask:function(z0){if(u!==z0&&!_)J.stencilMask(z0),u=z0},setFunc:function(z0,N0,b0){if(a!==z0||Z0!==N0||G0!==b0)J.stencilFunc(z0,N0,b0),a=z0,Z0=N0,G0=b0},setOp:function(z0,N0,b0){if(q0!==z0||D0!==N0||$0!==b0)J.stencilOp(z0,N0,b0),q0=z0,D0=N0,$0=b0},setLocked:function(z0){_=z0},setClear:function(z0){if(f0!==z0)J.clearStencil(z0),f0=z0},reset:function(){_=!1,u=null,a=null,Z0=null,G0=null,q0=null,D0=null,$0=null,f0=null}}}let K=new Z,H=new W,Y=new $,U={},X=new WeakMap,G={},E={},N={},D=new WeakMap,L=[],B=null,F=!1,O=null,z=null,C=null,I=null,P=null,A=null,q=null,k=new u0(0,0,0),T=0,g=!1,j=null,l=null,h=null,f=null,s=null,t=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,J0=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)J0=parseFloat(/^WebGL (\d)/.exec(c)[1]),b=J0>=1;else if(c.indexOf("OpenGL ES")!==-1)J0=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),b=J0>=2;let r=null,V0={},O0=J.getParameter(J.SCISSOR_BOX),o=J.getParameter(J.VIEWPORT),Q0=new WJ().fromArray(O0),L0=new WJ().fromArray(o);function _0(_,u,a,Z0){let G0=new Uint8Array(4),q0=J.createTexture();J.bindTexture(_,q0),J.texParameteri(_,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(_,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let D0=0;D0<a;D0++)if(_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texImage3D(u,0,J.RGBA,1,1,Z0,0,J.RGBA,J.UNSIGNED_BYTE,G0);else J.texImage2D(u+D0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,G0);return q0}let P0={};P0[J.TEXTURE_2D]=_0(J.TEXTURE_2D,J.TEXTURE_2D,1),P0[J.TEXTURE_CUBE_MAP]=_0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),P0[J.TEXTURE_2D_ARRAY]=_0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),P0[J.TEXTURE_3D]=_0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),k0(J.DEPTH_TEST),H.setFunc(FQ),YJ(!1),MJ(NQ),k0(J.CULL_FACE),RJ(K8);function k0(_){if(G[_]!==!0)J.enable(_),G[_]=!0}function i0(_){if(G[_]!==!1)J.disable(_),G[_]=!1}function x0(_,u){if(_===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===u&&N[J.READ_FRAMEBUFFER]===u)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,u),N[J.DRAW_FRAMEBUFFER]=u,N[J.READ_FRAMEBUFFER]=u,!0}if(N[_]===u)return!1;return J.bindFramebuffer(_,u),N[_]=u,!0}function v0(_){if(_===J.FRAMEBUFFER)_=J.DRAW_FRAMEBUFFER;return N[_]||null}function QJ(_,u){let a=L,Z0=!1;if(_){if(a=D.get(u),a===void 0)a=[],D.set(u,a);let G0=_.textures;if(a.length!==G0.length||a[0]!==J.COLOR_ATTACHMENT0){for(let q0=0,D0=G0.length;q0<D0;q0++)a[q0]=J.COLOR_ATTACHMENT0+q0;a.length=G0.length,Z0=!0}}else if(a[0]!==J.BACK)a[0]=J.BACK,Z0=!0;if(Z0)J.drawBuffers(a)}function n0(_){if(B!==_)return J.useProgram(_),B=_,!0;return!1}let HJ={[g8]:J.FUNC_ADD,[nW]:J.FUNC_SUBTRACT,[sW]:J.FUNC_REVERSE_SUBTRACT};HJ[iW]=J.MIN,HJ[oW]=J.MAX;let XJ={[aW]:J.ZERO,[rW]:J.ONE,[tW]:J.SRC_COLOR,[J$]:J.SRC_ALPHA,[H$]:J.SRC_ALPHA_SATURATE,[$$]:J.DST_COLOR,[Z$]:J.DST_ALPHA,[eW]:J.ONE_MINUS_SRC_COLOR,[Q$]:J.ONE_MINUS_SRC_ALPHA,[K$]:J.ONE_MINUS_DST_COLOR,[W$]:J.ONE_MINUS_DST_ALPHA,[Y$]:J.CONSTANT_COLOR,[U$]:J.ONE_MINUS_CONSTANT_COLOR,[X$]:J.CONSTANT_ALPHA,[G$]:J.ONE_MINUS_CONSTANT_ALPHA};function RJ(_,u,a,Z0,G0,q0,D0,$0,f0,z0){if(_===K8){if(F===!0)i0(J.BLEND),F=!1;return}if(F===!1)k0(J.BLEND),F=!0;if(_!==cW){if(_!==O||z0!==g){if(z!==g8||P!==g8)J.blendEquation(J.FUNC_ADD),z=g8,P=g8;if(z0)switch(_){case K7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case H7:J.blendFunc(J.ONE,J.ONE);break;case EQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case qQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:C0("WebGLState: Invalid blending: ",_);break}else switch(_){case K7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case H7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case EQ:C0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qQ:C0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:C0("WebGLState: Invalid blending: ",_);break}C=null,I=null,A=null,q=null,k.set(0,0,0),T=0,O=_,g=z0}return}if(G0=G0||u,q0=q0||a,D0=D0||Z0,u!==z||G0!==P)J.blendEquationSeparate(HJ[u],HJ[G0]),z=u,P=G0;if(a!==C||Z0!==I||q0!==A||D0!==q)J.blendFuncSeparate(XJ[a],XJ[Z0],XJ[q0],XJ[D0]),C=a,I=Z0,A=q0,q=D0;if($0.equals(k)===!1||f0!==T)J.blendColor($0.r,$0.g,$0.b,f0),k.copy($0),T=f0;O=_,g=!1}function iJ(_,u){_.side===dJ?i0(J.CULL_FACE):k0(J.CULL_FACE);let a=_.side===PJ;if(u)a=!a;YJ(a),_.blending===K7&&_.transparent===!1?RJ(K8):RJ(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),H.setFunc(_.depthFunc),H.setTest(_.depthTest),H.setMask(_.depthWrite),K.setMask(_.colorWrite);let Z0=_.stencilWrite;if(Y.setTest(Z0),Z0)Y.setMask(_.stencilWriteMask),Y.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),Y.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass);TJ(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?k0(J.SAMPLE_ALPHA_TO_COVERAGE):i0(J.SAMPLE_ALPHA_TO_COVERAGE)}function YJ(_){if(j!==_){if(_)J.frontFace(J.CW);else J.frontFace(J.CCW);j=_}}function MJ(_){if(_!==lW){if(k0(J.CULL_FACE),_!==l)if(_===NQ)J.cullFace(J.BACK);else if(_===dW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else i0(J.CULL_FACE);l=_}function vJ(_){if(_!==h){if(b)J.lineWidth(_);h=_}}function TJ(_,u,a){if(_){if(k0(J.POLYGON_OFFSET_FILL),f!==u||s!==a){if(f=u,s=a,H.getReversed())u=-u,a=-a;J.polygonOffset(u,a)}}else i0(J.POLYGON_OFFSET_FILL)}function oJ(_){if(_)k0(J.SCISSOR_TEST);else i0(J.SCISSOR_TEST)}function S(_){if(_===void 0)_=J.TEXTURE0+t-1;if(r!==_)J.activeTexture(_),r=_}function aJ(_,u,a){if(a===void 0)if(r===null)a=J.TEXTURE0+t-1;else a=r;let Z0=V0[a];if(Z0===void 0)Z0={type:void 0,texture:void 0},V0[a]=Z0;if(Z0.type!==_||Z0.texture!==u){if(r!==a)J.activeTexture(a),r=a;J.bindTexture(_,u||P0[_]),Z0.type=_,Z0.texture=u}}function a0(){let _=V0[r];if(_!==void 0&&_.type!==void 0)J.bindTexture(_.type,null),_.type=void 0,_.texture=void 0}function DJ(){try{J.compressedTexImage2D(...arguments)}catch(_){C0("WebGLState:",_)}}function X0(){try{J.compressedTexImage3D(...arguments)}catch(_){C0("WebGLState:",_)}}function e0(){try{J.texSubImage2D(...arguments)}catch(_){C0("WebGLState:",_)}}function T0(){try{J.texSubImage3D(...arguments)}catch(_){C0("WebGLState:",_)}}function y0(){try{J.compressedTexSubImage2D(...arguments)}catch(_){C0("WebGLState:",_)}}function BJ(){try{J.compressedTexSubImage3D(...arguments)}catch(_){C0("WebGLState:",_)}}function V(){try{J.texStorage2D(...arguments)}catch(_){C0("WebGLState:",_)}}function R(){try{J.texStorage3D(...arguments)}catch(_){C0("WebGLState:",_)}}function y(){try{J.texImage2D(...arguments)}catch(_){C0("WebGLState:",_)}}function e(){try{J.texImage3D(...arguments)}catch(_){C0("WebGLState:",_)}}function i(_){if(E[_]!==void 0)return E[_];else return J.getParameter(_)}function W0(_,u){if(E[_]!==u)J.pixelStorei(_,u),E[_]=u}function H0(_){if(Q0.equals(_)===!1)J.scissor(_.x,_.y,_.z,_.w),Q0.copy(_)}function d(_){if(L0.equals(_)===!1)J.viewport(_.x,_.y,_.z,_.w),L0.copy(_)}function n(_,u){let a=X.get(u);if(a===void 0)a=new WeakMap,X.set(u,a);let Z0=a.get(_);if(Z0===void 0)Z0=J.getUniformBlockIndex(u,_.name),J.uniformBlockBinding(u,Z0,Z0),a.set(_,Z0)}function K0(_,u,a){let G0=X.get(u).get(_);if(U[G0]!==a)J.bindBufferBase(J.UNIFORM_BUFFER,G0,a),U[G0]=a}function I0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},E={},r=null,V0={},N={},U={},D=new WeakMap,L=[],B=null,F=!1,O=null,z=null,C=null,I=null,P=null,A=null,q=null,k=new u0(0,0,0),T=0,g=!1,j=null,l=null,h=null,f=null,s=null,Q0.set(0,0,J.canvas.width,J.canvas.height),L0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:k0,disable:i0,bindFramebuffer:x0,getBoundFramebuffer:v0,drawBuffers:QJ,useProgram:n0,setBlending:RJ,setMaterial:iJ,setFlipSided:YJ,setCullFace:MJ,setLineWidth:vJ,setPolygonOffset:TJ,setScissorTest:oJ,activeTexture:S,bindTexture:aJ,unbindTexture:a0,compressedTexImage2D:DJ,compressedTexImage3D:X0,texImage2D:y,texImage3D:e,pixelStorei:W0,getParameter:i,updateUBOMapping:n,uniformBlockBinding:K0,texStorage2D:V,texStorage3D:R,texSubImage2D:e0,texSubImage3D:T0,compressedTexSubImage2D:y0,compressedTexSubImage3D:BJ,scissor:H0,viewport:d,reset:I0}}function qN(J,Q,Z,W,$,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new d0,G=new WeakMap,E=new Set,N,D=new WeakMap,L=new Set,B=new FinalizationRegistry((V)=>L.delete(V)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(V){}function O(V,R){return F?new OffscreenCanvas(V,R):W7("canvas")}function z(V,R,y){let e=1,i=BJ(V);if(i.width>y||i.height>y)e=y/Math.max(i.width,i.height);if(e<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let W0=Math.floor(e*i.width),H0=Math.floor(e*i.height);if(N===void 0)N=O(W0,H0);let d=R?O(W0,H0):N;return d.width=W0,d.height=H0,d.getContext("2d").drawImage(V,0,0,W0,H0),w0("WebGLRenderer: Texture has been resized from ("+i.width+"x"+i.height+") to ("+W0+"x"+H0+")."),d}else{if("data"in V)w0("WebGLRenderer: Image in DataTexture is too big ("+i.width+"x"+i.height+").");return V}return V}function C(V){if(V.type===q9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return V.generateMipmaps}function I(V){J.generateMipmap(V)}function P(V){if(V.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(V.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(V,R,y,e,i,W0=!1){if(V!==null){if(J[V]!==void 0)return J[V];w0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let H0;if(e){if(H0=Q.get("EXT_texture_norm16"),!H0)w0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let d=R;if(R===J.RED){if(y===J.FLOAT)d=J.R32F;if(y===J.HALF_FLOAT)d=J.R16F;if(y===J.UNSIGNED_BYTE)d=J.R8;if(y===J.UNSIGNED_SHORT&&H0)d=H0.R16_EXT;if(y===J.SHORT&&H0)d=H0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(y===J.UNSIGNED_BYTE)d=J.R8UI;if(y===J.UNSIGNED_SHORT)d=J.R16UI;if(y===J.UNSIGNED_INT)d=J.R32UI;if(y===J.BYTE)d=J.R8I;if(y===J.SHORT)d=J.R16I;if(y===J.INT)d=J.R32I}if(R===J.RG){if(y===J.FLOAT)d=J.RG32F;if(y===J.HALF_FLOAT)d=J.RG16F;if(y===J.UNSIGNED_BYTE)d=J.RG8;if(y===J.UNSIGNED_SHORT&&H0)d=H0.RG16_EXT;if(y===J.SHORT&&H0)d=H0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(y===J.UNSIGNED_BYTE)d=J.RG8UI;if(y===J.UNSIGNED_SHORT)d=J.RG16UI;if(y===J.UNSIGNED_INT)d=J.RG32UI;if(y===J.BYTE)d=J.RG8I;if(y===J.SHORT)d=J.RG16I;if(y===J.INT)d=J.RG32I}if(R===J.RGB_INTEGER){if(y===J.UNSIGNED_BYTE)d=J.RGB8UI;if(y===J.UNSIGNED_SHORT)d=J.RGB16UI;if(y===J.UNSIGNED_INT)d=J.RGB32UI;if(y===J.BYTE)d=J.RGB8I;if(y===J.SHORT)d=J.RGB16I;if(y===J.INT)d=J.RGB32I}if(R===J.RGBA_INTEGER){if(y===J.UNSIGNED_BYTE)d=J.RGBA8UI;if(y===J.UNSIGNED_SHORT)d=J.RGBA16UI;if(y===J.UNSIGNED_INT)d=J.RGBA32UI;if(y===J.BYTE)d=J.RGBA8I;if(y===J.SHORT)d=J.RGBA16I;if(y===J.INT)d=J.RGBA32I}if(R===J.RGB){if(y===J.UNSIGNED_SHORT&&H0)d=H0.RGB16_EXT;if(y===J.SHORT&&H0)d=H0.RGB16_SNORM_EXT;if(y===J.UNSIGNED_INT_5_9_9_9_REV)d=J.RGB9_E5;if(y===J.UNSIGNED_INT_10F_11F_11F_REV)d=J.R11F_G11F_B10F}if(R===J.RGBA){let n=W0?YZ:l0.getTransfer(i);if(y===J.FLOAT)d=J.RGBA32F;if(y===J.HALF_FLOAT)d=J.RGBA16F;if(y===J.UNSIGNED_BYTE)d=n===t0?J.SRGB8_ALPHA8:J.RGBA8;if(y===J.UNSIGNED_SHORT&&H0)d=H0.RGBA16_EXT;if(y===J.SHORT&&H0)d=H0.RGBA16_SNORM_EXT;if(y===J.UNSIGNED_SHORT_4_4_4_4)d=J.RGBA4;if(y===J.UNSIGNED_SHORT_5_5_5_1)d=J.RGB5_A1}if(d===J.R16F||d===J.R32F||d===J.RG16F||d===J.RG32F||d===J.RGBA16F||d===J.RGBA32F)Q.get("EXT_color_buffer_float");return d}function q(V,R){let y;if(V){if(R===null||R===c9||R===Y8)y=J.DEPTH24_STENCIL8;else if(R===q9)y=J.DEPTH32F_STENCIL8;else if(R===X7)y=J.DEPTH24_STENCIL8,w0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===c9||R===Y8)y=J.DEPTH_COMPONENT24;else if(R===q9)y=J.DEPTH_COMPONENT32F;else if(R===X7)y=J.DEPTH_COMPONENT16;return y}function k(V,R){if(C(V)===!0||V.isFramebufferTexture&&V.minFilter!==bJ&&V.minFilter!==uJ)return Math.log2(Math.max(R.width,R.height))+1;else if(V.mipmaps.length>0)return V.mipmaps.length;else if(V.isCompressedTexture&&Array.isArray(V.image))return R.mipmaps.length;else return 1}function T(V){let R=new WeakRef(V);W.get(V).__ref=R,L.add(R),B.register(V,R,R)}function g(V){let R=W.get(V).__ref;if(R===void 0)return;L.delete(R),B.unregister(R)}function j(V){h(V.target)}function l(V){f(V.target)}function h(V){if(V.removeEventListener("dispose",j),g(V),t(V),V.isVideoTexture)G.delete(V);if(V.isHTMLTexture)E.delete(V)}function f(V){V.removeEventListener("dispose",l),g(V),J0(V)}function s(){for(let V of L){let R=V.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)f(R);else h(R)}L.clear(),E.clear()}function t(V){let R=W.get(V);if(R.__webglInit===void 0)return;let y=V.source,e=D.get(y);if(e){let i=e[R.__cacheKey];if(i.usedTimes--,i.usedTimes===0)b(V);if(Object.keys(e).length===0)D.delete(y)}W.remove(V)}function b(V){let R=W.get(V);J.deleteTexture(R.__webglTexture);let y=V.source,e=D.get(y);delete e[R.__cacheKey],H.memory.textures--}function J0(V){let R=W.get(V);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let y=V.depthTexture;if(y&&y.renderTarget===V)h(y);if(V.isWebGLCubeRenderTarget)for(let i=0;i<6;i++){if(Array.isArray(R.__webglFramebuffer[i]))for(let W0=0;W0<R.__webglFramebuffer[i].length;W0++)J.deleteFramebuffer(R.__webglFramebuffer[i][W0]);else J.deleteFramebuffer(R.__webglFramebuffer[i]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[i])}else{if(Array.isArray(R.__webglFramebuffer))for(let i=0;i<R.__webglFramebuffer.length;i++)J.deleteFramebuffer(R.__webglFramebuffer[i]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let i=0;i<R.__webglColorRenderbuffer.length;i++)if(R.__webglColorRenderbuffer[i])J.deleteRenderbuffer(R.__webglColorRenderbuffer[i])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let e=V.textures;for(let i=0,W0=e.length;i<W0;i++){let H0=W.get(e[i]);if(H0.__webglTexture)J.deleteTexture(H0.__webglTexture),H.memory.textures--;W.remove(e[i])}W.remove(V)}let c=0;function r(){c=0}function V0(){return c}function O0(V){c=V}function o(){let V=c;if(V>=$.maxTextures)w0("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+$.maxTextures);return c+=1,V}function Q0(V){let R=[];return R.push(V.wrapS),R.push(V.wrapT),R.push(V.wrapR||0),R.push(V.magFilter),R.push(V.minFilter),R.push(V.anisotropy),R.push(V.internalFormat),R.push(V.format),R.push(V.type),R.push(V.generateMipmaps),R.push(V.mipmapsAutoUpdate),R.push(V.premultiplyAlpha),R.push(V.flipY),R.push(V.unpackAlignment),R.push(V.colorSpace),R.join()}function L0(V,R){let y=W.get(V);if(V.isVideoTexture)T0(V);if(V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&y.__version!==V.version){let e=V.image;if(e===null)w0("WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)w0("WebGLRenderer: Texture marked for update but image is incomplete");else{RJ(y,V,R);return}}else if(V.isExternalTexture)y.__webglTexture=V.sourceTexture?V.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,y.__webglTexture,J.TEXTURE0+R)}function _0(V,R){let y=W.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&y.__version!==V.version){RJ(y,V,R);return}else if(V.isExternalTexture)y.__webglTexture=V.sourceTexture?V.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D_ARRAY,y.__webglTexture,J.TEXTURE0+R)}function P0(V,R){let y=W.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&y.__version!==V.version){RJ(y,V,R);return}Z.bindTexture(J.TEXTURE_3D,y.__webglTexture,J.TEXTURE0+R)}function k0(V,R){let y=W.get(V);if(V.version>0&&y.__version!==V.version){iJ(y,V,R);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,y.__webglTexture,J.TEXTURE0+R)}let i0={[V$]:J.REPEAT,[Z6]:J.CLAMP_TO_EDGE,[B$]:J.MIRRORED_REPEAT},x0={[bJ]:J.NEAREST,[W6]:J.NEAREST_MIPMAP_NEAREST,[BQ]:J.NEAREST_MIPMAP_LINEAR,[uJ]:J.LINEAR,[z$]:J.LINEAR_MIPMAP_NEAREST,[p8]:J.LINEAR_MIPMAP_LINEAR},v0={[j$]:J.NEVER,[GZ]:J.ALWAYS,[y$]:J.LESS,[UZ]:J.LEQUAL,[v$]:J.EQUAL,[XZ]:J.GEQUAL,[f$]:J.GREATER,[h$]:J.NOTEQUAL};function QJ(V,R){let{magFilter:y,minFilter:e}=R;if(R.type===q9&&R.format!==U8&&R.format!==w9&&Q.has("OES_texture_float_linear")===!1){if(y!==bJ||e!==bJ&&e!==W6)N9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");y=bJ,e=e!==bJ&&e!==uJ&&R.mipmaps.length>0?W6:bJ}if(J.texParameteri(V,J.TEXTURE_WRAP_S,i0[R.wrapS]),J.texParameteri(V,J.TEXTURE_WRAP_T,i0[R.wrapT]),V===J.TEXTURE_3D||V===J.TEXTURE_2D_ARRAY)J.texParameteri(V,J.TEXTURE_WRAP_R,i0[R.wrapR]);if(J.texParameteri(V,J.TEXTURE_MAG_FILTER,x0[y]),J.texParameteri(V,J.TEXTURE_MIN_FILTER,x0[e]),R.compareFunction)J.texParameteri(V,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(V,J.TEXTURE_COMPARE_FUNC,v0[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===bJ)return;if(R.minFilter!==BQ&&R.minFilter!==p8)return;if(R.type===q9&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||W.get(R).__currentAnisotropy){let i=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(V,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,$.getMaxAnisotropy())),W.get(R).__currentAnisotropy=R.anisotropy}}}function n0(V,R){let y=!1;if(V.__webglInit===void 0)V.__webglInit=!0,R.addEventListener("dispose",j),T(R);let e=R.source,i=D.get(e);if(i===void 0)i={},D.set(e,i);let W0=Q0(R);if(W0!==V.__cacheKey){if(i[W0]===void 0)i[W0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,y=!0;i[W0].usedTimes++;let H0=i[V.__cacheKey];if(H0!==void 0){if(i[V.__cacheKey].usedTimes--,H0.usedTimes===0)b(R)}V.__cacheKey=W0,V.__webglTexture=i[W0].texture}return y}function HJ(V,R,y){return Math.floor(Math.floor(V/y)/R)}function XJ(V,R,y,e){let W0=V.updateRanges;if(W0.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,y,e,R.data);else{W0.sort((I0,_)=>I0.start-_.start);let H0=0;for(let I0=1;I0<W0.length;I0++){let _=W0[H0],u=W0[I0],a=_.start+_.count,Z0=HJ(u.start,R.width,4),G0=HJ(_.start,R.width,4);if(u.start<=a+1&&Z0===G0&&HJ(u.start+u.count-1,R.width,4)===Z0)_.count=Math.max(_.count,u.start+u.count-_.start);else++H0,W0[H0]=u}W0.length=H0+1;let d=Z.getParameter(J.UNPACK_ROW_LENGTH),n=Z.getParameter(J.UNPACK_SKIP_PIXELS),K0=Z.getParameter(J.UNPACK_SKIP_ROWS);Z.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let I0=0,_=W0.length;I0<_;I0++){let u=W0[I0],a=Math.floor(u.start/4),Z0=Math.ceil(u.count/4),G0=a%R.width,q0=Math.floor(a/R.width),D0=Z0,$0=1;Z.pixelStorei(J.UNPACK_SKIP_PIXELS,G0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,q0),Z.texSubImage2D(J.TEXTURE_2D,0,G0,q0,D0,1,y,e,R.data)}V.clearUpdateRanges(),Z.pixelStorei(J.UNPACK_ROW_LENGTH,d),Z.pixelStorei(J.UNPACK_SKIP_PIXELS,n),Z.pixelStorei(J.UNPACK_SKIP_ROWS,K0)}}function RJ(V,R,y){let e=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)e=J.TEXTURE_3D;let i=n0(V,R),W0=R.source;Z.bindTexture(e,V.__webglTexture,J.TEXTURE0+y);let H0=W.get(W0);if(W0.version!==H0.__version||i===!0){if(Z.activeTexture(J.TEXTURE0+y),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let $0=l0.getPrimaries(l0.workingColorSpace),f0=R.colorSpace===G8?null:l0.getPrimaries(R.colorSpace),z0=R.colorSpace===G8||$0===f0?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,z0)}Z.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let n=z(R.image,!1,$.maxTextureSize);n=y0(R,n);let K0=K.convert(R.format,R.colorSpace),I0=K.convert(R.type),_=A(R.internalFormat,K0,I0,R.normalized,R.colorSpace,R.isVideoTexture);QJ(e,R);let u,a=R.mipmaps,Z0=R.isVideoTexture!==!0,G0=H0.__version===void 0||i===!0,q0=W0.dataReady,D0=k(R,n);if(R.isDepthTexture){if(_=q(R.format===w9,R.type),G0)if(Z0)Z.texStorage2D(J.TEXTURE_2D,1,_,n.width,n.height);else Z.texImage2D(J.TEXTURE_2D,0,_,n.width,n.height,0,K0,I0,null)}else if(R.isDataTexture)if(a.length>0){if(Z0&&G0)Z.texStorage2D(J.TEXTURE_2D,D0,_,a[0].width,a[0].height);for(let $0=0,f0=a.length;$0<f0;$0++)if(u=a[$0],Z0){if(q0)Z.texSubImage2D(J.TEXTURE_2D,$0,0,0,u.width,u.height,K0,I0,u.data)}else Z.texImage2D(J.TEXTURE_2D,$0,_,u.width,u.height,0,K0,I0,u.data);R.generateMipmaps=!1}else if(Z0){if(G0)Z.texStorage2D(J.TEXTURE_2D,D0,_,n.width,n.height);if(q0)XJ(R,n,K0,I0)}else Z.texImage2D(J.TEXTURE_2D,0,_,n.width,n.height,0,K0,I0,n.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(Z0&&G0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,D0,_,a[0].width,a[0].height,n.depth);for(let $0=0,f0=a.length;$0<f0;$0++)if(u=a[$0],R.format!==C9)if(K0!==null)if(Z0){if(q0)if(R.layerUpdates.size>0){let z0=pZ(u.width,u.height,R.format,R.type);for(let N0 of R.layerUpdates){let b0=u.data.subarray(N0*z0/u.data.BYTES_PER_ELEMENT,(N0+1)*z0/u.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,$0,0,0,N0,u.width,u.height,1,K0,b0)}}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,$0,0,0,0,u.width,u.height,n.depth,K0,u.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,$0,_,u.width,u.height,n.depth,0,u.data,0,0);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(q0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,$0,0,0,0,u.width,u.height,n.depth,K0,I0,u.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,$0,_,u.width,u.height,n.depth,0,K0,I0,u.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(Z0&&G0)Z.texStorage2D(J.TEXTURE_2D,D0,_,a[0].width,a[0].height);for(let $0=0,f0=a.length;$0<f0;$0++)if(u=a[$0],R.format!==C9)if(K0!==null)if(Z0){if(q0)Z.compressedTexSubImage2D(J.TEXTURE_2D,$0,0,0,u.width,u.height,K0,u.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,$0,_,u.width,u.height,0,u.data);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(q0)Z.texSubImage2D(J.TEXTURE_2D,$0,0,0,u.width,u.height,K0,I0,u.data)}else Z.texImage2D(J.TEXTURE_2D,$0,_,u.width,u.height,0,K0,I0,u.data)}else if(R.isDataArrayTexture)if(Z0){if(G0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,D0,_,n.width,n.height,n.depth);if(q0)if(R.layerUpdates.size>0){let $0=pZ(n.width,n.height,R.format,R.type);for(let f0 of R.layerUpdates){let z0=n.data.subarray(f0*$0/n.data.BYTES_PER_ELEMENT,(f0+1)*$0/n.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,f0,n.width,n.height,1,K0,I0,z0)}R.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,K0,I0,n.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,_,n.width,n.height,n.depth,0,K0,I0,n.data);else if(R.isData3DTexture)if(Z0){if(G0)Z.texStorage3D(J.TEXTURE_3D,D0,_,n.width,n.height,n.depth);if(q0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,K0,I0,n.data)}else Z.texImage3D(J.TEXTURE_3D,0,_,n.width,n.height,n.depth,0,K0,I0,n.data);else if(R.isFramebufferTexture){if(G0)if(Z0)Z.texStorage2D(J.TEXTURE_2D,D0,_,n.width,n.height);else{let{width:$0,height:f0}=n;for(let z0=0;z0<D0;z0++)Z.texImage2D(J.TEXTURE_2D,z0,_,$0,f0,0,K0,I0,null),$0>>=1,f0>>=1}}else if(R.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let $0=J.canvas;if($0.getAttribute("content")!=="drawable")$0.setAttribute("content","drawable");if(!n.hasAttribute("drawable"))n.setAttribute("drawable","");if(n.parentNode!==$0){$0.appendChild(n),E.add(R),$0.onpaint=(b0)=>{let GJ=b0.changedElements;for(let mJ of E)if(GJ.includes(mJ.image))mJ.needsUpdate=!0},$0.requestPaint();return}let f0;try{f0=$0.getElementImageDefaultSize(n)}catch(b0){if(b0.name!=="InvalidStateError")throw b0;$0.requestPaint();return}let z0=Math.ceil(f0.width),N0=Math.ceil(f0.height);if(z0===0||N0===0)return;if(G0||V.__width!==z0||V.__height!==N0)Z.texImage2D(J.TEXTURE_2D,0,J.RGBA8,z0,N0,0,J.RGBA,J.UNSIGNED_BYTE,null),V.__width=z0,V.__height=N0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,n,{width:z0,height:N0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(a.length>0){if(Z0&&G0){let $0=BJ(a[0]);Z.texStorage2D(J.TEXTURE_2D,D0,_,$0.width,$0.height)}for(let $0=0,f0=a.length;$0<f0;$0++)if(u=a[$0],Z0){if(q0)Z.texSubImage2D(J.TEXTURE_2D,$0,0,0,K0,I0,u)}else Z.texImage2D(J.TEXTURE_2D,$0,_,K0,I0,u);R.generateMipmaps=!1}else if(Z0){if(G0){let $0=BJ(n);Z.texStorage2D(J.TEXTURE_2D,D0,_,$0.width,$0.height)}if(q0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,K0,I0,n)}else Z.texImage2D(J.TEXTURE_2D,0,_,K0,I0,n);if(C(R)&&R.mipmapsAutoUpdate===!0)I(e);if(H0.__version=W0.version,R.onUpdate)R.onUpdate(R)}V.__version=R.version}function iJ(V,R,y){if(R.image.length!==6)return;let e=n0(V,R),i=R.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,V.__webglTexture,J.TEXTURE0+y);let W0=W.get(i);if(i.version!==W0.__version||e===!0){Z.activeTexture(J.TEXTURE0+y);let H0=l0.getPrimaries(l0.workingColorSpace),d=R.colorSpace===G8?null:l0.getPrimaries(R.colorSpace),n=R.colorSpace===G8||H0===d?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Z.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,n);let K0=R.isCompressedTexture||R.image[0].isCompressedTexture,I0=R.image[0]&&R.image[0].isDataTexture,_=[];for(let N0=0;N0<6;N0++){if(!K0&&!I0)_[N0]=z(R.image[N0],!0,$.maxCubemapSize);else _[N0]=I0?R.image[N0].image:R.image[N0];_[N0]=y0(R,_[N0])}let u=_[0],a=K.convert(R.format,R.colorSpace),Z0=K.convert(R.type),G0=A(R.internalFormat,a,Z0,R.normalized,R.colorSpace),q0=R.isVideoTexture!==!0,D0=W0.__version===void 0||e===!0,$0=i.dataReady,f0=k(R,u);QJ(J.TEXTURE_CUBE_MAP,R);let z0;if(R.isDepthTexture){if(G0=q(R.format===w9,R.type),D0)if(q0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,1,G0,u.width,u.height);else for(let N0=0;N0<6;N0++)Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,G0,u.width,u.height,0,a,Z0,null)}else if(K0){if(q0&&D0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,f0,G0,u.width,u.height);for(let N0=0;N0<6;N0++){z0=_[N0].mipmaps;for(let b0=0;b0<z0.length;b0++){let GJ=z0[b0];if(R.format!==C9)if(a!==null)if(q0){if($0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0,0,0,GJ.width,GJ.height,a,GJ.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0,G0,GJ.width,GJ.height,0,GJ.data);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(q0){if($0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0,0,0,GJ.width,GJ.height,a,Z0,GJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0,G0,GJ.width,GJ.height,0,a,Z0,GJ.data)}}}else{if(z0=R.mipmaps,q0&&D0){if(z0.length>0)f0++;let N0=BJ(_[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,f0,G0,N0.width,N0.height)}for(let N0=0;N0<6;N0++)if(I0){if(q0){if($0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,0,0,_[N0].width,_[N0].height,a,Z0,_[N0].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,G0,_[N0].width,_[N0].height,0,a,Z0,_[N0].data);for(let b0=0;b0<z0.length;b0++){let mJ=z0[b0].image[N0].image;if(q0){if($0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0+1,0,0,mJ.width,mJ.height,a,Z0,mJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0+1,G0,mJ.width,mJ.height,0,a,Z0,mJ.data)}}else{if(q0){if($0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,0,0,a,Z0,_[N0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,0,G0,a,Z0,_[N0]);for(let b0=0;b0<z0.length;b0++){let GJ=z0[b0];if(q0){if($0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0+1,0,0,a,Z0,GJ.image[N0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+N0,b0+1,G0,a,Z0,GJ.image[N0])}}}if(C(R)&&R.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(W0.__version=i.version,R.onUpdate)R.onUpdate(R)}V.__version=R.version}function YJ(V,R,y,e,i,W0){let H0=K.convert(y.format,y.colorSpace),d=K.convert(y.type),n=A(y.internalFormat,H0,d,y.normalized,y.colorSpace),K0=W.get(R),I0=W.get(y);if(I0.__renderTarget=R,!K0.__hasExternalTextures){let _=Math.max(1,R.width>>W0),u=Math.max(1,R.height>>W0);if(i===J.TEXTURE_3D||i===J.TEXTURE_2D_ARRAY)Z.texImage3D(i,W0,n,_,u,R.depth,0,H0,d,null);else Z.texImage2D(i,W0,n,_,u,0,H0,d,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,V),e0(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,i,I0.__webglTexture,0,X0(R));else if(i===J.TEXTURE_2D||i>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,i,I0.__webglTexture,W0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function MJ(V,R,y){if(J.bindRenderbuffer(J.RENDERBUFFER,V),R.depthBuffer){let e=R.depthTexture,i=e&&e.isDepthTexture?e.type:null,W0=q(R.stencilBuffer,i),H0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(e0(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,X0(R),W0,R.width,R.height);else if(y)J.renderbufferStorageMultisample(J.RENDERBUFFER,X0(R),W0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,W0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,H0,J.RENDERBUFFER,V)}else{let e=R.textures;for(let i=0;i<e.length;i++){let W0=e[i],H0=K.convert(W0.format,W0.colorSpace),d=K.convert(W0.type),n=A(W0.internalFormat,H0,d,W0.normalized,W0.colorSpace);if(e0(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,X0(R),n,R.width,R.height);else if(y)J.renderbufferStorageMultisample(J.RENDERBUFFER,X0(R),n,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,n,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function vJ(V,R,y){let e=R.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(J.FRAMEBUFFER,V),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let i=W.get(R.depthTexture);i.__renderTarget=R;let W0=e?R.depthTexture.image[0]:R.depthTexture.image;if(!i.__webglTexture||W0.width!==R.width||W0.height!==R.height)W0.width=R.width,W0.height=R.height,R.depthTexture.needsUpdate=!0;if(e)k0(R.depthTexture,0);else L0(R.depthTexture,0);let H0=i.__webglTexture,d=X0(R),n=e?J.TEXTURE_CUBE_MAP_POSITIVE_X+y:J.TEXTURE_2D,K0=R.depthTexture.format===w9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===U8)if(e0(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,K0,n,H0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,K0,n,H0,0);else if(R.depthTexture.format===w9)if(e0(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,K0,n,H0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,K0,n,H0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function TJ(V){let R=W.get(V),y=V.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==V.depthTexture){let e=V.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(e){let i=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,e.removeEventListener("dispose",i)};e.addEventListener("dispose",i),R.__depthDisposeCallback=i}R.__boundDepthTexture=e}if(V.depthTexture&&!R.__autoAllocateDepthBuffer)if(y)for(let e=0;e<6;e++)vJ(R.__webglFramebuffer[e],V,e);else if(V.texture.mipmaps.length>0)vJ(R.__webglFramebuffer[0],V,0);else vJ(R.__webglFramebuffer,V,0);else if(y){R.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[e]),R.__webglDepthbuffer[e]===void 0)R.__webglDepthbuffer[e]=J.createRenderbuffer(),MJ(R.__webglDepthbuffer[e],V,!1);else{let i=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,W0=R.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,W0),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,W0)}}else{if(V.texture.mipmaps.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),MJ(R.__webglDepthbuffer,V,!1);else{let i=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,W0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,W0),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,W0)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function oJ(V,R,y){let e=W.get(V);if(R!==void 0)YJ(e.__webglFramebuffer,V,V.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(y!==void 0)TJ(V)}function S(V){let R=V.texture,y=W.get(V),e=W.get(R);V.addEventListener("dispose",l),T(V);let i=V.textures,W0=V.isWebGLCubeRenderTarget===!0,H0=i.length>1;if(!H0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=R.version,H.memory.textures++}if(W0){y.__webglFramebuffer=[];for(let d=0;d<6;d++)if(R.mipmaps.length>0){y.__webglFramebuffer[d]=[];for(let n=0;n<R.mipmaps.length;n++)y.__webglFramebuffer[d][n]=J.createFramebuffer()}else y.__webglFramebuffer[d]=J.createFramebuffer()}else{if(R.mipmaps.length>0){y.__webglFramebuffer=[];for(let d=0;d<R.mipmaps.length;d++)y.__webglFramebuffer[d]=J.createFramebuffer()}else y.__webglFramebuffer=J.createFramebuffer();if(H0)for(let d=0,n=i.length;d<n;d++){let K0=W.get(i[d]);if(K0.__webglTexture===void 0)K0.__webglTexture=J.createTexture(),H.memory.textures++}if(V.samples>0&&e0(V)===!1){y.__webglMultisampledFramebuffer=J.createFramebuffer(),y.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let d=0;d<i.length;d++){let n=i[d];y.__webglColorRenderbuffer[d]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,y.__webglColorRenderbuffer[d]);let K0=K.convert(n.format,n.colorSpace),I0=K.convert(n.type),_=A(n.internalFormat,K0,I0,n.normalized,n.colorSpace,V.isXRRenderTarget===!0),u=X0(V);J.renderbufferStorageMultisample(J.RENDERBUFFER,u,_,V.width,V.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+d,J.RENDERBUFFER,y.__webglColorRenderbuffer[d])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),V.depthBuffer)y.__webglDepthRenderbuffer=J.createRenderbuffer(),MJ(y.__webglDepthRenderbuffer,V,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(W0){Z.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),QJ(J.TEXTURE_CUBE_MAP,R);for(let d=0;d<6;d++)if(R.mipmaps.length>0)for(let n=0;n<R.mipmaps.length;n++)YJ(y.__webglFramebuffer[d][n],V,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,n);else YJ(y.__webglFramebuffer[d],V,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,0);if(C(R))I(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);Z.unbindTexture()}else if(H0){for(let d=0,n=i.length;d<n;d++){let K0=i[d],I0=W.get(K0),_=J.TEXTURE_2D;if(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)_=V.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(_,I0.__webglTexture),QJ(_,K0),YJ(y.__webglFramebuffer,V,K0,J.COLOR_ATTACHMENT0+d,_,0),C(K0))I(_)}Z.unbindTexture()}else{let d=J.TEXTURE_2D;if(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)d=V.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(d,e.__webglTexture),QJ(d,R),R.mipmaps.length>0)for(let n=0;n<R.mipmaps.length;n++)YJ(y.__webglFramebuffer[n],V,R,J.COLOR_ATTACHMENT0,d,n);else YJ(y.__webglFramebuffer,V,R,J.COLOR_ATTACHMENT0,d,0);if(C(R))I(d);else if(R.mipmaps.length>0)J.texParameteri(d,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);Z.unbindTexture()}if(V.depthBuffer)TJ(V)}function aJ(V){let R=V.textures;for(let y=0,e=R.length;y<e;y++){let i=R[y];if(C(i)&&i.mipmapsAutoUpdate===!0){let W0=P(V),H0=W.get(i).__webglTexture;Z.bindTexture(W0,H0),I(W0),Z.unbindTexture()}}}let a0=[];function DJ(V){if(V.samples>0){if(e0(V)===!1){let{textures:R,width:y,height:e}=V,i=J.COLOR_BUFFER_BIT,W0=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=W.get(V),d=R.length>1;if(d)for(let K0=0;K0<R.length;K0++)Z.bindFramebuffer(J.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,H0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.TEXTURE_2D,null,0);if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,H0.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglFramebuffer);for(let K0=0;K0<R.length;K0++){if(V.resolveDepthBuffer){if(V.depthBuffer)i|=J.DEPTH_BUFFER_BIT;if(V.stencilBuffer&&V.resolveStencilBuffer)i|=J.STENCIL_BUFFER_BIT}if(d){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,H0.__webglColorRenderbuffer[K0]);let I0=W.get(R[K0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,I0,0)}if(J.blitFramebuffer(0,0,y,e,0,0,y,e,i,J.NEAREST),U===!0){if(a0.length=0,a0.push(J.COLOR_ATTACHMENT0+K0),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1)a0.push(W0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,a0)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),d)for(let K0=0;K0<R.length;K0++){Z.bindFramebuffer(J.FRAMEBUFFER,H0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.RENDERBUFFER,H0.__webglColorRenderbuffer[K0]);let I0=W.get(R[K0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,H0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+K0,J.TEXTURE_2D,I0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,H0.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&U){let R=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function X0(V){return Math.min($.maxSamples,V.samples)}function e0(V){let R=W.get(V);return V.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function T0(V){let R=H.render.frame;if(G.get(V)!==R)G.set(V,R),V.update()}function y0(V,R){let{colorSpace:y,format:e,type:i}=V;if(V.isCompressedTexture===!0||V.isVideoTexture===!0)return R;if(y!==HZ&&y!==G8)if(l0.getTransfer(y)===t0){if(e!==C9||i!==Z9)w0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else C0("WebGLTextures: Unsupported texture color space:",y);return R}function BJ(V){if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement)X.width=V.naturalWidth||V.width,X.height=V.naturalHeight||V.height;else if(typeof VideoFrame<"u"&&V instanceof VideoFrame)X.width=V.displayWidth,X.height=V.displayHeight;else X.width=V.width,X.height=V.height;return X}this.allocateTextureUnit=o,this.resetTextureUnits=r,this.getTextureUnits=V0,this.setTextureUnits=O0,this.setTexture2D=L0,this.setTexture2DArray=_0,this.setTexture3D=P0,this.setTextureCube=k0,this.rebindTextures=oJ,this.setupRenderTarget=S,this.updateRenderTargetMipmap=aJ,this.updateMultisampleRenderTarget=DJ,this.setupDepthRenderbuffer=TJ,this.setupFrameBufferTexture=YJ,this.useMultisampledRTT=e0,this.dispose=s}function FN(J,Q){function Z(W,$=G8){let K,H=l0.getTransfer($);if(W===Z9)return J.UNSIGNED_BYTE;if(W===IQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===AQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===_$)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===P$)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===I$)return J.BYTE;if(W===A$)return J.SHORT;if(W===X7)return J.UNSIGNED_SHORT;if(W===zQ)return J.INT;if(W===c9)return J.UNSIGNED_INT;if(W===q9)return J.FLOAT;if(W===F9)return J.HALF_FLOAT;if(W===C$)return J.ALPHA;if(W===w$)return J.RGB;if(W===C9)return J.RGBA;if(W===U8)return J.DEPTH_COMPONENT;if(W===w9)return J.DEPTH_STENCIL;if(W===T$)return J.RED;if(W===_Q)return J.RED_INTEGER;if(W===X8)return J.RG;if(W===PQ)return J.RG_INTEGER;if(W===CQ)return J.RGBA_INTEGER;if(W===$6||W===K6||W===H6||W===Y6)if(H===t0)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===$6)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===K6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===H6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===Y6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===$6)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===K6)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===H6)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===Y6)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===wQ||W===TQ||W===SQ||W===jQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===wQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===TQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===SQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===jQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===yQ||W===vQ||W===fQ||W===hQ||W===bQ||W===U6||W===xQ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===yQ||W===vQ)return H===t0?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===fQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===hQ)return K.COMPRESSED_R11_EAC;if(W===bQ)return K.COMPRESSED_SIGNED_R11_EAC;if(W===U6)return K.COMPRESSED_RG11_EAC;if(W===xQ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===gQ||W===pQ||W===mQ||W===lQ||W===dQ||W===uQ||W===cQ||W===nQ||W===sQ||W===iQ||W===oQ||W===aQ||W===rQ||W===tQ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===gQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===pQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===mQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===lQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===dQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===uQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===cQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===nQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===sQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===iQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===oQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===aQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===rQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===tQ)return H===t0?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===eQ||W===JZ||W===QZ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===eQ)return H===t0?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===JZ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===QZ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===ZZ||W===WZ||W===X6||W===$Z)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===ZZ)return K.COMPRESSED_RED_RGTC1_EXT;if(W===WZ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===X6)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===$Z)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===Y8)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:Z}}var DN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ON=`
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

}`;class TK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new L6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new $9({vertexShader:DN,fragmentShader:ON,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new CJ(new y9(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SK extends T9{constructor(J,Q){super();let Z=this,W=null,$=1,K=null,H="local-floor",Y=1,U=null,X=null,G=null,E=null,N=null,D=null,L=typeof XRWebGLBinding<"u",B=new TK,F={},O=Q.getContextAttributes(),z=null,C=null,I=[],P=[],A=new d0,q=null,k=null,T=new jJ;T.viewport=new WJ;let g=new jJ;g.viewport=new WJ;let j=[T,g],l=new bZ,h=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let Q0=I[o];if(Q0===void 0)Q0=new q7,I[o]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(o){let Q0=I[o];if(Q0===void 0)Q0=new q7,I[o]=Q0;return Q0.getGripSpace()},this.getHand=function(o){let Q0=I[o];if(Q0===void 0)Q0=new q7,I[o]=Q0;return Q0.getHandSpace()};function s(o){let Q0=P.indexOf(o.inputSource);if(Q0===-1)return;let L0=I[Q0];if(L0!==void 0)L0.update(o.inputSource,o.frame,U||K),L0.dispatchEvent({type:o.type,data:o.inputSource})}function t(){W.removeEventListener("select",s),W.removeEventListener("selectstart",s),W.removeEventListener("selectend",s),W.removeEventListener("squeeze",s),W.removeEventListener("squeezestart",s),W.removeEventListener("squeezeend",s),W.removeEventListener("end",t),W.removeEventListener("inputsourceschange",b);for(let o=0;o<I.length;o++){let Q0=P[o];if(Q0===null)continue;P[o]=null,I[o].disconnect(Q0)}h=null,f=null,B.reset();for(let o in F)delete F[o];if(J.setRenderTarget(z),N=null,E=null,G=null,W=null,C=null,O0.stop(),Z.isPresenting=!1,J.setPixelRatio(q),J.setSize(A.width,A.height,!1),k!==null){let o=k.camera;o.fov=k.fov,o.zoom=k.zoom,o.updateProjectionMatrix(),k=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if($=o,Z.isPresenting===!0)w0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(H=o,Z.isPresenting===!0)w0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||K},this.setReferenceSpace=function(o){U=o},this.getBaseLayer=function(){return E!==null?E:N},this.getBinding=function(){if(G===null&&L)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return D},this.getSession=function(){return W},this.setSession=async function(o){if(W=o,W!==null){if(z=J.getRenderTarget(),W.addEventListener("select",s),W.addEventListener("selectstart",s),W.addEventListener("selectend",s),W.addEventListener("squeeze",s),W.addEventListener("squeezestart",s),W.addEventListener("squeezeend",s),W.addEventListener("end",t),W.addEventListener("inputsourceschange",b),O.xrCompatible!==!0)await Q.makeXRCompatible();if(q=J.getPixelRatio(),J.getSize(A),!(L&&("createProjectionLayer"in XRWebGLBinding.prototype))){let L0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:$};N=new XRWebGLLayer(W,Q,L0),W.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),C=new cJ(N.framebufferWidth,N.framebufferHeight,{format:C9,type:Z9,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let L0=null,_0=null,P0=null;if(O.depth)P0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,L0=O.stencil?w9:U8,_0=O.stencil?Y8:c9;let k0={colorFormat:Q.RGBA8,depthFormat:P0,scaleFactor:$};G=this.getBinding(),E=G.createProjectionLayer(k0),W.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),C=new cJ(E.textureWidth,E.textureHeight,{format:C9,type:Z9,depthTexture:new n9(E.textureWidth,E.textureHeight,_0,void 0,void 0,void 0,void 0,void 0,void 0,L0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(Y),U=null,K=await W.requestReferenceSpace(H),O0.setContext(W),O0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return B.getDepthTexture()};function b(o){for(let Q0=0;Q0<o.removed.length;Q0++){let L0=o.removed[Q0],_0=P.indexOf(L0);if(_0>=0)P[_0]=null,I[_0].disconnect(L0)}for(let Q0=0;Q0<o.added.length;Q0++){let L0=o.added[Q0],_0=P.indexOf(L0);if(_0===-1){for(let k0=0;k0<I.length;k0++)if(k0>=P.length){P.push(L0),_0=k0;break}else if(P[k0]===null){P[k0]=L0,_0=k0;break}if(_0===-1)break}let P0=I[_0];if(P0)P0.connect(L0)}}function J0(o,Q0){if(Q0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(Q0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if(W===null)return;let{near:Q0,far:L0}=o;if(B.texture!==null){if(B.depthNear>0)Q0=B.depthNear;if(B.depthFar>0)L0=B.depthFar}if(l.near=g.near=T.near=Q0,l.far=g.far=T.far=L0,h!==l.near||f!==l.far)W.updateRenderState({depthNear:l.near,depthFar:l.far}),h=l.near,f=l.far;l.layers.mask=o.layers.mask|6,T.layers.mask=l.layers.mask&-5,g.layers.mask=l.layers.mask&-3;let _0=o.parent,P0=l.cameras;J0(l,_0);for(let k0=0;k0<P0.length;k0++)J0(P0[k0],_0);if(l.projectionMatrix.copy(T.projectionMatrix),l.projectionMatrixInverse.copy(T.projectionMatrixInverse),k===null&&o.isPerspectiveCamera)k={camera:o,fov:o.fov,zoom:o.zoom};c(o,l,_0)};function c(o,Q0,L0){if(L0===null)o.matrix.copy(Q0.matrixWorld);else o.matrix.copy(L0.matrixWorld),o.matrix.invert(),o.matrix.multiply(Q0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(Q0.projectionMatrix),o.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=Q6*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return l},this.getFoveation=function(){if(E===null&&N===null)return;return Y},this.setFoveation=function(o){if(Y=o,E!==null)E.fixedFoveation=o;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=o},this.hasDepthSensing=function(){return B.texture!==null},this.getDepthSensingMesh=function(){return B.getMesh(l)},this.getCameraTexture=function(o){return F[o]};let r=null;function V0(o,Q0){if(X=Q0.getViewerPose(U||K),D=Q0,X!==null){let L0=X.views;if(N!==null)J.setRenderTargetFramebuffer(C,N.framebuffer),J.setRenderTarget(C);let _0=!1;if(L0.length!==l.cameras.length)l.cameras.length=0,_0=!0;for(let x0=0;x0<L0.length;x0++){let v0=L0[x0],QJ=null;if(N!==null)QJ=N.getViewport(v0);else{let HJ=G.getViewSubImage(E,v0);if(QJ=HJ.viewport,x0===0)J.setRenderTargetTextures(C,HJ.colorTexture,HJ.depthStencilTexture),J.setRenderTarget(C)}let n0=j[x0];if(n0===void 0)n0=new jJ,n0.layers.enable(x0),n0.viewport=new WJ,j[x0]=n0;if(n0.matrix.fromArray(v0.transform.matrix),n0.matrix.decompose(n0.position,n0.quaternion,n0.scale),n0.projectionMatrix.fromArray(v0.projectionMatrix),n0.projectionMatrixInverse.copy(n0.projectionMatrix).invert(),n0.viewport.set(QJ.x,QJ.y,QJ.width,QJ.height),x0===0)l.matrix.copy(n0.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale);if(_0===!0)l.cameras.push(n0)}let P0=W.enabledFeatures;if(P0&&P0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&L){G=Z.getBinding();let x0=G.getDepthInformation(L0[0]);if(x0&&x0.isValid&&x0.texture)B.init(x0,W.renderState)}if(P0&&P0.includes("camera-access")&&L){J.state.unbindTexture(),G=Z.getBinding();for(let x0=0;x0<L0.length;x0++){let v0=L0[x0].camera;if(v0){let QJ=F[v0];if(!QJ)QJ=new L6,F[v0]=QJ;let n0=G.getCameraImage(v0);QJ.sourceTexture=n0}}}}for(let L0=0;L0<I.length;L0++){let _0=P[L0],P0=I[L0];if(_0!==null&&P0!==void 0)P0.update(_0,Q0,U||K)}if(r)r(o,Q0);if(Q0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:Q0});D=null}let O0=new FK;O0.setAnimationLoop(V0),this.setAnimationLoop=function(o){r=o},this.dispose=function(){}}}var RN=new $J,jK=new j0;jK.set(-1,0,0,0,1,0,0,0,1);function MN(J,Q){function Z(F,O){if(F.matrixAutoUpdate===!0)F.updateMatrix();O.value.copy(F.matrix)}function W(F,O){if(O.color.getRGB(F.fogColor.value,BZ(J)),O.isFog)F.fogNear.value=O.near,F.fogFar.value=O.far;else if(O.isFogExp2)F.fogDensity.value=O.density}function $(F,O,z,C,I){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)K(F,O);else if(O.isMeshLambertMaterial){if(K(F,O),O.envMap)F.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)K(F,O),E(F,O);else if(O.isMeshPhongMaterial){if(K(F,O),G(F,O),O.envMap)F.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(K(F,O),N(F,O),O.isMeshPhysicalMaterial)D(F,O,I)}else if(O.isMeshMatcapMaterial)K(F,O),L(F,O);else if(O.isMeshDepthMaterial)K(F,O);else if(O.isMeshDistanceMaterial)K(F,O),B(F,O);else if(O.isMeshNormalMaterial)K(F,O);else if(O.isLineBasicMaterial){if(H(F,O),O.isLineDashedMaterial)Y(F,O)}else if(O.isPointsMaterial)U(F,O,z,C);else if(O.isSpriteMaterial)X(F,O);else if(O.isShadowMaterial)F.color.value.copy(O.color),F.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function K(F,O){if(F.opacity.value=O.opacity,O.color)F.diffuse.value.copy(O.color);if(O.emissive)F.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)F.map.value=O.map,Z(O.map,F.mapTransform);if(O.alphaMap)F.alphaMap.value=O.alphaMap,Z(O.alphaMap,F.alphaMapTransform);if(O.bumpMap){if(F.bumpMap.value=O.bumpMap,Z(O.bumpMap,F.bumpMapTransform),F.bumpScale.value=O.bumpScale,O.side===PJ)F.bumpScale.value*=-1}if(O.normalMap){if(F.normalMap.value=O.normalMap,Z(O.normalMap,F.normalMapTransform),F.normalScale.value.copy(O.normalScale),O.side===PJ)F.normalScale.value.negate()}if(O.displacementMap)F.displacementMap.value=O.displacementMap,Z(O.displacementMap,F.displacementMapTransform),F.displacementScale.value=O.displacementScale,F.displacementBias.value=O.displacementBias;if(O.emissiveMap)F.emissiveMap.value=O.emissiveMap,Z(O.emissiveMap,F.emissiveMapTransform);if(O.specularMap)F.specularMap.value=O.specularMap,Z(O.specularMap,F.specularMapTransform);if(O.alphaTest>0)F.alphaTest.value=O.alphaTest;let z=Q.get(O),C=z.envMap,I=z.envMapRotation;if(C){if(F.envMap.value=C,F.envMapRotation.value.setFromMatrix4(RN.makeRotationFromEuler(I)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(jK);F.reflectivity.value=O.reflectivity,F.ior.value=O.ior,F.refractionRatio.value=O.refractionRatio}if(O.lightMap)F.lightMap.value=O.lightMap,F.lightMapIntensity.value=O.lightMapIntensity,Z(O.lightMap,F.lightMapTransform);if(O.aoMap)F.aoMap.value=O.aoMap,F.aoMapIntensity.value=O.aoMapIntensity,Z(O.aoMap,F.aoMapTransform)}function H(F,O){if(F.diffuse.value.copy(O.color),F.opacity.value=O.opacity,O.map)F.map.value=O.map,Z(O.map,F.mapTransform)}function Y(F,O){F.dashSize.value=O.dashSize,F.totalSize.value=O.dashSize+O.gapSize,F.scale.value=O.scale}function U(F,O,z,C){if(F.diffuse.value.copy(O.color),F.opacity.value=O.opacity,F.size.value=O.size*z,F.scale.value=C*0.5,O.map)F.map.value=O.map,Z(O.map,F.uvTransform);if(O.alphaMap)F.alphaMap.value=O.alphaMap,Z(O.alphaMap,F.alphaMapTransform);if(O.alphaTest>0)F.alphaTest.value=O.alphaTest}function X(F,O){if(F.diffuse.value.copy(O.color),F.opacity.value=O.opacity,F.rotation.value=O.rotation,O.map)F.map.value=O.map,Z(O.map,F.mapTransform);if(O.alphaMap)F.alphaMap.value=O.alphaMap,Z(O.alphaMap,F.alphaMapTransform);if(O.alphaTest>0)F.alphaTest.value=O.alphaTest}function G(F,O){F.specular.value.copy(O.specular),F.shininess.value=Math.max(O.shininess,0.0001)}function E(F,O){if(O.gradientMap)F.gradientMap.value=O.gradientMap}function N(F,O){if(F.metalness.value=O.metalness,O.metalnessMap)F.metalnessMap.value=O.metalnessMap,Z(O.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=O.roughness,O.roughnessMap)F.roughnessMap.value=O.roughnessMap,Z(O.roughnessMap,F.roughnessMapTransform);if(O.envMap)F.envMapIntensity.value=O.envMapIntensity}function D(F,O,z){if(F.ior.value=O.ior,O.diffuseRoughness>0){if(F.diffuseRoughness.value=O.diffuseRoughness,O.diffuseRoughnessMap)F.diffuseRoughnessMap.value=O.diffuseRoughnessMap,Z(O.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(O.sheen>0){if(F.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),F.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)F.sheenColorMap.value=O.sheenColorMap,Z(O.sheenColorMap,F.sheenColorMapTransform);if(O.sheenRoughnessMap)F.sheenRoughnessMap.value=O.sheenRoughnessMap,Z(O.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(F.clearcoat.value=O.clearcoat,F.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)F.clearcoatMap.value=O.clearcoatMap,Z(O.clearcoatMap,F.clearcoatMapTransform);if(O.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,Z(O.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(F.clearcoatNormalMap.value=O.clearcoatNormalMap,Z(O.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===PJ)F.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)F.dispersion.value=O.dispersion;if(O.retroreflectivity>0)F.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(F.iridescence.value=O.iridescence,F.iridescenceIOR.value=O.iridescenceIOR,F.iridescenceThicknessMinimum.value=O.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=O.iridescenceThicknessMaximum,O.iridescenceMap)F.iridescenceMap.value=O.iridescenceMap,Z(O.iridescenceMap,F.iridescenceMapTransform);if(O.iridescenceThicknessMap)F.iridescenceThicknessMap.value=O.iridescenceThicknessMap,Z(O.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(O.transmission>0){if(F.transmission.value=O.transmission,F.transmissionSamplerMap.value=z.texture,F.transmissionSamplerSize.value.set(z.width,z.height),O.transmissionMap)F.transmissionMap.value=O.transmissionMap,Z(O.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=O.thickness,O.thicknessMap)F.thicknessMap.value=O.thicknessMap,Z(O.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=O.attenuationDistance,F.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(F.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)F.anisotropyMap.value=O.anisotropyMap,Z(O.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=O.specularIntensity,F.specularColor.value.copy(O.specularColor),O.specularColorMap)F.specularColorMap.value=O.specularColorMap,Z(O.specularColorMap,F.specularColorMapTransform);if(O.specularIntensityMap)F.specularIntensityMap.value=O.specularIntensityMap,Z(O.specularIntensityMap,F.specularIntensityMapTransform)}function L(F,O){if(O.matcap)F.matcap.value=O.matcap}function B(F,O){let z=Q.get(O).light;F.referencePosition.value.setFromMatrixPosition(z.matrixWorld),F.nearDistance.value=z.shadow.camera.near,F.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:$}}function LN(J,Q,Z,W){let $={},K={};function H(z,C){let I=C.program;W.uniformBlockBinding(z,I,$[z.id])}function Y(z,C){let I=$[z.id];if(I===void 0)L(z),I=U(z),$[z.id]=I,z.addEventListener("dispose",F);let P=C.program;W.updateUBOMapping(z,P);let A=Q.render.frame;if(K[z.id]!==A)X(z),K[z.id]=A}function U(z){let C=J.createBuffer(),I=z.__size,P=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,I,P),J.bindBuffer(J.UNIFORM_BUFFER,null),C}function X(z){let C=$[z.id],I=z.uniforms,P=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,C);for(let A=0,q=I.length;A<q;A++){let k=I[A];if(Array.isArray(k))for(let T=0,g=k.length;T<g;T++)G(k[T],A,T,P);else G(k,A,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(z,C,I,P){if(N(z,C,I,P)===!0){let{__offset:A,value:q}=z;if(Array.isArray(q)){let k=0;for(let T=0;T<q.length;T++){let g=q[T],j=B(g,!0);E(g,z.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else E(q,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,z.__data)}}function E(z,C,I){if(typeof z==="number"||typeof z==="boolean")C[I]=z;else if(z.isMatrix3)C[I]=z.elements[0],C[I+1]=z.elements[1],C[I+2]=z.elements[2],C[I+3]=0,C[I+4]=z.elements[3],C[I+5]=z.elements[4],C[I+6]=z.elements[5],C[I+7]=0,C[I+8]=z.elements[6],C[I+9]=z.elements[7],C[I+10]=z.elements[8],C[I+11]=0;else if(ArrayBuffer.isView(z))C.set(z.subarray(0,C.length-I),I);else z.toArray(C,I)}function N(z,C,I,P){let A=z.value,q=C+"_"+I;if(Array.isArray(A)){if(P[q]===void 0)P[q]=[];let k=P[q],T=!1;for(let g=0;g<A.length;g++)if(D(A[g],k,g)===!0)T=!0;return T}return D(A,P,q)}function D(z,C,I){if(C[I]===void 0){if(typeof z==="number"||typeof z==="boolean")C[I]=z;else if(ArrayBuffer.isView(z))C[I]=z.slice();else C[I]=z.clone();return!0}else{let P=C[I];if(typeof z==="number"||typeof z==="boolean"){if(P!==z)return C[I]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(P.equals(z)===!1)return P.copy(z),!0}return!1}function L(z){let C=z.uniforms,I=0,P=16;for(let q=0,k=C.length;q<k;q++){let T=Array.isArray(C[q])?C[q]:[C[q]];for(let g=0,j=T.length;g<j;g++){let l=T[g],h=Array.isArray(l.value)?l.value:[l.value],f=Array.isArray(C[q])||Array.isArray(l.value),s=I;for(let b=0,J0=h.length;b<J0;b++){let c=h[b],r=B(c,f),V0=I%P,O0=V0%r.boundary,o=V0+O0;if(I+=O0,o!==0&&P-o<r.storage)I+=P-o;if(b===0)s=I;I+=r.storage}let t=l.type==="int"?Int32Array:l.type==="uint"?Uint32Array:Float32Array;l.__data=new t((I-s)/Float32Array.BYTES_PER_ELEMENT),l.__offset=s}}let A=I%P;if(A>0)I+=P-A;return z.__size=I,z.__cache={},this}function B(z,C){let I={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")I.boundary=4,I.storage=4;else if(z.isVector2)I.boundary=8,I.storage=8;else if(z.isVector3||z.isColor)I.boundary=16,I.storage=12;else if(z.isVector4)I.boundary=16,I.storage=16;else if(z.isMatrix3)I.boundary=16,I.storage=48;else if(z.isMatrix4)I.boundary=16,I.storage=64;else if(z.isTexture)w0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))I.boundary=16,I.storage=z.byteLength;else w0("WebGLRenderer: Unsupported uniform value type.",z);if(C===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function F(z){let C=z.target;C.removeEventListener("dispose",F),J.deleteBuffer($[C.id]),delete $[C.id],delete K[C.id]}function O(){for(let z in $)J.deleteBuffer($[z]);$={},K={}}return{bind:H,update:Y,dispose:O}}var kN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),O9=null;function VN(){if(O9===null)O9=new LZ(kN,16,16,X8,F9),O9.name="DFG_LUT",O9.minFilter=uJ,O9.magFilter=uJ,O9.wrapS=Z6,O9.wrapT=Z6,O9.generateMipmaps=!1,O9.needsUpdate=!0;return O9}class cZ{constructor(J={}){let{canvas:Q=b$(),context:Z=null,depth:W=!0,stencil:$=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:U=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:N=Z9}=J;this.isWebGLRenderer=!0;let D;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=Z.getContextAttributes().alpha}else D=K;let L=N,B=new Set([CQ,PQ,_Q]),F=new Set([Z9,c9,X7,Y8,IQ,AQ]),O=new Uint32Array(4),z=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,P=null,A=[],q=[],k=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=E9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,g=!1,j=null,l=null,h=null,f=null;this._outputColorSpace=G7;let s=0,t=0,b=null,J0=-1,c=null,r=new WJ,V0=new WJ,O0=null,o=new u0(0),Q0=0,L0=Q.width,_0=Q.height,P0=1,k0=null,i0=null,x0=new WJ(0,0,L0,_0),v0=new WJ(0,0,L0,_0),QJ=!1,n0=new h8,HJ=new O6,XJ=!1,RJ=!1,iJ=new $J,YJ=new p,MJ=new WJ,vJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},TJ=!1;function oJ(){return b===null?P0:1}let S=Z;function aJ(M,w){return Q.getContext(M,w)}let a0,DJ,X0,e0,T0,y0,BJ,V,R,y,e,i,W0,H0,d,n,K0,I0,_,u,a,Z0,G0;try{let M={alpha:!0,depth:W,stencil:$,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:U,powerPreference:X,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${mW}`);if(Q.addEventListener("webglcontextlost",$0,!1),Q.addEventListener("webglcontextrestored",f0,!1),Q.addEventListener("webglcontextcreationerror",z0,!1),S===null){if(S=aJ("webgl2",M),S===null)if(aJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}q0()}catch(M){throw Q.removeEventListener("webglcontextlost",$0,!1),Q.removeEventListener("webglcontextrestored",f0,!1),Q.removeEventListener("webglcontextcreationerror",z0,!1),C0("WebGLRenderer: "+M.message),M}function q0(){if(a0=new jX(S),a0.init(),a=new FN(S,a0),DJ=new VX(S,a0,J,a),X0=new EN(S,a0),DJ.reversedDepthBuffer&&E)X0.buffers.depth.setReversed(!0);l=S.createFramebuffer(),h=S.createFramebuffer(),f=S.createFramebuffer(),e0=new fX(S),T0=new tG,y0=new qN(S,a0,X0,T0,DJ,a,e0),BJ=new SX(T),V=new vH(S),Z0=new LX(S,V),R=new yX(S,V,e0,Z0),y=new bX(S,R,V,Z0,e0),I0=new hX(S,DJ,y0),d=new BX(T0),e=new rG(T,BJ,a0,DJ,Z0,d),i=new MN(T,T0),W0=new JN,H0=new HN(a0),K0=new MX(T,BJ,X0,y,D,Y),n=new NN(T,y,DJ),G0=new LN(S,e0,DJ,X0),_=new kX(S,a0,e0),u=new vX(S,a0,e0),e0.programs=e.programs,T.capabilities=DJ,T.extensions=a0,T.properties=T0,T.renderLists=W0,T.shadowMap=n,T.state=X0,T.info=e0}if(L!==Z9)k=new gX(L,Q.width,Q.height,H,W,$);let D0=new SK(T,S);this.xr=D0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let M=a0.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=a0.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return P0},this.setPixelRatio=function(M){if(M===void 0||M===P0)return;P0=M,this.setSize(L0,_0,!1)},this.getSize=function(M){return M.set(L0,_0)},this.setSize=function(M,w,m=!0){if(D0.isPresenting){w0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(L0=M,_0=w,Q.width=Math.floor(M*P0),Q.height=Math.floor(w*P0),m===!0)Q.style.width=M+"px",Q.style.height=w+"px";if(k!==null)k.setSize(Q.width,Q.height);this.setViewport(0,0,M,w)},this.getDrawingBufferSize=function(M){return M.set(L0*P0,_0*P0).floor()},this.setDrawingBufferSize=function(M,w,m){if(L0=M,_0=w,P0=m,Q.width=Math.floor(M*m),Q.height=Math.floor(w*m),k!==null)k.setSize(Q.width,Q.height);this.setViewport(0,0,M,w)},this.setEffects=function(M){if(L===Z9){C0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let w=0;w<M.length;w++)if(M[w].isOutputPass===!0){w0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(r)},this.getViewport=function(M){return M.copy(x0)},this.setViewport=function(M,w,m,v){if(M.isVector4)x0.set(M.x,M.y,M.z,M.w);else x0.set(M,w,m,v);X0.viewport(r.copy(x0).multiplyScalar(oJ()).round())},this.getScissor=function(M){return M.copy(v0)},this.setScissor=function(M,w,m,v){if(M.isVector4)v0.set(M.x,M.y,M.z,M.w);else v0.set(M,w,m,v);X0.scissor(V0.copy(v0).multiplyScalar(oJ()).round())},this.getScissorTest=function(){return QJ},this.setScissorTest=function(M){X0.setScissorTest(QJ=M)},this.setOpaqueSort=function(M){k0=M},this.setTransparentSort=function(M){i0=M},this.getClearColor=function(M){return M.copy(K0.getClearColor())},this.setClearColor=function(){K0.setClearColor(...arguments)},this.getClearAlpha=function(){return K0.getClearAlpha()},this.setClearAlpha=function(){K0.setClearAlpha(...arguments)},this.clear=function(M=!0,w=!0,m=!0){let v=0;if(M){let x=!1;if(b!==null){let Y0=b.texture.format;x=B.has(Y0)}if(x){let Y0=b.texture.type,R0=F.has(Y0),U0=K0.getClearColor(),F0=K0.getClearAlpha(),A0=U0.r,S0=U0.g,m0=U0.b;if(R0)O[0]=A0,O[1]=S0,O[2]=m0,O[3]=F0,S.clearBufferuiv(S.COLOR,0,O);else z[0]=A0,z[1]=S0,z[2]=m0,z[3]=F0,S.clearBufferiv(S.COLOR,0,z)}else v|=S.COLOR_BUFFER_BIT}if(w)v|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(m)v|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(v!==0)S.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),j=M},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",$0,!1),Q.removeEventListener("webglcontextrestored",f0,!1),Q.removeEventListener("webglcontextcreationerror",z0,!1),k!==null)k.dispose();K0.dispose(),W0.dispose(),H0.dispose(),y0.dispose(),T0.dispose(),BJ.dispose(),y.dispose(),R.dispose(),Z0.dispose(),G0.dispose(),e.dispose(),D0.dispose(),D0.removeEventListener("sessionstart",KW),D0.removeEventListener("sessionend",HW),r9.stop()};function $0(M){M.preventDefault(),qZ("WebGLRenderer: Context Lost."),g=!0}function f0(){qZ("WebGLRenderer: Context Restored."),g=!1;let M=e0.autoReset,w=n.enabled,m=n.autoUpdate,v=n.needsUpdate,x=n.type;q0(),e0.autoReset=M,n.enabled=w,n.autoUpdate=m,n.needsUpdate=v,n.type=x}function z0(M){C0("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function N0(M){let w=M.target;w.removeEventListener("dispose",N0),b0(w)}function b0(M){GJ(M),T0.remove(M)}function GJ(M){let w=T0.get(M).programs;if(w!==void 0){if(w.forEach(function(m){e.releaseProgram(m)}),M.isShaderMaterial||M.isNodeMaterial)e.releaseShaderCache(M)}}this.renderBufferDirect=function(M,w,m,v,x,Y0){if(w===null)w=vJ;let R0=x.isMesh&&x.matrixWorld.determinantAffine()<0,U0=nK(M,w,m,v,x);X0.setMaterial(v,R0);let F0=m.index,A0=1;if(v.wireframe===!0){if(F0=R.getWireframeAttribute(m),F0===void 0)return;A0=2}let S0=m.drawRange,m0=m.attributes.position,B0=S0.start*A0,g0=(S0.start+S0.count)*A0;if(Y0!==null)B0=Math.max(B0,Y0.start*A0),g0=Math.min(g0,(Y0.start+Y0.count)*A0);if(F0!==null)B0=Math.max(B0,0),g0=Math.min(g0,F0.count);else if(m0!==void 0&&m0!==null)B0=Math.max(B0,0),g0=Math.min(g0,m0.count);let KJ=g0-B0;if(KJ<0||KJ===1/0)return;Z0.setup(x,v,U0,m,F0);let JJ,r0=_;if(F0!==null)JJ=V.get(F0),r0=u,r0.setIndex(JJ);if(x.isMesh)if(v.wireframe===!0)X0.setLineWidth(v.wireframeLinewidth*oJ()),r0.setMode(S.LINES);else r0.setMode(S.TRIANGLES);else if(x.isLine){let zJ=v.linewidth;if(zJ===void 0)zJ=1;if(X0.setLineWidth(zJ*oJ()),x.isLineSegments)r0.setMode(S.LINES);else if(x.isLineLoop)r0.setMode(S.LINE_LOOP);else r0.setMode(S.LINE_STRIP)}else if(x.isPoints)r0.setMode(S.POINTS);else if(x.isSprite)r0.setMode(S.TRIANGLES);if(x.isBatchedMesh)if(!a0.get("WEBGL_multi_draw")){let{_multiDrawStarts:zJ,_multiDrawCounts:M0,_multiDrawCount:SJ}=x,s0=F0?V.get(F0).bytesPerElement:1,t9=T0.get(v).currentProgram.getUniforms();for(let IJ=0;IJ<SJ;IJ++)t9.setValue(S,"_gl_DrawID",IJ),r0.render(zJ[IJ]/s0,M0[IJ])}else r0.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else if(x.isInstancedMesh)r0.renderInstances(B0,KJ,x.count);else if(m.isInstancedBufferGeometry){let zJ=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,M0=Math.min(m.instanceCount,zJ);r0.renderInstances(B0,KJ,M0)}else r0.render(B0,KJ)};function mJ(M,w,m,v){if(j!==null&&M.isNodeMaterial)j.setObject(v,M);if(XJ===!0)d.setState(M,m,!1);if(M.transparent===!0&&M.side===dJ&&M.forceSinglePass===!1)M.side=PJ,M.needsUpdate=!0,t8(M,w,v),M.side=x8,M.needsUpdate=!0,t8(M,w,v),M.side=dJ;else t8(M,w,v)}this.compile=function(M,w,m=null){if(m===null)m=M;if(j!==null)j.renderStart(M,w,m);if(P=H0.get(m),P.init(w),q.push(P),m.traverseVisible(function(x){if(x.isLight&&x.layers.test(w.layers)){if(P.pushLight(x),x.castShadow)P.pushShadow(x)}}),M!==m)M.traverseVisible(function(x){if(x.isLight&&x.layers.test(w.layers)){if(P.pushLight(x),x.castShadow)P.pushShadow(x)}});if(P.setupLights(),j!==null)j.updateLights(P.state.lightsArray);if(RJ=this.localClippingEnabled,XJ=d.init(this.clippingPlanes,RJ),XJ===!0)d.setGlobalState(this.clippingPlanes,w);if(j!==null)n.render(P.state.shadowsArray,m,w);let v=new Set;if(M.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;let Y0=x.material;if(Y0)if(Array.isArray(Y0))for(let R0=0;R0<Y0.length;R0++){let U0=Y0[R0];mJ(U0,m,w,x),v.add(U0)}else mJ(Y0,m,w,x),v.add(Y0)}),P=q.pop(),j!==null)j.renderEnd();return v},this.compileAsync=function(M,w,m=null){let v=this.compile(M,w,m);return new Promise((x)=>{function Y0(){if(v.forEach(function(R0){let F0=T0.get(R0).currentProgram;if(F0===void 0||F0.isReady())v.delete(R0)}),v.size===0){x(M);return}setTimeout(Y0,10)}if(a0.get("KHR_parallel_shader_compile")!==null)Y0();else setTimeout(Y0,10)})};let b6=null;function uK(M){if(b6)b6(M)}function KW(){r9.stop()}function HW(){r9.start()}let r9=new FK;if(r9.setAnimationLoop(uK),typeof self<"u")r9.setContext(self);this.setAnimationLoop=function(M){b6=M,D0.setAnimationLoop(M),M===null?r9.stop():r9.start()},D0.addEventListener("sessionstart",KW),D0.addEventListener("sessionend",HW),this.render=function(M,w){if(w!==void 0&&w.isCamera!==!0){C0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(j!==null)j.renderStart(M,w);let m=D0.enabled===!0&&D0.isPresenting===!0,v=k!==null&&(b===null||m)&&k.begin(T,b);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(w.parent===null&&w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(D0.enabled===!0&&D0.isPresenting===!0&&(k===null||k.isCompositing()===!1)){if(D0.cameraAutoUpdate===!0)D0.updateCamera(w);w=D0.getCamera()}if(M.isScene===!0)M.onBeforeRender(T,M,w,b);if(P=H0.get(M,q.length),P.init(w),P.state.textureUnits=y0.getTextureUnits(),q.push(P),iJ.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera)HJ.setFromArrayCamera(w);else n0.setFromProjectionMatrix(iJ,EZ,w.reversedDepth);if(RJ=this.localClippingEnabled,XJ=d.init(this.clippingPlanes,RJ),I=W0.get(M,A.length),I.init(),A.push(I),this.info.render.frame++,D0.enabled===!0&&D0.isPresenting===!0){let R0=T.xr.getDepthSensingMesh();if(R0!==null)x6(R0,w,-1/0,T.sortObjects)}if(x6(M,w,0,T.sortObjects),I.finish(),j!==null)j.updateLights(P.state.lightsArray);if(T.sortObjects===!0)I.sort(k0,i0);if(TJ=D0.enabled===!1||D0.isPresenting===!1||D0.hasDepthSensing()===!1,TJ)K0.addToRenderList(I,M);if(this.info.autoReset===!0)this.info.reset();if(XJ===!0)d.beginShadows();let x=P.state.shadowsArray;if(n.render(x,M,w),XJ===!0)d.endShadows();if((v&&k.hasRenderPass())===!1){let{opaque:R0,transmissive:U0}=I;if(P.setupLights(),w.isArrayCamera){let F0=w.cameras;if(U0.length>0)for(let A0=0,S0=F0.length;A0<S0;A0++){let m0=F0[A0];UW(R0,U0,M,m0)}if(TJ)K0.render(M);for(let A0=0,S0=F0.length;A0<S0;A0++){let m0=F0[A0];YW(I,M,m0,m0.viewport)}}else{if(U0.length>0)UW(R0,U0,M,w);if(TJ)K0.render(M);YW(I,M,w)}}if(b!==null&&t===0)y0.updateMultisampleRenderTarget(b),y0.updateRenderTargetMipmap(b);if(v)k.end(T);if(M.isScene===!0)M.onAfterRender(T,M,w);if(Z0.resetDefaultState(),J0=-1,c=null,q.pop(),q.length>0){if(P=q[q.length-1],y0.setTextureUnits(P.state.textureUnits),XJ===!0)d.setGlobalState(T.clippingPlanes,P.state.camera)}else P=null;if(A.pop(),A.length>0)I=A[A.length-1];else I=null;if(j!==null)j.renderEnd()};function x6(M,w,m,v){if(M.visible===!1)return;if(M.layers.test(w.layers)){if(M.isGroup)m=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(w)}else if(M.isLight){if(P.pushLight(M),M.castShadow)P.pushShadow(M)}else if(M.isSprite){let R0=w.isArrayCamera?HJ:n0;if(!M.frustumCulled||M.intersectsFrustum(R0)){if(v)MJ.setFromMatrixPosition(M.matrixWorld).applyMatrix4(iJ);let U0=y.update(M),F0=M.material;if(F0.visible)I.push(M,U0,F0,m,MJ.z,null,w)}}else if(M.isMesh||M.isLine||M.isPoints){let R0=w.isArrayCamera?HJ:n0;if(!M.frustumCulled||M.intersectsFrustum(R0)){let U0=y.update(M),F0=M.material;if(v){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();MJ.copy(M.boundingSphere.center)}else{if(U0.boundingSphere===null)U0.computeBoundingSphere();MJ.copy(U0.boundingSphere.center)}MJ.applyMatrix4(M.matrixWorld).applyMatrix4(iJ)}if(Array.isArray(F0)){let A0=U0.groups;for(let S0=0,m0=A0.length;S0<m0;S0++){let B0=A0[S0],g0=F0[B0.materialIndex];if(g0&&g0.visible)I.push(M,U0,g0,m,MJ.z,B0,w)}}else if(F0.visible)I.push(M,U0,F0,m,MJ.z,null,w)}}}let Y0=M.children;for(let R0=0,U0=Y0.length;R0<U0;R0++)x6(Y0[R0],w,m,v)}function YW(M,w,m,v){let{opaque:x,transmissive:Y0,transparent:R0}=M;if(P.setupLightsView(m),XJ===!0)d.setGlobalState(T.clippingPlanes,m);if(v)X0.viewport(r.copy(v));if(x.length>0)C7(x,w,m);if(Y0.length>0)C7(Y0,w,m);if(R0.length>0)C7(R0,w,m);X0.buffers.depth.setTest(!0),X0.buffers.depth.setMask(!0),X0.buffers.color.setMask(!0),X0.setPolygonOffset(!1)}function UW(M,w,m,v){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[v.id]===void 0){let B0=a0.has("EXT_color_buffer_half_float")||a0.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[v.id]=new cJ(1,1,{generateMipmaps:!0,type:B0?F9:Z9,minFilter:p8,samples:Math.max(4,DJ.samples),stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:l0.workingColorSpace})}let Y0=P.state.transmissionRenderTarget[v.id],R0=v.viewport||r;Y0.setSize(R0.z*T.transmissionResolutionScale,R0.w*T.transmissionResolutionScale);let U0=T.getRenderTarget(),F0=T.getActiveCubeFace(),A0=T.getActiveMipmapLevel();if(T.setRenderTarget(Y0),T.getClearColor(o),Q0=T.getClearAlpha(),Q0<1)T.setClearColor(16777215,0.5);if(T.clear(),TJ)K0.render(m);let S0=T.toneMapping;T.toneMapping=E9;let m0=v.viewport;if(v.viewport!==void 0)v.viewport=void 0;if(P.setupLightsView(v),XJ===!0)d.setGlobalState(T.clippingPlanes,v);if(C7(M,m,v),y0.updateMultisampleRenderTarget(Y0),y0.updateRenderTargetMipmap(Y0),a0.has("WEBGL_multisampled_render_to_texture")===!1){let B0=!1;for(let g0=0,KJ=w.length;g0<KJ;g0++){let JJ=w[g0],{object:r0,geometry:zJ,material:M0,group:SJ}=JJ;if(M0.side===dJ&&r0.layers.test(v.layers)){let s0=M0.side;M0.side=PJ,M0.needsUpdate=!0,XW(r0,m,v,zJ,M0,SJ),M0.side=s0,M0.needsUpdate=!0,B0=!0}}if(B0===!0)y0.updateMultisampleRenderTarget(Y0),y0.updateRenderTargetMipmap(Y0)}if(T.setRenderTarget(U0,F0,A0),T.setClearColor(o,Q0),m0!==void 0)v.viewport=m0;T.toneMapping=S0}function C7(M,w,m){let v=w.isScene===!0?w.overrideMaterial:null;for(let x=0,Y0=M.length;x<Y0;x++){let R0=M[x],{object:U0,geometry:F0,group:A0}=R0,S0=R0.material;if(S0.allowOverride===!0&&v!==null)S0=v;if(U0.layers.test(m.layers))XW(U0,w,m,F0,S0,A0)}}function XW(M,w,m,v,x,Y0){if(j!==null&&x.isNodeMaterial)j.setObject(M,x);if(M.onBeforeRender(T,w,m,v,x,Y0),M.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),x.onBeforeRender(T,w,m,v,M,Y0),x.transparent===!0&&x.side===dJ&&x.forceSinglePass===!1)x.side=PJ,x.needsUpdate=!0,T.renderBufferDirect(m,w,v,x,M,Y0),x.side=x8,x.needsUpdate=!0,T.renderBufferDirect(m,w,v,x,M,Y0),x.side=dJ;else T.renderBufferDirect(m,w,v,x,M,Y0);M.onAfterRender(T,w,m,v,x,Y0)}function GW(M){let w=0;for(let m of M)if(m.texture!==null)w++;return w}function t8(M,w,m){if(w.isScene!==!0)w=vJ;let v=T0.get(M),x=P.state.lights,Y0=P.state.shadowsArray,R0=x.state.version,U0=e.getParameters(M,x.state,Y0,w,m,P.state.lightProbeGridArray),F0=e.getProgramCacheKey(U0),A0=v.programs;v.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?w.environment:null,v.fog=w.fog;let S0=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(v.envMap=BJ.get(M.envMap||v.environment,S0),v.envMapRotation=v.environment!==null&&M.envMap===null?w.environmentRotation:M.envMapRotation,A0===void 0)M.addEventListener("dispose",N0),A0=new Map,v.programs=A0,v.programVariants=new Map;let m0=A0.get(F0);if(m0!==void 0){if(v.currentProgram===m0&&v.lightsStateVersion===R0)return EW(M,U0),m0}else{if(U0.uniforms=e.getUniforms(M),j!==null&&M.isNodeMaterial)j.build(M,m,U0);M.onBeforeCompile(U0,T),m0=e.acquireProgram(U0,F0),A0.set(F0,m0),v.uniforms=U0.uniforms}let B0=v.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)B0.clippingPlanes=d.uniform;if(EW(M,U0),v.needsLights=iK(M),v.lightsStateVersion=R0,v.needsLights)B0.ambientLightColor.value=x.state.ambient,B0.sunLights.value=x.state.sun,B0.sunLightShadows.value=x.state.sunShadow,B0.directionalLights.value=x.state.directional,B0.directionalLightShadows.value=x.state.directionalShadow,B0.spotLights.value=x.state.spot,B0.spotLightShadows.value=x.state.spotShadow,B0.rectAreaLights.value=x.state.rectArea,B0.ltc_1.value=x.state.rectAreaLTC1,B0.ltc_2.value=x.state.rectAreaLTC2,B0.pointLights.value=x.state.point,B0.pointLightShadows.value=x.state.pointShadow,B0.hemisphereLights.value=x.state.hemi,B0.sunShadowMatrix.value=x.state.sunShadowMatrix,B0.sunShadowCascade.value=x.state.sunShadowCascade,B0.directionalShadowMatrix.value=x.state.directionalShadowMatrix,B0.spotLightMatrix.value=x.state.spotLightMatrix,B0.spotLightMap.value=x.state.spotLightMap,B0.pointShadowMatrix.value=x.state.pointShadowMatrix;return v.numLightProbeGrids=GW(P.state.lightProbeGridArray),v.currentProgram=m0,v.uniformsList=null,m0}function cK(M,w,m,v,x){let Y0=T0.get(M),R0=Y0.currentProgram.id+","+v+","+x,U0=Y0.programVariants.get(R0);if(U0===void 0)U0=t8(M,w,m),Y0.programVariants.set(R0,U0);else Y0.currentProgram=U0,Y0.uniformsList=null,Y0.outputColorSpace=v,Y0.toneMapping=x;return U0}function NW(M){if(M.uniformsList===null){let w=M.currentProgram.getUniforms();M.uniformsList=V7.seqWithValue(w.seq,M.uniforms)}return M.uniformsList}function EW(M,w){let m=T0.get(M);m.outputColorSpace=w.outputColorSpace,m.batching=w.batching,m.batchingColor=w.batchingColor,m.instancing=w.instancing,m.instancingColor=w.instancingColor,m.instancingMorph=w.instancingMorph,m.skinning=w.skinning,m.morphTargets=w.morphTargets,m.morphNormals=w.morphNormals,m.morphColors=w.morphColors,m.morphTargetsCount=w.morphTargetsCount,m.numClippingPlanes=w.numClippingPlanes,m.numIntersection=w.numClipIntersection,m.vertexAlphas=w.vertexAlphas,m.vertexTangents=w.vertexTangents,m.toneMapping=w.toneMapping}function nK(M,w,m,v,x){if(w.isScene!==!0)w=vJ;y0.resetTextureUnits();let Y0=w.fog,R0=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,U0=b===null?T.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:l0.workingColorSpace,F0=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,A0=BJ.get(v.envMap||R0,F0),S0=v.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,m0=!!m.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),B0=!!m.morphAttributes.position,g0=!!m.morphAttributes.normal,KJ=!!m.morphAttributes.color,JJ=E9;if(v.toneMapped){if(b===null||b.isXRRenderTarget===!0)JJ=T.toneMapping}let r0=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,zJ=r0!==void 0?r0.length:0,M0=T0.get(v),SJ=P.state.lights;if(XJ===!0){if(RJ===!0||M!==c){let ZJ=M===c&&v.id===J0;d.setState(v,M,ZJ)}}let s0=!1,t9=!1;if(v.version===M0.__version){if(M0.needsLights&&M0.lightsStateVersion!==SJ.state.version)s0=!0;else if(x.isBatchedMesh&&M0.batching===!1)s0=!0;else if(!x.isBatchedMesh&&M0.batching===!0)s0=!0;else if(x.isBatchedMesh&&M0.batchingColor===!0&&x._colorsTexture===null)s0=!0;else if(x.isBatchedMesh&&M0.batchingColor===!1&&x._colorsTexture!==null)s0=!0;else if(x.isInstancedMesh&&M0.instancing===!1)s0=!0;else if(!x.isInstancedMesh&&M0.instancing===!0)s0=!0;else if(x.isSkinnedMesh&&M0.skinning===!1)s0=!0;else if(!x.isSkinnedMesh&&M0.skinning===!0)s0=!0;else if(x.isInstancedMesh&&M0.instancingColor===!0&&x.instanceColor===null)s0=!0;else if(x.isInstancedMesh&&M0.instancingColor===!1&&x.instanceColor!==null)s0=!0;else if(x.isInstancedMesh&&M0.instancingMorph===!0&&x.morphTexture===null)s0=!0;else if(x.isInstancedMesh&&M0.instancingMorph===!1&&x.morphTexture!==null)s0=!0;else if(M0.envMap!==A0)s0=!0;else if(v.fog===!0&&M0.fog!==Y0)s0=!0;else if(M0.numClippingPlanes!==void 0&&(M0.numClippingPlanes!==d.numPlanes||M0.numIntersection!==d.numIntersection))s0=!0;else if(M0.vertexAlphas!==S0)s0=!0;else if(M0.vertexTangents!==m0)s0=!0;else if(M0.morphTargets!==B0)s0=!0;else if(M0.morphNormals!==g0)s0=!0;else if(M0.morphColors!==KJ)s0=!0;else if(M0.morphTargetsCount!==zJ)s0=!0;else if(M0.numLightProbeGrids!==GW(P.state.lightProbeGridArray))s0=!0;else if(M0.outputColorSpace!==U0||M0.toneMapping!==JJ)t9=!0}else s0=!0,M0.__version=v.version;let IJ=M0.currentProgram;if(s0===!0||t9===!0){if(IJ=t9===!0?cK(v,w,x,U0,JJ):t8(v,w,x),j&&v.isNodeMaterial)j.onUpdateProgram(v,IJ,M0)}let w7=!1,b9=!1,e9=!1,c0=IJ.getUniforms(),OJ=M0.uniforms;if(X0.useProgram(IJ.program))w7=!0,b9=!0,e9=!0;if(v.id!==J0)J0=v.id,b9=!0;if(w7||c!==M){if(X0.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();c0.setValue(S,"projectionMatrix",M.projectionMatrix),c0.setValue(S,"viewMatrix",M.matrixWorldInverse);let EJ=c0.map.cameraPosition;if(EJ!==void 0)EJ.setValue(S,YJ.setFromMatrixPosition(M.matrixWorld));if(DJ.logarithmicDepthBuffer)c0.setValue(S,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)c0.setValue(S,"isOrthographic",M.isOrthographicCamera===!0);if(c!==M)c=M,b9=!0,e9=!0}if(M0.needsLights){if(SJ.state.sunShadowMap.length>0)c0.setValue(S,"sunShadowMap",SJ.state.sunShadowMap,y0);if(SJ.state.directionalShadowMap.length>0)c0.setValue(S,"directionalShadowMap",SJ.state.directionalShadowMap,y0);if(SJ.state.spotShadowMap.length>0)c0.setValue(S,"spotShadowMap",SJ.state.spotShadowMap,y0);if(SJ.state.pointShadowMap.length>0)c0.setValue(S,"pointShadowMap",SJ.state.pointShadowMap,y0)}if(x.isSkinnedMesh){c0.setOptional(S,x,"bindMatrix"),c0.setOptional(S,x,"bindMatrixInverse");let ZJ=x.skeleton;if(ZJ){if(ZJ.boneTexture===null)ZJ.computeBoneTexture();c0.setValue(S,"boneTexture",ZJ.boneTexture,y0)}}if(x.isBatchedMesh){if(c0.setOptional(S,x,"batchingTexture"),c0.setValue(S,"batchingTexture",x._matricesTexture,y0),c0.setOptional(S,x,"batchingIdTexture"),c0.setValue(S,"batchingIdTexture",x._indirectTexture,y0),c0.setOptional(S,x,"batchingColorTexture"),x._colorsTexture!==null)c0.setValue(S,"batchingColorTexture",x._colorsTexture,y0)}let rJ=m.morphAttributes;if(rJ.position!==void 0||rJ.normal!==void 0||rJ.color!==void 0)I0.update(x,m,IJ);if(b9||M0.receiveShadow!==x.receiveShadow)M0.receiveShadow=x.receiveShadow,c0.setValue(S,"receiveShadow",x.receiveShadow);if((v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial)&&v.envMap===null&&w.environment!==null)OJ.envMapIntensity.value=w.environmentIntensity;if(OJ.dfgLUT!==void 0)OJ.dfgLUT.value=VN();if(b9){if(c0.setValue(S,"toneMappingExposure",T.toneMappingExposure),M0.needsLights)sK(OJ,e9);if(Y0&&v.fog===!0)i.refreshFogUniforms(OJ,Y0);if(i.refreshMaterialUniforms(OJ,v,P0,_0,P.state.transmissionRenderTarget[M.id]),M0.needsLights&&M0.numLightProbeGrids>0){let ZJ=C,EJ=0;for(let Y9 of P.state.lightProbeGridArray){if(Y9.texture===null)continue;ZJ.textures[EJ]=Y9.texture,ZJ.min[EJ]=Y9.boundingBox.min,ZJ.max[EJ]=Y9.boundingBox.max,ZJ.resolution[EJ]=Y9.resolution,ZJ.intensity[EJ]=Y9.intensity,EJ++}for(let Y9 in ZJ)ZJ[Y9].length=EJ;OJ.probesSH.value=ZJ.textures,OJ.probesMin.value=ZJ.min,OJ.probesMax.value=ZJ.max,OJ.probesResolution.value=ZJ.resolution,OJ.probesIntensity.value=ZJ.intensity}V7.upload(S,NW(M0),OJ,y0)}if(v.isShaderMaterial&&v.uniformsNeedUpdate===!0)V7.upload(S,NW(M0),OJ,y0),v.uniformsNeedUpdate=!1;if(v.isSpriteMaterial)c0.setValue(S,"center",x.center);if(c0.setValue(S,"modelViewMatrix",x.modelViewMatrix),c0.setValue(S,"normalMatrix",x.normalMatrix),c0.setValue(S,"modelMatrix",x.matrixWorld),v.uniformsGroups!==void 0){let ZJ=v.uniformsGroups;for(let EJ=0,Y9=ZJ.length;EJ<Y9;EJ++){let FW=ZJ[EJ];G0.update(FW,IJ),G0.bind(FW,IJ)}}return IJ}function sK(M,w){M.ambientLightColor.needsUpdate=w,M.sunLights.needsUpdate=w,M.sunLightShadows.needsUpdate=w,M.directionalLights.needsUpdate=w,M.directionalLightShadows.needsUpdate=w,M.pointLights.needsUpdate=w,M.pointLightShadows.needsUpdate=w,M.spotLights.needsUpdate=w,M.spotLightShadows.needsUpdate=w,M.rectAreaLights.needsUpdate=w,M.hemisphereLights.needsUpdate=w}function iK(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return s},this.getActiveMipmapLevel=function(){return t},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(M,w,m){let v=T0.get(M);if(v.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,v.__autoAllocateDepthBuffer===!1)v.__useRenderToTexture=!1;T0.get(M.texture).__webglTexture=w,T0.get(M.depthTexture).__webglTexture=v.__autoAllocateDepthBuffer?void 0:m,v.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,w){let m=T0.get(M);m.__webglFramebuffer=w,m.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(M,w=0,m=0){b=M,s=w,t=m;let v=null,x=!1,Y0=!1;if(M){let U0=T0.get(M);if(U0.__useDefaultFramebuffer!==void 0){X0.bindFramebuffer(S.FRAMEBUFFER,U0.__webglFramebuffer),r.copy(M.viewport),V0.copy(M.scissor),O0=M.scissorTest,X0.viewport(r),X0.scissor(V0),X0.setScissorTest(O0),J0=-1;return}else if(U0.__webglFramebuffer===void 0)y0.setupRenderTarget(M);else if(U0.__hasExternalTextures)y0.rebindTextures(M,T0.get(M.texture).__webglTexture,T0.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let S0=M.depthTexture;if(U0.__boundDepthTexture!==S0){if(S0!==null&&T0.has(S0)&&(M.width!==S0.image.width||M.height!==S0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");y0.setupDepthRenderbuffer(M)}}let F0=M.texture;if(F0.isData3DTexture||F0.isDataArrayTexture||F0.isCompressedArrayTexture)Y0=!0;let A0=T0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(A0[w]))v=A0[w][m];else v=A0[w];x=!0}else if(M.samples>0&&y0.useMultisampledRTT(M)===!1)v=T0.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(A0))v=A0[m];else v=A0;r.copy(M.viewport),V0.copy(M.scissor),O0=M.scissorTest}else r.copy(x0).multiplyScalar(P0).round(),V0.copy(v0).multiplyScalar(P0).round(),O0=QJ;if(m!==0)v=l;if(X0.bindFramebuffer(S.FRAMEBUFFER,v))X0.drawBuffers(M,v);if(X0.viewport(r),X0.scissor(V0),X0.setScissorTest(O0),x){let U0=T0.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+w,U0.__webglTexture,m)}else if(Y0){let U0=w;for(let F0=0;F0<M.textures.length;F0++){let A0=T0.get(M.textures[F0]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+F0,A0.__webglTexture,m,U0)}}else if(M!==null&&m!==0){let U0=T0.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,U0.__webglTexture,m)}J0=-1};function qW(M){let w=T0.get(M);if(w.__readFormat!==M.format||w.__readType!==M.type)w.__readFormat=M.format,w.__readType=M.type,w.__formatReadable=DJ.textureFormatReadable(M.format),w.__typeReadable=DJ.textureTypeReadable(M.type);return w}if(this.readRenderTargetPixels=function(M,w,m,v,x,Y0,R0,U0=0){if(!(M&&M.isWebGLRenderTarget)){C0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let F0=T0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&R0!==void 0)F0=F0[R0];if(Array.isArray(F0))F0=F0[0];if(F0){let A0=X0.getBoundFramebuffer(S.READ_FRAMEBUFFER);X0.bindFramebuffer(S.READ_FRAMEBUFFER,F0);try{let S0=M.textures[U0],m0=S0.format,B0=S0.type;if(M.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+U0);let g0=qW(S0);if(g0.__formatReadable===!1){C0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(g0.__typeReadable===!1){C0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(w>=0&&w<=M.width-v&&(m>=0&&m<=M.height-x))S.readPixels(w,m,v,x,a.convert(m0),a.convert(B0),Y0)}finally{X0.bindFramebuffer(S.READ_FRAMEBUFFER,A0)}}},this.readRenderTargetPixelsAsync=async function(M,w,m,v,x,Y0,R0,U0=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let F0=T0.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&R0!==void 0)F0=F0[R0];if(Array.isArray(F0))F0=F0[0];if(F0)if(w>=0&&w<=M.width-v&&(m>=0&&m<=M.height-x)){let A0=X0.getBoundFramebuffer(S.READ_FRAMEBUFFER);X0.bindFramebuffer(S.READ_FRAMEBUFFER,F0);let S0=M.textures[U0],m0=S0.format,B0=S0.type;if(M.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+U0);let g0=qW(S0);if(g0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(g0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let KJ=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,KJ),S.bufferData(S.PIXEL_PACK_BUFFER,Y0.byteLength,S.STREAM_READ),S.readPixels(w,m,v,x,a.convert(m0),a.convert(B0),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),X0.bindFramebuffer(S.READ_FRAMEBUFFER,A0);let JJ=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await g$(S,JJ,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,KJ),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Y0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(KJ),S.deleteSync(JJ),Y0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,w=null,m=0){let v=Math.pow(2,-m),x=Math.floor(M.image.width*v),Y0=Math.floor(M.image.height*v),R0=w!==null?w.x:0,U0=w!==null?w.y:0;y0.setTexture2D(M,0),X0.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,m,0,0,R0,U0,x,Y0),X0.unbindTexture()},this.copyTextureToTexture=function(M,w,m=null,v=null,x=0,Y0=0){let R0,U0,F0,A0,S0,m0,B0,g0,KJ,JJ=M.isCompressedTexture?M.mipmaps[Y0]:M.image;if(m!==null)R0=m.max.x-m.min.x,U0=m.max.y-m.min.y,F0=m.isBox3?m.max.z-m.min.z:1,A0=m.min.x,S0=m.min.y,m0=m.isBox3?m.min.z:0;else{let c0=Math.pow(2,-x);if(R0=Math.floor(M.width*c0),U0=Math.floor(M.height*c0),M.isDataArrayTexture)F0=JJ.depth;else if(M.isData3DTexture)F0=Math.floor(JJ.depth*c0);else F0=1;A0=0,S0=0,m0=0}if(v!==null)B0=v.x,g0=v.y,KJ=v.z;else B0=0,g0=0,KJ=0;let r0=a.convert(w.format),zJ=a.convert(w.type),M0;if(w.isData3DTexture)y0.setTexture3D(w,0),M0=S.TEXTURE_3D;else if(w.isDataArrayTexture||w.isCompressedArrayTexture)y0.setTexture2DArray(w,0),M0=S.TEXTURE_2D_ARRAY;else y0.setTexture2D(w,0),M0=S.TEXTURE_2D;X0.activeTexture(S.TEXTURE0),X0.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,w.flipY),X0.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),X0.pixelStorei(S.UNPACK_ALIGNMENT,w.unpackAlignment);let SJ=X0.getParameter(S.UNPACK_ROW_LENGTH),s0=X0.getParameter(S.UNPACK_IMAGE_HEIGHT),t9=X0.getParameter(S.UNPACK_SKIP_PIXELS),IJ=X0.getParameter(S.UNPACK_SKIP_ROWS),w7=X0.getParameter(S.UNPACK_SKIP_IMAGES);X0.pixelStorei(S.UNPACK_ROW_LENGTH,JJ.width),X0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,JJ.height),X0.pixelStorei(S.UNPACK_SKIP_PIXELS,A0),X0.pixelStorei(S.UNPACK_SKIP_ROWS,S0),X0.pixelStorei(S.UNPACK_SKIP_IMAGES,m0);let b9=M.isDataArrayTexture||M.isData3DTexture,e9=w.isDataArrayTexture||w.isData3DTexture;if(M.isDepthTexture){let c0=T0.get(M),OJ=T0.get(w),rJ=T0.get(c0.__renderTarget),ZJ=T0.get(OJ.__renderTarget);X0.bindFramebuffer(S.READ_FRAMEBUFFER,rJ.__webglFramebuffer),X0.bindFramebuffer(S.DRAW_FRAMEBUFFER,ZJ.__webglFramebuffer);for(let EJ=0;EJ<F0;EJ++){if(b9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,T0.get(M).__webglTexture,x,m0+EJ),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,T0.get(w).__webglTexture,Y0,KJ+EJ);S.blitFramebuffer(A0,S0,A0+R0,S0+U0,B0,g0,B0+R0,g0+U0,S.DEPTH_BUFFER_BIT,S.NEAREST)}X0.bindFramebuffer(S.READ_FRAMEBUFFER,null),X0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(x!==0||M.isRenderTargetTexture||T0.has(M)){let c0=T0.get(M),OJ=T0.get(w);X0.bindFramebuffer(S.READ_FRAMEBUFFER,h),X0.bindFramebuffer(S.DRAW_FRAMEBUFFER,f);for(let rJ=0;rJ<F0;rJ++){if(b9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,c0.__webglTexture,x,m0+rJ);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,c0.__webglTexture,x);if(e9)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,OJ.__webglTexture,Y0,KJ+rJ);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,OJ.__webglTexture,Y0);if(x!==0)S.blitFramebuffer(A0,S0,A0+R0,S0+U0,B0,g0,B0+R0,g0+U0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(e9)S.copyTexSubImage3D(M0,Y0,B0,g0,KJ+rJ,A0,S0,R0,U0);else S.copyTexSubImage2D(M0,Y0,B0,g0,A0,S0,R0,U0)}X0.bindFramebuffer(S.READ_FRAMEBUFFER,null),X0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(e9)if(M.isDataTexture||M.isData3DTexture)S.texSubImage3D(M0,Y0,B0,g0,KJ,R0,U0,F0,r0,zJ,JJ.data);else if(w.isCompressedArrayTexture)S.compressedTexSubImage3D(M0,Y0,B0,g0,KJ,JJ.width,JJ.height,F0,r0,JJ.data);else S.texSubImage3D(M0,Y0,B0,g0,KJ,R0,U0,F0,r0,zJ,JJ);else if(M.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,Y0,B0,g0,R0,U0,r0,zJ,JJ.data);else if(M.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,Y0,B0,g0,JJ.width,JJ.height,r0,JJ.data);else S.texSubImage2D(S.TEXTURE_2D,Y0,B0,g0,R0,U0,r0,zJ,JJ);if(X0.pixelStorei(S.UNPACK_ROW_LENGTH,SJ),X0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,s0),X0.pixelStorei(S.UNPACK_SKIP_PIXELS,t9),X0.pixelStorei(S.UNPACK_SKIP_ROWS,IJ),X0.pixelStorei(S.UNPACK_SKIP_IMAGES,w7),Y0===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0)S.generateMipmap(M0);X0.unbindTexture()},this.initRenderTarget=function(M){if(T0.get(M).__webglFramebuffer===void 0)y0.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)y0.setTextureCube(M,0);else if(M.isData3DTexture)y0.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)y0.setTexture2DArray(M,0);else y0.setTexture2D(M,0);X0.unbindTexture()},this.resetState=function(){s=0,t=0,b=null,X0.reset(),Z0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return EZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=l0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=l0._getUnpackColorSpace()}}var pJ=(J)=>document.getElementById(J),c8=p,n8=Math.PI,S6=2*n8,{sin:f9,cos:a9,abs:v9,min:s8,max:z7}=Math,i9=(J,Q,Z)=>z7(Q,s8(Z,J)),rZ=(J,Q)=>(J%Q+Q)%Q,yK=927,UJ=()=>(yK=yK*16807%2147483647)/2147483647,bK=new cZ({canvas:pJ("view"),antialias:!0,alpha:!0}),r8=new q6,K9=new jJ(63,1,0.15,850);r8.fog=new F7(16749198,0.0047);var gJ=pJ("fx").getContext("2d"),xJ=pJ("map").getContext("2d");function xK(){K9.aspect=innerWidth/innerHeight,K9.updateProjectionMatrix(),bK.setSize(innerWidth,innerHeight,!1),gJ.canvas.width=innerWidth,gJ.canvas.height=innerHeight}xK();onresize=xK;var tZ=new CJ(new R7(650,48,32),new $9({side:PJ,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;void main(){
 vec3 d=normalize(dir);
 float y=d.y;
 vec3 c=mix(vec3(1.,.66,.43),vec3(1.,.27,.48),smoothstep(-.02,.19,y));
 c=mix(c,vec3(.32,.15,.62),smoothstep(.13,.48,y));
 c=mix(c,vec3(.055,.04,.26),smoothstep(.39,.85,y));
 vec2 grid=vec2(atan(d.x,d.z),asin(d.y))*80.;
 float seed=fract(sin(dot(floor(grid),vec2(12.9898,78.233)))*4375.5453);
 if(seed>.96)c+=smoothstep(.24,.5,y)*.7*(1.-smoothstep(.01,.11,length(fract(grid)-.5)));
 float r=distance(d,normalize(vec3(-.14,.158,-1.)));
 c+=vec3(.42,.28,.03)*exp(-6.*r);
 if(y>.14 || mod(y,.018)>.008-y*.05)c=mix(c,mix(vec3(1.,.55,.22),vec3(1.,1.,.76),smoothstep(.03,.24,y)),1.-smoothstep(.116,.118,r));
 gl_FragColor=vec4(c,1.);}`}));tZ.renderOrder=-10;r8.add(tZ);var eZ=new k6([[0,0,0],[0,0,-110],[69,0,-194],[190,0,-203],[257,0,-140],[212,0,-34],[302,0,51],[287,0,135],[170,0,186],[75,0,139],[8,0,90]].map((J)=>new c8(...J)),!0);eZ.arcLengthDivisions=3000;var R8=eZ.getLength(),_7=Math.round(R8),i8=Array.from({length:_7},(J,Q)=>eZ.getPointAt(Q/_7)),vK=(J)=>i8[rZ(Math.round(J),_7)],fK=i8.map((J,Q)=>vK(Q+1).clone().sub(vK(Q-1)).normalize());function h9(J){let Q=rZ(J/R8,1)*_7,Z=Math.floor(Q),W=(Z+1)%_7,$=i8[Z].clone().lerp(i8[W],Q-Z),K=fK[Z].clone().lerp(fK[W],Q-Z).normalize();return{p:$,d:K,r:new c8(-K.z,0,K.x),point:(H,Y=0,U=0)=>new c8($.x-K.z*H+K.x*U,Y,$.z+K.x*H+K.z*U)}}function y6(J){let Q=h9(J-6).d,Z=h9(J+6).d;return(Q.x*Z.z-Q.z*Z.x)/12}var iZ=[],oZ=[],T6=new u0;function P7(J,Q,Z,W,$=1){T6.set(W).multiplyScalar($);for(let K of[J,Q,Z])iZ.push(K.x,K.y,K.z),oZ.push(T6.r,T6.g,T6.b)}function H9(J,Q,Z,W,$,K=1){P7(J,Q,Z,$,K),P7(J,Z,W,$,K)}function L8(J=r8){let Q=new W9;Q.setAttribute("position",new kJ(iZ,3)),Q.setAttribute("color",new kJ(oZ,3)),J.add(new CJ(Q,new j9({vertexColors:!0,side:dJ}))),iZ=[],oZ=[]}function sJ(J,Q,Z,W,$,K,H,Y){let U=(E)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,D])=>J(Q+N*$/2,E,W+D*H/2)),X=U(Z-K/2),G=U(Z+K/2);H9(...G,Y,1.2);for(let E=0;E<4;E++){let N=(E+1)%4;H9(X[E],X[N],G[N],G[E],Y,[0.76,0.48,1,0.63][E])}}var O8=(J,Q,Z)=>new c8(J,Q,Z);sJ(O8,120,-3,0,1200,2,1200,2585236);for(let J=0;J<2600;J++){let Q=UJ()*720-220,Z=UJ()*760-390;sJ(O8,Q,-1.99,Z,1+UJ()*10,0.02,0.05+UJ()*0.35,UJ()<0.25?16755602:5228497)}L8();for(let J=0;J<70;J++){let Q=J*S6/70,Z=140+a9(Q)*380,W=f9(Q)*390,$=O8(Z,26+UJ()*84,W);for(let K=0;K<7;K++){let H=(Y)=>O8(Z+70*a9(Y*S6/7),-3,W+70*f9(Y*S6/7));P7(H(K),H(K+1),$,6567810,0.4+UJ())}}L8();function zN(J,Q,Z,W){let $=[3416412,5387379,2563151,3418464][IN(4)];sJ(O8,J,Z/2-2,Q,W,Z,W,$),sJ(O8,J,Z-1,Q,W*0.66,2,W*0.7,$);let K=UJ()<0.5?16736925:7925743;for(let H=0;H<4;H++){let X=function(G,E,N,D,L){H9(U(G,E),U(G+N,E),U(G+N,E+D),U(G,E+D),L)},Y=H*n8/2,U=(G,E)=>O8(J+a9(Y)*(W*0.5+0.04)+f9(Y)*G,E,Q+f9(Y)*(W*0.5+0.04)-a9(Y)*G);X(-W/2,Z-3,W,0.36,K);for(let G=1;G<Z-5;G+=2.9)for(let E=-W*0.42;E<W*0.35;E+=2.45)if(UJ()<0.37)X(E,G,1.45,1,UJ()<0.5?16757381:K)}L8()}function IN(J){return Math.floor(UJ()*J)}for(let J=-110;J<430;J+=22)for(let Q=-295;Q<260;Q+=24){if(J<25&&Q>-230||UJ()<0.47)continue;if(i8.some((Z)=>(Z.x-J)**2+(Z.z-Q)**2<1156))continue;zN(J,Q,10+UJ()**2*64,10+UJ()*9)}function AN(J,Q){let Z=6+UJ()*6,W=UJ()*2-1,$=(K,H,Y)=>J(Q+K+W*H/Z,H,Y);for(let K=0;K<6;K++){let H=(Y,U,X)=>$(a9(Y*n8/3)*X,U,f9(Y*n8/3)*X);H9(H(K,-2,0.36),H(K+1,-2,0.36),H(K+1,Z,0.14),H(K,Z,0.14),4727364,0.4+K*0.14)}for(let K=0;K<11;K++){let H=K*2.4,Y=3+UJ()*2,U=UJ()*3-1,X=(G,E,N)=>$(a9(H)*Y*G-f9(H)*E,Z+N,f9(H)*Y*G+a9(H)*E);for(let G of[-1,1]){let E=X(0.48,0,U*0.6+1.15),N=X(0.5,0.68*G,U*0.6+0.76),D=G<0?1128267:1594213;P7(X(0,0,0),E,N,D),P7(E,N,X(1,0,U-1.25),D)}}}var nZ=Math.round(R8/2);for(let J=0;J<nZ;J++){let Q=J*R8/nZ,Z=h9(Q).point,W=h9((J+1)*R8/nZ).point,$=(K,H,Y,U,X)=>H9(Z(K,Y),Z(H,U),W(H,U),W(K,Y),X);if($(-8,8,0,0,J%2?3156290:3222084),J%5<2)for(let K of[-2.65,2.65])$(K-0.065,K+0.065,0.014,0.014,13024726);for(let K of[-1,1]){let H=(Y,U,X,G,E)=>$(Y*K,U*K,X,G,E);if(H(7.18,7.35,0.012,0.012,16777215),H(7.42,8.42,0.01,0.09,J%2?16725335:16773093),H(8.42,10,0.09,0,5454168),H(10,10,0,0.84,2695235),H(10,10.4,0.84,0.84,9928866),H(9.98,9.98,0.55,0.69,K===1?4456441:16728958),H(10.4,10.4,0.84,-2.1,5715555),(J+(K>0?5:0))%11===0)AN(Z,K*(11.5+UJ()*3));if(J%15===0)sJ(Z,K*10.25,3,0,0.14,6,0.16,2627134),sJ(Z,K*9.2,6,0,2.3,0.12,0.2,16773032);if(J%3===0&&y6(Q)*K<-0.01){let Y=K*9.85;sJ(Z,Y,1.65,0,0.22,1.6,4.6,2167860);for(let U of[-1.5,0,1.5])for(let X of[-1,1]){let G=(E,N)=>Z(Y-K*0.13,1.65+N*X,U+E);H9(G(0.5,0),G(-0.12,0.63),G(-0.65,0.63),G(-0.03,0),16769844)}}}for(let K=0;K<10;K++){let H=UJ()*14-7,Y=UJ()*2;H9(Z(H,0.007,Y),Z(H+0.035,0.007,Y),Z(H+0.035,0.007,Y+0.55),Z(H,0.007,Y+0.55),4800598)}if(J%24===23)L8()}L8();var o8=h9(0).point;for(let J=0;J<32;J++)for(let Q=0;Q<3;Q++){let Z=(W,$)=>o8((J+W)/2-8,0.023,(Q+$)/2);H9(Z(0,0),Z(1,0),Z(1,1),Z(0,1),(J+Q)%2?1313576:16777215)}for(let J of[-9,9])sJ(o8,J,3,0,0.7,6,1,2365244),sJ(o8,J,3,-0.53,0.22,6,0.07,16725868);sJ(o8,0,6,0,19,2.3,1,1445678);for(let J of[4.86,7.14])sJ(o8,0,J,-0.52,19,0.09,0.1,6881275);L8();var f6=document.createElement("canvas");f6.width=1536;f6.height=180;var k8=f6.getContext("2d");k8.textAlign="center";k8.font="italic 1000 134px Arial";k8.fillStyle="#ffe642";k8.fillText("SUNSET",465,140);k8.fillStyle="#ff4178";k8.fillText("RUSH",930,140);for(let J of[-1,1])for(let Q=0;Q<4;Q++)for(let Z=0;Z<4;Z++)if((Q+Z)%2)k8.fillRect(768+J*(547+Q*35),22+Z*35,J*35,35);var gK=new O7(f6);gK.colorSpace=G7;var JW=new CJ(new y9(17.8,2.08),new j9({map:gK,transparent:!0}));JW.position.copy(o8(0,6,-0.57));JW.rotation.y=-Math.asin(h9(0).d.x);r8.add(JW);function _N(J){let Q=new l9,Z=(X,G,E)=>new c8(X,G,-E),W=(...X)=>sJ(Z,...X),$=1117986,K=2236738;function H(X,G){let E;for(let[N,D,L]of X){let B=[Z(-D,L,N),Z(-D*0.84,L+0.07,N),Z(D*0.84,L+0.07,N),Z(D,L,N)];if(E)for(let F=0;F<3;F++)H9(E[F],B[F],B[F+1],E[F+1],G,[0.75,1.1,0.58][F]);E=B}}W(0,0.43,0,2.06,0.52,4.35,J),W(0,0.77,-1.58,2.05,0.27,1.21,J);for(let X of[-1,1])H9(Z(X*0.92,0.77,-1.75),Z(X*0.74,1.36,-0.53),Z(X*0.73,1.34,0.35),Z(X*0.93,0.7,1.35),K),H9(Z(X*0.92,0.77,-1.75),Z(X*0.74,1.36,-0.53),Z(X*0.74,1.36,-0.37),Z(X*0.95,0.77,-1.16),J);W(0,0.2,0,2.14,0.16,4.48,$),H([[-2.18,1.04,0.85],[-1,1.06,0.92],[0.88,1,0.72],[2.2,0.99,0.56]],J),H([[-1.69,0.89,0.91],[-0.53,0.74,1.36],[0.35,0.73,1.34],[1.35,0.93,0.7]],K),W(0,1.415,-0.1,1.31,0.055,0.88,J);for(let X of[-1,1]){W(X*0.986,0.71,-1.03,0.22,0.38,2.32,J),W(X*0.985,0.62,1.12,0.18,0.28,1.97,J),W(X*1.09,0.93,0.5,0.29,0.13,0.26,J);for(let G of[-1.43,1.43])W(X*0.994,0.34,G,0.24,0.66,0.76,1051931),W(X*1.12,0.34,G,0.012,0.39,0.44,4798804);W(X*0.74,1.03,-2,0.065,0.36,0.16,$),W(X*1.105,1.21,-2,0.045,0.19,0.38,J),W(X*0.72,0.31,-2.26,0.37,0.18,0.1,9601179),W(X*0.72,0.31,-2.32,0.29,0.125,0.03,$),W(X*0.73,0.55,2.18,0.48,0.09,0.08,16776164)}for(let X=0;X<5;X++)W(0,1.024+X*0.075,-1.61+X*0.195,1.49-X*0.035,0.038,0.1,$);W(0,1.21,-2,2.24,0.068,0.31,$),W(0,1.238,-2.145,2.23,0.03,0.036,J),W(0,0.667,-2.191,2.02,0.31,0.058,$),W(0,0.447,-2.216,0.48,0.174,0.03,16772545);for(let X=-2;X<=2;X++)W(X*0.155,0.208,-2.235,0.043,0.168,0.19,$);L8(Q);let Y=new j9({color:16721486});for(let X of[-1,1])for(let G=0;G<3;G++){let E=new CJ(new s9(0.209,0.136,0.04),Y);E.position.set(X*(0.416+G*0.242),0.678,2.235),Q.add(E)}let U=new CJ(new y9(2.4,4.8),new j9({color:1050403,transparent:!0,opacity:0.65}));U.rotation.x=-n8/2,U.position.y=0.033,Q.add(U);for(let X of[-0.67,0.67]){let G=new CJ(new y9(1.95,2.9),new j9({map:pK,transparent:!0,depthWrite:!1,blending:H7}));G.rotation.x=-n8/2,G.position.set(X,0.047,2.27),Q.add(G)}return r8.add(Q),{group:Q,paint:J,lights:Y}}var v6=document.createElement("canvas");v6.width=v6.height=128;var QW=v6.getContext("2d"),ZW=QW.createRadialGradient(64,64,0,64,64,64);ZW.addColorStop(0,"#ff194aa0");ZW.addColorStop(1,"#ff194a00");QW.fillStyle=ZW;QW.fillRect(0,0,128,128);var pK=new O7(v6);pK.colorSpace=G7;var M8=[16761856,61155,16720220,9460479].map(_N),WW=M8[0],VJ,a8,L9,I7,M9,o9,A7,h6=new Set,yJ,B7,j6;function mK(){VJ=-3,a8=!1,L9=[],I7=M9=o9=0,A7=4,M8.forEach((J,Q)=>Object.assign(J,{s:[-20,-14,-8,-2][Q],x:[-1.65,2,-2,2][Q],v:0,finish:0})),pJ("result").hidden=!0}mK();function PN(){if(yJ||!window.AudioContext)return;yJ=new AudioContext,B7=yJ.createOscillator(),B7.type="sawtooth";let J=yJ.createBiquadFilter();J.frequency.value=290,j6=yJ.createGain(),j6.gain.value=0,B7.connect(J).connect(j6).connect(yJ.destination),B7.start()}function hK(J){if(!yJ)return;let Q=yJ.createOscillator(),Z=yJ.createGain(),W=yJ.currentTime;Q.frequency.value=J,Z.gain.setValueAtTime(0.08,W),Z.gain.exponentialRampToValueAtTime(0.001,W+0.34),Q.connect(Z).connect(yJ.destination),Q.start(),Q.stop(W+0.35)}onkeydown=(J)=>{if(J.code.startsWith("Arrow")||J.code==="KeyR"){if(J.preventDefault(),h6.add(J.code),J.code==="KeyR"&&!J.repeat)mK();PN()}};onkeyup=(J)=>h6.delete(J.code);onblur=()=>h6.clear();var u8=(J)=>h6.has("Arrow"+J),aZ=(J)=>new Date(Math.floor(z7(0,J)*1000)).toISOString().slice(14,23);function CN(J){if(a8)return;let Q=VJ;if(VJ+=J,Q<0&&Math.floor(Q)!==Math.floor(VJ))hK(VJ>=0?880:440);if(VJ<0)return;let Z=WW,W=y6(Z.s),$=u8("Up"),K=u8("Down");o9=z7(0,o9-J),I7+=(u8("Right")-u8("Left")-I7)*(1-Math.exp(-9*J)),Z.v=i9(Z.v+J*(K?-38:$?19-0.214*Z.v:-5.5),0,65);let H=I7*s8(15,Z.v*0.52)-i9(W*Z.v*Z.v*0.16,-12,12)-Z.x*0.44*s8(1,Z.v/16);if(M9+=(H-M9)*(1-Math.exp(-7*J)),M9=i9(M9,-Z.v,Z.v),Z.x+=M9*J,v9(Z.x)>7.15)Z.v=z7(0,Z.v-(Z.v>31?24:5)*J);if(v9(Z.x)>8.65){if(Z.x=Math.sign(Z.x)*8.64,M9=-Math.sign(Z.x)*11,!o9)Z.v*=0.83,o9=0.55}Z.s+=Z.v*J/z7(0.85,1-W*Z.x);for(let Y=1;Y<4;Y++){let U=M8[Y],X=y6(U.s+12),G=45+Y*3.8-v9(X)*370+i9((Z.s-U.s)*0.085,-7,8);if(U.v+=i9(G-U.v,-17*J,(12.4+Y)*J),U.x+=i9([0,4,-3.8,0.35][Y]+f9(U.s*0.027+Y)*1.2+X*47-U.x,-4*J,4*J),U.s+=U.v*J,!U.finish&&U.s>=3*R8)U.finish=VJ;let E=U.s-Z.s,N=Z.x-U.x;if(v9(E)<12&&v9(N)<2.45){let D=v9(N)>0.1?Math.sign(N):U.x>0?-1:1;U.x=i9(U.x-D*J*6,-6.1,6.1)}if(v9(E)<4.52&&v9(Z.x-U.x)<2.23){let D=Z.x>=U.x?1:-1;if(Z.x=U.x+D*2.23,M9=D*3,!o9)o9=0.32,Z.v*=0.94}}if(A7=1+M8.slice(1).filter((Y)=>Y.s>Z.s).length,Z.s>=(L9.length+1)*R8){if(L9.push(VJ),hK(1050),L9.length===3){a8=!0;let Y=pJ("result");Y.hidden=!1,Y.innerHTML="<small>MIRAGE BAY　 /　 FINISH</small><b>"+A7+["","ST","ND","RD","TH"][A7]+" PLACE</b><br>"+aZ(VJ)+"<hr>"+L9.map((U,X)=>"<div>LAP 0"+(X+1)+"<span>"+aZ(U-(L9[X-1]||0))+"</span></div>").join("")+"<br><small>R　 다시 시작</small>"}}}var $W=new Path2D;i8.forEach((J)=>$W.lineTo(210+(J.x-145)*0.89,210+(J.z+10)*0.89));$W.closePath();function wN(){let J=WW;pJ("pos").textContent=A7,pJ("lap").textContent=s8(3,L9.length+1),pJ("time").textContent=aZ(VJ),pJ("km").textContent=Math.round(J.v*3.6),pJ("fill").style.transform="scaleX("+J.v/65+")",pJ("center").textContent=VJ<0?Math.ceil(-VJ):VJ<0.85?"GO!":"",pJ("hint").hidden=a8||VJ>6&&J.v>1,pJ("notice").textContent=a8?"":o9?"CONTACT":v9(J.x)>7.15?"OFF TRACK":L9.length&&VJ-L9.at(-1)<2.1?L9.length===2?"FINAL LAP":"LAP 2":"",xJ.clearRect(0,0,420,420);for(let[Q,Z]of[[23,"#170d31cc"],[8,"#ffffffcc"]])xJ.lineWidth=Q,xJ.strokeStyle=Z,xJ.stroke($W);xJ.fillStyle="#fff",xJ.fillRect(64.94999999999999,216,32,6);for(let Q=3;Q>=0;Q--){let Z=M8[Q],W=h9(Z.s).p;xJ.beginPath(),xJ.arc(210+(W.x-145)*0.89,210+(W.z+10)*0.89,Q?10:14,0,S6),xJ.fillStyle=Q?"#"+Z.paint.toString(16).padStart(6,"0"):"#ffe624",xJ.fill(),xJ.strokeStyle="#1e1134",xJ.lineWidth=4,xJ.stroke()}}function lK(){let J=WW,Q=h9(J.s),Z=J.v/65;for(let K of M8){let H=h9(K.s);K.group.position.copy(H.point(K.x,0.04)),K.group.rotation.y=-Math.atan2(H.d.x,-H.d.z)-(K===J?M9*0.011:0),K.group.rotation.z=K===J?I7*Z*0.035:0,K.lights.color.set(K===J&&u8("Down")?16762034:16717641)}K9.position.copy(Q.point(J.x*0.92,3.36,-7.36-Z*0.64)),K9.lookAt(Q.point(J.x*0.79+M9*0.09,1.18,7)),K9.rotateZ(-i9(y6(J.s)*Z*2,-0.045,0.045)),K9.fov=58+Z*9,K9.updateProjectionMatrix(),tZ.position.copy(K9.position),bK.render(r8,K9);let W=gJ.canvas.width,$=gJ.canvas.height;gJ.clearRect(0,0,W,$);for(let K of M8){let H=K9.position.distanceTo(K.group.position);if(H>65)continue;for(let Y of[-0.68,0.68]){let U=K.group.localToWorld(new c8(Y,0.68,2.29)).project(K9);if(U.z>1||U.z<0)continue;let X=(U.x+1)*W/2,G=(1-U.y)*$/2,E=$*0.72/H,N=gJ.createRadialGradient(X,G,0,X,G,E);N.addColorStop(0,"#ff384cb0"),N.addColorStop(1,"#ff003000"),gJ.fillStyle=N,gJ.fillRect(X-E,G-E,2*E,2*E)}}if(Z>0.77){gJ.strokeStyle="rgba(255,225,193,"+(Z-0.77)*0.85+")";for(let K=0;K<42;K++){let H=K*5.2,Y=0.39+rZ(K*0.817+VJ*1.6,0.4),U=(X)=>[W*(0.5+a9(H)*X),$*(0.4+f9(H)*X)];gJ.beginPath(),gJ.moveTo(...U(Y)),gJ.lineTo(...U(Y+0.09)),gJ.stroke()}}if(yJ)B7.frequency.setTargetAtTime(39+J.v*1.04+J.v%19*2,yJ.currentTime,0.05),j6.gain.setTargetAtTime(a8||VJ<0?0:u8("Up")?0.051:0.022,yJ.currentTime,0.05);wN()}var sZ;function dK(J){let Q=sZ===void 0?0:s8(0.5,(J-sZ)/1000);sZ=J;while(Q>0){let Z=s8(0.011111111111111112,Q);CN(Z),Q-=Z}lK(),requestAnimationFrame(dK)}lK();requestAnimationFrame(dK);
