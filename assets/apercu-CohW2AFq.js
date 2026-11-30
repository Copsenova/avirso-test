const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vision_bundle-Wu2Thq-q.js","./rolldown-runtime-DK3Fl9T5.js","./GLTFExporter-o3Qvo18p.js","./three.core-CyMxB8rD.js","./tournee3d-pAXqfhpa.js","./relief-h1qGJYjC.js","./teteMH-BLC0U214.js","./parcours-Cqku3riy.js","./contenu-DwpXut-b.js","./contenu-D8cxzPLJ.css"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{t}from"./shell-DFIvSbaD.js";import{_ as n,a as r,c as i,f as a,g as o,i as s,l as c,m as l,n as u,p as d,r as f,s as p,t as m,u as h,v as g,y as _}from"./contenu-DwpXut-b.js";import{$ as v,A as y,At as b,B as x,Bn as S,C,Ct as w,D as T,Dt as E,E as D,En as ee,Et as O,F as k,Ft as A,Hn as j,Ht as te,In as ne,J as M,Jn as re,K as ie,Kn as ae,L as oe,Ln as se,Lt as ce,M as le,Mn as ue,Mt as de,N,Nn as fe,Nt as pe,O as me,Ot as he,P as ge,Pn as P,Pt as _e,Q as ve,Qn as ye,R as be,Rn as xe,S as Se,Sn as Ce,Sr as we,St as Te,T as Ee,Tn as De,Tt as Oe,U as F,Un as ke,V as Ae,Vn as je,Vt as I,W as Me,Wn as L,X as R,Xn as Ne,Y as Pe,Yn as Fe,Z as Ie,_ as Le,_r as Re,_t as ze,a as Be,ar as z,at as Ve,b as He,bn as Ue,br as We,bt as Ge,c as Ke,cr as qe,ct as Je,d as Ye,dr as Xe,dt as Ze,er as Qe,et as $e,f as et,fr as tt,ft as B,g as nt,gr as rt,gt as it,hr as at,ht as ot,i as st,ir as V,it as ct,j as lt,jn as ut,jt as dt,k as ft,kt as pt,lr as mt,lt as ht,m as gt,mr as _t,mt as H,n as vt,nr as yt,nt as bt,o as xt,or as St,ot as Ct,p as U,pr as wt,pt as Tt,q as Et,qn as Dt,r as Ot,rr as kt,rt as At,s as jt,sr as Mt,st as Nt,tr as Pt,tt as Ft,u as It,ur as Lt,ut as Rt,v as zt,vn as Bt,vr as Vt,vt as Ht,w as Ut,wn as Wt,wt as Gt,x as Kt,xn as qt,xr as W,xt as Jt,y as Yt,yn as Xt,yr as Zt,yt as Qt,z as $t,zn as en}from"./three.core-CyMxB8rD.js";import{a as tn,i as nn,n as rn,o as an,r as on,t as sn}from"./parcours-Cqku3riy.js";import{t as cn}from"./serveur-CunWoKjS.js";function ln(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function un(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},K={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},dn={basic:{uniforms:Zt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:Zt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:Zt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:Zt([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:Zt([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:Zt([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:Zt([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:Zt([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:Zt([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:Zt([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:Zt([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:Zt([K.common,K.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:Zt([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};dn.physical={uniforms:Zt([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var fn={r:0,b:0,g:0},pn=new Tt,mn=new B;mn.set(-1,0,0,0,1,0,0,0,1);function hn(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new xt(1,1,1),new P({name:`BackgroundCubeMaterial`,uniforms:Xe(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mn),l.material.toneMapped=gt.getTransfer(i.colorSpace)!==ue,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new pt(2,2),new P({name:`BackgroundMaterial`,uniforms:Xe(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gt.getTransfer(i.colorSpace)!==ue,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(fn,Re(e)),n.buffers.color.setClear(fn.r,fn.g,fn.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function gn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function _n(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function vn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function yn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new he,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bn=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xt(5,5,5),i=new P({name:`CubemapFromEquirect`,uniforms:Xe(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=bt),new Le(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xn=256,Sn=3,Cn=20,wn=256,Tn=16,En=3,Dn=new z,On=new U,kn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Le(1,10,null),this._boxMesh=new H(new xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Dn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(On));let h=new Le(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=In(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xn,at(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=An(e,!1,!1),n=Math.log2(e)-Sn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=An(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=In()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mn(),this._integrationMaterial=Nn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-En)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function An(e,t,n){return new bn(e,{minFilter:At,generateMipmaps:t,type:be,colorSpace:Ve,depthBuffer:n})}function jn(e,t,n){return new P({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Mn(){return jn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wn}u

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
	`)}function Nn(){return jn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tn}},`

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
	`)}function Pn(){return jn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cn}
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
	`)}function Fn(){return jn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function In(){return jn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ln(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new bn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new kn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new kn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&we(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?re:Dt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Bn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:_t(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hn(e,t,n){let r=new WeakMap,i=new St;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Se(h,p,m,u);g.type=le,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Un(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Wn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gn(e,t,n,r,i,a){let o=new mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ke;u.setAttribute(`position`,new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lt([0,2,0,0,2,0],2));let d=new Ue({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new O(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new mt(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}),c=new mt(t,n,{type:be,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new D(t,n),a===!0&&(l.format=Ee,l.type=ye)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Wn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Kn=new ke,qn=new D(1,1),Jn=new zt(1),Yn=new Se,Xn=new Kt,Zn=new Yt,Qn=[],$n=[],er=new Float32Array(16),tr=new Float32Array(9),nr=new Float32Array(4);function rr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Qn[i];if(a===void 0&&(a=new Float32Array(i),Qn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ir(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ar(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function or(e,t){let n=$n[t];n===void 0&&(n=new Int32Array(t),$n[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ir(n,t))return;e.uniform2fv(this.addr,t),ar(n,t)}}function lr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ir(n,t))return;e.uniform3fv(this.addr,t),ar(n,t)}}function ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ir(n,t))return;e.uniform4fv(this.addr,t),ar(n,t)}}function dr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ir(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ar(n,t)}else{if(ir(n,r))return;nr.set(r),e.uniformMatrix2fv(this.addr,!1,nr),ar(n,r)}}function fr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ir(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ar(n,t)}else{if(ir(n,r))return;tr.set(r),e.uniformMatrix3fv(this.addr,!1,tr),ar(n,r)}}function pr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ir(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ar(n,t)}else{if(ir(n,r))return;er.set(r),e.uniformMatrix4fv(this.addr,!1,er),ar(n,r)}}function mr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ir(n,t))return;e.uniform2iv(this.addr,t),ar(n,t)}}function gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ir(n,t))return;e.uniform3iv(this.addr,t),ar(n,t)}}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ir(n,t))return;e.uniform4iv(this.addr,t),ar(n,t)}}function vr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ir(n,t))return;e.uniform2uiv(this.addr,t),ar(n,t)}}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ir(n,t))return;e.uniform3uiv(this.addr,t),ar(n,t)}}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ir(n,t))return;e.uniform4uiv(this.addr,t),ar(n,t)}}function Sr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Sr(qn):Kn,n.setTexture2D(t||a,i)}function wr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Xn,i)}function Tr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Sr(Jn):Zn,n.setTextureCube(t||a,i)}function Er(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Yn,i)}function Dr(e){switch(e){case 5126:return sr;case 35664:return cr;case 35665:return lr;case 35666:return ur;case 35674:return dr;case 35675:return fr;case 35676:return pr;case 5124:case 35670:return mr;case 35667:case 35671:return hr;case 35668:case 35672:return gr;case 35669:case 35673:return _r;case 5125:return vr;case 36294:return yr;case 36295:return br;case 36296:return xr;case 35678:case 36198:case 36298:case 36306:case 35682:return Cr;case 35679:case 36299:case 36307:return wr;case 35680:case 36300:case 36308:case 36293:return Tr;case 36289:case 36303:case 36311:case 36292:return Er}}function Or(e,t){e.uniform1fv(this.addr,t)}function kr(e,t){let n=rr(t,this.size,2);e.uniform2fv(this.addr,n)}function Ar(e,t){let n=rr(t,this.size,3);e.uniform3fv(this.addr,n)}function jr(e,t){let n=rr(t,this.size,4);e.uniform4fv(this.addr,n)}function Mr(e,t){let n=rr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nr(e,t){let n=rr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pr(e,t){let n=rr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fr(e,t){e.uniform1iv(this.addr,t)}function Ir(e,t){e.uniform2iv(this.addr,t)}function Lr(e,t){e.uniform3iv(this.addr,t)}function Rr(e,t){e.uniform4iv(this.addr,t)}function zr(e,t){e.uniform1uiv(this.addr,t)}function Br(e,t){e.uniform2uiv(this.addr,t)}function Vr(e,t){e.uniform3uiv(this.addr,t)}function Hr(e,t){e.uniform4uiv(this.addr,t)}function Ur(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Sr(qn):Kn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Wr(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Xn,a[e])}function Gr(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Sr(Jn):Zn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Kr(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Yn,a[e])}function qr(e){switch(e){case 5126:return Or;case 35664:return kr;case 35665:return Ar;case 35666:return jr;case 35674:return Mr;case 35675:return Nr;case 35676:return Pr;case 5124:case 35670:return Fr;case 35667:case 35671:return Ir;case 35668:case 35672:return Lr;case 35669:case 35673:return Rr;case 5125:return zr;case 36294:return Br;case 36295:return Vr;case 36296:return Hr;case 35678:case 36198:case 36298:case 36306:case 35682:return Ur;case 35679:case 36299:case 36307:return Wr;case 35680:case 36300:case 36308:case 36293:return Gr;case 36289:case 36303:case 36311:case 36292:return Kr}}var Jr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dr(t.type)}},Yr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qr(t.type)}},Xr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Zr=/(\w+)(\])?(\[|\.)?/g;function Qr(e,t){e.seq.push(t),e.map[t.id]=t}function $r(e,t,n){let r=e.name,i=r.length;for(Zr.lastIndex=0;;){let a=Zr.exec(r),o=Zr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Qr(n,l===void 0?new Jr(s,e,t):new Yr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Xr(s),Qr(n,e)),n=e}}}var ei=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);$r(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ti(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ni=37297,ri=0;function ii(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ai=new B;function oi(e){gt._getMatrix(ai,gt.workingColorSpace,e);let t=`mat3( ${ai.elements.map(e=>e.toFixed(4))} )`;switch(gt.getTransfer(e)){case Ct:return[t,`LinearTransferOETF`];case ue:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function si(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ii(e.getShaderSource(t),r)}return i}function ci(e,t){let n=oi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var li={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ui(e,t){let n=li[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var di=new z;function fi(){return gt.getLuminanceCoefficients(di),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${di.x.toFixed(4)}, ${di.y.toFixed(4)}, ${di.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gi).join(`
`)}function mi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gi(e){return e!==``}function _i(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yi=/^[ \t]*#include +<([\w\d./]+)>/gm;function bi(e){return e.replace(yi,xi)}function xi(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bi(n)}var Si=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ci(e){return e.replace(Si,wi)}function wi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ti(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ei={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Di(e){return Ei[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Oi={302:`ENVMAP_MODE_REFRACTION`};function ki(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Oi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ai={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ji(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ai[e.combine]||`ENVMAP_BLENDING_NONE`}function Mi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Di(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ki(n),d=ji(n),f=pi(n),p=mi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gi).join(`
`),g.length>0&&(g+=`
`)):(h=[Ti(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gi).join(`
`),g=[Ti(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:ui(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,ci(`linearToOutputTexel`,n.outputColorSpace),fi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gi).join(`
`)),o=bi(o),o=_i(o,n),o=vi(o,n),s=bi(s),s=_i(s,n),s=vi(s,n),o=Ci(o),s=Ci(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ti(i,i.VERTEX_SHADER,v),x=ti(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=si(i,b,`vertex`),n=si(i,x,`fragment`);_t(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ei(i,m),w=hi(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ni)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ri++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ni=0,Pi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fi(e),t.set(e,n)),n}},Fi=class{constructor(e){this.id=Ni++,this.code=e,this.usedTimes=0}};function Ii(e){return e===1030||e===37490||e===36285}function Li(e,t,n,r,i,a){let o=new Ie,s=new Pi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=dn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,M=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,N=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,P=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=P&&!!i.iridescenceMap,Te=P&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,F=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=ve&&!!i.transmissionMap,je=ve&&!!i.thicknessMap,I=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,R=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:M,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?Fe.length-1:null,envMapSize:ie?Fe[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&Ii(i.normalMap.format),metalnessMap:de,roughnessMap:N,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:P,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:F,specularIntensityMap:ke,transmission:ve,transmissionMap:Ae,thicknessMap:je,gradientMap:I,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:R,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:N&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:F&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ne||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&gt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&gt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=dn[t];n=Fe.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Mi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ri(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function zi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||zi),r.length>1&&r.sort(t||Bi),i.length>1&&i.sort(t||Bi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Hi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Vi,e.set(t,[i])):n>=r.length?(i=new Vi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ui(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new U};break;case`SpotLight`:n={position:new z,direction:new z,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function Wi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Gi=0;function Ki(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function qi(e){let t=new Ui,n=Wi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new Tt,o=new Tt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ki);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Gi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ji(e){let t=new qi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Yi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ji(e),t.set(n,[a])):r>=i.length?(a=new Ji(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zi=`uniform sampler2D shadow_pass;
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
}`,Qi=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],$i=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ea=new Tt,ta=new z,na=new z;function ra(e,t,n){let r=new ge,i=new V,a=new V,o=new St,s=new it,c=new ze,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new P({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Xi,fragmentShader:Zi}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute(`position`,new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new H(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mt(i.x,i.y,{format:Bt,type:be,minFilter:bt,magFilter:bt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new D(i.x,i.y,le),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ut,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Jt,d.map.depthTexture.magFilter=Jt}else l.isPointLight?(d.map=new bn(i.x),d.map.depthTexture=new zt(i.x,Qe)):(d.map=new mt(i.x,i.y),d.map.depthTexture=new D(i.x,i.y,Qe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ut,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=bt,d.map.depthTexture.magFilter=bt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Jt,d.map.depthTexture.magFilter=Jt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ta.setFromMatrixPosition(l.matrixWorld),e.position.copy(ta),na.copy(e.position),na.add(Qi[t]),e.up.copy($i[t]),e.lookAt(na),e.updateMatrixWorld(),n.makeTranslation(-ta.x,-ta.y,-ta.z),ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ea,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new mt(i.x,i.y,{format:Bt,type:be}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ia(e,t){function n(){let t=!1,n=new St,r=null,i=new St(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ee[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,M=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=M>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new St().fromArray(oe),le=new St().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_t(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:_t(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:_t(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:_t(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?fe(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?fe(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+te-1),ie!==t&&(e.activeTexture(t),ie=t)}function Te(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+te-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function Ee(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function I(){try{e.texStorage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function L(){try{e.texImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function Ie(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ae={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:L,texImage3D:R,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:I,texStorage3D:Me,texSubImage2D:F,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Fe,viewport:Ie,reset:ze}}function aa(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wt(`canvas`)}function v(e,t,n){let r=1,i=R(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ct:gt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ee(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,ee),D(e),te(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),D(e),M(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function te(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let re=0;function ie(){re=0}function ae(){return re}function oe(e){re=e}function se(){let e=re;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e}function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&Me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function de(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[De]:e.REPEAT,[Ye]:e.CLAMP_TO_EDGE,[Ge]:e.MIRRORED_REPEAT},pe={[Jt]:e.NEAREST,[w]:e.NEAREST_MIPMAP_NEAREST,[Te]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[ct]:e.LINEAR_MIPMAP_NEAREST,[At]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ce(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function P(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=P(n.start,r.width,4),c=P(t.start,r.width,4);n.start<=i+1&&a===c&&P(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=gt.getPrimaries(gt.workingColorSpace),r=o.colorSpace===``?null:gt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=L(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,w=u.dataReady,E=T(o,t);if(o.isDepthTexture)m=C(o.format===Ee,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),w&&_e(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(w){if(o.layerUpdates.size>0){let t=rt(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),w){if(o.layerUpdates.size>0){let i=rt(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=R(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=R(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=gt.getPrimaries(gt.workingColorSpace),r=o.colorSpace===``?null:gt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=L(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,ee=T(o,h);he(e.TEXTURE_CUBE_MAP,o);let O;if(o.isDepthTexture){if(x=C(o.format===Ee,o.type),E){if(w)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){w&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ee,x,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&E){O.length>0&&ee++;let t=R(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ee,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,je(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=je(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)}function Oe(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&I(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=je(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)}function F(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let ke=[];function Ae(t){if(t.samples>0){if(I(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ke.length=0,ke.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ke.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ke))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function je(e){return Math.min(i.maxSamples,e.samples)}function I(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Me(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):_t(`WebGLTextures: Unsupported texture color space:`,n)),t}function R(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=ie,this.getTextureUnits=ae,this.setTextureUnits=oe,this.setTexture2D=le,this.setTexture2DArray=ue,this.setTexture3D=de,this.setTextureCube=N,this.rebindTextures=we,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=I,this.dispose=j}function oa(e,t){function n(n,r=``){let i,a=gt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var sa=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ca=`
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

}`,la=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ft(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new P({vertexShader:sa,fragmentShader:ca,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ua=class extends me{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new la,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new E;T.viewport=new St;let ee=new E;ee.viewport=new St;let O=[T,ee],k=new Ot,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Lt,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Lt,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Lt,b[e]=t),t.getHandSpace()};function te(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ee:Ut,a=_.stencil?ye:Qe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mt(d.textureWidth,d.textureHeight,{format:I,type:Ne,depthTexture:new D(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mt(f.framebufferWidth,f.framebufferHeight,{format:I,type:Ne,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=ee.near=T.near=t,k.far=ee.far=T.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,ee.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;re(k,i);for(let e=0;e<a.length;e++)re(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,k,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new E,o.layers.enable(n),o.viewport=new St,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ft,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let se=new ln;se.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},da=new Tt,fa=new B;fa.set(-1,0,0,0,1,0,0,0,1);function pa(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Re(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(da.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fa),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ma(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ha=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ga=null;function _a(){return ga===null&&(ga=new C(ha,16,16,Bt,be),ga.name=`DFG_LUT`,ga.minFilter=bt,ga.magFilter=bt,ga.wrapS=Ye,ga.wrapT=Ye,ga.generateMipmaps=!1,ga.needsUpdate=!0),ga}var va=class{constructor(e={}){let{canvas:t=tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ne}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([te,Xt,Wt]),g=new Set([Ne,Qe,kt,ye,Pt,yt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,ee=null,O=null,A=null;this._outputColorSpace=ut;let j=0,ne=0,M=null,re=-1,ie=null,ae=new St,oe=new St,se=null,ce=new U(0),le=0,ue=t.width,de=t.height,N=1,fe=null,pe=null,me=new St(0,0,ue,de),he=new St(0,0,ue,de),P=!1,_e=new ge,ve=new k,xe=!1,Se=!1,Ce=new Tt,we=new z,Te=new St,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return M===null?N:1}let F=n;function ke(e,n){return t.getContext(e,n)}let Ae,je,I,Me,L,R,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,Ge,Ke,Je,Ye,Xe,Ze,$e;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),F===null){let t=`webgl2`;if(F=ke(t,e),F===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}et()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),_t(`WebGLRenderer: `+e.message),e}function et(){Ae=new Rn(F),Ae.init(),Xe=new oa(F,Ae),je=new vn(F,Ae,e,Xe),I=new ia(F,Ae),je.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ee=F.createFramebuffer(),O=F.createFramebuffer(),A=F.createFramebuffer(),Me=new Vn(F),L=new Ri,R=new aa(F,Ae,I,L,je,Xe,Me),Pe=new Ln(T),Fe=new un(F),Ze=new gn(F,Fe),Ie=new zn(F,Fe,Me,Ze),Le=new Un(F,Ie,Fe,Ze,Me),Ke=new Hn(F,je,R),He=new yn(L),Re=new Li(T,Pe,Ae,je,Ze,He),ze=new pa(T,L),Be=new Hi,Ve=new Yi(Ae),Ge=new hn(T,Pe,I,Le,p,s),Ue=new ra(T,Le,je),$e=new ma(F,Me,je,I),Je=new _n(F,Ae,Me),Ye=new Bn(F,Ae,Me),Me.programs=Re.programs,T.capabilities=je,T.extensions=Ae,T.properties=L,T.renderLists=Be,T.shadowMap=Ue,T.state=I,T.info=Me}m!==1009&&(w=new Gn(m,t.width,t.height,o,r,i));let B=new ua(T,F);this.xr=B,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){B.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*N,de*N).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)_t(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),I.viewport(ae.copy(me).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),I.scissor(oe.copy(he).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return P},this.setScissorTest=function(e){I.setScissorTest(P=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ge.getClearColor(),r=Ge.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),Ge.dispose(),Be.dispose(),Ve.dispose(),R.dispose(),L.dispose(),Pe.dispose(),Le.dispose(),Ie.dispose(),Ze.dispose(),$e.dispose(),Re.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,dt),B.removeEventListener(`sessionend`,ft),pt.stop()};function nt(e){e.preventDefault(),Vt(`WebGLRenderer: Context Lost.`),E=!0}function rt(){Vt(`WebGLRenderer: Context Restored.`),E=!1;let e=Me.autoReset,t=Ue.enabled,n=Ue.autoUpdate,r=Ue.needsUpdate,i=Ue.type;et(),Me.autoReset=e,Ue.enabled=t,Ue.autoUpdate=n,Ue.needsUpdate=r,Ue.type=i}function it(e){_t(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ot(t)}function ot(e){st(e),L.remove(e)}function st(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Je;if(c!==null&&(h=Fe.get(c),g=Ye,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function V(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),xe===!0&&He.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ve.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Se=this.localClippingEnabled,xe=He.init(this.clippingPlanes,Se),xe===!0&&He.setGlobalState(this.clippingPlanes,t),D!==null&&Ue.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ct=null;function lt(e){ct&&ct(e)}function dt(){pt.stop()}function ft(){pt.start()}let pt=new ln;pt.setAnimationLoop(lt),typeof self<`u`&&pt.setContext(self),this.setAnimationLoop=function(e){ct=e,B.setAnimationLoop(e),e===null?pt.stop():pt.start()},B.addEventListener(`sessionstart`,dt),B.addEventListener(`sessionend`,ft),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){_t(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ve.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(Ce,qe,t.reversedDepth),Se=this.localClippingEnabled,xe=He.init(this.clippingPlanes,Se),b=Be.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,T.sortObjects)}ht(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(fe,pe),De=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,De&&Ge.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&He.beginShadows();let i=x.state.shadowsArray;if(Ue.render(i,e,t),xe===!0&&He.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];vt(n,r,e,a)}De&&Ge.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];H(b,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),De&&Ge.render(e),H(b,e,t)}M!==null&&ne===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ze.resetDefaultState(),re=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),xe===!0&&He.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=Le.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Le.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Te.z,s,t)}}else a.visible&&b.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function H(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),xe===!0&&He.setGlobalState(T.clippingPlanes,n),r&&I.viewport(ae.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new mt(1,1,{generateMipmaps:!0,type:e?be:Ne,minFilter:At,samples:Math.max(4,je.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ce),le=T.getClearAlpha(),le<1&&T.setClearColor(16777215,.5),T.clear(),De&&Ge.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),xe===!0&&He.setGlobalState(T.clippingPlanes,r),bt(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ce,le),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Ee);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Pe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Re.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Re.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=He.uniform),Ot(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ei.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Ee),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:gt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Pe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(xe===!0&&(Se===!0||e!==ie)){let t=e===ie&&r.id===re;He.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==He.numPlanes||v.numIntersection!==He.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Et(r,t,i,s,h):wt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,ee=!1,O=!1,k=w.getUniforms(),A=v.uniforms;if(I.useProgram(w.program)&&(E=!0,ee=!0,O=!0),r.id!==re&&(re=r.id,ee=!0),E||ie!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(F,`projectionMatrix`,e.projectionMatrix),k.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(F,we.setFromMatrixPosition(e.matrixWorld)),je.logarithmicDepthBuffer&&k.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,ee=!0,O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&k.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&k.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&k.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){k.setOptional(F,i,`bindMatrix`),k.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(k.setOptional(F,i,`batchingTexture`),k.setValue(F,`batchingTexture`,i._matricesTexture,R),k.setOptional(F,i,`batchingIdTexture`),k.setValue(F,`batchingIdTexture`,i._indirectTexture,R),k.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ke.update(i,n,w),(ee||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=_a()),ee){if(k.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Mt(A,O),a&&r.fog===!0&&ze.refreshFogUniforms(A,a),ze.refreshMaterialUniforms(A,r,N,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}ei.upload(F,Dt(v),A,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ei.upload(F,Dt(v),A,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(F,`center`,i.center),k.setValue(F,`modelViewMatrix`,i.modelViewMatrix),k.setValue(F,`normalMatrix`,i.normalMatrix),k.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,w),$e.bind(n,w)}}return w}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,I.viewport(ae),I.scissor(oe),I.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(me).multiplyScalar(N).floor(),oe.copy(he).multiplyScalar(N).floor(),se=P;if(n!==0&&(r=ee),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ae),I.scissor(oe),I.setScissorTest(se),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}re=-1};function Ft(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=je.textureFormatReadable(e.format),t.__typeReadable=je.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,Xe.convert(c),Xe.convert(l),a)}finally{let e=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await We(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,O),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ne=0,M=null,I.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function ya(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ba(e){let t=new Map,n=new Map,r=e.clone();return xa(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function xa(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)xa(e.children[r],t.children[r],n)}var Sa=e({GLTFLoader:()=>Ca}),Ca=class extends Nt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ka(e)}),this.register(function(e){return new Aa(e)}),this.register(function(e){return new ja(e)}),this.register(function(e){return new Ba(e)}),this.register(function(e){return new Va(e)}),this.register(function(e){return new Ha(e)}),this.register(function(e){return new Na(e)}),this.register(function(e){return new Pa(e)}),this.register(function(e){return new Fa(e)}),this.register(function(e){return new Ia(e)}),this.register(function(e){return new Oa(e)}),this.register(function(e){return new La(e)}),this.register(function(e){return new Ma(e)}),this.register(function(e){return new za(e)}),this.register(function(e){return new Ra(e)}),this.register(function(e){return new Ea(e)}),this.register(function(e){return new Ua(e,q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ua(e,q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Wa(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Je.extractUrlBase(e);a=Je.resolveURL(t,this.path)}else a=Je.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new y(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ga){try{a[q.KHR_BINARY_GLTF]=new Ja(e)}catch(e){r&&r(e);return}i=JSON.parse(a[q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new xo(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case q.KHR_MATERIALS_UNLIT:a[t]=new Da;break;case q.KHR_DRACO_MESH_COMPRESSION:a[t]=new Ya(i,this.dracoLoader);break;case q.KHR_TEXTURE_TRANSFORM:a[t]=new Xa;break;case q.KHR_MESH_QUANTIZATION:a[t]=new Za;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function wa(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Ta(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ea=class{constructor(e){this.parser=e,this.name=q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new U(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Ve);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new T(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new b(s),o.distance=c;break;case`spot`:o=new je(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),po(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Da=class{constructor(){this.name=q.KHR_MATERIALS_UNLIT}getMaterialType(){return ot}extendParams(e,t,n){let r=[];e.color=new U(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Ve),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ut))}return Promise.all(r)}},Oa=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ka=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},Aa=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ja=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Ma=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Na=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new U(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Ve)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ut)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Pa=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Fa=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new U().setRGB(i[0],i[1],i[2],Ve),Promise.all(r)}},Ia=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IOR}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},La=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new U().setRGB(i[0],i[1],i[2],Ve),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ut)),Promise.all(r)}},Ra=class{constructor(e){this.parser=e,this.name=q.EXT_MATERIALS_BUMP}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},za=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ta(this.parser,e,this.name)===null?null:Ht}extendMaterialParams(e,t){let n=Ta(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ba=class{constructor(e){this.parser=e,this.name=q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Va=class{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ha=class{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ua=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Wa=class{constructor(e){this.name=q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==to.TRIANGLES&&e.mode!==to.TRIANGLE_STRIP&&e.mode!==to.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Tt,n=new z,a=new _e,s=new z(1,1,1),c=new Me(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new F(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Ke,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new F(t.array,t.itemSize,t.normalized))}Oe.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ga=`glTF`,Ka=12,qa={JSON:1313821514,BIN:5130562},Ja=class{constructor(e){this.name=q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ga)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Ka,i=new DataView(e,Ka),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===qa.JSON){let r=new Uint8Array(e,Ka+a,t);this.content=n.decode(r)}else if(r===qa.BIN){let n=Ka+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Ya=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=oo[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=oo[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=no[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Ve,n)})})}},Xa=class{constructor(){this.name=q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Za=class{constructor(){this.name=q.KHR_MESH_QUANTIZATION}},Qa=class extends M{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},$a=new _e,eo=class extends Qa{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return $a.fromArray(i).normalize().toArray(i),i}},to={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ro={9728:Jt,9729:bt,9984:w,9985:ct,9986:Te,9987:At},io={33071:Ye,33648:Ge,10497:De},ao={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oo={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},so={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},co={CUBICSPLINE:void 0,LINEAR:R,STEP:Pe},lo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function uo(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function fo(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function po(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function mo(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function ho(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function go(e){let t,n=e.extensions&&e.extensions[q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+_o(n.attributes):e.indices+`:`+_o(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+_o(e.targets[n]);return t}function _o(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function vo(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function yo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var bo=new Tt,xo=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wa,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new L(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ae(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new y(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return fo(i,a,r),po(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Je.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=ao[r.type],t=no[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new jt(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=ao[r.type],o=no[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ie(f,u/s),t.cache.add(n,c)),p=new Et(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new jt(f,a,d);if(r.sparse!==void 0){let t=ao.SCALAR,n=no[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new jt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=ro[n.magFilter]||1006,t.minFilter=ro[n.minFilter]||1008,t.wrapS=io[n.wrapS]||1e3,t.wrapT=io[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ke(e);t.needsUpdate=!0,n(t)}),t.load(Je.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),po(e,a),e.userData.mimeType=a.mimeType||yo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new de,Rt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new v,Rt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[q.KHR_MATERIALS_UNLIT]){let e=r[q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new U(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Ve),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ut)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||lo.OPAQUE;if(l===lo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===lo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ot&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ot&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ot){let e=i.emissiveFactor;o.emissive=new U().setRGB(e[0],e[1],e[2],Ve)}return i.emissiveTexture!==void 0&&a!==ot&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ut)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),po(n,i),t.associations.set(n,{materials:e}),i.extensions&&fo(r,n,i),n})}createUniqueName(e){let t=pe.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Co(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=go(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[q.KHR_DRACO_MESH_COMPRESSION]?i(o):Co(new Ke,o,t),o.mode===to.TRIANGLE_STRIP?e=e.then(e=>ya(e,1)):o.mode===to.TRIANGLE_FAN&&(e=e.then(e=>ya(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?uo(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===to.TRIANGLES||u.mode===to.TRIANGLE_STRIP||u.mode===to.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new se(l,f):new H(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===to.LINES)d=new Ft(l,f);else if(u.mode===to.LINE_STRIP)d=new ve(l,f);else if(u.mode===to.LINE_LOOP)d=new $e(l,f);else if(u.mode===to.POINTS)d=new dt(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&ho(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),po(d,i),u.extensions&&fo(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&fo(r,c[0],i),c[0];let l=new oe;i.extensions&&fo(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new E(Ze.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new O(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),po(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Tt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ne(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new vt(i,void 0,l);return po(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,bo)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new st:t.length>1?new oe:t.length===1?t[0]:new Oe,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),po(o,i),i.extensions&&fo(n,o,i),i.matrix!==void 0){let e=new Tt;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new oe;n.name&&(i.name=r.createUniqueName(n.name)),po(i,n),n.extensions&&fo(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ba(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Rt||e instanceof ke)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}so[i.path]===so.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(so[i.path]){case so.weights:l=Gt;break;case so.rotation:l=A;break;case so.translation:case so.scale:l=Mt;break;default:switch(n.itemSize){case 1:l=Gt;break;default:l=Mt}}let u=r.interpolation===void 0?R:co[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+so[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=vo(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof A?eo:Qa)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function So(e,t,n){let r=t.attributes,i=new Be;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new z(t[0],t[1],t[2]),new z(a[0],a[1],a[2])),e.normalized){let t=vo(no[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new z,t=new z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=vo(no[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new xe;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Co(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=oo[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return gt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),po(e,t),So(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:mo(e,t.targets,n)})}var wo={type:`change`},To={type:`start`},Eo={type:`end`},Do=new qt,Oo=new he,ko=Math.cos(70*Ze.DEG2RAD),Ao=new z,jo=2*Math.PI,J={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mo=1e-6,No=class extends nt{constructor(e,t=null){super(e,t),this.state=J.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:ht.ROTATE,MIDDLE:ht.DOLLY,RIGHT:ht.PAN},this.touches={ONE:j.ROTATE,TWO:j.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new _e,this._lastTargetPosition=new z,this._quat=new _e().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new S,this._sphericalDelta=new S,this._scale=1,this._panOffset=new z,this._rotateStart=new V,this._rotateEnd=new V,this._rotateDelta=new V,this._panStart=new V,this._panEnd=new V,this._panDelta=new V,this._dollyStart=new V,this._dollyEnd=new V,this._dollyDelta=new V,this._dollyDirection=new z,this._mouse=new V,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fo.bind(this),this._onPointerDown=Po.bind(this),this._onPointerUp=Io.bind(this),this._onContextMenu=Uo.bind(this),this._onMouseWheel=zo.bind(this),this._onKeyDown=Bo.bind(this),this._onTouchStart=Vo.bind(this),this._onTouchMove=Ho.bind(this),this._onMouseDown=Lo.bind(this),this._onMouseMove=Ro.bind(this),this._interceptControlDown=Wo.bind(this),this._interceptControlUp=Go.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=J.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wo),this.update(),this.state=J.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ao.copy(t).sub(this.target),Ao.applyQuaternion(this._quat),this._spherical.setFromVector3(Ao),this.autoRotate&&this.state===J.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=jo:n>Math.PI&&(n-=jo),r<-Math.PI?r+=jo:r>Math.PI&&(r-=jo),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Ao.setFromSpherical(this._spherical),Ao.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ao),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Ao.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new z(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new z(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Ao.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Do.origin.copy(this.object.position),Do.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Do.direction))<ko?this.object.lookAt(this.target):(Oo.setFromNormalAndCoplanarPoint(this.object.up,this.target),Do.intersectPlane(Oo,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Mo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mo||this._lastTargetPosition.distanceToSquared(this.target)>Mo?(this.dispatchEvent(wo),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?jo/60/60*this.autoRotateSpeed:jo/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ao.setFromMatrixColumn(t,0),Ao.multiplyScalar(-e),this._panOffset.add(Ao)}_panUp(e,t){this.screenSpacePanning===!0?Ao.setFromMatrixColumn(t,1):(Ao.setFromMatrixColumn(t,0),Ao.crossVectors(this.object.up,Ao)),Ao.multiplyScalar(e),this._panOffset.add(Ao)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ao.copy(r).sub(this.target);let i=Ao.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jo*this._rotateDelta.x/t.clientHeight),this._rotateUp(jo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jo*this._rotateDelta.x/t.clientHeight),this._rotateUp(jo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new V,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Po(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Fo(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Io(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Eo),this.state=J.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Lo(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=J.DOLLY;break;case ht.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=J.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=J.ROTATE}break;case ht.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=J.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=J.PAN}break;default:this.state=J.NONE}this.state!==J.NONE&&this.dispatchEvent(To)}function Ro(e){switch(this.state){case J.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case J.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case J.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function zo(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===J.NONE&&(e.preventDefault(),this.dispatchEvent(To),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Eo))}function Bo(e){this.enabled!==!1&&this._handleKeyDown(e)}function Vo(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case j.ROTATE:if(this.enableRotate===!1){this.state=J.NONE;break}this._handleTouchStartRotate(e),this.state=J.TOUCH_ROTATE;break;case j.PAN:if(this.enablePan===!1){this.state=J.NONE;break}this._handleTouchStartPan(e),this.state=J.TOUCH_PAN;break;default:this.state=J.NONE}break;case 2:switch(this.touches.TWO){case j.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=J.TOUCH_DOLLY_PAN;break;case j.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=J.TOUCH_DOLLY_ROTATE;break;default:this.state=J.NONE}break;default:this.state=J.NONE}this.state!==J.NONE&&this.dispatchEvent(To)}function Ho(e){switch(this._trackPointer(e),this.state){case J.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case J.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case J.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case J.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=J.NONE}}function Uo(e){this.enabled!==!1&&e.preventDefault()}function Wo(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Go(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Ko={all:`Visage entier`,forehead:`Front`,temples:`Tempes`,brows:`Sourcils`,eyes:`Yeux`,nose:`Nez`,cheeks:`Joues`,mouth:`Bouche et lèvres`,jaw:`Mâchoire`,chin:`Menton`,ears:`Oreilles`,scalp:`Crâne`,hair:`Cheveux`,beard:`Barbe`,neck:`Cou`},qo=Object.keys(Ko),Jo=(e,t,n,r,i,a)=>((e-n)/i)**2+((t-r)/a)**2<1;function Yo(e,t,n){if(n<.14||t>.94)return`scalp`;let r=Math.abs(e);return Jo(r,t,.33,.47,.205,.06)?`brows`:Jo(r,t,.33,.29,.16,.08)?`eyes`:t>-.27&&t<.36&&r<.075+.1*Math.max(0,(.36-t)/.63)**1.6?`nose`:Jo(e,t,0,-.435,.27,.11)?`mouth`:Jo(e,t,0,-.72,.27,.13)?`chin`:Jo(r,t,.385,-.05,.245,.235)?`cheeks`:t>.47?`forehead`:r>.6&&t>.02?`temples`:t<-.25&&(r>.42||t<-.6&&r>.24)?n>.2&&r<.74?`jaw`:`scalp`:`all`}function Xo(e){return e===`all`?qo.filter(e=>![`all`,`scalp`,`hair`,`beard`,`neck`,`ears`].includes(e)):[e]}function Zo(e,t,n){if(!e||typeof e!=`object`)throw Error(`Carte de régions absente`);let r=e;if(r.version!==1||r.meshName!==n||!r.regions||typeof r.regions!=`object`)throw Error(`Carte incompatible : version ou meshName`);let i=new Set;for(let[e,n]of Object.entries(r.regions)){if(!qo.includes(e)||!Array.isArray(n))throw Error(`Région invalide : `+e);for(let e of n){if(!Number.isInteger(e)||e<0||e>=t||i.has(e))throw Error(`Index de triangle invalide ou dupliqué`);i.add(e)}}if(!i.size)throw Error(`Carte de régions vide`);return r}var Qo=class{container;events;scene=new fe;camera=new E(35,1,.01,100);renderer;controls;root=new oe;meshes=[];overlay=new oe;map=new Map;raycaster=new Ce;mouse=new V;dragged=!1;pointer=new V;animationId=0;clock=new et;smile=!1;blink=!1;mouthOpen=!1;expressionTime=0;demo=null;custom=null;personal=null;active=null;disposed=!1;pbrRoughness=.62;pbrExposure=1.18;loadedAssetLabel=``;skinOriginal=new WeakMap;resize;constructor(e,t={}){this.container=e,this.events=t,this.renderer=new va({antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)),this.renderer.outputColorSpace=ut,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=this.pbrExposure,e.append(this.renderer.domElement),this.camera.position.set(0,0,8),this.controls=new No(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.enablePan=!1,this.controls.minDistance=4.3,this.controls.maxDistance=11,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI,this.controls.target.set(0,-.05,0),this.scene.add(this.root,this.overlay),this.scene.add(new $t(`#b7c6ff`,`#2f1727`,1.9));let n=new T(`#fff2df`,2);n.position.set(2,3,4),this.scene.add(n);let r=new T(`#9995ff`,1.6);r.position.set(-3,1,-2),this.scene.add(r),this.makeDemo();let i=this.renderer.domElement;i.addEventListener(`pointerdown`,e=>{this.pointer.set(e.clientX,e.clientY),this.dragged=!1}),i.addEventListener(`pointermove`,e=>{Math.hypot(e.clientX-this.pointer.x,e.clientY-this.pointer.y)>7&&(this.dragged=!0)}),i.addEventListener(`pointerup`,e=>{this.dragged||this.pick(e.clientX,e.clientY)}),this.resize=new ResizeObserver(()=>this.onResize()),this.resize.observe(e),this.onResize(),this.loop()}skin=new Qt({color:`#c78f79`,roughness:.72,metalness:0});hairMat=new Qt({color:`#25212a`,roughness:.86});makeDemo(){this.root.clear(),this.map.clear(),this.meshes=[];let e=new oe;e.name=`ATLAS_MODELE_01_REFERENCE_NON_SCANNE`,this.demo=e;let t=new en(1,128,104);t.scale(.79,1.05,.73);let n=t.toNonIndexed();t.dispose();let r=n.getAttribute(`position`),i=n.getAttribute(`uv`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e);r.getZ(e),i.setXY(e,Ze.clamp(.5+t*.355,.03,.97),Ze.clamp(.51+n*.315,.04,.98));let a=Ze.smoothstep(-n,.23,1.05);r.setX(e,t*(1-a*.16))}n.computeVertexNormals();let a=new ke;a.colorSpace=ut,a.anisotropy=Math.min(this.renderer.capabilities.getMaxAnisotropy(),8);let o=new Qt({map:a,roughness:.9,metalness:0,side:0}),s=new H(n,o);s.name=`ATLAS_01_photo_projection`,e.add(s),this.registerDemo(s);let c=new Qt({color:`#b97e62`,roughness:.9}),l=new en(.16,18,20);for(let t of[-1,1]){let n=new H(l,c);n.name=`ATLAS_01_oreille`,n.position.set(t*.78,-.08,-.01),n.scale.set(.65,1.45,.72),e.add(n),this.registerFixed(n,`ears`);let r=new H(new ae(.092,.014,9,38),new Qt({color:`#e2b776`,metalness:.8,roughness:.24}));r.position.set(t*.86,-.24,.035),e.add(r)}let u=new H(new He(.35,.42,.69,40),c);u.name=`ATLAS_01_cou`,u.position.set(0,-1.24,-.04),u.scale.z=.84,e.add(u),this.registerFixed(u,`neck`);let d=new Qt({vertexColors:!0,roughness:.93,metalness:0}),f=new x(1,1),p=new Me(f,d,380);p.name=`ATLAS_01_cheveux_boucles`;let m=new Oe,h=[`#1b1214`,`#29191a`,`#37211e`,`#4a2b23`,`#5b392e`,`#35201d`],g=9401,_=()=>(g=g*1664525+1013904223>>>0,g/4294967296),v=0;for(let e=0;e<440&&v<380;e++){let e=_()*Math.PI*2,t=_()*2-1,n=Math.sqrt(1-t*t),r=Math.cos(e)*n,i=Math.sin(e)*n,a=t,o=a>.43,s=i<.17,c=Math.abs(r)>.67;if(!o&&!s&&!c)continue;let l=r*(.81+(_()-.5)*.15),u=a*1+.2,d=i*.8-(s?.08:0);if(c&&a<.2&&(u-=_()*.52,l+=Math.sign(r)*_()*.17),!s&&!o&&u>-.15&&Math.abs(l)<.63)continue;let f=.105+_()*.1;m.position.set(l,u,d),m.scale.set(f*(.75+_()*.5),f*(.85+_()*.55),f*(.7+_()*.7)),m.rotation.set(_()*2,_()*2,_()*2),m.updateMatrix(),p.setMatrixAt(v,m.matrix),p.setColorAt(v,new U(h[Math.floor(_()*h.length)])),v++}p.count=v,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),e.add(p);let y=new H(new en(.81,40,32,Math.PI,Math.PI,0,Math.PI),new Qt({color:`#281a1d`,roughness:.95}));y.scale.set(1,1.3,.9),y.position.z=-.12,e.add(y),this.registerFixed(y,`scalp`),e.position.y=.04,this.root.add(e),this.active=null,this.resetFrame()}registerDemo(e){let t=e.geometry.attributes.position,n=new Map;for(let e=0;e<t.count;e+=3){let r=Yo((t.getX(e)+t.getX(e+1)+t.getX(e+2))/3,(t.getY(e)+t.getY(e+1)+t.getY(e+2))/3,(t.getZ(e)+t.getZ(e+1)+t.getZ(e+2))/3);n.has(r)||n.set(r,[]),n.get(r).push(e/3)}this.map.set(e,n),this.meshes.push(e)}registerFixed(e,t){let n=e.geometry.index?e.geometry.index.count/3:e.geometry.attributes.position.count/3,r=new Map;r.set(t,Array.from({length:n},(e,t)=>t)),this.map.set(e,r),this.meshes.push(e)}makeOverlay(e,t){let n=e.geometry,r=n.getAttribute(`position`),i=n.index,a=[],o=new z,s=new z,c=n.getAttribute(`normal`),l=e.matrixWorld,u=e=>{o.fromBufferAttribute(r,e),c?s.fromBufferAttribute(c,e).normalize():s.set(0,0,1),o.addScaledVector(s,.008).applyMatrix4(l),a.push(o.x,o.y,o.z)},d=Math.max(1,Math.ceil(t.length/7800));for(let e=0;e<t.length;e+=d){let n=t[e]*3,r=i?i.getX(n):n,a=i?i.getX(n+1):n+1,o=i?i.getX(n+2):n+2;u(r),u(a),u(a),u(o),u(o),u(r)}let f=new Ke;return f.setAttribute(`position`,new lt(a,3)),new Ft(f,new v({color:`#c899ff`,transparent:!0,opacity:.64,depthTest:!0}))}select(e,t=!0){this.active=e;let n=this.demo?.getObjectByName(`ATLAS_01_cheveux_boucles`);if(n){let t=n.material;t.emissive.set(e===`hair`?`#402047`:`#000000`),t.emissiveIntensity=e===`hair`?.28:0}if(this.overlay.traverse(e=>{e instanceof Ft&&(e.geometry.dispose(),e.material.dispose())}),this.overlay.clear(),e){this.root.updateMatrixWorld(!0);for(let t of this.meshes){let n=this.map.get(t);if(!n)continue;let r=Xo(e).flatMap(e=>n.get(e)||[]);r.length&&this.overlay.add(this.makeOverlay(t,r))}t&&this.events.onRegion?.(e)}}pick(e,t){let n=this.renderer.domElement.getBoundingClientRect();this.mouse.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.mouse,this.camera);let r=[];this.root.traverse(e=>{e instanceof H&&r.push(e)});let i=this.raycaster.intersectObjects(r,!1);if(this.pickOverride){let e=this.pickOverride(i);Promise.resolve(e).then(e=>{e?this.select(e):e===void 0&&this.pickDefault(i)})}else this.pickDefault(i)}pickOverride=null;pickDefault(e){let t=e[0];if(!t||!(t.object instanceof H))return;if(t.object.name===`ATLAS_01_cheveux_boucles`){this.select(`hair`);return}let n=this.map.get(t.object);if(!n||t.faceIndex===null){this.events.onNotice?.(`Cette zone du GLB nécessite une carte anatomique explicite.`);return}let r=Array.from(n.entries()).find(([,e])=>e.includes(t.faceIndex))?.[0];r&&this.select(r)}setPBR(e,t){this.pbrRoughness=Ze.clamp(e,.15,1),this.pbrExposure=Ze.clamp(t,.55,2.2),this.renderer.toneMappingExposure=this.pbrExposure,this.custom&&this.applyPBR(this.custom),this.personal&&this.applyPBR(this.personal)}applyPBR(e){e.traverse(e=>{e instanceof H&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{if(!(e instanceof Qt))return;this.skinOriginal.has(e)||this.skinOriginal.set(e,{roughness:e.roughness,metalness:e.metalness});let t=this.skinOriginal.get(e);e.roughness=Ze.clamp(t.roughness*this.pbrRoughness/.62,.04,1),e.metalness=t.metalness,e.needsUpdate=!0})})}async loadBundledReference(){let e=await fetch(`/ATLAS_ANGELICA_3D.glb`,{cache:`no-store`});if(!e.ok)throw Error(`GLB de référence indisponible : `+e.status);let t=await e.blob(),n=new File([t],`ATLAS_ANGELICA_3D.glb`,{type:`model/gltf-binary`});await this.loadGLB(n),this.events.onNotice?.(`Référence Angelica chargée pour tester le rendu PBR. Ce n’est pas la reconstruction du portrait ATLAS 01.`)}async loadBundledFinal(){let[e,t]=await Promise.all([fetch(`/ATLAS_VISAGE_FINAL.glb`,{cache:`no-store`}),fetch(`/ATLAS_VISAGE_FINAL.regions.json`,{cache:`no-store`})]);if(!e.ok)throw Error(`ATLAS_VISAGE_FINAL.glb indisponible : `+e.status);let n=new File([await e.blob()],`ATLAS_VISAGE_FINAL.glb`,{type:`model/gltf-binary`}),r=t.ok?new File([await t.blob()],`ATLAS_VISAGE_FINAL.regions.json`,{type:`application/json`}):void 0;await this.loadGLB(n,r),this.events.onNotice?.(`ATLAS_VISAGE_FINAL chargé : géométrie FLAME ajustée sur la photo de face, cheveux = démonstration approximative.`)}async loadGLB(e,t){let n=URL.createObjectURL(e);try{let{scene:r}=await new Ca().loadAsync(n),i=[];if(r.traverse(e=>{e instanceof H&&i.push(e)}),!i.length)throw Error(`Aucun mesh dans le fichier GLB.`);if(this.root.clear(),this.root.add(r),this.custom=r,this.demo=null,this.personal=null,this.map.clear(),this.meshes=[],t){let e=JSON.parse(await t.text()),n=e.meshName,r=i.find(e=>e.name===n);if(!r)throw Error(`Le mesh indiqué dans la carte est introuvable.`);let a=Zo(e,r.geometry.index?r.geometry.index.count/3:r.geometry.attributes.position.count/3,r.name),o=new Map;for(let[e,t]of Object.entries(a.regions))o.set(e,t);this.map.set(r,o),this.meshes.push(r),this.events.onNotice?.(`GLB et carte anatomique chargés.`)}else this.events.onNotice?.(`GLB chargé. Ajoute un JSON de régions pour activer la sélection précise.`);let a=new Be().setFromObject(r),o=a.getSize(new z),s=a.getCenter(new z);r.position.sub(s);let c=2.3/Math.max(o.x,o.y,o.z,.001);r.scale.setScalar(c),this.root.updateMatrixWorld(!0),this.applyPBR(r),this.loadedAssetLabel=e.name,this.select(null),this.resetFrame(),this.events.onNotice?.(`Modèle importé : `+e.name)}finally{URL.revokeObjectURL(n)}}async loadPersonalFace(e){if(e.landmarks.length<468)throw Error(`Pas assez de points pour construire le visage 3D.`);let t=new Image;t.src=e.image,await t.decode();let n=new ke(t);n.colorSpace=ut,n.flipY=!0,n.needsUpdate=!0;let r=e.landmarks,i=Math.min(...r.slice(0,468).map(e=>e.x)),a=Math.max(...r.slice(0,468).map(e=>e.x)),o=Math.min(...r.slice(0,468).map(e=>e.y)),s=Math.max(...r.slice(0,468).map(e=>e.y)),c=(i+a)/2,l=(o+s)/2,u=2/Math.max(s-o,.1),d=[],f=[];for(let e of r)d.push((e.x-c)*u,-(e.y-l)*u,-e.z*u),f.push(e.x,1-e.y);let{FaceLandmarker:p}=await an(async()=>{let{FaceLandmarker:e}=await import(`./vision_bundle-Wu2Thq-q.js`).then(e=>e.i);return{FaceLandmarker:e}},__vite__mapDeps([0,1]),import.meta.url),m=p.FACE_LANDMARKS_TESSELATION,h=[],g=new Map;for(let e=0;e+2<m.length;e+=3){let t=[m[e].start,m[e].end,m[e+1].end];if(t.some(e=>e>=r.length))continue;h.push(...t);let n=t.reduce((e,t)=>e+(r[t].x-c)/(a-i),0)/3,u=t.reduce((e,t)=>e+(r[t].y-l)/(s-o),0)/3,d=`cheeks`;u<-.25?d=Math.abs(n)<.3?`forehead`:`temples`:u<-.05&&Math.abs(n)>.12&&Math.abs(n)<.44?d=`eyes`:u<-.02&&Math.abs(n)<.15?d=`nose`:u>.12&&u<.3&&Math.abs(n)<.24?d=`mouth`:u>.34&&(d=Math.abs(n)<.2?`chin`:`jaw`);let f=h.length/3-1;g.has(d)||g.set(d,[]),g.get(d).push(f)}if(h.length<300)throw Error(`La topologie MediaPipe est indisponible.`);let _=new Ke;_.setAttribute(`position`,new lt(d,3)),_.setAttribute(`uv`,new lt(f,2)),_.setIndex(h),_.computeVertexNormals();let v=new Qt({map:n,side:2,roughness:this.pbrRoughness,metalness:0}),y=new H(_,v);y.name=`VISAGE_PERSONNEL_MEDIAPIPE`;let b=new oe;b.name=`SCAN_PERSONNEL_VISAGE_PARTIEL`,b.add(y),this.root.clear(),this.root.add(b),this.demo=null,this.custom=null,this.personal=b,this.map.clear(),this.meshes=[y],this.map.set(y,g),this.applyPBR(b),this.select(null),this.resetFrame(),this.events.onNotice?.(`Vrai maillage du visage chargé. Arrière de la tête non reconstruit.`)}async exportPersonalGLB(){if(!this.personal)throw Error(`Crée d’abord ton maillage facial.`);let{GLTFExporter:e}=await an(async()=>{let{GLTFExporter:e}=await import(`./GLTFExporter-o3Qvo18p.js`);return{GLTFExporter:e}},__vite__mapDeps([2,3]),import.meta.url),t=await new e().parseAsync(this.personal,{binary:!0,onlyVisible:!0}),n=new Blob([t],{type:`model/gltf-binary`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`atlas-mon-visage-3d-partiel.glb`,i.click(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}resetDemo(){this.personal=null,this.makeDemo(),this.events.onNotice?.(`Modèle de démonstration rétabli.`)}zoom(e){let t=this.controls.target,n=this.camera.position.clone().sub(t),r=Ze.clamp(n.length()/e,this.controls.minDistance,this.controls.maxDistance);this.camera.position.copy(t.clone().add(n.setLength(r))),this.controls.update()}regionAnchor(e,t=0){this.root.updateMatrixWorld(!0);let n=new z,r=new z,i=0;for(let a of this.meshes){let o=this.map.get(a)?.get(e);if(!o?.length)continue;let s=a.geometry.getAttribute(`position`),c=a.geometry.getIndex(),l=Math.max(1,Math.floor(o.length/200));for(let e=0;e<o.length;e+=l)for(let l=0;l<3;l++){let u=c?c.getX(o[e]*3+l):o[e]*3+l;r.fromBufferAttribute(s,u),t&&r.x*t<=0||(r.applyMatrix4(a.matrixWorld),n.add(r),i++)}}if(!i)return null;let a=n.divideScalar(i),o=this.controls.target,s=a.clone().sub(o).dot(this.camera.position.clone().sub(o))>0;return a.project(this.camera),{x:(a.x+1)/2*this.container.clientWidth,y:(1-a.y)/2*this.container.clientHeight,front:s}}resetFrame(){let e=Math.max(.35,this.container.clientWidth/Math.max(1,this.container.clientHeight)),t=e<.59?8.2:e<.8?7.3:5.8;this.camera.position.set(0,.02,t),this.controls.target.set(0,-.04,0),this.controls.update()}setExpression(e){e===`smile`&&(this.smile=!this.smile),e===`blink`&&(this.blink=!this.blink),e===`mouth`&&(this.mouthOpen=!this.mouthOpen),this.expressionTime=0,this.events.onNotice?.(`Animation de démonstration. Pour des expressions personnalisées, fournir un GLB avec morph targets.`)}loop=()=>{if(this.disposed)return;this.animationId=requestAnimationFrame(this.loop);let e=this.clock.getDelta();if(this.expressionTime+=e,this.demo){let e=this.demo.getObjectByName(`DEMO_lips`);e&&(e.scale.y=Ze.lerp(e.scale.y,this.mouthOpen?.49:.18,.18)),this.demo.children.filter(e=>e.name===`DEMO_eye`).forEach(e=>{e.scale.y=Ze.lerp(e.scale.y,this.blink?.02:.26,.2)}),e&&(e.scale.x=Ze.lerp(e.scale.x,this.smile?1.25:1,.16))}this.custom&&this.custom.traverse(e=>{if(e instanceof H&&e.morphTargetDictionary&&e.morphTargetInfluences)for(let[t,n]of[[`mouthSmileLeft`,this.smile?.75:0],[`mouthSmileRight`,this.smile?.75:0],[`eyeBlinkLeft`,+!!this.blink],[`eyeBlinkRight`,+!!this.blink],[`jawOpen`,this.mouthOpen?.65:0]]){let r=e.morphTargetDictionary[t];r!==void 0&&(e.morphTargetInfluences[r]=Ze.lerp(e.morphTargetInfluences[r],n,.2))}}),this.active&&this.custom&&this.custom.children.length&&this.expressionTime<.4&&this.select(this.active,!1),this.controls.update(),this.renderer.render(this.scene,this.camera),this.afterRender?.(this.renderer)};afterRender=null;onResize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}dispose(){this.disposed=!0,cancelAnimationFrame(this.animationId),this.resize.disconnect(),this.controls.dispose(),this.select(null),this.renderer.dispose(),this.renderer.domElement.remove()}},$o=[61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146],es=[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],ts=[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249],ns=[70,63,105,66,107,55,65,52,53,46],rs=[300,293,334,296,336,285,295,282,283,276],is=[168,193,245,188,174,236,198,209,129,64,98,97,2,326,327,294,358,429,420,456,399,412,465,417],as=[234,93,132,58,172,136,150,149,176,148,152,377,400,378,379,365,397,288,361,323,454],os=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109],ss=(e,t)=>{let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let[a,o]=t[r],[s,c]=t[i];o>e[1]!=c>e[1]&&e[0]<(s-a)*(e[1]-o)/(c-o)+a&&(n=!n)}return n},cs=(e,t)=>{let n=e.reduce((e,t)=>e+t[0],0)/e.length,r=e.reduce((e,t)=>e+t[1],0)/e.length;return e.map(([e,i])=>[n+(e-n)*t,r+(i-r)*t])};function ls(e,t,n){let r=t=>[e.getX(t),e.getY(t)],i=e=>e.map(r),a=cs(i($o),1.16),o=[cs(i(es),1.55),cs(i(ts),1.55)],s=[cs(i(ns),1.45),cs(i(rs),1.45)],c=i(is),l=(r(234)[0]+r(454)[0])/2,u=Math.abs(r(454)[0]-r(234)[0])/2,d=Math.max(...[...ns,...rs].map(e=>r(e)[1])),f=(r(33)[1]+r(263)[1])/2,p=r(17)[1],m=(r(61)[1]+r(291)[1])/2,h=Math.abs(r(291)[0]-r(61)[0])*.62,g=Math.max(Math.abs(r(46)[0]-l),Math.abs(r(276)[0]-l)),_=r(2)[1],v=i(as),y=e=>{let t=1/0;for(let n=0;n<v.length-1;n++){let[r,i]=v[n],[a,o]=v[n+1],s=a-r,c=o-i,l=Math.max(0,Math.min(1,((e[0]-r)*s+(e[1]-i)*c)/(s*s+c*c||1)));t=Math.min(t,Math.hypot(e[0]-r-l*s,e[1]-i-l*c))}return t},b=e=>{if(ss(e,a))return`mouth`;if(o.some(t=>ss(e,t)))return`eyes`;if(s.some(t=>ss(e,t)))return`brows`;if(ss(e,c))return`nose`;let t=Math.abs(e[0]-l);return e[1]>d?t>g*1.02?`temples`:`forehead`:e[1]>f&&t>g*.98?`temples`:e[1]<p||e[1]<_&&y(e)<u*.16?t<h?`chin`:`jaw`:e[1]<m&&t>u*.72?`jaw`:`cheeks`},x=[`mouth`,`eyes`,`brows`,`nose`,`chin`,`jaw`,`temples`,`forehead`,`cheeks`],S=new Map;for(let e=0;e<t.length/3;e++){let i;if(e>=n)i=`eyes`;else{let n=r(t[e*3]),a=r(t[e*3+1]),o=r(t[e*3+2]),s=[b([(n[0]+a[0]+o[0])/3,(n[1]+a[1]+o[1])/3]),b(n),b(a),b(o)],c=new Map;s.forEach((e,t)=>{e&&c.set(e,(c.get(e)??0)+(t?1:1.5))}),i=[...c.entries()].sort((e,t)=>t[1]-e[1]||x.indexOf(e[0])-x.indexOf(t[0]))[0]?.[0]??null}i&&(S.get(i)??S.set(i,[]).get(i)).push(e)}return S}var us=os,ds={forehead:1,temples:2,brows:3,eyes:4,nose:5,cheeks:6,mouth:7,chin:8,jaw:9},fs=`float onde(vec3 p){ return 0.62+0.38*sin(p.y*uK - uT*1.6 + sin(p.x*uK*0.7)*0.8); }`,ps=`uniform float uA; uniform float uZone; uniform float uDec; uniform float uT; uniform float uK;`,ms=`${ps} attribute float aZ; varying float vA; ${fs}
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDec,1.0); gl_Position=projectionMatrix*mv;
  float face=smoothstep(0.22,0.7,abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))));      // pas de liseré plus vif au bord du visage
  vA=uA*face*(abs(aZ-uZone)<0.5 ? 0.6*onde(position) : 0.13); }`,hs=`varying float vA; void main(){ if(vA<0.004) discard; gl_FragColor=vec4(1.0,1.0,1.0,vA); }`,gs=`${ps} uniform float uTaille; attribute float aZ; varying float vA; ${fs}
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDec*1.3,1.0); gl_Position=projectionMatrix*mv;
  float face=smoothstep(0.22,0.7,abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)))); float on=abs(aZ-uZone)<0.5?1.0:0.0;
  vA=uA*face*mix(0.42,onde(position),on); gl_PointSize=uTaille*mix(0.8,1.25,on); }`,_s=`varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c);
  float a=((1.0-smoothstep(0.12,0.22,r))+(1.0-smoothstep(0.2,0.5,r))*0.3)*vA; if(a<0.01) discard; gl_FragColor=vec4(1.0,1.0,1.0,a); }`,vs=`${ps} attribute float aZ; varying float vA; ${fs}
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDec*0.5,1.0); gl_Position=projectionMatrix*mv;
  float face=clamp(abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)))*1.6,0.0,1.0); vA=uA*face*(abs(aZ-uZone)<0.5?0.1*onde(position):0.0); }`,ys=`varying float vA; void main(){ if(vA<0.004) discard; gl_FragColor=vec4(1.0,0.99,0.97,vA); }`;function bs(e,t=35e-5){let n=[],r=[],i=[],a=[],o=[];for(let t of e){let e=t.mesh.geometry;e.computeVertexNormals();let s=e.getAttribute(`position`),c=e.getAttribute(`normal`),l=e.getIndex(),u=n.length/3,d=t.limite??s.count;for(let e=0;e<s.count;e++)n.push(s.getX(e),s.getY(e),s.getZ(e)),r.push(c.getX(e),c.getY(e),c.getZ(e)),i.push(0),e<d&&a.push(u+e);let f=new Map;for(let[e,n]of t.carte)for(let t of n)f.set(t,ds[e]??0);for(let e=0;e<l.count/3;e++){let t=l.getX(e*3),n=l.getX(e*3+1),r=l.getX(e*3+2);if(t>=d||n>=d||r>=d)continue;let a=f.get(e)??0;o.push([u+t,u+n,u+r,a]);for(let e of[t,n,r])i[u+e]||(i[u+e]=a)}}let s=new Map,c=new Set,l=[],u=[],d=[],f=[],p=(e,t)=>{let a=e<t?`${e}_${t}`:`${t}_${e}`,o=s.get(a);if(o===void 0){o=n.length/3,s.set(a,o);for(let i=0;i<3;i++)n.push((n[e*3+i]+n[t*3+i])/2),r.push((r[e*3+i]+r[t*3+i])/2);i.push(0)}return o};for(let[e,t,n,r]of o){let i=p(e,t),a=p(t,n),o=p(n,e);for(let[s,d]of[[e,i],[i,t],[t,a],[a,n],[n,o],[o,e],[i,a],[a,o],[o,i]]){let e=s<d?`${s}_${d}`:`${d}_${s}`;c.has(e)||(c.add(e),l.push(s,d),u.push(r))}d.push(e,t,n),f.push(r)}let m=1/0,h=-1/0;for(let e=1;e<n.length;e+=3)m=Math.min(m,n[e]),h=Math.max(h,n[e]);let g={uA:{value:0},uZone:{value:-1},uDec:{value:t},uT:{value:0},uK:{value:6*Math.PI/Math.max(1e-6,h-m)},uTaille:{value:2.1*Math.min(2,window.devicePixelRatio||1)}},_=new oe;_.name=`avirso-voile`,_.visible=!1;let v=(e,t,i,a,o,s)=>{let c=[],l=[],u=[];t.forEach((e,t)=>{c.push(n[e*3],n[e*3+1],n[e*3+2]),l.push(r[e*3],r[e*3+1],r[e*3+2]),u.push(i(t))});let d=new Ke;d.setAttribute(`position`,new lt(c,3)),d.setAttribute(`normal`,new lt(l,3)),d.setAttribute(`aZ`,new lt(u,1));let f=new P({vertexShader:a,fragmentShader:o,uniforms:g,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2}),p=e===`lignes`?new Ft(d,f):e===`points`?new dt(d,f):new H(d,f);p.renderOrder=s,p.frustumCulled=!1,_.add(p)};v(`surface`,d,e=>f[Math.floor(e/3)],vs,ys,3),v(`lignes`,l,e=>u[e>>1],ms,hs,4),v(`points`,a,e=>i[a[e]],gs,_s,5);let y=0,b=0,x=performance.now(),S=!1,C=()=>{g.uT.value=(performance.now()-x)/1e3,_.visible&&!S&&(b=requestAnimationFrame(C))};return{groupe:_,allumer(e){g.uZone.value=e&&ds[e]?ds[e]:-1},montrer(e,t=!1){cancelAnimationFrame(y),S=t;let n=g.uA.value,r=performance.now();e>0&&!_.visible&&(_.visible=!0,x=performance.now(),cancelAnimationFrame(b),t||(b=requestAnimationFrame(C)));let i=()=>{let a=t?1:Math.min(1,(performance.now()-r)/700);g.uA.value=n+(e-n)*a*a*(3-2*a),a<1?y=requestAnimationFrame(i):e===0&&(_.visible=!1,cancelAnimationFrame(b))};i()}}}var xs={forehead:1,temples:2,brows:3,eyes:4,nose:5,cheeks:6,mouth:7,chin:8,jaw:9},Ss=Object.fromEntries(Object.entries(xs).map(([e,t])=>[t,e])),Cs=`uniform float uA; uniform float uZone; uniform float uT; uniform float uK; attribute float aZ; attribute float aV; varying float vA;
float onde(vec3 p){ return 0.62+0.38*sin(-p.y*uK - uT*1.6 + sin(p.x*uK*0.7)*0.8); }`,ws=`${Cs} void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); vA=uA*aV*(abs(aZ-uZone)<0.5 ? 0.6*onde(position) : 0.13); }`,Ts=`${Cs} void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); vA=uA*aV*(abs(aZ-uZone)<0.5 ? 0.1*onde(position) : 0.0); }`,Es=`${Cs} uniform float uTaille; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  float on=abs(aZ-uZone)<0.5?1.0:0.0; vA=uA*aV*mix(0.42,onde(position),on); gl_PointSize=uTaille*mix(0.8,1.25,on); }`,Ds=`varying float vA; void main(){ if(vA<0.004) discard; gl_FragColor=vec4(1.0,1.0,1.0,vA); }`,Os=`varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c);
  float a=((1.0-smoothstep(0.12,0.22,r))+(1.0-smoothstep(0.2,0.5,r))*0.3)*vA; if(a<0.01) discard; gl_FragColor=vec4(1.0,1.0,1.0,a); }`;function ks(e,t,n,r){let i=new Map;for(let[e,n]of t)for(let t of n)i.set(t,xs[e]??0);let a=[],o=[];for(let t=0;t<e.length/3;t++){let n=e[t*3],r=e[t*3+1],s=e[t*3+2];n>=468||r>=468||s>=468||(a.push(n,r,s),o.push(i.get(t)??0))}let s=r?.base.length??0,c=(e,t)=>t===0?r.base[e]:468+e*3+(t-1),l=468+s*3;if(r){for(let e=0;e<s-1;e++)if(!(Math.min(r.parts[e],r.parts[e+1])<.02))for(let t=0;t<3;t++){let n=[c(e,t),c(e+1,t),c(e+1,t+1),c(e,t),c(e+1,t+1),c(e,t+1)];a.push(...n),o.push(0,0)}}let u=new Map,d=[],f=new Set,p=[],m=[],h=l,g=(e,t)=>{let n=e<t?`${e}_${t}`:`${t}_${e}`,r=u.get(n);return r===void 0&&(r=h++,u.set(n,r),d.push([e,t])),r},_=a.length/3;for(let e=0;e<_;e++){let[t,n,r]=[a[e*3],a[e*3+1],a[e*3+2]],i=g(t,n),o=g(n,r),s=g(r,t);for(let[a,c]of[[t,i],[i,n],[n,o],[o,r],[r,s],[s,t],[i,o],[o,s],[s,i]]){let t=a<c?`${a}_${c}`:`${c}_${a}`;f.has(t)||(f.add(t),p.push(a,c),m.push(e))}}let v=new Float32Array(h),y=new Float32Array(h),b=new Float32Array(h),x=new Float32Array(h),S={uA:{value:0},uZone:{value:-1},uT:{value:0},uK:{value:6*Math.PI/(n*.5)},uTaille:{value:2.1*Math.min(2,window.devicePixelRatio||1)}},C=new oe;C.name=`avirso-voile-image`,C.visible=!1,C.renderOrder=2;let w=[],T=(e,t,n,r,i,a)=>{let o=new Ke;o.setAttribute(`position`,new jt(new Float32Array(t.length*3),3)),o.setAttribute(`aV`,new jt(new Float32Array(t.length),1)),o.setAttribute(`aZ`,new jt(Float32Array.from(t,(e,t)=>n(t)),1));let s=new P({vertexShader:r,fragmentShader:i,uniforms:S,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2}),c=e===`l`?new Ft(o,s):e===`p`?new dt(o,s):new H(o,s);return c.renderOrder=a,c.frustumCulled=!1,C.add(c),w.push({geo:o,ids:t}),o},E=new Float32Array(_);o.forEach((e,t)=>{E[t]=e});let D=Array.from({length:l},(e,t)=>t),ee=!1;function O(e){for(let t=0;t<468;t++)v[t]=e[t].x,y[t]=e[t].y,b[t]=e[t].z;if(r){let e=Math.hypot(v[152]-v[10],y[152]-y[10]),t=(v[234]+v[454])/2,n=(y[10]+y[152])/2+.12*(y[152]-y[10]);r.base.forEach((i,a)=>{let o=v[i]-t,s=y[i]-n,c=Math.hypot(o,s)||1;o/=c,s/=c;for(let t=1;t<=3;t++){let n=468+a*3+(t-1),c=t/3*r.parts[a]*e;v[n]=v[i]+o*c,y[n]=y[i]+s*c,b[n]=b[i]+c*.5}})}for(let[e,[t,n]]of d.map((e,t)=>[l+t,e]))v[e]=(v[t]+v[n])/2,y[e]=(y[t]+y[n])/2,b[e]=(b[t]+b[n])/2;x.fill(0);let t=new Float32Array(h),i=(e,t,n)=>{let r=v[t]-v[e],i=y[t]-y[e],a=b[t]-b[e],o=v[n]-v[e],s=y[n]-y[e],c=b[n]-b[e],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=Math.abs(d/(Math.hypot(l,u,d)||1));return Math.min(1,Math.max(0,(f-.22)/.48))};for(let e=0;e<_;e++){let n=a[e*3],r=a[e*3+1],o=a[e*3+2],s=u.get(n<r?`${n}_${r}`:`${r}_${n}`),c=u.get(r<o?`${r}_${o}`:`${o}_${r}`),l=u.get(o<n?`${o}_${n}`:`${n}_${o}`),d=i(n,r,o);for(let e of[n,r,o,s,c,l])x[e]+=d,t[e]++}for(let e=0;e<h;e++)x[e]=t[e]?x[e]/t[e]:0;for(let{geo:e,ids:t}of w){let r=e.getAttribute(`position`),i=e.getAttribute(`aV`);t.forEach((e,t)=>{r.setXYZ(t,(v[e]-.5)*n,(.5-y[e])*n,1),i.setX(t,x[e])}),r.needsUpdate=!0,i.needsUpdate=!0}ee=!0}function k(){if(!r)return;let e=(v[234]+v[454])/2,t=Math.max(Math.abs(v[46]-e),Math.abs(v[276]-e)),n=o.findIndex((e,t)=>a[t*3]>=468||a[t*3+1]>=468||a[t*3+2]>=468);if(!(n<0))for(let r=n;r<_;r++){let n=(v[a[r*3]]+v[a[r*3+1]]+v[a[r*3+2]])/3;E[r]=Math.abs(n-e)>t*1.02?xs.temples:xs.forehead}}return{groupe:C,installer(e){O(e),k();let t=[],n=[];for(let e=0;e<_;e++)t.push(a[e*3],a[e*3+1],a[e*3+2]),n.push(E[e]);T(`s`,t,e=>n[Math.floor(e/3)],Ts,Ds,3),T(`l`,p,e=>E[m[e>>1]],ws,Ds,4);let r=new Float32Array(l);for(let e=_-1;e>=0;e--)for(let t=0;t<3;t++){let n=a[e*3+t];n<l&&(r[n]=E[e])}T(`p`,D,e=>r[D[e]],Es,Os,5),O(e)},maj:O,allumer(e){S.uZone.value=e&&xs[e]?xs[e]:-1},zoneAu(e,t){if(!ee)return null;for(let n=0;n<_;n++){let r=a[n*3],i=a[n*3+1],o=a[n*3+2],s=(e-v[i])*(y[r]-y[i])-(v[r]-v[i])*(t-y[i]),c=(e-v[o])*(y[i]-y[o])-(v[i]-v[o])*(t-y[o]),l=(e-v[r])*(y[o]-y[r])-(v[o]-v[r])*(t-y[r]);if(!((s<0||c<0||l<0)&&(s>0||c>0||l>0))&&x[r]+x[i]+x[o]>.15)return Ss[E[n]]??null}return null},centre(e){let t=xs[e];if(!t||!ee)return null;let r=0,i=0,o=0;for(let e=0;e<_;e++)if(E[e]===t)for(let t=0;t<3;t++){let n=a[e*3+t];r+=v[n],i+=y[n],o++}return o?new z((r/o-.5)*n,(.5-i/o)*n,1):null},montrer:(()=>{let e=0,t=0,n=0,r=()=>{S.uT.value=(performance.now()-n)/1e3,C.visible&&(t=requestAnimationFrame(r))};return(i,a=!1)=>{cancelAnimationFrame(e);let o=S.uA.value,s=performance.now();i>0&&!C.visible&&(C.visible=!0,n=performance.now(),cancelAnimationFrame(t),a||(t=requestAnimationFrame(r)));let c=()=>{let n=a?1:Math.min(1,(performance.now()-s)/700);S.uA.value=o+(i-o)*n*n*(3-2*n),n<1?e=requestAnimationFrame(c):i===0&&(C.visible=!1,cancelAnimationFrame(t))};c()}})()}}var As=[`harmonie`,`cheveux`,`peau`,`grain`,`barbe`,`regard`,`lunettes`,`couleurs`,`soins`],js=[`harmonie`,`couleurs`],Ms=e=>typeof e==`string`&&e.trim().length>0,Ns=e=>!!e&&Ms(e.nom)&&Ms(e.pourquoi);function Ps(e){let t=[];(!Array.isArray(e.vu)||e.vu.length<2||e.vu.length>4||!e.vu.every(e=>Ms(e.texte)))&&t.push(`vu`),(!Array.isArray(e.sens)||e.sens.length<1||e.sens.length>3||!e.sens.every(Ms))&&t.push(`sens`),Ms(e.objectif)||t.push(`objectif`);let n=e.conseils;return n&&Ns(n.premier)&&Ns(n.sur)&&Ns(n.audacieux)&&Ms(n.eviter)||t.push(`conseils`),(!Array.isArray(e.routine)||e.routine.length<3||e.routine.length>4||!e.routine.every(e=>Ms(e.geste)))&&t.push(`routine`),(!Array.isArray(e.produits)||e.produits.length<1&&!js.includes(e.id)||!e.produits.every(e=>Ms(e.type)))&&t.push(`produits`),t}function Fs(e,t){return As.flatMap(n=>{if(n===`barbe`&&e.barbe!==!0)return[];let r=t.find(e=>e.id===n);return r&&Ps(r).length===0?[r]:[]})}var Is={nettoyant:[{marque:`La Roche-Posay`,produit:`Toleriane Purifying Foaming Cleanser`,critere:`nettoyant visage sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337875545822/toleriane-purifying-foaming-cleanser-la-roche-posay`,coreenne:!1},{marque:`CeraVe`,produit:`Hydrating cream-to-foam cleanser`,critere:`nettoyant visage sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337875743563/hydrating-cream-to-foam-cleanser-cerave`,coreenne:!1},{marque:`COSRX`,produit:`Low PH good morning gel cleanser`,critere:`nettoyant visage sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/8809416470511/low-ph-good-morning-gel-cleanser-cosrx`,coreenne:!0}],ceramides:[{marque:`CeraVe`,produit:`Moisturising Lotion / Loción Hidratante`,critere:`contient des céramides (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337875597210/moisturising-lotion-locion-hidratante-cerave`,coreenne:!1},{marque:`Cetaphil`,produit:`Pro Moisturizing Lotion`,critere:`contient des céramides (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3499320008174/pro-moisturizing-lotion-cetaphil`,coreenne:!1},{marque:`Aveeno`,produit:`eczema care moisturizing cream`,critere:`contient des céramides (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0062600060402/eczema-care-moisturizing-cream-aveeno`,coreenne:!1}],spf50:[{marque:`A-Derma`,produit:`Protect Crème SPF50+`,critere:`indice 50 annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3282770202120/protect-creme-spf50-a-derma`,coreenne:!1},{marque:`La Roche-Posay`,produit:`Anthelios Ka SPF50+`,critere:`indice 50 annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337872413391/anthelios-ka-spf50-la-roche-posay`,coreenne:!1},{marque:`SKIN1004`,produit:`Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF 50+`,critere:`indice 50 annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/8809913830450/madagascar-centella-hyalu-cica-water-fit-sun-serum-spf-50-skin1004`,coreenne:!0}],"baume-spf":[{marque:`Doctissimo`,produit:`Sunny smile Soin des lèvres SPF 30 Haute protection`,critere:`baume à lèvres SPF avec filtre minéral (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3040690666213/sunny-smile-soin-des-levres-spf-30-haute-protection-doctissimo`,coreenne:!1},{marque:`HEMA`,produit:`Baume à Lèvres SPF 30`,critere:`baume à lèvres SPF avec filtre minéral (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/8718537597598/baume-a-levres-spf-30-hema`,coreenne:!1}],"baume-nuit":[{marque:`Vaseline`,produit:`lip therapy`,critere:`à base de vaseline (petrolatum), sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/50064861/vaseline-lip-therapy-unilever`,coreenne:!1},{marque:`Aquaphor`,produit:`Healing Balm Stick`,critere:`à base de vaseline (petrolatum), sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0056594021464/aquaphor-healing-balm-stick`,coreenne:!1},{marque:`Eucerin`,produit:`Original Healing Rice Creme`,critere:`à base de vaseline (petrolatum), sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0072140000219/eucerin-original-healing-rice-creme`,coreenne:!1}],huile:[{marque:`Melvita`,produit:`Huile Végétale Ricin Bio - 50 ML - Melvita`,critere:`huile végétale pure ou squalane, sans parfum`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3284410026141/huile-vegetale-ricin-bio-50-ml-melvita`,coreenne:!1},{marque:`Florame`,produit:`Huile végétale vierge bio Rosier muscat`,critere:`huile végétale pure ou squalane, sans parfum`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3516170021655/huile-vegetale-vierge-bio-rosier-muscat-florame`,coreenne:!1},{marque:`Bio Organique`,produit:`Huile de jojoba`,critere:`huile végétale pure ou squalane, sans parfum`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3701068300015/huile-de-jojoba-bioorganique`,coreenne:!1}],"bb-creme":[{marque:`L'Oréal`,produit:`Nude Magique BB Cream`,critere:`BB crème (plusieurs teintes)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600522082651/nude-magique-bb-cream-l-oreal`,coreenne:!1},{marque:`Mixa`,produit:`BB Crème Solaire Teinté SPF 50+`,critere:`BB crème (plusieurs teintes)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600550362534/bb-creme-solaire-teinte-spf-50-mixa`,coreenne:!1},{marque:`Nuxe`,produit:`Bb crème`,critere:`BB crème (plusieurs teintes)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3264680005978/bb-creme-nuxe`,coreenne:!1}],correcteur:[{marque:`L'Oréal`,produit:`Infallible Full Wear Concealer 320 Porcelain`,critere:`correcteur anti-cernes`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0071249382394/infallible-full-wear-concealer-320-porcelain-l-oreal`,coreenne:!1},{marque:`NYX`,produit:`HD Photogenic Undereye Concealer Wand`,critere:`correcteur anti-cernes`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0800897123277/hd-photogenic-undereye-concealer-wand-nyx`,coreenne:!1},{marque:`Maybelline New York`,produit:`Fit Me 05 Ivory Concealer`,critere:`correcteur anti-cernes`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/30155831/maybelline-new-york-fit-me-05-ivory-concealer`,coreenne:!1}],"blush-creme":[{marque:`L'Oréal`,produit:`Lumi Liquid Blush True Rose 10mL`,critere:`blush crème ou stick`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/9344329261102/l-oreal-paris-lumi-liquid-blush-true-rose-10ml`,coreenne:!1},{marque:`Sephora`,produit:`Blush crème multi-usages`,critere:`blush crème ou stick`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3378872193524/blush-creme-multi-usages-sephora`,coreenne:!1},{marque:`MAKEUP BY MARIO`,produit:`Soft Pop Blush Stick`,critere:`blush crème ou stick`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0810050386296/soft-pop-blush-stick-makeup-by-mario`,coreenne:!1}],enlumineur:[{marque:`Physicians Formula`,produit:`Butter Highlighter Pearl`,critere:`enlumineur`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0044386120174/physicians-formula-butter-highlighter-pearl`,coreenne:!1},{marque:`REFINE Beauty`,produit:`Oh My Glow Blush+Highlighter - 02 Hotmama`,critere:`enlumineur`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0762497770704/refine-oh-my-glow-blush-highlighter-02-hotmama-refine-beauty`,coreenne:!1},{marque:`L'Oréal`,produit:`Highlighter Wult Coco Fever 01`,critere:`enlumineur`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600523864058/l-oreal-highlighter-wult-coco-fever-01-l-oreal-norge-as`,coreenne:!1}],"gel-sourcils":[{marque:`Cien`,produit:`Brow perfect eyebrow gel`,critere:`gel sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4056489017332/brow-perfect-eyebrow-gel-cien`,coreenne:!1},{marque:`Trend It Up`,produit:`Lash & BROW FIXING GEL Ituptrend`,critere:`gel sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4066447359541/lash-brow-fixing-gel-ituptrend-trend-t-up`,coreenne:!1},{marque:`Maybelline New York`,produit:`Brow Tattoo Gel Medium Brown 002`,critere:`gel sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600531417758/maybelline-brow-tattoo-gel-medium-brown-002-l-oreal-norge-as`,coreenne:!1}],"crayon-sourcils":[{marque:`Bourjois`,produit:`Crayon Sourcil Précision Châtain 03`,critere:`crayon sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3052503810393/crayon-sourcil-precision-chatain-03-bourjois`,coreenne:!1},{marque:`Maybelline New York`,produit:`Brow Ultra Slim Eyebrow Pencil - Soft Brown each`,critere:`crayon sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0041554572308/maybelline-brow-ultra-slim-eyebrow-pencil-soft-brown-each-l-oreal`,coreenne:!1},{marque:`Clarins`,produit:`Crayon sourcils`,critere:`crayon sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3380814213511/crayon-sourcils-clarins`,coreenne:!1}],"fard-noisette":[{marque:`Bourjois`,produit:`ombre à paupières`,critere:`fard à paupières`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3052503960203/ombre-a-paupieres-bourjois`,coreenne:!1},{marque:`Maybelline New York`,produit:`Countdown eyeshadow palette`,critere:`fard à paupières`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600531512088/countdown-eyeshadow-palette-maybelline-new-york`,coreenne:!1},{marque:`Lavera`,produit:`Beautiful Mineral Eyeshadow - Matt'n Ginger 29`,critere:`fard à paupières`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4021457626250/beautiful-mineral-eyeshadow-matt-n-ginger-29-lavera`,coreenne:!1}],"liner-feutre":[{marque:`e.l.f.`,produit:`eyeliner pen (coffee)`,critere:`eye-liner feutre`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/01678832/eyeliner-pen-coffee-e-l-f`,coreenne:!1},{marque:`Essence`,produit:`01 Deep Black Waterproof Eyeliner Pen`,critere:`eye-liner feutre`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4250587772173/essence-01-deep-black-waterproof-eyeliner-pen`,coreenne:!1},{marque:`Pink 21`,produit:`Marker Eyeliner`,critere:`eye-liner feutre`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/6952938456685/marker-eyeliner-pink-21`,coreenne:!1}],mascara:[{marque:`Kiko`,produit:`longeyes+ Active Mascara`,critere:`mascara`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/09597761/longeyes-active-mascara-kiko`,coreenne:!1},{marque:`Bourjois`,produit:`Mascara maxi volume instantané ultra black`,critere:`mascara`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3052503706283/mascara-maxi-volume-instantane-ultra-black-bourjois`,coreenne:!1},{marque:`L'Oréal`,produit:`UNLIMITED mascara Waterploof`,critere:`mascara`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600523670079/unlimited-mascara-waterploof-l-oreal`,coreenne:!1}],"rouge-levres":[{marque:`Clinique`,produit:`Dramatically Different Lipstick Shaping Lip Colour, 44 Raspberry Glace`,critere:`rouge à lèvres`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0020714922689/clinique-dramatically-different-lipstick-shaping-lip-colour-44-raspberry-glace`,coreenne:!1},{marque:`Maybelline New York`,produit:`SuperStay Matte Ink 65 Seductress Lipstick`,critere:`rouge à lèvres`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600531469498/maybelline-new-york-superstay-matte-ink-65-seductress-lipstick-l-oreal-norge-as`,coreenne:!1},{marque:`Rimmel`,produit:`The Only 1 Rouge à lèvres 120`,critere:`rouge à lèvres`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3614222677789/the-only-1-rouge-a-levres-120-rimmel`,coreenne:!1}],demaquillant:[{marque:`Bioderma`,produit:`Créaline TS H2O Solution micellaire`,critere:`eau micellaire sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3401573670053/crealine-ts-h2o-solution-micellaire-bioderma`,coreenne:!1},{marque:`L'Oréal`,produit:`Solution Micellaire`,critere:`eau micellaire sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600522365884/solution-micellaire-l-oreal`,coreenne:!1},{marque:`Uriage`,produit:`Eau Micellaire Thermale Peaux Intolérantes`,critere:`eau micellaire sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3661434004582/uriage-eau-micellaire-thermale-peaux-intolerantes`,coreenne:!1}],shampoing:[{marque:`L'Oréal`,produit:`Ultra Doux Shampooing à l'extrait de Pamplemousse et de thé vert`,critere:`shampoing doux annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3215666800070/ultra-doux-shampooing-a-l-extrait-de-pamplemousse-et-de-the-vert-l-oreal`,coreenne:!1},{marque:`Ducray`,produit:`shampooing dermo-protecteur extra-doux`,critere:`shampoing doux annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3282770148282/shampooing-dermo-protecteur-extra-doux-ducray`,coreenne:!1},{marque:`Garnier`,produit:`Ultra doux shampoing hydratant`,critere:`shampoing doux annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600542074704/ultra-doux-shampoing-hydratant-l-oreal`,coreenne:!1}],"apres-shampoing":[{marque:`Maui Moisture`,produit:`Curl quench + coconut oil conditioner`,critere:`après-shampoing`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0022796170026/curl-quench-coconut-oil-conditioner-maui-moisture`,coreenne:!1},{marque:`OGX`,produit:`Coconut milk conditioner`,critere:`après-shampoing`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0022796970060/coconut-milk-conditioner-ogx`,coreenne:!1},{marque:`Unilever`,produit:`Eau démêlante Légèreté Brillance`,critere:`après-shampoing`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3014230501524/eau-demelante-legerete-brillance-unilever`,coreenne:!1}],"creme-coiffante":[{marque:`L'Oréal`,produit:`Stylista nutri curls (crème sculpteuse de boucles)`,critere:`crème ou gel coiffant`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600523715725/stylista-nutri-curls-creme-sculpteuse-de-boucles-l-oreal`,coreenne:!1},{marque:`Mielle`,produit:`Kalahari Melon & Aloe Vera Multi-Tasking Leave-In Conditioner`,critere:`crème ou gel coiffant`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0030772245699/kalahari-melon-aloe-vera-multi-tasking-leave-in-conditioner-mielle`,coreenne:!1},{marque:`SheaMoisture`,produit:`Coconut & Hibiscus Curl Enhancing Smoothie`,critere:`crème ou gel coiffant`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0764302290223/coconut-hibiscus-curl-enhancing-smoothie-sheamoisture`,coreenne:!1}],"peigne-dents-larges":[{marque:`Tangle Teezer`,produit:`Wide Tooth Comb`,critere:`Peigne double face conçu avec la communauté des cheveux bouclés pour démêler les cheveux 3C à 4C.`,source:`Tangle Teezer (site de la marque)`,url:`https://tangleteezer.com/products/wide-tooth-comb`,coreenne:!1},{marque:`Pattern Beauty`,produit:`Wide Tooth Comb`,critere:`Peigne à dents larges conseillé pour les cheveux crépus et très bouclés.`,source:`Bangstyle`,url:`https://www.bangstyle.com/posts/best-brushes-combs-hair-type-5826`,coreenne:!1},{marque:`Mason Pearson`,produit:`Rake Comb`,critere:`Dents très espacées à bouts arrondis, pour cheveux moyens à épais.`,source:`NBC Select`,url:`https://www.nbcnews.com/select/shopping/best-hair-brushes-combs-rcna122377`,coreenne:!1}],"brosse-boucles":[{marque:`Denman`,produit:`D3 Original Styling Brush`,critere:`Brosse de référence des salons afro pour définir les boucles.`,source:`Lookfantastic`,url:`https://lookfantastic.com/blog/advice/best-brushes-and-combs-for-curly-hair`,coreenne:!1},{marque:`Denman`,produit:`Curly Hair Brush D4`,critere:`Conseillée par une coiffeuse pour coiffer et définir des cheveux ondulés ou bouclés fins.`,source:`AOL (guide avec des experts)`,url:`https://www.aol.com/best-brushes-combs-hair-types-203914175.html`,coreenne:!1}],"eponge-twists":[{marque:`Conair`,produit:`Curl Collective Curl Sponge`,critere:`Éponge pour cheveux crépus naturels courts.`,source:`Walmart (fiche produit)`,url:`https://www.walmart.com/ip/1592943160`,coreenne:!1},{marque:`BEWAVE`,produit:`Magic Barber Twist Sponge`,critere:`Éponge à twists citée dans un tutoriel boucles et waves pour hommes.`,source:`Birchbox`,url:`https://www.birchbox.com/guide/article/mens-natural-hair-curls-and-waves-tutorial`,coreenne:!1}],"brosse-sanglier-souple":[{marque:`Diane`,produit:`Brosse 100 % poils de sanglier`,critere:`Souvent recommandée pour les waves ; avoir une brosse souple et une dure.`,source:`BlackDoctor.org`,url:`https://blackdoctor.org/how-to-get-360-waves`,coreenne:!1},{marque:`Crown Quality Products`,produit:`360 Sport Wave Caesar Boar Bristle Brush`,critere:`Brosse moyenne en poils de sanglier pour waves, cheveux moins crépus.`,source:`Crown Quality Products (site de la marque)`,url:`https://crownqualityproducts.squarespace.com/cqp-blog/tips-to-get-amazing-360-waves`,coreenne:!1}],"brosse-sanglier-dure":[{marque:`Diane`,produit:`8159 (poils durs)`,critere:`Brosse dure listée pour les cheveux épais dans un guide des waves.`,source:`CUNY City Tech (guide « How to get waves »)`,url:`https://openlab.citytech.cuny.edu/fanalixjoseph1111/files/2017/12/How-To-Get-Waves-PDF.pdf`,coreenne:!1},{marque:`Torino Pro`,produit:`Hard Bristle Brush`,critere:`Autre brosse dure du même guide.`,source:`CUNY City Tech (guide « How to get waves »)`,url:`https://openlab.citytech.cuny.edu/fanalixjoseph1111/files/2017/12/How-To-Get-Waves-PDF.pdf`,coreenne:!1}],durag:[{marque:`The Dons`,produit:`Well-Crafted Silk Durag`,critere:`Durag en soie cité pour garder waves et boucles, plus stable qu'un bonnet la nuit.`,source:`Blavity`,url:`https://blavity.com/best-bonnet-alternatives`,coreenne:!1}],"bonnet-satin":[{marque:`Kitsch`,produit:`Satin Sleep Cap`,critere:`Bonnet satin adapté aux tresses et aux nattes collées.`,source:`Who What Wear UK`,url:`https://www.whowhatwear.com/uk/silk-hair-wraps`,coreenne:!1},{marque:`Cantu`,produit:`Satin Bonnet`,critere:`Bonnet satin polyvalent.`,source:`Who What Wear UK`,url:`https://www.whowhatwear.com/uk/silk-hair-wraps`,coreenne:!1}],"taie-satin":[{marque:`Slip`,produit:`Taie d'oreiller en soie`,critere:`Meilleure douceur mesurée lors d'un test en laboratoire textile (mais froisse et fragile).`,source:`Good Housekeeping, repris par AOL`,url:`https://www.aol.com/silk-satin-hair-bonnets-sleeping-204800125.html`,coreenne:!1},{marque:`Blissy`,produit:`Silk Pillowcase`,critere:`Taie en soie citée comme alternative au bonnet.`,source:`Blavity`,url:`https://blavity.com/best-bonnet-alternatives`,coreenne:!1}],"serviette-microfibre":[{marque:`Kitsch`,produit:`Microfiber Hair Towel`,critere:`Serviette microfibre appréciée de la communauté des cheveux bouclés.`,source:`NaturallyCurly`,url:`https://www.naturallycurly.com/?p=679638`,coreenne:!1},{marque:`DevaCurl`,produit:`Serviette microfibre`,critere:`Conçue pour les cheveux texturés : absorbe sans frisottis.`,source:`Essence`,url:`https://www.essence.com/hair/microfiber-hair-towels/`,coreenne:!1}],diffuseur:[{marque:`DevaCurl`,produit:`Diffuseur (DevaFuser)`,critere:`Diffuseur cité pour sécher les boucles jusqu'aux racines.`,source:`The Mestiza Muse`,url:`https://themestizamuse.com/how-to-dry-curly-hair/`,coreenne:!1}],"brosse-plate":[{marque:`Denman`,produit:`Power Paddle`,critere:`Brosse plate classée meilleure pour les cheveux bouclés.`,source:`Who What Wear`,url:`https://www.whowhatwear.com/best-paddle-brushes`,coreenne:!1},{marque:`Aveda`,produit:`Wooden Paddle Brush`,critere:`Brosse plate classée meilleure pour les cheveux épais.`,source:`Who What Wear`,url:`https://www.whowhatwear.com/best-paddle-brushes/slide9`,coreenne:!1}],"brosse-barbe":[{marque:`Beardbrand`,produit:`Boar's Hair Beard Brush`,critere:`Brosse en poils de sanglier, à utiliser dès un mois de pousse.`,source:`Beardbrand (site de la marque)`,url:`https://www.beardbrand.com/blogs/urbanbeardsman/5-beard-tools-you-need`,coreenne:!1},{marque:`Cremo`,produit:`Boar's Hair Beard Brush`,critere:`Poils naturels, moins agressifs pour la barbe que les synthétiques.`,source:`Cremo (site de la marque)`,url:`https://cremocompany.com/blogs/blog/beard-brush-vs-beard-comb`,coreenne:!1}],"peigne-barbe":[{marque:`Beard Sorcery`,produit:`Sandalwood Beard Comb`,critere:`Peigne en bois de santal pour démêler et mettre en forme.`,source:`Beard Sorcery (site de la marque)`,url:`https://beardsorcery.com/book-of-beardcraft/beard-brush-vs-beard-comb-which-is-better`,coreenne:!1}],"tondeuse-sabots":[{marque:`Philips`,produit:`Norelco Multigroom 9000`,critere:`Meilleure tondeuse d'un banc d'essai de 17 modèles ; 12 sabots.`,source:`TechGearLab`,url:`https://www.techgearlab.com/topics/health-fitness/best-beard-trimmer`,coreenne:!1},{marque:`Wahl`,produit:`Aqua Blade`,critere:`Meilleure tondeuse à barbe au classement 2026 d'Expert Reviews.`,source:`Expert Reviews`,url:`https://www.expertreviews.co.uk/health-and-grooming/1406396/best-beard-trimmers-look-sharp-from-just-33`,coreenne:!1},{marque:`Remington`,produit:`Barba`,critere:`Meilleur petit budget au même classement.`,source:`Expert Reviews`,url:`https://www.expertreviews.co.uk/health-and-grooming/1406396/best-beard-trimmers-look-sharp-from-just-33`,coreenne:!1}]},Ls=[{type:`nettoyant`,marque:`La Roche-Posay`,produit:`Toleriane Gel Moussant Nettoyant`,format:`400 ml`,prix:13.13,vendeur:`idealo (meilleure offre)`,url:`https://www.idealo.fr/prix/202994149/la-roche-posay-toleriane-double-cleanser-400ml.html`,remarque:`à partir de`,releve:`2026-11-28`},{type:`ceramides`,marque:`CeraVe`,produit:`Lotion hydratante`,format:`236 ml`,prix:12.48,vendeur:`idealo (meilleure offre)`,url:`https://www.idealo.fr/prix/6313629/cerave-moisturising-lotion-236-ml.html`,remarque:`à partir de`,releve:`2026-11-28`},{type:`spf50`,marque:`A-Derma`,produit:`Protect Crème SPF50+`,format:`40 ml`,prix:13.59,vendeur:`Redcare Pharmacie`,url:`https://www.redcare-pharmacie.fr/beaute/F00010293/a-derma-protect-creme-spf-50.htm`,remarque:``,releve:`2026-11-28`},{type:`baume-nuit`,marque:`Vaseline`,produit:`Lip Therapy Original`,format:`20 g`,prix:2.18,vendeur:`idealo (meilleure offre)`,url:`https://www.idealo.fr/prix/206138455/vaseline-lip-therapy-original.html`,remarque:`à partir de`,releve:`2026-11-28`},{type:`huile`,marque:`Melvita`,produit:`Huile de ricin bio`,format:`50 ml`,prix:8.69,vendeur:`Pharmacie Citypharma`,url:`https://pharmacie-citypharma.fr/fr/melvita-huile-de-ricin-bio-50-ml`,remarque:``,releve:`2026-11-28`},{type:`correcteur`,marque:`Maybelline New York`,produit:`Fit Me Correcteur 05 Ivory`,format:`6,8 ml`,prix:6.75,vendeur:`Primor`,url:`https://fr.primor.eu/fr_fr/maybelline-new-york-fit-me-correcteur-109745.html`,remarque:``,releve:`2026-11-28`},{type:`blush-creme`,marque:`Sephora`,produit:`Blush crème multi-usage`,format:`3,5 g`,prix:11.19,vendeur:`Sephora`,url:`https://www.sephora.fr/marques/de-a-a-z/sephora-collection-sepho/?scgid=C356`,remarque:`prix réduit (13,99 € avant)`,releve:`2026-11-28`},{type:`enlumineur`,marque:`Physicians Formula`,produit:`Murumuru Butter Highlighter Pearl`,format:`5 g`,prix:12.95,vendeur:`Maquibeauty`,url:`https://www.maquibeauty.fr/physicians-formula-illuminateur-murumuru-butter-highlighter-pearl-p-56151.html`,remarque:``,releve:`2026-11-28`},{type:`gel-sourcils`,marque:`Maybelline New York`,produit:`Brow Tattoo Gel`,format:`4,6 g`,prix:8.48,vendeur:`idealo (meilleure offre)`,url:`https://www.idealo.fr/prix/5903701/maybelline-eye-brow-tattoo-gel-5g.html`,remarque:`à partir de`,releve:`2026-11-28`},{type:`crayon-sourcils`,marque:`Bourjois`,produit:`Crayon Sourcils Brow Reveal Précision`,format:``,prix:9.45,vendeur:`Bourjois (site de la marque)`,url:`https://bourjois.fr/collections/crayons-sourcils-longue-tenue`,remarque:`prix réduit (13,50 € avant)`,releve:`2026-11-28`},{type:`liner-feutre`,marque:`Essence`,produit:`Eyeliner Pen waterproof`,format:`1 ml`,prix:3.1,vendeur:`Notino`,url:`https://www.notino.fr/essence/eyeliner-pen-eye-liner-waterproof-tres-precis-pour-un-effet-longue-tenue/`,remarque:``,releve:`2026-11-28`},{type:`mascara`,marque:`Bourjois`,produit:`Mascaras volume (gamme)`,format:``,prix:9.45,vendeur:`Bourjois (site de la marque)`,url:`https://bourjois.fr/collections/mascaras-volume`,remarque:`prix réduit (13,50 € avant)`,releve:`2026-11-28`},{type:`rouge-levres`,marque:`Rimmel`,produit:`The Only 1 rouge à lèvres`,format:``,prix:7.99,vendeur:`Éclat Cosmetics`,url:`https://eclatcosmetics.fr/rouge-a-levres/801-810-one-of-a-kind-rouge-a-levres-the-only-1-rimmel-london.html`,remarque:``,releve:`2026-11-28`},{type:`demaquillant`,marque:`Bioderma`,produit:`Créaline H2O solution micellaire`,format:`250 ml`,prix:8.79,vendeur:`Pharmacie Citypharma`,url:`https://pharmacie-citypharma.fr/fr/bioderma-crealine-h2o-solution-micellaire-250-ml`,remarque:``,releve:`2026-11-28`},{type:`shampoing`,marque:`Ducray`,produit:`Extra-Doux shampooing dermo-protecteur`,format:`400 ml`,prix:7.27,vendeur:`Parapharmacie Lafayette`,url:`https://www.parapharmacielafayette.com/fr/m/ducray/g/extra-doux.html`,remarque:``,releve:`2026-11-28`},{type:`apres-shampoing`,marque:`OGX`,produit:`Après-shampooing nourrissant lait de coco`,format:`385 ml`,prix:11.65,vendeur:`Monoprix`,url:`https://courses.monoprix.fr/products/ogx-apr%C3%A8s-shampooing-nourrissant-au-lait-de-coco-385ml/MPX_2687524`,remarque:``,releve:`2026-11-28`},{type:`creme-coiffante`,marque:`Mielle`,produit:`Kalahari Melon & Aloe Vera leave-in`,format:`198 ml`,prix:15.9,vendeur:`Diouda`,url:`https://www.diouda.fr/products/mielle-kalahari-melon-aloe-vera-deep-hydration-multi-tasking-leave-in-conditioner`,remarque:``,releve:`2026-11-28`},{type:`brosse-boucles`,marque:`Denman`,produit:`D3 Original Styler`,format:``,prix:10.04,vendeur:`idealo (meilleure offre)`,url:`https://www.idealo.fr/prix/2503349/denman-d3.html`,remarque:`à partir de`,releve:`2026-11-28`},{type:`brosse-sanglier-souple`,marque:`Diane`,produit:`Brosse 100 % poils de sanglier douce`,format:``,prix:35.18,vendeur:`LyonBeauté`,url:`https://lyonbeaute.fr/products/diane-brosse-poils-sanglier-douce`,remarque:``,releve:`2026-11-28`},{type:`bonnet-satin`,marque:`Cantu`,produit:`Bonnet en satin`,format:``,prix:4.99,vendeur:`La Boutique Malik`,url:`https://laboutiquemalik.com/products/cantu-bonnet-en-satin`,remarque:`prix réduit (10,90 € avant)`,releve:`2026-11-28`},{type:`serviette-microfibre`,marque:`Kitsch`,produit:`Serviette cheveux microfibre`,format:``,prix:23,vendeur:`So Natural Beauty`,url:`https://sonaturalbeauty.com/fr/kitsch/100107-serviette-cheveux-en-microfibre-kitsch.html`,remarque:``,releve:`2026-11-28`},{type:`brosse-plate`,marque:`Denman`,produit:`D38 Power Paddle`,format:``,prix:20.9,vendeur:`Colorful Black`,url:`https://www.colorfulblack.com/products/denman-d38-original-styler`,remarque:`prix promotionnel`,releve:`2026-11-28`},{type:`tondeuse-sabots`,marque:`Philips`,produit:`All-in-One Trimmer Series 9000 (Multigroom 9000 en Europe)`,format:``,prix:99.99,vendeur:`Galaxus`,url:`https://www.galaxus.fr/fr/s6/product/philips-all-in-one-trimmer-series-9000-tondeuse-barbe-cheveux-36358437`,remarque:``,releve:`2026-11-28`}],Rs=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),zs=e=>/^https?:\/\//i.test(e)?e:`#`,Bs=e=>e.toFixed(2).replace(`.`,`,`)+` €`,Vs=e=>{let[t,n,r]=e.split(`-`);return`${+r}/${n}/${t}`};function Hs(e){let t=new Set,n=[];for(let r of e)for(let e of r.produits){let i=(e.cle||e.type).toLowerCase();if(t.has(i))continue;t.add(i);let a=e.cle?Ls.find(t=>t.type===e.cle):void 0,o=a?{marque:a.marque,produit:a.produit,url:a.url}:e.cle?(Is[e.cle]??[])[0]:void 0;a&&n.push({chapitre:r.titre,type:e.type,pourquoi:e.pourquoi,exemple:o,prix:a})}return n}function Us(e){let t=Hs(e);if(!t.length)return``;let n=[...new Set(t.map(e=>e.chapitre))],r=(e,n)=>`<article class="cp-carte" data-i="${n}" data-chapitre="${Rs(e.chapitre)}" aria-roledescription="carte" aria-label="${Rs(e.type)}, ${n+1} sur ${t.length}">
      <small class="cp-chap">${Rs(e.chapitre)}</small><b class="cp-type">${Rs(e.type)}</b>
      ${e.pourquoi?`<p class="cp-pourquoi">${Rs(e.pourquoi)}</p>`:``}
      ${e.exemple?`<p class="cp-ex"><span>Exemple</span> ${Rs(e.exemple.marque)} — ${Rs(e.exemple.produit)}${e.prix?.format?` (${Rs(e.prix.format)})`:``}</p>`:``}
      ${e.prix?`<p class="cp-prix"><b>${e.prix.remarque.startsWith(`à partir`)?`dès `:``}${Bs(e.prix.prix)}</b> <span>${/idealo/i.test(e.prix.vendeur)?`meilleure offre vue sur idealo`:`chez ${Rs(e.prix.vendeur)}`}, relevé le ${Vs(e.prix.releve)}</span></p>
        <a class="cp-acheter" href="${Rs(zs(e.prix.url))}" target="_blank" rel="noopener">${/idealo/i.test(e.prix.vendeur)?`Comparer les prix sur idealo`:`Voir chez ${Rs(e.prix.vendeur.replace(/ \(.*\)$/,``))}`}</a>`:`<p class="cp-sansprix">Prix pas encore relevé.</p>`}
    </article>`,i=n.map(e=>`<li><b>${Rs(e)}</b><span>${t.filter(t=>t.chapitre===e).length}</span></li>`).join(``);return`<div class="cp-resume"><p class="gd-dit">${t.length} produit${t.length>1?`s`:``} pour toi, avec le prix relevé.</p>
    <button type="button" class="cp-ouvrir">Voir mes produits</button><ul class="cp-liste">${i}</ul></div>
  <template class="cp-modele"><div class="cp-plein" role="dialog" aria-modal="true" aria-label="Tes produits">
    <div class="cp" data-cp>
      <div class="cp-haut"><b>Tes produits</b><button type="button" class="cp-fermer" aria-label="Fermer">✕</button></div>
      <div class="cp-chips" role="group" aria-label="Catégories">${n.map((e,t)=>`<button type="button" class="cp-chip" data-cp-chap="${Rs(e)}" aria-pressed="${t===0}">${Rs(e)}</button>`).join(``)}</div>
      <div class="cp-scene" aria-live="polite">${t.map(r).join(``)}</div>
      <div class="cp-nav"><button type="button" class="cp-prec" aria-label="Produit précédent">‹</button><span class="cp-n">1 / ${t.length}</span><button type="button" class="cp-suiv" aria-label="Produit suivant">›</button></div>
      <p class="cp-note">Prix publics relevés sur le web, sans partenariat ; ils peuvent avoir changé. Vérifie la liste d’ingrédients avant d’acheter.</p>
    </div></div></template>`}function Ws(e,t){let n=e.querySelector(`template.cp-modele`),r=e.querySelector(`.cp-ouvrir`);if(!n||!r)return;let i=n.content.firstElementChild.cloneNode(!0);i.hidden=!0,document.body.appendChild(i);let a=()=>{i.hidden=!0,r.focus({preventScroll:!0})};r.addEventListener(`click`,e=>{e.stopPropagation(),i.hidden=!1,i.querySelector(`.cp-suiv`)?.focus({preventScroll:!0})}),i.querySelector(`.cp-fermer`).addEventListener(`click`,a),i.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),a())});for(let e of i.querySelectorAll(`[data-cp]`)){let n=Array.from(e.querySelectorAll(`.cp-carte`)),r=n.length,i=0,a=()=>{n.forEach((e,t)=>{let n=t-i,r=Math.abs(n);e.style.transform=`translateX(${n*62}%) translateZ(${-r*120}px) rotateY(${-Math.sign(n)*Math.min(r,2)*38}deg) scale(${1-Math.min(r,2)*.1})`,e.style.opacity=r>2?`0`:String(1-r*.35),e.style.zIndex=String(10-r),e.style.visibility=r>2?`hidden`:``,e.setAttribute(`aria-hidden`,String(n!==0)),e.querySelectorAll(`a`).forEach(e=>{e.tabIndex=n===0?0:-1})}),e.querySelector(`.cp-n`).textContent=`${i+1} / ${r}`;let a=n[i].dataset.chapitre;e.querySelectorAll(`.cp-chip`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.cpChap===a))),t&&n.forEach(e=>{e.style.transition=`none`})},o=e=>{i=(e+r)%r,a()};e.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(e.stopPropagation(),t.classList.contains(`cp-fermer`)||(t.classList.contains(`cp-prec`)?o(i-1):t.classList.contains(`cp-suiv`)?o(i+1):t.dataset.cpChap&&o(n.findIndex(e=>e.dataset.chapitre===t.dataset.cpChap))))});let s=null;e.addEventListener(`pointerdown`,e=>{s=e.clientX,e.stopPropagation()}),e.addEventListener(`pointerup`,e=>{if(e.stopPropagation(),s===null)return;let t=e.clientX-s;s=null,Math.abs(t)>=30&&o(i+(t<0?1:-1))}),e.addEventListener(`keydown`,e=>{e.key===`ArrowRight`&&(o(i+1),e.stopPropagation()),e.key===`ArrowLeft`&&(o(i-1),e.stopPropagation())}),a()}}var Y=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Gs(e,t){return`<div class="gs ${e}"><div class="gs-tuiles" role="group">${t.map((e,t)=>`<button type="button" class="gs-tuile${e.cls?` `+e.cls:``}" data-k="${t}" aria-pressed="${t===0}" aria-label="${Y(e.nom)}"${e.attrs??``}>${e.tuile}</button>`).join(``)}</div>
    ${t.map((e,t)=>`<div class="gs-detail" data-k="${t}"${t?` hidden`:``}>${e.detail}</div>`).join(``)}</div>`}var Ks=e=>e?Ls.find(t=>t.type===e):void 0,qs=[`coupe`,`couleur`,`lunettes`],Js=e=>/^https?:\/\//i.test(e)?e:`#`,Ys=(e,t=``)=>`<span class="ap-sym ${t}" data-sym="${Y(e)}" aria-hidden="true"></span>`,Xs=(e,t=`gd-dit`)=>`<p class="${t}">${Y(e)}</p>`,Zs=(e,t,n=``)=>`<section class="gd-fiche${n?` `+n:``}" data-titre="${Y(e)}"><h3 class="gd-fiche-t">${Y(e)}</h3>${t}</section>`,Qs=e=>`<div class="gd-pages"><div class="gd-pages-in">${e}</div></div>`,$s=()=>`<div class="gd-nav"><button class="gd-prec" type="button" aria-label="Fiche précédente">‹</button><span class="gd-pts" aria-hidden="true"></span><button class="gd-suivant" type="button">Suivant</button></div>`,ec=e=>e.split(` `)[0],tc=e=>`<nav class="gd-onglets" aria-label="Chapitres">${e.map(e=>`<button class="gd-onglet" type="button" data-onglet="${Y(e.id)}" aria-current="false" aria-label="${Y(e.titre)}">${Ys(e.picto,`petit`)}<span>${Y(ec(e.titre))}</span></button>`).join(``)}<button class="gd-onglet" type="button" data-onglet="fiche" aria-current="false" aria-label="Ma fiche">${Ys(`fiche`,`petit`)}<span>Ma fiche</span></button></nav>`,nc=e=>{let t=e.vendeur.replace(/ \(.*\)$/,``);return`<a href="${Y(Js(e.url))}" target="_blank" rel="noopener">${/idealo/i.test(t)?`comparer les prix sur ${Y(t)}`:`voir chez ${Y(t)}`}</a>`};function rc(e,t,n=!1){return`<div class="gd-produit gp${n?` gp-vedette`:``}">${Ys(`produits`,`petit`)}<div><b>${Y(e.type)}</b>${e.pourquoi?`<span class="gd-pourquoi">${Y(e.pourquoi)}</span>`:``}
    <span class="gs-prix"><b>${t.remarque.startsWith(`à partir`)?`dès `:``}${t.prix.toFixed(2).replace(`.`,`,`)} €</b> ${Y(t.marque)} · ${nc(t)} <small>· prix relevé le ${t.releve.split(`-`).reverse().slice(0,2).join(`/`)}, sans partenariat</small></span></div></div>`}var ic=e=>e.trim().split(/[\s’']/)[0],ac=[`cheveux`,`barbe`,`lunettes`];function oc(e,t){let n=[e.conseils.premier,e.conseils.sur,e.conseils.audacieux],r=t[e.id]??{},i=n.find(e=>r[e.id]===`oui`);return i?{choix:i,aime:!0}:{choix:n.find(e=>r[e.id]!==`non`)??e.conseils.premier,aime:!1}}var sc=[`cheveux`,`barbe`,`harmonie`];function cc(e,t,n){let r=e.filter(e=>sc.includes(e.id)).sort((e,t)=>sc.indexOf(e.id)-sc.indexOf(t.id));if(!r.length)return``;let i=r.map(e=>({c:e,...oc(e,t)})),a=i.find(e=>e.choix.essai)??i[0],o=a.choix.essai&&n?.(a.choix.essai,a.choix.id),s=i.map(e=>`${e.c.titre} : ${e.choix.nom}. ${e.choix.pourquoi} À éviter : ${e.c.conseils.eviter}`).join(`
`);return`<div class="gd-verre gf-coiffeur${o?` gf-avec-img`:``}">${o?`<img class="gf-img" src="${Y(o)}" alt="${Y(a.choix.nom)}" loading="lazy"/>`:``}
      <div class="gf-lignes">${i.map((e,t)=>`<div class="gf-ligne"><small>${Y(e.c.titre)}${e.aime?` · Ta coupe choisie`.replace(`coupe`,e.c.id===`barbe`?`barbe`:`coupe`):``}</small><b>${Y(e.choix.nom)}</b>${t===0?`<span>${Y(e.choix.pourquoi)}</span>`:``}</div>`).join(``)}
      <span class="gf-eviter">À éviter : ${Y(a.c.conseils.eviter)}</span></div></div>
      <button type="button" class="gd-partager" data-partage="${Y(`Ma fiche Avirso
`+s)}">Partager ma fiche</button><span class="gd-partage-etat" role="status"></span>`}function lc(e){let t=e.chapitres,n=e.demo?`Ton visagiste de poche.`:`Voilà ce que je vois.`,r=`<section class="gd-ecran" data-ecran="ouverture"><div class="gd-haut"><span class="gd-chapitre">${e.demo?`Exemple sur un visage fictif`:`Ton visagiste`}</span></div>
    <h2 class="gd-titre" tabindex="-1">${n}</h2>
    ${Qs(Zs(n,`${e.demo?`<p class="gd-dit fort gd-promesse">Vois la coupe qui te va, comprends pourquoi, repars avec ta fiche pour le coiffeur.</p>`:``}<div class="gd-verre">${e.ouverture.phrases.map(e=>Xs(e,`gd-phrase`)).join(``)}</div>`)+Zs(`Ton rendez-vous`,`<p class="gd-dit">${t.length} étapes, puis ta fiche. Glisse pour avancer.</p><ol class="gd-chaps" aria-label="Les étapes du rendez-vous">${t.map((e,t)=>`<li class="gd-chap">${Ys(e.picto,`petit`)}<span>${t+1} ${Y(e.titre)}</span></li>`).join(``)}</ol>`))}
    ${$s()}</section>`,i=t.map((n,r)=>{let i=n.conseils,a=Gs(`gs-vu`,n.vu.map((e,t)=>({tuile:`${Ys(n.picto,`petit`)}<span>${Y(e.etiquette||`Trait ${t+1}`)}</span>`,nom:e.etiquette||`Trait ${t+1}`,attrs:e.zone?` data-zone="${Y(e.zone)}"`:``,detail:Xs(e.texte)}))),o=Gs(`gs-choix`,[...[[`Mon premier choix`,`1er choix`,i.premier],[`Le choix sûr`,`Sûr`,i.sur],[`Le choix audacieux`,`Audacieux`,i.audacieux]].map(([t,r,a])=>{let o=a.essai&&qs.includes(a.essai),s=o&&e.vignette?.(a.essai,a.id),c=a.hex&&/^#[0-9A-Fa-f]{6}$/.test(a.hex)?a.hex:``;return{tuile:`${s?`<img src="${Y(s)}" alt="" loading="lazy"/>`:c?`<i class="gs-teinte" style="background:${c}"></i>`:Ys(o?`visage`:n.picto,`petit`)}<span>${r}</span>`,nom:`${t} : ${a.nom}`,attrs:o?` data-essai="${Y(a.essai)}" data-id="${Y(a.id)}" data-nom="${Y(a.nom)}"`:c?` data-teinte="${c}"`:``,cls:o?`gd-essayer`:``,detail:`<div class="gd-choix${a===i.premier?` premier`:``}"><small>${t}${o?` · touche la vignette pour la voir sur le visage`:``}</small><b>${Y(a.nom)}</b><span>${Y(a.pourquoi)}</span>
          ${ac.includes(n.id)?`<span class="gd-avis-l" role="group" aria-label="Ton avis sur ${Y(a.nom)}"><button type="button" class="gd-avis" data-avis="oui" data-chap="${Y(n.id)}" data-id="${Y(a.id)}" aria-pressed="false">J’aime</button><button type="button" class="gd-avis" data-avis="non" data-chap="${Y(n.id)}" data-id="${Y(a.id)}" aria-pressed="false">Pas pour moi</button></span>`:``}</div>`}}),{tuile:`${Ys(`eviter`,`petit`)}<span>À éviter</span>`,nom:`Ce que j’éviterais`,detail:`<p class="gd-eviter">${Y(i.eviter)}</p>`}]),s=Gs(`gs-routine`,n.routine.map((e,t)=>({tuile:`${e.picto?Ys(e.picto,`petit`):``}<span>${t+1}. ${Y(ic(e.geste))}</span>`,nom:`Geste ${t+1} : ${e.geste}`,detail:`<div class="gd-geste"><b>${Y(e.geste)}</b><small>${Y(e.detail)}</small></div>`}))),c=n.produits.flatMap(e=>{let t=Ks(e.cle);return t?[[e,t]]:[]}),l=c.length?Gs(`gs-produits`,c.map(([e,t],n)=>({tuile:`${Ys(`produits`,`petit`)}<span>${Y(e.type.split(/[ ,(]/)[0])}</span>`,nom:e.type,detail:rc(e,t,n===0)}))):``;return`<section class="gd-ecran" data-ecran="${Y(n.id)}" data-zones="${Y(n.zones.join(` `))}" hidden>
      <div class="gd-haut"><span class="gd-chapitre">${Ys(n.picto,`petit`)}Étape ${r+1} sur ${t.length} · ${Y(n.titre)}</span><span class="gd-k"></span></div>
      <h2 class="gd-titre" tabindex="-1">Ce que je vois.</h2>
      ${Qs(Zs(`Ce que je vois.`,a)+Zs(`Ce que ça veut dire.`,`${Xs(n.objectif,`gd-dit fort`)}${n.sens.map(e=>Xs(e,`gd-dit gs-sens`)).join(``)}`)+Zs(n.id===`cheveux`?`Choisis ta coupe.`:n.id===`lunettes`?`Choisis ta monture.`:`Ce que je te conseille.`,o,`gd-f-choix`)+Zs(`Ta routine.`,s)+(l?Zs(`Ton produit.`,l,`gd-f-prod`):``))}
      ${$s()}</section>`}).join(``),a=t.find(e=>e.id===`couleurs`),o=t.filter(e=>!sc.includes(e.id)&&e.id!==`couleurs`&&e.id!==`lunettes`),s=cc(t,{},e.vignette),c=s?Zs(`À montrer à ton coiffeur.`,`<div class="gf-zone">${s}</div>`,`gd-f-coiffeur`):``,l=o.length?Zs(`Ta routine.`,o.map(e=>`<div class="gd-verre gf-routine">${Ys(e.picto,`petit`)}<div><small>${Y(e.titre)}</small><b>${Y(e.conseils.premier.nom)}</b><ol>${e.routine.map(e=>`<li>${Y(e.geste)}</li>`).join(``)}</ol></div></div>`).join(``),`gd-f-routine`):``,u=a?Zs(`Tes couleurs.`,`<div class="gd-verre gf-couleurs"><ul>${[a.conseils.premier,a.conseils.sur,a.conseils.audacieux].map(e=>`<li>${e.hex&&/^#[0-9A-Fa-f]{6}$/.test(e.hex)?`<i class="gs-teinte" style="background:${e.hex}"></i>`:``}<b>${Y(e.nom)}</b></li>`).join(``)}</ul><span class="gf-eviter">À éviter : ${Y(a.conseils.eviter)}</span></div>`,`gd-f-couleurs`):``;return`<div class="gd"><p class="gd-annonce av-sr" aria-live="polite"></p>${r}${i}${`<section class="gd-ecran" data-ecran="fiche" hidden><div class="gd-haut"><span class="gd-chapitre">${Ys(`fiche`,`petit`)}Ma fiche</span><span class="gd-k"></span></div>
    <h2 class="gd-titre" tabindex="-1">À montrer à ton coiffeur.</h2>
    ${Qs(c+l+u+(Us(t)?Zs(`Tes produits.`,Us(t),`gd-f-produits`):``))}
    ${$s()}</section>`}</div>`}function uc(e,t){let n=Array.from(e.querySelectorAll(`.gd-ecran`)),r=n.map(e=>e.dataset.ecran),i=e.querySelector(`.gd-annonce`),a=e=>t.chapitres.find(t=>t.id===e)?.titre??``,o=0,s=-1,c=Array.from(t.onglets?.querySelectorAll(`[data-onglet]`)??[]);t.onglets?.classList.add(`gd-anneau`);let l=0;function u(e,n){let r=c.map(e=>e.dataset.onglet),i=r.indexOf(e);i<0&&(i=e===`fiche`?r.length-1:0),l=n??i;let a=(t.onglets?.clientWidth??360)/2,o=Math.max(120,a*.92),s=30*Math.PI/180;c.forEach((t,a)=>{let c=a-l,u=Math.abs(c),d=Math.max(-Math.PI/2,Math.min(Math.PI/2,c*s));t.setAttribute(`aria-current`,String(a===i&&r.includes(e))),t.style.transition=n===void 0?``:`none`,t.style.transform=`translateX(${Math.sin(d)*o}px) translateZ(${(Math.cos(d)-1)*o}px) rotateY(${d*180/Math.PI}deg) scale(${u<.5?1.12-u*.24:1})`,t.style.opacity=u>3?`0`:String(1-u*.22),t.style.zIndex=String(10-u),t.style.visibility=u>3?`hidden`:``,t.tabIndex=u>3?-1:0})}let d=new WeakMap,f=e=>getComputedStyle(e).columnWidth!==`auto`;function p(e,t=!0){let n=e.querySelector(`.gd-pages`),r=n?.querySelector(`.gd-pages-in`);if(!n||!r||e.getAnimations?.().some(e=>e.playState===`running`))return;let i=n.clientWidth;r.style.setProperty(`--pw`,i+`px`);let a=r.getBoundingClientRect().left,o=0;if(f(r)&&i){for(let e of r.querySelectorAll(`.gd-fiche *`))if(e.closest(`summary`)||!e.closest(`details:not([open])`))for(let t of e.getClientRects())t.width>0&&t.height>0&&(o=Math.max(o,Math.floor((t.left-a+2)/(i+20))))}let s=!f(r)||!i?1:o+1;d.set(e,Array.from(r.querySelectorAll(`.gd-fiche`)).map(e=>({k:s===1?0:Math.round((e.getBoundingClientRect().left-a)/(i+20)),titre:e.dataset.titre??``})));let c=t?Math.min(+(e.dataset.page??0),s-1):0;e.dataset.pages=String(s),m(e,c)}function m(e,t){let n=e.querySelector(`.gd-pages-in`);if(!n)return;let s=+(e.dataset.pages??1);t=Math.max(0,Math.min(s-1,t)),e.dataset.page=String(t),n.style.setProperty(`--page`,String(t));let c=f(n),l=c?[...d.get(e)??[]].reverse().find(e=>e.k<=t)?.titre??``:e.dataset.ecran&&a(e.dataset.ecran)||e.querySelector(`.gd-fiche`)?.getAttribute(`data-titre`)||``,u=e.querySelector(`.gd-titre`);u&&l&&(u.textContent=l);let p=c?d.get(e)??[]:[],m=p.length,h=Math.max(0,p.reduce((e,n,r)=>n.k<=t?r:e,0));e.querySelector(`.gd-pts`).innerHTML=m>1?p.map((e,t)=>`<i${t===h?` class="on"`:t<h?` class="fait"`:``}></i>`).join(``):``,e.dataset.fiche=String(h);let g=e.querySelector(`.gd-k`);g&&(g.textContent=m>1?`${h+1}/${m}`:``);let _=e.querySelector(`.gd-suivant`),v=r[o+1];_.textContent=t<s-1?`Suivant`:v===`fiche`?`Voir ma fiche`:v?`Ensuite : ${ec(a(v))}`:`Revoir le début`,e.querySelector(`.gd-prec`).disabled=o===0&&t===0,i.textContent=`${l}${s>1?` — fiche ${t+1} sur ${s}`:``}`}function h(i,a=!0,c=!1){o=Math.max(0,Math.min(r.length-1,i)),n.forEach((e,t)=>{e.hidden=t!==o});let l=r[o],d=n[o];d.dataset.page=`0`,p(d,!1),c&&m(d,(d.dataset.pages??1)-1);for(let e of[120,600,1500])window.setTimeout(()=>{n[o]===d&&p(d)},e);let f=e.closest(`.ap-ens`);f?f.scrollTop=0:e.getBoundingClientRect().top<0&&e.scrollIntoView({block:`start`}),t.surEcran?.(l),t.surTeinte?.(null),d.dataset.zones&&t.surZone?.(d.dataset.zones.split(` `).filter(Boolean)),u(l),s!==-1&&s!==o&&!t.reduit&&(d.classList.remove(`gd-tourne-d`,`gd-tourne-g`),d.offsetWidth,d.classList.add(o>s?`gd-tourne-d`:`gd-tourne-g`)),s=o,a&&d.querySelector(`.gd-titre`)?.focus({preventScroll:!0})}let g=e=>({k:+(e.dataset.page??0),n:+(e.dataset.pages??1)});function _(e){let t=n[o];p(t);let{k:i,n:a}=g(t);i+e>=0&&i+e<a?(m(t,i+e),p(t)):e>0&&o===r.length-1?h(0):e<0&&o===0||h(o+e,!0,e<0)}let v={};function y(r){let a=r.dataset.chap,s=r.dataset.id,c=r.dataset.avis,l=v[a]??={};if(l[s]===c)delete l[s];else if(l[s]=c,c===`oui`)for(let e of Object.keys(l))e!==s&&l[e]===`oui`&&delete l[e];let u=r.closest(`.gs`),d=Array.from(u.querySelectorAll(`.gs-tuile`));u.querySelectorAll(`.gd-avis`).forEach(e=>e.setAttribute(`aria-pressed`,String(l[e.dataset.id]===e.dataset.avis)));for(let e of d){let t=u.querySelector(`.gs-detail[data-k="${e.dataset.k}"] .gd-avis`);if(!t)continue;let n=l[t.dataset.id];n?e.dataset.avis=n:delete e.dataset.avis}if(l[s]===`non`){let e=d.findIndex(e=>e.getAttribute(`aria-pressed`)===`true`);d.slice(e+1).find(e=>e.querySelector(`img, .ap-sym`)&&u.querySelector(`.gs-detail[data-k="${e.dataset.k}"] .gd-avis`)&&e.dataset.avis!==`non`)?.click()}let f=e.querySelector(`.gd-f-coiffeur .gf-zone`);f&&(f.innerHTML=cc(t.chapitres,v,t.vignette)),i.textContent=l[s]===`oui`?`Ajouté à ta fiche coiffeur.`:l[s]===`non`?`Écarté.`:`Avis retiré.`,p(n[o])}async function b(e){let t=e.dataset.partage??``,n=e.parentElement?.querySelector(`.gd-partage-etat`);try{navigator.share?await navigator.share({title:`Ma fiche Avirso`,text:t}):(await navigator.clipboard.writeText(t),n&&(n.textContent=`Fiche copiée.`))}catch(e){e.name!==`AbortError`&&n&&(n.textContent=`Le partage n’a pas fonctionné.`)}}e.addEventListener(`click`,r=>{let i=r.target.closest(`button`);if(i&&e.contains(i)){if(i.classList.contains(`gd-partager`))b(i);else if(i.classList.contains(`gd-avis`))y(i);else if(i.classList.contains(`gd-suivant`))_(1);else if(i.classList.contains(`gd-prec`))_(-1);else if(i.classList.contains(`gs-tuile`)){let e=i.closest(`.gs`);e.querySelectorAll(`.gs-tuile`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===i))),e.querySelectorAll(`.gs-detail`).forEach(e=>{e.hidden=e.dataset.k!==i.dataset.k}),i.classList.contains(`gd-essayer`)?t.surEssai?.({essai:i.dataset.essai,id:i.dataset.id,nom:i.dataset.nom??i.dataset.id}):e.classList.contains(`gs-choix`)&&t.surEssai?.(null),e.classList.contains(`gs-choix`)&&t.surTeinte?.(i.dataset.teinte??null),i.dataset.zone&&t.surZone?.([i.dataset.zone],!0),p(n[o])}}}),e.addEventListener(`toggle`,()=>p(n[o]),!0),e.addEventListener(`load`,()=>p(n[o]),!0),e.addEventListener(`animationend`,e=>{e.target.classList?.contains(`gd-ecran`)&&p(n[o])});let x=0,S=new MutationObserver(()=>{clearTimeout(x),x=window.setTimeout(()=>p(n[o]),60)});e.querySelectorAll(`.gd-pages-in`).forEach(e=>S.observe(e,{childList:!0,subtree:!0,characterData:!0})),addEventListener(`resize`,()=>p(n[o])),document.fonts?.ready.then(()=>p(n[o])),e.querySelectorAll(`.gs-choix, .gs-produits`).forEach(e=>{let t=e.querySelector(`.gs-tuiles`),n=Array.from(t.querySelectorAll(`.gs-tuile`));if(n.length<2)return;e.classList.add(`en-anneau`);let r=0,i=null,a=0,o=36*Math.PI/180,s=(e,i=!1)=>{r=e;let a=Math.max(110,t.clientWidth*.46);n.forEach((t,n)=>{let r=n-e,s=Math.max(-Math.PI/2,Math.min(Math.PI/2,r*o));t.style.transition=i?`none`:``,t.style.transform=`translateX(${Math.sin(s)*a}px) translateZ(${(Math.cos(s)-1)*a}px) rotateY(${s*180/Math.PI}deg)`,t.style.opacity=String(Math.max(0,1-Math.abs(r)*.3)),t.style.zIndex=String(10-Math.round(Math.abs(r)))})},c=()=>Math.max(0,n.findIndex(e=>e.getAttribute(`aria-pressed`)===`true`));t.addEventListener(`pointerdown`,e=>{e.stopPropagation(),i={x:e.clientX,p:r,bouge:!1}}),t.addEventListener(`pointermove`,e=>{if(!i)return;let t=e.clientX-i.x;Math.abs(t)<8&&!i.bouge||(i.bouge=!0,s(Math.max(-.3,Math.min(n.length-.7,i.p-t/84)),!0))});let l=e=>{if(!i)return;let t=i.bouge;if(i=null,e.stopPropagation(),!t)return;a=performance.now()+350;let o=Math.max(0,Math.min(n.length-1,Math.round(r)));o===c()?s(o):n[o].click()};t.addEventListener(`pointerup`,l),t.addEventListener(`pointercancel`,l),t.addEventListener(`dragstart`,e=>e.preventDefault()),t.addEventListener(`click`,e=>{e.isTrusted&&performance.now()<a&&(e.stopPropagation(),e.preventDefault())},!0),e.addEventListener(`click`,()=>queueMicrotask(()=>s(c()))),new ResizeObserver(()=>s(c(),!0)).observe(t),s(0,!0)});let C=e.closest(`.ap-ens`)??e,w=null;C.addEventListener(`pointerdown`,e=>{w={x:e.clientX,y:e.clientY}}),C.addEventListener(`pointerup`,e=>{if(!w)return;let t=e.clientX-w.x,n=e.clientY-w.y;w=null,Math.abs(t)>=40&&Math.abs(t)>Math.abs(n)*1.5&&_(t<0?1:-1)}),C.addEventListener(`pointercancel`,()=>{w=null});let T=null,E=!1;return t.onglets?.addEventListener(`pointerdown`,e=>{T={x:e.clientX,y:e.clientY},E=!1}),t.onglets?.addEventListener(`pointermove`,e=>{if(!T)return;let t=e.clientX-T.x;if(Math.abs(t)<8)return;let n=c.map(e=>e.dataset.onglet),i=Math.max(0,n.indexOf(r[o]));u(r[o],Math.max(-.3,Math.min(n.length-.7,i-t/74)))}),t.onglets?.addEventListener(`pointercancel`,()=>{T=null,u(r[o])}),t.onglets?.addEventListener(`pointerup`,e=>{if(!T)return;let n=e.clientX-T.x,i=e.clientY-T.y;if(T=null,Math.abs(n)<30||Math.abs(n)<Math.abs(i)*1.5){u(r[o]);return}E=!0;let a=c.map(e=>e.dataset.onglet),s=Math.max(0,a.indexOf(r[o])),d=Math.round(l),f=a[Math.max(0,Math.min(a.length-1,d===s?s+(n<0?1:-1):d))];u(r[o]);let p=r.indexOf(f);p>=0&&p!==o&&(t.surOnglet?.(f),h(p))}),t.onglets?.addEventListener(`pointercancel`,()=>{T=null}),addEventListener(`resize`,()=>u(r[o])),t.onglets?.addEventListener(`click`,e=>{if(E){E=!1;return}let n=e.target.closest(`[data-onglet]`);if(!n)return;let i=r.indexOf(n.dataset.onglet);i<0||(t.surOnglet?.(n.dataset.onglet),h(i))}),Ws(e,t.reduit),h(0,!1),{allerChapitre(e){let t=r.indexOf(e);t>=0&&h(t)}}}var dc={profil:{genre:`femme`,barbe:!1},ouverture:{phrases:[`Ton visage est doux et équilibré : pommettes hautes, mâchoire arrondie, front haut.`,`Tes cheveux brun foncé sont lisses, mais tirés en arrière tous les jours : c’est par eux qu’on commence.`,`Ta peau claire porte des taches de rousseur : on en parlera pour le soleil et pour tes couleurs.`]},chapitres:[{id:`cheveux`,titre:`Cheveux`,picto:`cheveux`,zones:[`hair`],vu:[{texte:`Tes cheveux sont lisses, de fibre moyenne, mi-longs.`,etiquette:`Lisses`,zone:`hair`},{texte:`Ils sont brun foncé, d’une couleur uniforme aux reflets froids.`,etiquette:`Brun foncé`,zone:`hair`},{texte:`Tu les portes plaqués en arrière et attachés bas, tous les jours.`,etiquette:`Attachés tous les jours`,zone:`hair`}],sens:[`Une coiffure tirée au même endroit chaque jour fatigue la racine, surtout sur les tempes et le haut du front.`,`Plaqués en arrière, tes cheveux dégagent tout : ton front haut paraît encore plus haut.`],objectif:`Garder ton allure nette tout en reposant tes racines et en adoucissant le front.`,conseils:{premier:{id:`carre_long`,nom:`Carré long (lob)`,pourquoi:`Porté avec une raie sur le côté, il adoucit ton front haut, s’arrête sous la mâchoire et se passe d’attache quotidienne.`,essai:`coupe`},sur:{id:`mi_long_degrade`,nom:`Mi-long dégradé`,pourquoi:`Tu gardes ta longueur ; le dégradé donne du mouvement quand tu les laisses détachés.`,essai:`coupe`},audacieux:{id:`carre_frange`,nom:`Carré avec frange`,pourquoi:`La frange raccourcit visuellement ton front haut et souligne tes yeux noisette.`,essai:`coupe`},eviter:`Le chignon serré au même endroit tous les jours : change de hauteur ou laisse-les détachés certains jours.`},routine:[{geste:`Lave en douceur`,detail:`Un shampooing doux, deux à trois fois par semaine, en massant le cuir chevelu.`,picto:`routine_semaine`},{geste:`Nourris les longueurs`,detail:`Après-shampooing seulement sur les longueurs et les pointes, puis rince.`,picto:`routine_semaine`},{geste:`Attache sans tirer`,detail:`Élastiques sans métal, coiffure basse et lâche, jamais sur cheveux mouillés.`,picto:`routine_jour`},{geste:`Protège la nuit`,detail:`Une taie en satin limite le frottement et la casse.`,picto:`sommeil`}],produits:[{type:`Shampooing doux`,cle:`shampoing`,pourquoi:`Tes racines sont tirées tous les jours : un lavage doux les ménage.`},{type:`Après-shampooing`,cle:`apres-shampoing`,pourquoi:`Il démêle tes longueurs sans tirer avant de les attacher.`}]},{id:`peau`,titre:`Peau`,picto:`peau`,zones:[`cheeks`,`nose`,`forehead`,`temples`,`mouth`,`chin`,`jaw`],vu:[{texte:`Ta peau est claire, au grain fin et régulier.`,etiquette:`Claire, grain fin`,zone:`forehead`},{texte:`Des taches de rousseur parsèment le haut des joues et le nez.`,etiquette:`Taches de rousseur`,zone:`cheeks`},{texte:`Un léger brillant apparaît sur le nez ; le reste du visage est mat.`,etiquette:`Nez un peu brillant`,zone:`nose`},{texte:`Tes pommettes ont une légère coloration : lumière ou teint, à confirmer.`,etiquette:`Pommettes colorées`,zone:`cheeks`}],sens:[`Une peau claire marque vite au soleil, et les taches de rousseur foncent à chaque exposition.`,`Des pores visibles sur le nez, c’est normal : c’est là que la peau produit le plus de sébum (son gras naturel).`,`Le grain fin est un atout : une routine simple suffit pour le garder.`],objectif:`Protéger ta peau du soleil chaque jour, avec une routine courte.`,conseils:{premier:{id:`spf-quotidien`,nom:`Protection solaire tous les matins`,pourquoi:`C’est le geste qui compte le plus pour une peau claire, même par temps gris.`},sur:{id:`routine-trois`,nom:`Routine en trois gestes`,pourquoi:`Nettoyer, hydrater, protéger : facile à tenir dans la durée.`},audacieux:{id:`retinoide`,nom:`Rétinoïde, avec un dermatologue`,pourquoi:`Les rétinoïdes ont réduit les pores dans les essais ; sur une peau fine, on commence avec un avis médical.`},eviter:`Les gommages forts et répétés : ils irritent une peau fine et claire, et un pore ne se ferme pas.`},routine:[{geste:`Nettoie doucement`,detail:`Un nettoyant doux, le soir.`,picto:`routine_jour`},{geste:`Hydrate`,detail:`Une crème aux céramides, matin et soir.`,picto:`routine_jour`},{geste:`Protège`,detail:`SPF 50 le matin, et à renouveler si tu restes dehors.`,picto:`soleil`}],produits:[{type:`Nettoyant doux`,cle:`nettoyant`,pourquoi:`Ta peau claire au grain fin supporte mal les savons qui tirent.`},{type:`Crème aux céramides`,cle:`ceramides`,pourquoi:`Elle garde ton grain fin souple et confortable, matin et soir.`},{type:`Protection solaire SPF 50`,cle:`spf50`,pourquoi:`Tes taches de rousseur foncent à chaque soleil : c’est ta priorité.`}]},{id:`regard`,titre:`Regard et sourcils`,picto:`yeux`,zones:[`eyes`,`brows`],vu:[{texte:`Tes yeux sont en amande, le coin externe un peu relevé, d’un noisette entre brun doré et vert.`,etiquette:`Iris noisette`,zone:`eyes`},{texte:`Tes sourcils sont fournis, brun foncé, avec une arche douce, posés près de l’œil.`,etiquette:`Sourcils fournis`,zone:`brows`},{texte:`Une légère ombre se voit sous l’œil : lumière ou début de cerne, à confirmer.`,etiquette:`Ombre sous l’œil`,zone:`eyes`}],sens:[`Des sourcils fournis et proches de l’œil donnent déjà beaucoup de présence au regard.`,`L’ombre sous l’œil, si elle se confirme, se corrige très légèrement, sans masquer.`],objectif:`Mettre en valeur ton regard noisette en gardant tes sourcils naturels.`,conseils:{premier:{id:`sourcils-brosses`,nom:`Sourcils brossés vers le haut`,pourquoi:`Un gel transparent ouvre le regard sans toucher à leur forme.`},sur:{id:`correcteur-leger`,nom:`Correcteur léger sous l’œil`,pourquoi:`Une touche seulement au coin interne, estompée au doigt vers l’extérieur.`},audacieux:{id:`liner-fin`,nom:`Trait fin qui suit le coin relevé`,pourquoi:`Il prolonge la forme en amande de tes yeux.`},eviter:`Épiler le dessus des sourcils : tu perdrais l’arche douce qui va bien à ton visage.`},routine:[{geste:`Brosse tes sourcils`,detail:`Le matin, vers le haut puis vers l’extérieur.`,picto:`sourcils`},{geste:`Corrige si besoin`,detail:`Un point de correcteur au coin interne, tapoté.`,picto:`yeux`},{geste:`Démaquille doucement`,detail:`Le soir, sans frotter le contour de l’œil.`,picto:`routine_jour`}],produits:[{type:`Gel à sourcils transparent`,cle:`gel-sourcils`,pourquoi:`Tes sourcils fournis se brossent vers le haut et ouvrent ton regard.`},{type:`Correcteur léger`,cle:`correcteur`,pourquoi:`Pour l’ombre légère sous l’œil, seulement si elle se confirme.`},{type:`Démaquillant doux`,cle:`demaquillant`,pourquoi:`Le contour de tes yeux est fin : on démaquille sans frotter.`}]},{id:`couleurs`,titre:`Couleurs`,picto:`vetements`,zones:[`neck`],vu:[{texte:`Tes yeux noisette mêlent brun doré et vert.`,etiquette:`Noisette`,zone:`eyes`},{texte:`Tes cheveux brun foncé, aux reflets froids, contrastent fortement avec ta peau claire.`,etiquette:`Contraste fort`,zone:`hair`}],sens:[`Les couleurs proches du visage changent l’éclat du teint et la couleur que l’on perçoit dans tes yeux.`,`Ce contraste fort demande des couleurs profondes : les tons pâles l’éteignent.`],objectif:`Porter près du visage des couleurs qui réveillent ton regard noisette.`,conseils:{premier:{id:`vert-olive`,nom:`Vert olive`,pourquoi:`Il fait ressortir le vert de tes yeux noisette.`,hex:`#6B7A3A`},sur:{id:`bleu-marine`,nom:`Bleu marine`,pourquoi:`Profond et froid comme les reflets de tes cheveux, il garde le contraste de ton visage.`,hex:`#1F2A44`},audacieux:{id:`bordeaux`,nom:`Bordeaux`,pourquoi:`Proche du prune, il fait ressortir les reflets verts de tes yeux.`,hex:`#6D1F2C`},eviter:`Les tons pâles et délavés près du visage (beige sable, gris clair) : ils éteignent le contraste de ton visage.`},routine:[{geste:`Commence par le haut`,detail:`Un haut ou une écharpe dans l’une de tes couleurs, près du visage.`,picto:`vetements`},{geste:`Garde les tons pâles en bas`,detail:`Beige ou gris clair, oui ; plutôt loin du visage.`,picto:`vetements`},{geste:`Teste à la lumière du jour`,detail:`Devant une fenêtre, regarde l’effet sur tes yeux.`,picto:`soleil`}],produits:[]},{id:`harmonie`,titre:`Harmonie`,picto:`visage`,zones:[`forehead`,`nose`,`chin`],vu:[{texte:`Ton visage est ovale, un peu plus long que large, avec des pommettes hautes.`,etiquette:`Ovale`,zone:`jaw`},{texte:`Ton front est haut, d’autant plus visible que tes cheveux sont tirés en arrière.`,etiquette:`Front haut`,zone:`forehead`},{texte:`Le nez et le bas de ton visage ont une hauteur proche.`,etiquette:`Étages proches`,zone:`nose`},{texte:`Tes deux côtés diffèrent très peu, comme sur tout visage.`,etiquette:`Côtés naturels`,zone:`cheeks`}],sens:[`Aucune proportion n’est « idéale » : les études montrent que les « trois tiers égaux » ne se vérifient sur aucun groupe de vrais visages.`,`Ce qui change l’équilibre perçu, c’est ce que tu montres ou caches : la frange, le volume, la monture.`],objectif:`Adoucir la hauteur du front avec ta coiffure, sans rien changer à ton visage.`,conseils:{premier:{id:`carre-long-raie`,nom:`Carré long, raie sur le côté`,pourquoi:`La raie décalée casse la ligne droite de ton front dégagé, et la longueur sous la mâchoire accompagne ton ovale. C’est la coupe de l’étape suivante.`},sur:{id:`volume-cotes`,nom:`Volume sur les côtés`,pourquoi:`Un peu de volume au niveau des tempes équilibre la hauteur de ton front, sans rien couper.`},audacieux:{id:`frange-legere`,nom:`Frange légère`,pourquoi:`Elle couvre une partie de ton front haut et ramène le regard vers tes yeux noisette.`},eviter:`Juger tes proportions sur une photo prise tête penchée : l’angle change la hauteur apparente des étages.`},routine:[{geste:`Varie ta coiffure`,detail:`Une ou deux fois par semaine, cheveux détachés ou raie sur le côté.`,picto:`coupe`},{geste:`Apporte ta fiche au coiffeur`,detail:`À ta prochaine coupe, pour parler frange et volume.`,picto:`cheveux`},{geste:`Photographie-toi tête droite`,detail:`Pour comparer deux coiffures : de face, même lumière.`,picto:`visage`}],produits:[]}]},fc=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function pc(e){let t=e.sujets.length;return`<div class="pc${e.petit?` petit`:``}">
    ${e.accroche?`<p class="pc-accroche">${fc(e.accroche)}</p>`:``}
    <p class="pc-transition" aria-live="polite"></p>
    <div class="pc-sujets">${e.sujets.map((e,t)=>`<article class="pc-sujet" data-i="${t}"${t?` hidden`:``}>
      <div class="pc-tete"><span class="ap-sym pc-sym" data-sym="${e.picto}"${t?``:` data-actif`}></span><h3 class="pc-titre">${fc(e.titre)}</h3></div>
      <p class="pc-ligne pc-constat">${fc(e.constat)}</p>
      ${e.consequence?`<p class="pc-ligne pc-consequence">${fc(e.consequence)}</p>`:``}
      ${e.action?`<p class="pc-ligne pc-action"><b>À faire</b> ${fc(e.action)}</p>`:``}
      ${e.html??``}
      ${e.zone?`<button class="ac-lien pc-voir" data-aller-bilan="${fc(e.zone)}">Voir sur le visage</button>`:``}
      ${e.detail?`<button class="ac-lien pc-detail" data-obs="${fc(e.detail)}">Détail et autres conseils</button>`:``}
    </article>`).join(``)}</div>
    <section class="pc-fin"${t?` hidden`:``}>${e.fin}</section>
    <div class="pc-nav"${t?``:` hidden`}><span class="pc-points" aria-live="polite">1 / ${t}</span><button class="pc-premier" hidden>Revoir depuis le début</button><button class="pc-tout" aria-pressed="false">Tout voir</button><button class="pc-suivant">Suivant</button></div>
  </div>`}function mc(e,t=0,n){let r=t=>e.querySelector(t),i=Array.from(e.querySelectorAll(`.pc-sujet`)),a=i.length;if(!a)return;let o=r(`.pc-fin`),s=r(`.pc-points`),c=r(`.pc-suivant`),l=r(`.pc-tout`),u=r(`.pc-premier`),d=r(`.pc-transition`),f=Math.max(0,Math.min(a,t)),p=!1,m=()=>{let t=f>=a;i.forEach((e,t)=>{e.hidden=!p&&t!==f;let n=e.querySelector(`[data-sym]`);t===f?n.setAttribute(`data-actif`,``):n.removeAttribute(`data-actif`)}),o.hidden=p||!t,e.querySelector(`.pc`).classList.toggle(`tout`,p),s.textContent=`${Math.min(f+1,a)} / ${a}`,s.hidden=p,c.hidden=p||t,u.hidden=p||!t,l.textContent=p?`Un sujet à la fois`:`Tout voir`,l.setAttribute(`aria-pressed`,String(p))},h=e=>{f=Math.max(0,Math.min(a,e)),d.textContent=f<a?`On passe à ${i[f].querySelector(`.pc-titre`).textContent}`:`On passe à ce qu’il vous faut`,m(),n?.(f)};c.addEventListener(`click`,()=>h(f+1)),u.addEventListener(`click`,()=>h(0)),l.addEventListener(`click`,()=>{p=!p,d.textContent=``,m()}),m()}var hc={coupe:{id:`degrade`,nom:`Dégradé bas (low fade)`,pourquoi:`Votre visage ovale et votre front dégagé s'accordent avec ce dégradé bas : il convient à toutes les textures, utile puisque la vôtre ne se voit pas.`,autres:[{id:`sleek_back`,nom:`Plaqué en arrière (sleek)`},{id:`textured_crop`,nom:`Crop texturé`}],fiches:[658,660,661,662]},couleur:{id:`brun`,nom:`Brun foncé`,pourquoi:`Vos cheveux brun foncé aux reflets chauds et votre sous-ton chaud vont ensemble : rester proche du naturel, avec un reflet doré, vous flatte.`,autres:[{id:`chatain`,nom:`Châtain`},{id:`acajou`,nom:`Acajou`}],fiches:[746,747,701]},barbe:{id:`aucune`,nom:`Rasé de près ou sans barbe`,pourquoi:`Menton, joues et lèvre supérieure sont sans poils visibles : un visage net convient. Si vous laissez pousser, une barbe courte nette va à un visage ovale.`,autres:[{id:`barbe_courte`,nom:`Barbe courte`},{id:`trois_jours`,nom:`Barbe de 3 jours`}],fiches:[741,742,743]},lunettes:{id:`wayfarer`,nom:`Wayfarer`,pourquoi:`Votre visage ovale accepte toutes les formes, et vos sourcils épais à l'arc marqué s'harmonisent avec un haut de monture affirmé.`,autres:[{id:`rectangulaire`,nom:`Rectangulaire`},{id:`aviateur`,nom:`Aviateur`}],fiches:[684,685]},vetements:{couleurs:[{id:`camel`,nom:`Camel`,hex:`#B9894F`},{id:`vert-olive`,nom:`Vert olive`,hex:`#6B6B3A`},{id:`terracotta`,nom:`Terracotta`,hex:`#C26A48`},{id:`chocolat`,nom:`Chocolat`,hex:`#4E3426`},{id:`bordeaux`,nom:`Bordeaux`,hex:`#6D1F2E`}],eviter:[{id:`lavande`,nom:`Lavande`,hex:`#B7A8D6`},{id:`blanc-pur`,nom:`Blanc pur`,hex:`#FFFFFF`}],pourquoi:`Votre sous-ton chaud, vos yeux noisette et vos cheveux brun foncé s'accordent avec des tons terreux et profonds. C'est une pratique de métier, pas une science.`,fiches:[748,713,673]},outils:[{id:`peigne-dents-larges`,nom:`Peigne à dents larges`,pourquoi:`Quelle que soit la texture, démêler les cheveux mouillés au peigne à dents larges limite la casse.`},{id:`tondeuse-sabots`,nom:`Tondeuse à sabots`,pourquoi:`Utile pour entretenir une barbe courte nette, si vous décidez d'en laisser pousser une.`}]},gc=`uniform vec4 uRect; uniform vec2 uRes; uniform float uMarge; varying vec2 vP;
void main(){ vec2 a=uRect.xy-uMarge, b=uRect.xy+uRect.zw+uMarge; vec2 p=mix(a,b,position.xy*0.5+0.5); vP=p; gl_Position=vec4(p/uRes*2.0-1.0,0.0,1.0); }`,_c=`precision highp float;
uniform sampler2D uFond; uniform vec2 uRes; uniform vec4 uRect; uniform float uRayon; uniform float uK; uniform float uVis; varying vec2 vP;
float boite(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
void main(){
  vec2 c=uRect.xy+uRect.zw*0.5, b=uRect.zw*0.5; float r=min(uRayon,min(b.x,b.y));
  float d=boite(vP-c,b,r);
  if(d>14.0*uK){ discard; }
  if(d>0.0){ float o=1.0-clamp(d/(14.0*uK),0.0,1.0); gl_FragColor=vec4(0.0,0.0,0.0,0.10*o*o*uVis); return; }      // ombre très douce
  vec2 e=vec2(1.0,0.0); vec2 n=normalize(vec2(boite(vP-c+e.xy,b,r)-boite(vP-c-e.xy,b,r), boite(vP-c+e.yx,b,r)-boite(vP-c-e.yx,b,r))+1e-5);
  float B=18.0*uK, t=clamp(-d/B,0.0,1.0), bord=1.0-t, lent=bord*bord*(3.0-2.0*bord);
  vec2 dev=n*lent*lent*26.0*uK;                                                        // réfraction : au bord, le fond d'au-delà est ramené dans la lame
  vec4 s=vec4(0.0); float rr=6.5*uK;
  for(int i=0;i<12;i++){ float a=float(i)*2.39996, q=rr*sqrt((float(i)+0.5)/12.0); vec2 o=vec2(cos(a),sin(a))*q;
    s.r+=texture2D(uFond,(vP+dev*1.00+o)/uRes).r; s.g+=texture2D(uFond,(vP+dev*1.16+o)/uRes).g;
    vec4 bl=texture2D(uFond,(vP+dev*1.32+o)/uRes); s.b+=bl.b; s.a+=bl.a; }
  s/=12.0;
  vec2 L=normalize(vec2(-0.55,0.83));
  float rim=pow(bord,6.0)*(0.25+0.75*max(0.0,dot(n,L))), contre=pow(bord,7.0)*max(0.0,dot(n,-L))*0.45;
  float lisere=1.0-smoothstep(0.0,1.6*uK,abs(d+0.9*uK));
  float lum=rim*0.6+contre+lisere*0.42;
  float teinte=0.14;
  vec3 col=s.rgb*0.94+vec3(1.0)*teinte*(1.0-s.a*0.6)+vec3(1.0)*lum;
  float a=max(s.a,teinte)+lum*(1.0-s.a);
  float aa=clamp(0.5-d/uK,0.0,1.0);
  gl_FragColor=vec4(col,min(1.0,a))*aa*uVis;
}`;function vc(e,t){let n=e;if(!n.renderer||!(`afterRender`in n))return null;let r=new fe,i=new O(-1,1,1,-1,0,1),a=new V,o=null,s=new Map,c=e=>{let t=s.get(e);return t||(t=new H(new pt(2,2),new P({vertexShader:gc,fragmentShader:_c,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uFond:{value:null},uRes:{value:new V},uRect:{value:new St},uRayon:{value:20},uK:{value:1},uVis:{value:1},uMarge:{value:16}}})),t.frustumCulled=!1,r.add(t),s.set(e,t)),t},l=new H(new pt(2,2),new P({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:200,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205,uniforms:{uH:{value:1}},vertexShader:`void main(){ gl_Position=vec4(position.xy,0.0,1.0); }`,fragmentShader:`uniform float uH; void main(){ float y=1.0-gl_FragCoord.y/uH; gl_FragColor=vec4(0.0,0.0,0.0,smoothstep(0.70,0.92,y)); }`}));l.frustumCulled=!1;let u=new fe;return u.add(l),n.afterRender=e=>{{let t=new V;e.getDrawingBufferSize(t),l.material.uniforms.uH.value=t.y;let n=e.autoClear;e.autoClear=!1,e.render(u,i),e.autoClear=n}let n=e.domElement.getBoundingClientRect();if(!n.width)return;e.getDrawingBufferSize(a);let d=a.x/n.width,f=0,p=new Set;document.querySelectorAll(t).forEach(e=>{let t=e.getBoundingClientRect(),r=getComputedStyle(e),i=+r.opacity,o=t.width>4&&t.height>4&&r.visibility!==`hidden`&&i>.01&&!e.closest(`[hidden]`)&&e.getClientRects().length>0,s=t.left>=n.left-1&&t.right<=n.right+1&&t.top>=n.top-1&&t.bottom<=n.bottom+1;if(!o||!s){e.dataset.verre&&delete e.dataset.verre;return}e.dataset.verre!==`gl`&&(e.dataset.verre=`gl`),p.add(e),f++;let l=c(e),u=l.material.uniforms;l.visible=!0,u.uRect.value.set((t.left-n.left)*d,(n.bottom-t.bottom)*d,t.width*d,t.height*d),u.uRayon.value=(parseFloat(r.borderTopLeftRadius)||16)*d,u.uK.value=d,u.uMarge.value=16*d,u.uRes.value.copy(a),u.uVis.value=Math.min(1,i)});for(let[e,t]of s)p.has(e)||(t.visible=!1,e.isConnected||(r.remove(t),t.geometry.dispose(),t.material.dispose(),s.delete(e)));if(!f)return;o&&o.image.width===a.x&&o.image.height===a.y||(o?.dispose(),o=new N(a.x,a.y),o.minFilter=o.magFilter=bt),e.copyFramebufferToTexture(o);for(let e of s.values())e.material.uniforms.uFond.value=o;let m=e.autoClear;e.autoClear=!1,e.render(r,i),e.autoClear=m},{arreter(){n.afterRender=null,document.querySelectorAll(`[data-verre]`).forEach(e=>delete e.dataset.verre)}}}var yc=`uniform float uT; uniform float uApparition; uniform float uBalayage;`,bc=`
attribute float aD; attribute float aE; attribute float aS; uniform float uDecalage;
varying float vD; varying float vE; varying float vS; varying vec3 vN; varying vec3 vV;
void main(){ vD=aD; vE=aE; vS=aS; vec4 mv=modelViewMatrix*vec4(position+normal*uDecalage,1.0); vN=normalize(normalMatrix*normal); vV=-mv.xyz; gl_Position=projectionMatrix*mv; }`,xc=`${yc} uniform vec3 uTeinte;
varying float vD; varying float vE; varying float vS; varying vec3 vN; varying vec3 vV;
void main(){
  float face=clamp(dot(normalize(vN),normalize(vV))*1.5,0.2,1.0);
  float bord=1.0-smoothstep(0.0,0.0006,vE);
  float bande=exp(-pow((vS-uBalayage)*14.0,2.0)), fil=exp(-pow((vS-uBalayage)*90.0,2.0));
  float a=(0.035+bord*0.55+bande*0.10+fil*0.35)*face;
  a*=1.0-smoothstep(uApparition-0.15,uApparition,vD);
  gl_FragColor=vec4(uTeinte,a);
}`,Sc=`${yc}
attribute float aD; attribute float aS; attribute float aK; attribute float aPh; uniform float uTaille; uniform float uDecalage;
varying float vA; varying float vK;
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDecalage*1.6,1.0); gl_Position=projectionMatrix*mv;
  float bande=exp(-pow((aS-uBalayage)*12.0,2.0));
  float sc=0.45+0.55*pow(0.5+0.5*sin(uT*(1.6+aPh*1.8)+aPh*40.0),3.0);
  float face=clamp(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))*1.6,0.0,1.0);
  vA=(sc*0.75+bande*0.9)*face*(1.0-smoothstep(uApparition-0.12,uApparition,aD)); vK=aK;
  gl_PointSize=uTaille*(1.0+aK*0.35+bande*0.6); }`,Cc=`uniform vec3 uTeinte; varying float vA; varying float vK;
void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c); float coeur=1.0-smoothstep(0.12,0.22,r), halo=(1.0-smoothstep(0.2,0.5,r))*0.35;
  float a=(coeur+halo)*vA; if(a<0.01) discard; gl_FragColor=vec4(mix(uTeinte,vec3(1.0),coeur),a); }`,wc=`${yc}
attribute float aD; attribute float aS; uniform float uDecalage; varying float vA;
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDecalage*1.3,1.0); gl_Position=projectionMatrix*mv;
  float bande=exp(-pow((aS-uBalayage)*12.0,2.0));
  float face=clamp(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))*1.6,0.0,1.0);
  vA=(0.22+bande*0.55)*face*(1.0-smoothstep(uApparition-0.12,uApparition,aD)); }`,Tc=`uniform vec3 uTeinte; varying float vA; void main(){ gl_FragColor=vec4(uTeinte,vA); }`;function Ec(e,t,n=45e-5){let r=e.geometry,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getIndex(),s=(e,t)=>o?o.getX(e*3+t):e*3+t,c=new Map,l=[],u=[],d=[],f=new z,p=new z;for(let e of t)for(let t=0;t<3;t++){let n=s(e,t);f.fromBufferAttribute(i,n);let r=`${Math.round(f.x*1e5)},${Math.round(f.y*1e5)},${Math.round(f.z*1e5)}`,o=c.get(r);o===void 0&&(o=l.length/3,c.set(r,o),l.push(f.x,f.y,f.z),p.fromBufferAttribute(a,n),u.push(p.x,p.y,p.z)),d.push(o)}let m=l.length/3,h=d.length/3,g=e=>new z(l[e*3],l[e*3+1],l[e*3+2]),_=Array.from({length:m},()=>new Map),v=new Map;for(let e=0;e<h;e++)for(let t=0;t<3;t++){let n=d[e*3+t],r=d[e*3+(t+1)%3],i=g(n).distanceTo(g(r));_[n].set(r,i),_[r].set(n,i);let a=n<r?`${n}_${r}`:`${r}_${n}`;v.set(a,(v.get(a)??0)+1)}let y=[];for(let[e,t]of v)if(t===1){let[t,n]=e.split(`_`).map(Number);y.push(t,n)}let b=e=>{let t=new Float64Array(m).fill(1/0),n=[],r=e=>{n.push(e);let t=n.length-1;for(;t>0;){let e=t-1>>1;if(n[e][0]<=n[t][0])break;[n[e],n[t]]=[n[t],n[e]],t=e}},i=()=>{let e=n[0],t=n.pop();if(n.length){n[0]=t;let e=0;for(;;){let t=2*e+1,r=t+1,i=e;if(t<n.length&&n[t][0]<n[i][0]&&(i=t),r<n.length&&n[r][0]<n[i][0]&&(i=r),i===e)break;[n[i],n[e]]=[n[e],n[i]],e=i}}return e};for(let n of e)t[n]=0,r([0,n]);for(;n.length;){let[e,n]=i();if(!(e>t[n]))for(let[i,a]of _[n])e+a<t[i]&&(t[i]=e+a,r([t[i],i]))}return t},x=y.length?b([...new Set(y)]):new Float64Array(m).fill(1),S=new Int32Array(m).fill(-1),C=[];for(let e=0;e<m;e++)if(S[e]<0){let t=[e],n=[];for(S[e]=C.length;t.length;){let e=t.pop();n.push(e);for(let n of _[e].keys())S[n]<0&&(S[n]=C.length,t.push(n))}let r=new z,i=0;for(let e of n){let t=Math.max(.02,u[e*3+2])**2;r.addScaledVector(g(e),t),i+=t}r.divideScalar(i);let a=e,o=-1/0;for(let e of n){let t=x[e]-.7*g(e).distanceTo(r);t>o&&(o=t,a=e)}C.push({centre:a,rayon:0})}let w=b(C.map(e=>e.centre));{let e=new Set(C.map(e=>e.centre)),t=new Float64Array(m);for(let n=0;n<12;n++){for(let n=0;n<m;n++){if(e.has(n)||!isFinite(w[n])){t[n]=w[n];continue}let r=w[n],i=1;for(let e of _[n].keys())isFinite(w[e])&&(r+=w[e],i++);t[n]=r/i}w.set(t)}}for(let e=0;e<m;e++)isFinite(w[e])&&(C[S[e]].rayon=Math.max(C[S[e]].rayon,w[e]));let T=new Float32Array(m),E=new Float32Array(m),D=new Float32Array(m),ee=C.map(e=>{let t=g(e.centre),n=new z(u[e.centre*3],u[e.centre*3+1],u[e.centre*3+2]).normalize(),r=new z(0,1,0).projectOnPlane(n);return r.lengthSq()<1e-6&&r.set(1,0,0).projectOnPlane(n),r.normalize(),{c:t,nc:n,u:r,w:new z().crossVectors(n,r)}});for(let e=0;e<m;e++){let t=C[S[e]],n=ee[S[e]],r=g(e).sub(n.c);T[e]=Math.min(1,w[e]/Math.max(t.rayon,1e-6)),E[e]=(Math.atan2(r.dot(n.w),r.dot(n.u))/(Math.PI*2)+1)%1,D[e]=x[e]}let O=C.map(()=>1/0),k=C.map(()=>-1/0);for(let e=0;e<m;e++){let t=S[e],n=l[e*3+1];n<O[t]&&(O[t]=n),n>k[t]&&(k[t]=n)}let A=new Float32Array(m);for(let e=0;e<m;e++){let t=S[e];A[e]=(l[e*3+1]-O[t])/Math.max(1e-6,k[t]-O[t])}let j={uT:{value:0},uApparition:{value:0},uBalayage:{value:.5},uDecalage:{value:n},uTeinte:{value:new U(.93,.97,1)},uTaille:{value:3.4*Math.min(2,window.devicePixelRatio||1)}},te=new oe;te.name=`avirso-biometrie`,te.userData.uniforms=j;{let e=[],t=[],n=[],r=[],i=[];for(let a=0;a<h*3;a++){let o=d[a];e.push(l[o*3],l[o*3+1],l[o*3+2]),t.push(u[o*3],u[o*3+1],u[o*3+2]),n.push(T[o]),r.push(D[o]),i.push(A[o])}let a=new Ke;a.setAttribute(`position`,new lt(e,3)),a.setAttribute(`normal`,new lt(t,3)),a.setAttribute(`aD`,new lt(n,1)),a.setAttribute(`aE`,new lt(r,1)),a.setAttribute(`aS`,new lt(i,1));let o=new H(a,new P({vertexShader:bc,fragmentShader:xc,uniforms:j,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));o.renderOrder=4,o.frustumCulled=!1,te.add(o)}let ne=0;for(let e=0;e<h;e++){let t=g(d[e*3]),n=g(d[e*3+1]),r=g(d[e*3+2]);ne+=n.sub(t).cross(r.sub(t)).length()/2}let M=Math.max(.0021,Math.min(.0048,Math.sqrt(ne/(C.length*110)))),re=new Map,ie=(e,t,n)=>`${Math.floor(e/M)},${Math.floor(t/M)},${Math.floor(n/M)}`,ae=[],se=[],ce=(e,t)=>{let n=[],r=l[e*3],i=l[e*3+1],a=l[e*3+2],o=Math.ceil(t/M),s=Math.floor(r/M),c=Math.floor(i/M),u=Math.floor(a/M);for(let e=-o;e<=o;e++)for(let d=-o;d<=o;d++)for(let f=-o;f<=o;f++)for(let o of re.get(`${s+e},${c+d},${u+f}`)??[]){let e=l[o*3]-r,s=l[o*3+1]-i,c=l[o*3+2]-a;e*e+s*s+c*c<t*t&&n.push(o)}return n},le=7,ue=()=>(le=le*16807%2147483647)/2147483647,de=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(ue()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},N=(e,t,n)=>{for(let r of e)if(!ce(r,t).length){ae.push(r),se.push(n);let e=ie(l[r*3],l[r*3+1],l[r*3+2]);(re.get(e)??re.set(e,[]).get(e)).push(r)}};N(de([...new Set(y)]),M*.8,1),N(C.map(e=>e.centre),M*.5,2),N(de(Array.from({length:m},(e,t)=>t).filter(e=>D[e]>M*.5)),M,0);let fe=new Map;ae.forEach((e,t)=>fe.set(e,t));{let e=[],t=[],n=[],r=[],i=[],a=[];ae.forEach((o,s)=>{e.push(l[o*3],l[o*3+1],l[o*3+2]),t.push(u[o*3],u[o*3+1],u[o*3+2]),n.push(T[o]),r.push(A[o]),i.push(+!!se[s]),a.push(ue())});let o=new Ke;o.setAttribute(`position`,new lt(e,3)),o.setAttribute(`normal`,new lt(t,3)),o.setAttribute(`aD`,new lt(n,1)),o.setAttribute(`aS`,new lt(r,1)),o.setAttribute(`aK`,new lt(i,1)),o.setAttribute(`aPh`,new lt(a,1));let s=new dt(o,new P({vertexShader:Sc,fragmentShader:Cc,uniforms:j,transparent:!0,depthWrite:!1,blending:2}));s.renderOrder=6,s.frustumCulled=!1,te.add(s)}{let e=new Set,t=[],n=[],r=[],i=[],a=(e,t)=>{let n=(l[e*3]+l[t*3])/2,r=(l[e*3+1]+l[t*3+1])/2,i=(l[e*3+2]+l[t*3+2])/2,a=e,o=1/0;for(let s of[e,t,..._[e].keys(),..._[t].keys()]){let e=l[s*3]-n,t=l[s*3+1]-r,c=l[s*3+2]-i,u=e*e+t*t+c*c;u<o&&(o=u,a=s)}let s=(u[e*3]+u[t*3])/2,c=(u[e*3+1]+u[t*3+1])/2,d=(u[e*3+2]+u[t*3+2])/2,f=Math.hypot(s,c,d)||1,p=((l[a*3]-n)*s+(l[a*3+1]-r)*c+(l[a*3+2]-i)*d)/f;return{x:n+s/f*Math.max(0,p),y:r+c/f*Math.max(0,p),z:i+d/f*Math.max(0,p),nx:s/f,ny:c/f,nz:d/f,d:(T[e]+T[t])/2,s:(A[e]+A[t])/2}},o=(e,a,o,s,c,l,u,d)=>{t.push(e,a,o),n.push(s,c,l),r.push(u),i.push(d)};for(let t of ae){let n=ce(t,M*1.75).filter(e=>e!==t&&S[e]===S[t]).map(e=>({j:e,d:g(e).distanceTo(g(t))})).sort((e,t)=>e.d-t.d),r=[];for(let{j:i}of n){if(r.length>=5)break;let n=g(i).sub(g(t)).normalize();if(r.some(e=>e.dot(n)>.9))continue;r.push(n);let s=t<i?`${t}_${i}`:`${i}_${t}`;if(e.has(s))continue;e.add(s);let c=a(t,i);o(l[t*3],l[t*3+1],l[t*3+2],u[t*3],u[t*3+1],u[t*3+2],T[t],A[t]),o(c.x,c.y,c.z,c.nx,c.ny,c.nz,c.d,c.s),o(c.x,c.y,c.z,c.nx,c.ny,c.nz,c.d,c.s),o(l[i*3],l[i*3+1],l[i*3+2],u[i*3],u[i*3+1],u[i*3+2],T[i],A[i])}}let s=new Ke;s.setAttribute(`position`,new lt(t,3)),s.setAttribute(`normal`,new lt(n,3)),s.setAttribute(`aD`,new lt(r,1)),s.setAttribute(`aS`,new lt(i,1));let c=new Ft(s,new P({vertexShader:wc,fragmentShader:Tc,uniforms:j,transparent:!0,depthWrite:!1}));c.renderOrder=5,c.frustumCulled=!1,te.add(c)}return te.userData.points=ae.length,te}var Dc=new Set,Oc=new Set,kc=`Le guidage de ce geste n’est pas disponible dans cette démonstration.`,Ac=`Les étapes pratiques ne sont pas affichées.`,jc=(e,t)=>Dc.has(e)||Oc.has(e)?[]:t,Mc=(e,t)=>Dc.has(e)||Oc.has(e)?void 0:t,Nc=e=>Dc.has(e)?kc:Oc.has(e)?Ac:``,Pc=()=>{fetch(cn+`/reveil-coupes`,{method:`POST`}).catch(()=>void 0)},Fc=new Map,Ic=e=>JSON.stringify(Object.entries(e).filter(([,e])=>e).sort());async function Lc(e,t,n,r=150){let i=Ic(t),a=Fc.get(i);if(a)return a;let o=new FormData;for(let[t,n]of e.slice(0,3).entries())o.append(`photos`,await(await fetch(n)).blob(),`photo${t}.jpg`);for(let[e,n]of Object.entries(t))n&&o.append(e,n);let s;try{s=await fetch(cn+`/coupes`,{method:`POST`,body:o,signal:n})}catch(e){throw n.aborted?e:Error(`Le serveur ne répond pas. Vérifie la connexion et réessaie.`)}if(!s.ok)throw Error(s.status===400?`Ce style n’est pas reconnu.`:`Le serveur a refusé la demande (${s.status}).`);let{id:c}=await s.json(),l=Date.now();for(;;){if((Date.now()-l)/1e3>r)throw Error(`L’essai dure trop longtemps. Réessaie dans un instant.`);if(await new Promise(e=>setTimeout(e,2e3)),n.aborted)throw new DOMException(`annulé`,`AbortError`);let e;try{e=await fetch(`${cn}/coupes/${encodeURIComponent(c)}`,{signal:n})}catch(e){if(n.aborted)throw e;continue}if(e.status===202)continue;if(!e.ok)throw Error(`Le serveur a répondu une erreur (${e.status}).`);let t=await e.json();if(!t.ok||!t.face)throw Error(t.erreur?`L’essai a échoué : ${t.erreur}.`:`L’essai a échoué.`);let a={face:t.face,vues:t.vues??[]};return Fc.set(i,a),a}}var Rc=new Set([`coupe-carre_long`,`coupe-mi_long_degrade`,`coupe-carre_frange`]),zc=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Bc=`./`.replace(/\/?$/,`/`),Vc=[`De face`,`De trois-quarts`];function Hc(e,t){let n=document.createElement(`div`);n.className=`ev`,n.hidden=!0,n.setAttribute(`role`,`region`),n.setAttribute(`aria-label`,`Essai sur le visage`),e.appendChild(n);let r=null,i=0,a=!1,o=null,s=()=>{r?.abort(),r=null,clearInterval(i)},c=(t,r,i)=>{n.innerHTML=`<div class="ev-haut"><b class="ev-t">${zc(t)}</b><button class="ev-fermer" type="button" aria-label="Revenir au visage 3D">✕</button></div>
      <div class="ev-milieu" aria-live="polite">${r}</div>${i?`<p class="ev-mention">${i}</p>`:``}`,n.hidden=!1,e.dataset.essai=`ouvert`},l=(e,t,n,r)=>{let i=[...t.map((e,t)=>Vc[t]??`Vue ${t+1}`),...r?[`Avant`]:[]],a=r?[...t,r]:t;c(e,`<div class="ev-images">${a.map((t,n)=>`<img src="${t}" alt="${i[n]===`Avant`?`Ta photo de face, avant l’essai`:`${zc(e)}, ${i[n].toLowerCase()}`}. Touche pour agrandir." ${n?`hidden`:``} data-vue-essai="${n}"/>`).join(``)}</div>
      ${a.length>1?`<div class="ev-vues" role="group" aria-label="Vue">${a.map((e,t)=>`<button type="button" data-voir="${t}" aria-pressed="${t===0}">${i[t]}</button>`).join(``)}</div>`:``}`,n)},u=(e,t)=>c(e,`<p class="ev-erreur" role="alert">${zc(t)}</p><button class="ev-reessayer" type="button">Réessayer</button>`,``);async function d(e,a){s();let o=r=new AbortController,d=`« ${e.nom} » sur ton visage`,f=Date.now();c(d,`<div class="ev-attente" role="status"><i></i><span class="ev-attente-t">Le serveur dessine « ${zc(e.nom)} » sur tes photos…</span><small>Environ 15 secondes, jusqu’à 2 minutes si le serveur démarre.</small></div>`,``),i=window.setInterval(()=>{let t=n.querySelector(`.ev-attente-t`);t&&(t.textContent=`Le serveur dessine « ${e.nom} » sur tes photos… ${Math.round((Date.now()-f)/1e3)} s`)},1e3);let p=e.essai===`lunettes`?{lunettes:e.id}:e.essai===`couleur`?{couleur:e.id}:{coupe:e.id};!t.demo&&t.glabre&&(p.glabre=`1`);try{let e=await Lc(a,p,o.signal,240);if(o!==r)return;clearInterval(i),l(d,[e.face,...e.vues.slice(0,1)].map(e=>`data:image/webp;base64,${e}`),`Image générée par un modèle sur ta photo : un aperçu, pas une promesse`,/^(data:image|blob:)/.test(a[0]??``)?a[0]:void 0)}catch(e){if(o!==r||o.signal.aborted)return;clearInterval(i),u(d,e.message||`L’essai a échoué.`)}}function f(e){if(o=e,t.demo){let t=`${e.essai}-${e.id}`;if(!Rc.has(t)){c(`« ${e.nom} »`,`<p class="ev-dit">Ce choix ne s’essaie pas sur l’exemple.</p><button class="ev-cta" type="button">Fais-le sur ton visage</button>`,``);return}l(`« ${e.nom} » sur l’exemple`,[`face`,`vue0`].map(e=>`${Bc}essais-demo/${t}_${e}.webp`),`Image générée par un modèle · visage fictif`)}else t.photos.length?(a||(a=!0,Pc()),t.accord?d(e,t.photos):c(`« ${e.nom} » sur ton visage`,`<label class="ev-accord"><input type="checkbox" id="ev-accord"/> <span>J’accepte l’envoi de mes photos à notre serveur (Modal, États-Unis) pour cet essai. Elles sont effacées aussitôt.</span></label>
        <button class="ev-lancer" type="button" disabled>Lancer l’essai</button>`,``)):c(`« ${e.nom} »`,`<p class="ev-dit">Tes photos ne sont plus disponibles dans cette page. Refais le parcours pour essayer ce choix.</p>`,``)}function p(){s(),o=null,n.hidden=!0,n.classList.remove(`ev-grand`),n.innerHTML=``,delete e.dataset.essai}n.addEventListener(`change`,e=>{let t=n.querySelector(`.ev-lancer`);t&&(t.disabled=!e.target.checked)}),n.addEventListener(`click`,e=>{if(e.target.matches(`.ev-images img`)){e.stopPropagation(),n.classList.toggle(`ev-grand`);return}let r=e.target.closest(`button`);r&&(e.stopPropagation(),r.classList.contains(`ev-fermer`)?p():r.dataset.voir?(n.querySelectorAll(`[data-vue-essai]`).forEach(e=>{e.hidden=e.dataset.vueEssai!==r.dataset.voir}),n.querySelectorAll(`[data-voir]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===r)))):r.classList.contains(`ev-cta`)&&t.demo?(p(),t.versVisage()):(r.classList.contains(`ev-reessayer`)||r.classList.contains(`ev-lancer`))&&o&&!t.demo&&(r.classList.contains(`ev-lancer`)&&(t.accord=!0),d(o,t.photos)))});for(let e of[`pointerdown`,`pointerup`,`wheel`,`touchstart`])n.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return{essayer:f,fermer:p,ouvert:()=>!n.hidden}}var Uc=(e,t)=>e[t],Wc=e=>Math.hypot(e[152].x-e[10].x,e[152].y-e[10].y),Gc=(e,t,n)=>({x:e[t].x+(e[t].x-e[t===10?152:10].x)*n,y:e[t].y+(e[t].y-e[t===10?152:10].y)*n}),Kc={hair:{centres:e=>[Gc(e,10,.16)],rayon:.3},forehead:{centres:e=>[Uc(e,151)],rayon:.2},temples:{centres:e=>[Uc(e,54),Uc(e,284)],rayon:.1},brows:{centres:e=>[Uc(e,105),Uc(e,334)],rayon:.1},eyes:{centres:e=>[Uc(e,159),Uc(e,386)],rayon:.1},nose:{centres:e=>[Uc(e,4)],rayon:.13},cheeks:{centres:e=>[Uc(e,205),Uc(e,425)],rayon:.14},mouth:{centres:e=>[Uc(e,13)],rayon:.12},chin:{centres:e=>[Uc(e,175)],rayon:.1},jaw:{centres:e=>[Uc(e,172),Uc(e,397)],rayon:.1},ears:{centres:e=>[Uc(e,234),Uc(e,454)],rayon:.09},neck:{centres:e=>[Gc(e,152,.2)],rayon:.18}};function qc(e,t,n,r=1){if(e.length<478)return null;let i=Wc(e),a=null,o=1/0;for(let[s,c]of Object.entries(Kc))for(let l of c.centres(e,i)){let e=Math.hypot((t-l.x)*r,n-l.y)/i;e<=c.rayon&&e/c.rayon<o&&(o=e/c.rayon,a=s)}return a}function Jc(e,t,n){let r=document.createElement(`div`);r.className=`pc`,r.innerHTML=`<div class="pc-cadre"><img class="pc-img" alt="" decoding="async"/><canvas class="pc-maille" aria-hidden="true"></canvas></div><p class="pc-mention">${n.mention}</p>`,e.appendChild(r),e.dataset.photo=`1`;let i=r.querySelector(`.pc-cadre`),a=r.querySelector(`.pc-img`),o=r.querySelector(`.pc-maille`),s=o.getContext(`2d`),c=0,l=null,u=performance.now(),d=0;function f(){let e=i.clientWidth,t=i.clientHeight,n=a.naturalWidth||1,r=a.naturalHeight||1;return{W:e,H:t,s:e/n,iw:n,ih:r,ox:0,oy:0}}function p(){let e=f(),r=Math.min(2,devicePixelRatio||1),i=t[c].points;if((o.width!==Math.round(e.W*r)||o.height!==Math.round(e.H*r))&&(o.width=Math.round(e.W*r),o.height=Math.round(e.H*r)),s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,e.W,e.H),i.length<478||!a.naturalWidth)return;let d=t=>e.ox+t.x*e.iw*e.s,p=t=>e.oy+t.y*e.ih*e.s,m=Wc(i)*e.ih*e.s,h=l?Kc[l]:null,g=h?h.centres(i,Wc(i)):[],_=h?h.rayon*m:0,v=n.reduit?1:.85+.15*Math.sin((performance.now()-u)/420);for(let e of g){let t=s.createRadialGradient(d(e),p(e),0,d(e),p(e),_*1.25);t.addColorStop(0,`rgba(255,255,255,${.34*v})`),t.addColorStop(1,`rgba(255,255,255,0)`),s.fillStyle=t,s.beginPath(),s.arc(d(e),p(e),_*1.25,0,7),s.fill()}for(let e of i){let t=g.some(t=>Math.hypot(d(e)-d(t),p(e)-p(t))<=_);s.fillStyle=t?`rgba(255,255,255,${.95*v})`:l?`rgba(255,255,255,.16)`:`rgba(255,255,255,.34)`,s.beginPath(),s.arc(d(e),p(e),t?1.5:.9,0,7),s.fill()}}let m=()=>{p(),d=l&&!n.reduit?requestAnimationFrame(m):0};function h(e){c=Math.max(0,Math.min(t.length-1,e)),a.src=t[c].src,a.alt=`Personne fictive, ${t[c].nom.toLowerCase()}`,r.dataset.vue=String(c)}function g(e){l=e&&Kc[e]?e:null,r.dataset.zone=l??``,cancelAnimationFrame(d),m()}a.addEventListener(`load`,()=>{i.style.setProperty(`--ar`,`${a.naturalWidth} / ${a.naturalHeight}`),p()}),new ResizeObserver(p).observe(i),r.addEventListener(`click`,e=>{let r=f(),a=i.getBoundingClientRect(),o=(e.clientX-a.left-r.ox)/(r.iw*r.s),s=(e.clientY-a.top-r.oy)/(r.ih*r.s),l=qc(t[c].points,o,s,r.iw/r.ih);l&&n.surZone(l)});for(let e of[`pointerdown`,`pointerup`,`wheel`,`touchstart`])r.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return h(0),{montrerVue:h,montrerZone:g,vue:()=>c,element:r}}var Yc={face:{taille:[767,852],points:[[.4726,.6679],[.4617,.5973],[.4671,.6179],[.4434,.5222],[.4604,.5746],[.4607,.544],[.464,.4691],[.314,.4594],[.4639,.4111],[.4633,.3802],[.4619,.2589],[.4731,.676],[.4742,.6836],[.4747,.6896],[.4755,.6901],[.4753,.7011],[.4759,.7144],[.4763,.7279],[.4781,.746],[.4634,.6087],[.4452,.6087],[.2406,.3676],[.3767,.4788],[.3538,.4812],[.3322,.4808],[.3061,.468],[.3962,.4741],[.3361,.4121],[.3652,.4149],[.3117,.4172],[.2977,.4269],[.2899,.482],[.4028,.7764],[.307,.4528],[.2406,.4655],[.2664,.4649],[.3626,.5742],[.4473,.6638],[.4515,.6835],[.4241,.6712],[.4082,.679],[.4329,.6848],[.4178,.6871],[.382,.7084],[.4439,.5974],[.4397,.5749],[.2663,.4078],[.4054,.5169],[.4046,.5903],[.404,.578],[.299,.5711],[.4412,.5466],[.3121,.388],[.2831,.3931],[.2533,.328],[.4138,.412],[.3906,.4262],[.3654,.6887],[.288,.6677],[.4211,.603],[.4364,.6091],[.3885,.6921],[.394,.6914],[.2721,.3771],[.4064,.5999],[.3547,.3938],[.3491,.3729],[.3307,.2751],[.2629,.3519],[.3419,.3213],[.2562,.3963],[.2478,.3829],[.4487,.6744],[.4287,.6785],[.4129,.6827],[.4267,.6069],[.3914,.6917],[.4011,.6957],[.3973,.6914],[.4249,.5962],[.4219,.6899],[.4368,.6887],[.4545,.6889],[.4501,.7452],[.4502,.726],[.4504,.7123],[.4521,.6998],[.4548,.6891],[.4219,.6895],[.4171,.6945],[.4126,.7012],[.4092,.7087],[.386,.6537],[.2576,.5588],[.4652,.6144],[.4107,.6904],[.4059,.6933],[.4418,.6173],[.4154,.6119],[.4391,.6136],[.383,.5305],[.3464,.5455],[.4018,.5879],[.2813,.2967],[.2923,.3306],[.3034,.3677],[.4003,.7222],[.404,.3822],[.3972,.3191],[.3893,.2634],[.3158,.4767],[.2702,.4972],[.4089,.4689],[.28,.437],[.419,.5024],[.4117,.5824],[.2532,.511],[.2816,.5145],[.3067,.5238],[.3485,.5201],[.3804,.5106],[.4033,.5006],[.4432,.4748],[.2604,.5584],[.2651,.434],[.4528,.6081],[.4095,.5406],[.2407,.461],[.4199,.4889],[.4016,.5883],[.2953,.454],[.4129,.5672],[.2713,.6112],[.4103,.4608],[.4251,.5541],[.3216,.7247],[.3298,.7453],[.2533,.5589],[.2982,.6946],[.2431,.4211],[.4014,.7961],[.4569,.614],[.3906,.5574],[.2534,.4672],[.3333,.4676],[.3521,.4686],[.3974,.7002],[.2711,.6023],[.4411,.8233],[.3831,.7932],[.3587,.7738],[.4621,.3174],[.4837,.8273],[.3717,.4663],[.3906,.4633],[.4041,.4624],[.2536,.4283],[.3872,.4423],[.3663,.4343],[.3455,.4328],[.3268,.4368],[.3163,.4428],[.2377,.4102],[.3215,.464],[.4692,.6354],[.4061,.6425],[.4197,.5993],[.4417,.6361],[.4647,.4394],[.3481,.753],[.374,.7742],[.4367,.811],[.3077,.7125],[.403,.4535],[.4305,.5106],[.4813,.8154],[.4093,.8104],[.2661,.6069],[.4371,.6892],[.4326,.6967],[.4292,.7069],[.427,.7193],[.4226,.7358],[.4057,.6891],[.4008,.6877],[.3967,.6858],[.3718,.6697],[.2921,.6167],[.4311,.4869],[.4219,.4443],[.4111,.446],[.4105,.6907],[.2985,.6669],[.4372,.4453],[.4116,.7559],[.4619,.5186],[.4431,.4996],[.4626,.495],[.4192,.5467],[.4794,.7959],[.4789,.7701],[.4437,.7674],[.3639,.7166],[.3828,.6047],[.3864,.7393],[.3301,.6001],[.3622,.6258],[.3171,.6346],[.4374,.7923],[.4108,.5595],[.349,.7314],[.3765,.7554],[.3446,.6913],[.2813,.6392],[.3224,.692],[.2795,.6526],[.3477,.6535],[.4207,.5251],[.4181,.5924],[.4107,.5976],[.424,.5775],[.4019,.4231],[.361,.4074],[.3259,.4039],[.2994,.4088],[.2838,.4196],[.2826,.4589],[.2438,.5121],[.3007,.4922],[.3219,.4993],[.3511,.499],[.3795,.4935],[.4013,.4862],[.4157,.4795],[.2483,.5093],[.4135,.6034],[.4296,.5321],[.4302,.5938],[.4423,.6044],[.4317,.5972],[.4205,.6098],[.4458,.6067],[.4499,.6117],[.417,.4621],[.4264,.4674],[.4313,.472],[.3109,.4479],[.2914,.4386],[.482,.5212],[.6429,.4503],[.486,.6076],[.7426,.352],[.5767,.4726],[.6006,.4743],[.6245,.4729],[.6543,.4588],[.5546,.4691],[.6126,.4015],[.5819,.4068],[.6401,.4054],[.6577,.415],[.6767,.4724],[.5647,.7768],[.6512,.4429],[.7492,.4532],[.7062,.4542],[.5892,.57],[.4994,.6618],[.4984,.6819],[.527,.6681],[.5475,.6753],[.5202,.6828],[.5388,.6839],[.5818,.7066],[.4801,.5964],[.4825,.5743],[.692,.3944],[.5397,.5137],[.5334,.5871],[.5352,.575],[.6657,.5641],[.4815,.5452],[.6306,.3743],[.6669,.379],[.7162,.3121],[.5185,.4076],[.5563,.4202],[.5984,.6852],[.7263,.6646],[.516,.6003],[.4998,.6068],[.5723,.6876],[.5668,.6874],[.6802,.3623],[.5347,.5966],[.5822,.3838],[.5857,.3621],[.6084,.264],[.6966,.3371],[.5933,.311],[.7062,.3827],[.7242,.3687],[.4994,.6729],[.5235,.6759],[.5433,.6797],[.5116,.6041],[.5702,.6874],[.5593,.693],[.5639,.6876],[.507,.5937],[.5353,.6868],[.5178,.6867],[.4973,.688],[.5073,.7443],[.5045,.7254],[.5027,.712],[.5008,.6988],[.4979,.6893],[.5363,.6878],[.5409,.6924],[.5458,.6993],[.5503,.7066],[.5663,.6503],[.7534,.5504],[.5499,.6877],[.5538,.6904],[.4945,.6154],[.5275,.6093],[.497,.6118],[.5664,.5259],[.6081,.5401],[.5403,.5847],[.6731,.2819],[.6549,.3165],[.6391,.3535],[.5614,.7214],[.5252,.3763],[.5314,.3137],[.54,.2572],[.6436,.4676],[.7033,.4878],[.5402,.4652],[.6814,.4259],[.5218,.4998],[.5205,.5798],[.7281,.501],[.6867,.5055],[.6547,.516],[.6071,.514],[.5711,.5059],[.5441,.4967],[.4872,.4733],[.7219,.5507],[.7004,.4222],[.4742,.6072],[.5343,.5377],[.7611,.448],[.5241,.4858],[.5437,.5852],[.6655,.4438],[.5216,.5646],[.7426,.6056],[.5392,.4572],[.5027,.5523],[.6694,.7246],[.6715,.7465],[.7445,.5507],[.6996,.6928],[.7383,.4078],[.5709,.797],[.4737,.6131],[.5574,.5537],[.7264,.4561],[.6206,.4586],[.6014,.4603],[.564,.6964],[.7163,.596],[.5299,.8242],[.6014,.7957],[.6335,.776],[.5803,.4593],[.5607,.4579],[.5466,.4579],[.7187,.4158],[.5633,.4373],[.5846,.4275],[.6062,.4246],[.6259,.4273],[.6388,.4332],[.7557,.3952],[.6338,.455],[.5407,.6396],[.5159,.5967],[.4982,.6344],[.6361,.7533],[.6049,.7758],[.5289,.812],[.7019,.7122],[.5469,.4494],[.5024,.509],[.5675,.8123],[.7353,.6016],[.5189,.688],[.5228,.6959],[.527,.7062],[.53,.7178],[.5373,.7351],[.5537,.686],[.5578,.6837],[.562,.682],[.5866,.6667],[.6837,.6112],[.5043,.4848],[.5208,.441],[.5357,.4421],[.5487,.6874],[.687,.6636],[.4968,.4433],[.5527,.7557],[.4847,.4986],[.5176,.544],[.5164,.7679],[.6058,.7152],[.5673,.601],[.5814,.7383],[.6293,.5953],[.5935,.6218],[.6502,.6298],[.525,.7927],[.531,.5566],[.6269,.7306],[.5967,.7554],[.6239,.6878],[.7094,.6342],[.6559,.6899],[.7235,.6491],[.6135,.6498],[.518,.5225],[.5128,.5897],[.5258,.5949],[.5026,.5754],[.5403,.4183],[.582,.3984],[.6197,.3924],[.6505,.3963],[.6714,.4068],[.6831,.4489],[.7502,.5019],[.663,.4837],[.6373,.4915],[.6043,.4925],[.5729,.4882],[.5485,.4821],[.5306,.4764],[.7595,.4982],[.5256,.6003],[.5007,.53],[.4966,.5919],[.4868,.603],[.4973,.5956],[.5203,.6071],[.4818,.6054],[.481,.6112],[.5304,.4586],[.5175,.4647],[.5091,.4697],[.6458,.4382],[.6679,.4275],[.3586,.449],[.3833,.4485],[.3583,.4289],[.3337,.4496],[.3591,.4701],[.6067,.4412],[.6318,.4402],[.6058,.4206],[.5811,.4418],[.6066,.4621]]},vue0:{taille:[725,805],points:[[.2565,.6675],[.2213,.5875],[.2541,.6128],[.2268,.5116],[.2185,.5642],[.2277,.5341],[.2607,.4585],[.1834,.449],[.2675,.3978],[.2647,.3672],[.2757,.2559],[.258,.676],[.2622,.6836],[.267,.6893],[.2678,.6907],[.2649,.7012],[.2643,.7138],[.2674,.7265],[.2813,.748],[.2299,.6011],[.2273,.602],[.185,.3678],[.2281,.4683],[.212,.4712],[.1979,.4711],[.1852,.4564],[.2402,.4626],[.1928,.4015],[.2135,.4046],[.1775,.4056],[.1712,.4147],[.1823,.4716],[.2431,.7725],[.1807,.4409],[.1891,.4613],[.18,.4538],[.1991,.5648],[.2399,.6631],[.2501,.6832],[.2304,.6684],[.2282,.6766],[.2435,.6839],[.2403,.6861],[.2264,.7057],[.2088,.5874],[.2049,.5642],[.1594,.3973],[.2313,.507],[.2057,.5808],[.2092,.5675],[.1691,.5607],[.215,.5362],[.1704,.3756],[.1588,.382],[.1769,.3282],[.2311,.395],[.2327,.4149],[.2153,.6853],[.2519,.663],[.2192,.5952],[.2303,.6025],[.2368,.6923],[.2403,.6912],[.1578,.3677],[.2137,.5907],[.1926,.3788],[.1877,.3595],[.197,.2752],[.1658,.3486],[.1919,.3161],[.1609,.3877],[.1699,.3805],[.2434,.6742],[.2364,.6771],[.2337,.6812],[.2252,.5996],[.2386,.6918],[.2383,.6952],[.242,.6909],[.21,.5891],[.2464,.6887],[.25,.6879],[.2565,.6885],[.2617,.7454],[.2516,.7234],[.2494,.7108],[.2519,.6996],[.2573,.6897],[.2471,.6901],[.2422,.6945],[.2389,.7001],[.237,.7065],[.2104,.6478],[.2396,.5552],[.2423,.6081],[.2451,.6907],[.2412,.6933],[.2358,.6111],[.2247,.604],[.2329,.6074],[.2189,.5205],[.1949,.536],[.2129,.5776],[.1802,.2967],[.1726,.3264],[.1667,.3575],[.2346,.7198],[.2209,.3665],[.2227,.3135],[.2267,.2629],[.1894,.4666],[.178,.487],[.2472,.4562],[.1709,.4253],[.2377,.4925],[.2009,.5727],[.1706,.5037],[.1737,.5049],[.18,.5143],[.2034,.5103],[.2235,.4999],[.2358,.4896],[.2471,.4639],[.1667,.5495],[.1698,.4235],[.2226,.6004],[.2265,.5306],[.2194,.4594],[.2444,.478],[.2196,.5785],[.1789,.4411],[.2082,.5566],[.2463,.6067],[.2494,.4482],[.2092,.5436],[.2229,.7183],[.2493,.7409],[.1946,.5538],[.2178,.6883],[.1803,.4183],[.2464,.7938],[.2358,.6075],[.2176,.5475],[.1833,.4576],[.1952,.4587],[.2088,.4592],[.2368,.6993],[.1781,.5938],[.2741,.8278],[.2552,.7913],[.2525,.7701],[.2672,.3109],[.3035,.8369],[.2236,.4564],[.2371,.4524],[.2459,.4502],[.173,.4199],[.234,.4321],[.2184,.4244],[.2012,.4212],[.1874,.4235],[.1814,.4293],[.1995,.4095],[.1875,.4548],[.2579,.631],[.2188,.636],[.2142,.5916],[.2366,.631],[.2708,.4283],[.2314,.7471],[.24,.7696],[.261,.8122],[.2517,.7079],[.2443,.4417],[.2313,.5005],[.2908,.8211],[.2601,.8111],[.2046,.6013],[.2507,.6899],[.2451,.6964],[.242,.7052],[.2412,.7167],[.246,.7344],[.2397,.6884],[.2348,.687],[.2308,.6846],[.2086,.6649],[.176,.6071],[.2429,.4769],[.2519,.4313],[.2481,.4332],[.2447,.6897],[.1967,.6595],[.2542,.4318],[.2463,.7525],[.2393,.5085],[.236,.4889],[.2494,.4848],[.2213,.5362],[.2849,.7984],[.2838,.7716],[.2614,.7661],[.2194,.7118],[.21,.5959],[.2334,.7348],[.1817,.5905],[.1987,.6178],[.1829,.6259],[.2572,.7912],[.2218,.549],[.2187,.7253],[.2336,.7501],[.2054,.6857],[.1913,.6315],[.202,.6854],[.2133,.6466],[.1966,.6468],[.2299,.5151],[.2038,.584],[.2085,.589],[.2004,.5673],[.2343,.4089],[.2046,.3952],[.1818,.3924],[.1671,.3969],[.1637,.4077],[.1798,.4474],[.1901,.5076],[.1834,.4822],[.1923,.4898],[.2091,.4889],[.2276,.4827],[.2405,.4747],[.2484,.4678],[.2333,.5068],[.2158,.595],[.2219,.5217],[.2031,.5848],[.2186,.5972],[.2104,.5903],[.224,.6021],[.2189,.5992],[.2308,.605],[.2523,.4492],[.2548,.4554],[.2516,.4605],[.1798,.435],[.1724,.426],[.2578,.5116],[.4476,.4443],[.2614,.6029],[.6221,.3409],[.3851,.4655],[.4061,.4673],[.4307,.4662],[.4673,.4528],[.3667,.4609],[.4097,.3921],[.3826,.3958],[.4382,.3967],[.46,.4069],[.4976,.468],[.3742,.7867],[.4586,.4373],[.6314,.4504],[.5383,.4506],[.3873,.567],[.2807,.663],[.2855,.6829],[.3141,.6707],[.3411,.6778],[.3125,.6843],[.3371,.6855],[.3947,.7115],[.2382,.5879],[.2389,.565],[.4977,.3877],[.3438,.5065],[.3175,.5834],[.3245,.5702],[.474,.5638],[.2474,.5359],[.416,.3616],[.4597,.3695],[.5647,.3],[.3109,.3903],[.3632,.4078],[.4115,.6896],[.6548,.6853],[.3035,.5978],[.2865,.604],[.3797,.6894],[.3743,.6888],[.4785,.3536],[.3267,.5939],[.3669,.3682],[.3674,.347],[.4138,.254],[.5176,.3272],[.385,.3002],[.5222,.3776],[.5701,.3613],[.2824,.6741],[.3121,.6778],[.3385,.6818],[.3009,.602],[.3771,.6891],[.3623,.6936],[.372,.6889],[.2792,.5892],[.337,.6877],[.3138,.6875],[.2895,.6885],[.3099,.7472],[.2942,.7241],[.2904,.7117],[.2898,.6992],[.2898,.6902],[.3377,.6886],[.34,.6925],[.3432,.6988],[.3475,.7055],[.3646,.6513],[.6914,.5582],[.3567,.6889],[.3582,.6914],[.2813,.6126],[.3248,.6078],[.2835,.6092],[.3701,.5198],[.4078,.5358],[.3348,.5809],[.496,.2698],[.4574,.3059],[.4258,.3416],[.3701,.7265],[.3114,.3597],[.3248,.3047],[.3434,.2505],[.4532,.4615],[.5328,.4853],[.3542,.4557],[.4948,.42],[.3239,.4917],[.2925,.574],[.575,.5009],[.5049,.5024],[.462,.5114],[.4112,.5074],[.3778,.4978],[.3527,.4873],[.2821,.4631],[.5682,.5539],[.5217,.4171],[.2395,.6003],[.3353,.5312],[.6851,.4445],[.3322,.4754],[.3452,.5821],[.4798,.4378],[.3011,.558],[.682,.6201],[.3556,.448],[.2726,.5444],[.5221,.7432],[.5501,.7709],[.6374,.5576],[.5724,.7116],[.6053,.4019],[.3863,.8115],[.2499,.6073],[.3591,.5489],[.5729,.4539],[.4214,.4521],[.4031,.454],[.3671,.6969],[.5699,.6034],[.3492,.8386],[.4422,.8172],[.4892,.7993],[.3859,.4531],[.3718,.4509],[.3613,.4494],[.5534,.4115],[.3707,.4259],[.3871,.4165],[.4056,.4154],[.4251,.4195],[.4397,.4261],[.6603,.3865],[.4357,.4488],[.3354,.639],[.2986,.5937],[.284,.6318],[.4747,.7714],[.4326,.793],[.3366,.8219],[.6069,.7361],[.3602,.4394],[.291,.5002],[.3947,.8308],[.633,.614],[.3143,.6887],[.3158,.6959],[.3186,.7055],[.3221,.716],[.342,.7391],[.3585,.6875],[.3608,.6854],[.3642,.6838],[.3913,.6689],[.5104,.6164],[.3024,.4757],[.3308,.4288],[.3487,.4302],[.3563,.6885],[.5325,.6757],[.3008,.43],[.3605,.7625],[.2694,.4887],[.306,.5368],[.3196,.7717],[.4228,.7237],[.369,.5997],[.395,.7467],[.4287,.5954],[.3933,.6223],[.4611,.634],[.3278,.7987],[.3279,.5505],[.4522,.7438],[.4146,.7676],[.4405,.6948],[.569,.6457],[.485,.7013],[.6165,.666],[.4195,.6527],[.3133,.515],[.2836,.5848],[.3083,.5918],[.2645,.568],[.3427,.4043],[.3761,.386],[.4107,.3815],[.4444,.3864],[.4733,.3988],[.5056,.4442],[.6373,.5038],[.4776,.4786],[.4465,.4855],[.4112,.4854],[.3819,.4803],[.3605,.473],[.3435,.4666],[.6922,.5001],[.3145,.598],[.2805,.5216],[.2581,.5855],[.2552,.5978],[.2644,.5907],[.3132,.6054],[.2478,.5993],[.2563,.6063],[.3459,.4485],[.3299,.4538],[.3162,.4582],[.4496,.4317],[.4768,.4209],[.1978,.4389],[.2139,.4386],[.1981,.421],[.1839,.4393],[.1987,.458],[.3963,.4323],[.4172,.4319],[.3968,.4128],[.3778,.4325],[.3962,.4525]]}},Xc=e({}),X=(e,t=document)=>t.querySelector(e),Zc=matchMedia(`(prefers-reduced-motion: reduce)`).matches,Qc={obs:`Observé`,doute:`À confirmer`,manque:`Non visible`},$c={o:`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>`,c:`<path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v15H7.5A1.5 1.5 0 0 1 6 18.5z"/><path d="M9.5 8h5.5M9.5 11.5h5.5"/>`,k:`<path d="M12 3.5l2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>`,d:`<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>`,v:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,f:`<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 15.5h5"/>`},el=(e,t)=>`<span class="kp s ${t}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${$c[e]}</svg></span>`,Z=window.__avirsoPerso??null,tl=m.parcours??rn(null,d,[...m.atouts,...m.attention],u.resume);window.__avirsoParcours=tl;var nl=Z?Z.guide??null:dc,rl=nl&&Array.isArray(nl.chapitres)?Fs(nl.profil??{},nl.chapitres):[],il=rl.length>0&&Array.isArray(nl?.ouverture?.phrases),al={hair:`cheveux`,cheeks:`peau`,nose:`peau`,forehead:`peau`,temples:`peau`,mouth:`peau`,chin:`peau`,jaw:`peau`,eyes:`regard`,brows:`regard`,ears:`lunettes`,neck:`couleurs`},ol=m.visagiste??(Z?null:hc);function sl(e){let n=e=>e.autres.length?`Autres pistes : ${e.autres.map(e=>e.nom).join(`, `)}.`:``,r=(e,n)=>n.id===`aucune`?``:`<button class="pc-essayer" data-essayer="${e}" data-id="${t(n.id)}">${Z?`Essayer sur ma photo`:`Essayer sur votre photo`}</button>`,i=e=>`<ul class="vi-pastilles">${e.map(e=>`<li><i class="vi-pastille" style="background:${/^#[0-9A-Fa-f]{6}$/.test(e.hex)?e.hex:`#ccc`}"></i>${t(e.nom)}</li>`).join(``)}</ul>`,a=[];e.coupe&&a.push({picto:`coupe`,titre:`Coupe : ${e.coupe.nom}`,constat:e.coupe.pourquoi,consequence:n(e.coupe),action:``,html:r(`coupe`,e.coupe)}),e.couleur&&a.push({picto:`couleur`,titre:`Couleur : ${e.couleur.nom}`,constat:e.couleur.pourquoi,consequence:n(e.couleur),action:``,html:r(`couleur`,e.couleur)}),e.barbe&&a.push({picto:`barbe`,titre:`Barbe : ${e.barbe.nom}`,constat:e.barbe.pourquoi,consequence:n(e.barbe),action:``,html:r(`barbe`,e.barbe)}),e.lunettes&&a.push({picto:`lunettes`,titre:`Lunettes : monture ${e.lunettes.nom.toLowerCase()}`,constat:e.lunettes.pourquoi,consequence:n(e.lunettes),action:`Chez l’opticien, la monture ne dépasse pas la largeur du visage aux tempes et son bord haut ne monte pas au-dessus des sourcils.`}),e.vetements&&a.push({picto:`vetements`,titre:`Vêtements : vos couleurs`,constat:e.vetements.pourquoi,consequence:``,action:``,html:i(e.vetements.couleurs)+(e.vetements.eviter.length?`<p class="vi-st">Moins flatteuses</p>${i(e.vetements.eviter)}`:``)}),e.outils?.length&&a.push({picto:`outils`,titre:`Outils : ${e.outils.length} pour vos cheveux${e.outils.some(e=>/barbe|tondeuse/.test(e.id))?` et votre barbe`:``}`,constat:`Choisis selon la texture de vos cheveux et votre barbe.`,consequence:``,action:``,html:`<ul class="vi-outils-l">${e.outils.map(e=>`<li><b>${t(e.nom)}</b> ${t(e.pourquoi)}${ll(e.id)}</li>`).join(``)}</ul>${e.outils.some(e=>ll(e.id))?cl:``}`});let o=[e.coupe&&`Coupe : ${e.coupe.nom}`,e.couleur&&`Couleur : ${e.couleur.nom}`,e.barbe&&`Barbe : ${e.barbe.nom}`,e.lunettes&&`Monture ${e.lunettes.nom.toLowerCase()}`].filter(Boolean),s=`<h3 class="pc-fin-t">Ce qu’il vous faut</h3>
    ${o.length?`<ul class="pc-fin-actions">${o.map(e=>`<li><span>${t(e)}</span></li>`).join(``)}</ul>`:``}
    ${e.outils?.length?`<p class="pc-fin-st">Les outils</p><ul class="vi-outils">${e.outils.map(e=>`<li><b>${t(e.nom)}</b></li>`).join(``)}</ul>`:``}
    <p class="pc-bientot">Sélection partenaire bientôt disponible</p>`;return`<p class="vi-mention">${Z?`Recommandations rédigées par un modèle d’IA à partir de vos photos, choisies dans des listes sourcées : un avis, pas une promesse.`:`Exemple de recommandations d’un modèle d’IA, choisies dans des listes sourcées.`}</p>${pc({sujets:a,fin:s})}`}var cl=`<p class="pc-sans">Exemples du marché, cités sans partenariat ni prix : vérifiez la liste d’ingrédients avant d’acheter.</p>`;function ll(e){let n=Is[e]??[];return n.length?`<ul class="pc-exemples">${n.map(e=>`<li><span><b>${t(e.marque)}</b> ${t(e.produit)}${e.coreenne?` <em>· marque coréenne</em>`:``}</span><small>${t(e.critere)} · <a href="${t(e.url)}" target="_blank" rel="noopener">${t(e.source)}</a></small></li>`).join(``)}</ul>`:``}function ul(e){let n=on(e);return`${e.length?`<p class="pc-fin-st">Les produits qu’il vous faut</p><ul class="pc-fin-produits">${e.map(e=>`<li><b>${t(p[e].type)}</b><span>${t(p[e].texture)}</span>${p[e].choisir?`<span class="pc-choisir"><i>Choisir</i> ${t(p[e].choisir)}</span>`:``}${ll(e)}</li>`).join(``)}</ul>${e.some(e=>ll(e))?cl:``}`:``}
    ${n.length?`<ul class="pc-offres">${n.map(e=>`<li><a href="${t(e.url)}" target="_blank" rel="sponsored noopener">${t(e.nom)}<span>${t(e.partenaire)} · ${t(e.prix)} (relevé ${t(e.releve)})</span></a><small>Lien partenaire : AVIRSO peut toucher une commission</small></li>`).join(``)}</ul>`:e.length?`<p class="pc-bientot">Sélection partenaire bientôt disponible</p>`:``}`}var dl=e=>[...new Set(e)].sort((e,t)=>Number(p[t].famille===`Soin`)-Number(p[e].famille===`Soin`));function fl(){let e=dl(tl.sujets.map(e=>e.produit).filter(e=>!!e));return`<h3 class="pc-fin-t">Ce qu’il vous faut</h3>
    <ul class="pc-fin-actions">${tl.sujets.filter(e=>e.action).map(e=>`<li><span class="ap-sym petit" data-sym="${e.picto}"></span><span>${t(e.action)}</span></li>`).join(``)}</ul>
    ${ul(e)||`<p class="pc-bientot">Sélection partenaire bientôt disponible</p>`}`}var pl=Z?.essai?Z.essai.synth:Z?`/ma-synthese.html`:`./synthese-exemple.html`,ml=Z&&il?{scene:Z.essai?`Ton visage en 3D (aperçu).`:`Ton visage en 3D (estimation).`,sur:Z.essai?`Ton visage · aperçu 3D`:`Ton visage · estimation 3D`,bilan:`Ton rendez-vous visagiste`,atouts:`À retenir`,attention:`À surveiller`,titre:`Ton visage, chapitre par chapitre.`,promesse:`Ce que je vois, ce que ça veut dire, ce que je te conseille.`,mention:Z.essai?.mention??`Estimation 3D : crâne, oreilles et nuque ne sont pas les tiens ; cheveux non reconstitués.`,releve:`Dans cette zone`,mesure:`Relevé sur tes photos`,pourquoi:`Pourquoi`,synth:`Voir ma synthèse`,synthZone:`dans ma synthèse`,storage:`avirso.moi.`}:Z?{scene:`Votre visage en 3D (estimation).`,sur:Z.essai?`Votre visage · aperçu 3D`:`Votre visage · estimation 3D`,bilan:Z.ia?`Votre analyse`:`Votre visage`,atouts:Z.ia?`À retenir`:`Vos proportions`,attention:`À surveiller`,titre:`Votre visage, zone par zone.`,promesse:Z.ia?`Votre analyse, puis les conseils choisis pour vous, zone par zone.`:`Vos proportions relevées et les conseils valables pour chaque zone.`,mention:Z.essai?.mention??`Estimation 3D : crâne, oreilles et nuque ne sont pas les vôtres ; cheveux non reconstitués.`,releve:`Dans cette zone`,mesure:`Relevé sur vos photos`,pourquoi:`Pourquoi`,synth:`Voir ma synthèse`,synthZone:`dans ma synthèse`,storage:`avirso.moi.`}:{scene:`Visage fictif en 3D.`,sur:`Exemple · visage fictif`,bilan:`Ton rendez-vous visagiste`,atouts:`Tes atouts`,attention:`À surveiller`,titre:`Découvre ce qui rend ton visage singulier.`,promesse:`Explore ses caractéristiques et les conseils qui peuvent en découler.`,mention:`Exemple sur un visage fictif · le tien : environ trois minutes`,releve:`Ce qu’on a relevé`,mesure:`Mesure sur le modèle`,pourquoi:`Pourquoi pour toi`,synth:`Voir la synthèse complète`,synthZone:`dans la synthèse de l’exemple`,storage:`avirso.`},hl=Object.keys(d);document.body.classList.add(`av-body`,`ac-body`);try{sessionStorage.setItem(`avirso.origine`,location.pathname+location.search)}catch{}var gl=(()=>{if(Zc||Z)return!1;try{return!sessionStorage.getItem(`avirso.intro`)}catch{return!0}})();X(`#app`).innerHTML=`
<main class="ac qv${gl?` intro i-contour`:` i-fin`}${il?` gd-page`:``}">
  <div class="ac-fond" aria-hidden="true"><i class="f1"></i><i class="f2"></i><i class="f3"></i><i class="f4"></i><i class="f5"></i><i class="halo"></i><i class="sol"></i></div>
  <div class="ac-stage" id="stage" role="img" aria-label="${ml.scene} ${il?`Fais glisser ou utilise les boutons Gauche, Face, Droite pour le tourner ; touche une zone pour ouvrir son chapitre.`:`Faites glisser ou utilisez les boutons Gauche, Face, Droite pour le tourner ; touchez une zone, ou utilisez « Choisir une zone ».`}"></div>
  <div class="ap-projecteur" id="projecteur" aria-hidden="true"></div>
  <div class="ap-attente" id="attente" role="status" aria-live="polite"><span class="ap-modele-pt" aria-hidden="true"></span><span>Chargement du visage…</span></div>
  <div class="ac-reperes" id="reperes" aria-hidden="true"></div>
  <svg class="ac-trait" aria-hidden="true"><path id="trait-p" pathLength="1"/><circle id="trait-c" r="2.6" cx="-20" cy="-20"/></svg><span class="ac-point" id="point" hidden><i></i></span>
  <header class="ac-head">
    <div class="ac-marque"><span class="kl-boule" aria-hidden="true"></span><span><b>AVIRSO</b><small>Visagiste 3D</small></span></div>
    <h1 class="ac-titre">${ml.titre}</h1>
  </header>
  ${il?`<button class="ap-b-plan ap-plan-flottant" id="plan-ouvrir">Ma fiche</button>`:`<button class="ap-b-plan ap-plan-flottant" id="plan-ouvrir" aria-label="Ouvrir mon plan">Plan <span id="plan-n">0</span></button>`}
  <button class="ap-passer" id="passer">Passer l’introduction</button>
  ${il?tc(rl):``}
  <section class="ap-ens" id="ens" aria-labelledby="ens-t">
    <button class="ap-ens-tete" id="ens-plier" aria-expanded="true" aria-controls="ens-corps"><span><small>${ml.sur}</small><b id="ens-t">${ml.bilan}</b></span><i aria-hidden="true"></i></button>
    <div class="ap-ens-corps" id="ens-corps">
      ${il?lc({ouverture:nl.ouverture,chapitres:rl,demo:!Z,vignette:(e,t)=>!Z&&Rc.has(`${e}-${t}`)?`./essais-demo/${e}-${t}_face.webp`:void 0}):`${ol?`<div class="vi-onglets" role="tablist" aria-label="Votre analyse"><button role="tab" data-ens-onglet="bilan" aria-selected="true">Bilan</button><button role="tab" data-ens-onglet="visagiste" aria-selected="false">Visagiste</button></div>`:``}
      <div data-ens-panneau="bilan" role="tabpanel">${pc({accroche:tl.accroche,sujets:tl.sujets,fin:fl()})}</div>
      ${ol?`<div data-ens-panneau="visagiste" role="tabpanel" hidden>${sl(ol)}</div>`:``}`}
      ${Z&&Z.limites.length?`<details class="ap-pourquoi ap-limites"><summary>Ce que ces chiffres ne disent pas</summary>${[...Z.avertissements,...Z.limites].map(e=>`<p>${t(e)}</p>`).join(``)}</details>`:``}
      ${il?``:`<a class="ap-synth" id="synth-ens" href="${pl}">${ml.synth}<span aria-hidden="true">→</span></a>`}
    </div></section>
  <div class="ac-invite-bloc" id="invite"><div class="ap-modele" id="modele" role="status" aria-live="polite"></div><p class="ac-invite"><i></i>${il?`Touche le visage pour ouvrir son chapitre`:`Touchez le visage pour explorer une zone`}</p>
    <div class="ap-commandes">${il?``:`<button class="ac-choisir" id="choisir" aria-expanded="false" aria-controls="liste-zones">Choisir une zone</button>`}
      <div class="ap-vues" role="group" aria-label="Tourner le visage"><button data-vue="-1" aria-label="Tourner le visage vers la gauche">Gauche</button><button data-vue="0" aria-label="Visage de face">Face</button><button data-vue="1" aria-label="Tourner le visage vers la droite">Droite</button></div></div>
    <div class="ap-coupes" id="coupes" role="group" aria-label="Essayer une coupe" hidden></div>
    <div class="ac-liste kl-lg" id="liste-zones" hidden>${hl.map(e=>`<button data-z="${e}"><span class="ap-sym petit" data-sym="${e}"></span>${t(d[e].titre)}</button>`).join(``)}</div></div>
  <section class="ac-carte" id="carte" hidden aria-live="polite" aria-labelledby="carte-t">
    <button class="ac-x petit" id="carte-x" aria-label="Fermer la carte">✕</button>
    <span class="ap-sym carte" id="carte-sym" data-sym="all"></span><p class="ac-carte-t" id="carte-t"></p><p class="ac-carte-a" id="carte-a"></p><p class="ac-carte-n" id="carte-n"></p>
    <button class="ac-ouvrir" id="carte-ouvrir">Explorer cette zone<i></i></button></section>
  <section class="ac-feuille" id="feuille" role="dialog" aria-modal="false" aria-labelledby="f-titre" hidden></section>
  <footer class="ac-bas" id="bas"><p class="ac-mention">${ml.mention}</p>
    ${Z?`<nav class="ap-moi" aria-label="Mon espace"><a class="ap-moi-b" href="${pl}">Ma synthèse</a>${Z.essai?`<a class="ap-moi-b" href="${Z.essai.photos}">Refaire mes photos</a>`:`<a class="ap-moi-b" href="/capture.html">Ma capture et mon compte</a>`}</nav>`:`<button class="av-cta ac-cta" id="cta"><span>Fais-le sur ton visage</span><svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`}</footer>
  <svg class="ap-guide-svg" aria-hidden="true"><path id="guide-tr"/></svg><span class="ap-guide-pt" id="guide-pt" hidden></span>
  <section class="ap-guide" id="guide" hidden aria-live="polite" aria-label="Geste guidé"></section>
  <div class="ac-voile" id="voile" hidden></div>
  <section class="ac-modale kl-lg" id="modale" role="dialog" aria-modal="true" aria-labelledby="m-titre" hidden></section>
</main>`;{let e=document.querySelector(`.ac-head`),t=document.querySelector(`.ac`),n=()=>{t.style.setProperty(`--bas-tete`,Math.round(e.getBoundingClientRect().bottom)+`px`),requestAnimationFrame(()=>{let e=document.querySelector(`#invite`),n=document.querySelector(`#ens`);if(!e||!n)return;let r=n.getBoundingClientRect().bottom,i=e.getBoundingClientRect().bottom+12;t.style.setProperty(`--ens-max`,Math.max(120,Math.min(innerHeight*.4,r-i))+`px`)})};n(),new ResizeObserver(n).observe(e),addEventListener(`resize`,n),document.fonts?.ready.then(n)}if(il){let e=document.querySelector(`.ac`),t=()=>{let t=document.querySelector(`.gd-onglets`),n=document.querySelector(`#ens`),r=document.querySelector(`#bas`);t&&e.style.setProperty(`--bas-onglets`,Math.round(t.getBoundingClientRect().bottom)+`px`),r&&e.style.setProperty(`--haut-bas`,Math.round(innerHeight-r.getBoundingClientRect().top)+`px`),n&&e.style.setProperty(`--sous-visage`,Math.round(innerHeight-n.getBoundingClientRect().top)+`px`)};t(),addEventListener(`resize`,t),document.fonts?.ready.then(t);let n=document.querySelector(`#bas`);n&&new ResizeObserver(t).observe(n)}var _l=X(`#stage`),Q,vl=null;_l.addEventListener(`pointerup`,e=>{vl=[e.clientX,e.clientY]},{capture:!0}),_l.addEventListener(`pointerdown`,()=>document.querySelectorAll(`[data-vue]`).forEach(e=>e.setAttribute(`aria-pressed`,`false`)));function yl(){if(!vl)return;let e=Q,t=_l.querySelector(`canvas`).getBoundingClientRect(),n=new Ce;n.setFromCamera(new V((vl[0]-t.left)/t.width*2-1,-((vl[1]-t.top)/t.height)*2+1),e.camera);let r=[];e.root.traverse(e=>{e instanceof H&&r.push(e)});let i=n.intersectObjects(r,!1)[0];i&&(/oeil|high-poly/i.test(i.object.name)||/oeil/i.test(i.object.parent?.name??``))?mu(`eyes`):i&&/cheveux/i.test(i.object.name)?mu(`hair`):i&&/eyebrow/i.test(i.object.name)?mu(`brows`):i&&/eyelash/i.test(i.object.name)&&mu(`eyes`)}try{Q=new Qo(_l,{onRegion:e=>mu(e),onNotice:e=>{/carte anatomique/.test(e)&&yl()}})}catch{_l.innerHTML=`<p class="ap-repli">Le visage 3D ne peut pas s’afficher sur cet appareil. Vous pouvez explorer l’exemple avec « Choisir une zone ».</p>`,Q={select:()=>void 0,regionAnchor:()=>null,resetFrame:()=>void 0}}var bl=Promise.resolve(),xl=!Z&&il&&new URLSearchParams(location.search).get(`vue`)!==`3d`,Sl=xl?(()=>{let e=Yc,t=t=>e[t].points.map(([e,t])=>({x:e,y:t}));return Jc(_l,[{src:`./essais-demo/avant_face.webp`,nom:`De face`,points:t(`face`)},{src:`./essais-demo/avant_vue0.webp`,nom:`De trois-quarts`,points:t(`vue0`)}],{reduit:Zc,mention:`Images générées par un modèle · visage fictif`,surZone:e=>{(e in d||e===`hair`)&&wd(e)}})})():null;if(Sl){let e=document.querySelector(`[data-vue="-1"]`),t=document.querySelector(`[data-vue="1"]`);e&&(e.hidden=!0),t&&(t.textContent=`Trois-quarts`,t.setAttribute(`aria-label`,`Visage de trois-quarts`))}var Cl=!1,wl=null,Tl=new URLSearchParams(location.search).get(`visage`),El=new URLSearchParams(location.search).get(`tete`)===`mh`,Dl=Tl!==`demo`,Ol=Tl===`atlas`?{glb:`/ATLAS_VISAGE_FINAL.glb`,zones:`/apercu-regions.json`,reperes:``}:{glb:`./AVIRSO_MH_FICTIF.glb`,zones:`./AVIRSO_MH_FICTIF.regions.json`,reperes:`./AVIRSO_MH_FICTIF.visage.json`};function kl(e){let t=document.querySelector(`#modele`);t&&(t.dataset.etat=e,t.innerHTML=e===`chargement`?`<span class="ap-modele-pt" aria-hidden="true"></span>Chargement du modèle détaillé…`:e===`pret`?`<button class="ap-modele-b" id="modele-afficher">Afficher le modèle détaillé</button>`:e===`echec`?(il?`Modèle détaillé indisponible. Tu peux continuer avec le modèle simplifié.`:`Modèle détaillé indisponible. Vous pouvez continuer avec le modèle simplifié.`)+` <button class="ap-modele-b" id="modele-reessayer">Réessayer</button>`:``,t.querySelector(`#modele-afficher`)?.addEventListener(`click`,()=>void Ll()),t.querySelector(`#modele-reessayer`)?.addEventListener(`click`,()=>void Bl()),dispatchEvent(new Event(`resize`)))}async function Al(){if(Z?.essai&&El&&!Z.essai.tournee){let[e,t]=await Promise.all([fetch(Ol.glb),fetch(Ol.zones)]);if(!e.ok||!t.ok)throw Error(`modèle indisponible`);return[new File([await e.blob()],`AVIRSO_MH_FICTIF.glb`,{type:`model/gltf-binary`}),new File([await t.blob()],`AVIRSO_MH_FICTIF.regions.json`,{type:`application/json`})]}if(Z?.essai)return[new File([],`photos`),new File([],`zones`)];if(Z&&!Z.essai){let e=await fetch(`/avirso_zones_flame.json`);if(!e.ok)throw Error(`carte des zones indisponible`);return[new File([Z.glb],`mon-visage.glb`,{type:`model/gltf-binary`}),new File([await e.blob()],`zones.json`,{type:`application/json`})]}let[e,t]=await Promise.all([fetch(Ol.glb),fetch(Ol.zones)]);if(!e.ok||!t.ok)throw Error(`modèle détaillé indisponible`);return[new File([await e.blob()],`AVIRSO_MH_FICTIF.glb`,{type:`model/gltf-binary`}),new File([await t.blob()],Ol.zones.slice(1),{type:`application/json`})]}var jl=0;function Ml(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#05070a`,t.fillRect(0,0,512,256);let n=(e,n,r,i,a)=>{let o=t.createLinearGradient(e,n,e,n+i);o.addColorStop(0,`rgba(255,255,255,${a})`),o.addColorStop(1,`rgba(215,228,245,${a*.7})`),t.fillStyle=o,t.filter=`blur(3px)`,t.fillRect(e,n,r,i)};n(296,52,46,62,1),n(196,70,22,34,.45);let r=new It(e);return r.mapping=303,r.colorSpace=ut,r}function Nl(){cancelAnimationFrame(jl);let e=Q,t=[],n=[],r=null;if(e.custom?.traverse(e=>{if(/^MH_Oeil_[GD]$/.test(e.name)&&t.push(e),e instanceof H&&e.morphTargetDictionary&&`clignement`in e.morphTargetDictionary&&n.push([e,e.morphTargetDictionary.clignement]),e instanceof H)for(let t of[].concat(e.material))t.name===`MH_Cornee`&&(r??=Ml(),t.color.set(`#000`),t.roughness=.05,t.metalness=0,t.envMap=r,t.envMapIntensity=1.5,t.transparent=!0,t.blending=2,t.depthWrite=!1,t.needsUpdate=!0,e.renderOrder=2),t.name===`MH_Oeil`&&(t.roughness=.38,t.needsUpdate=!0)}),!t.length||Zc)return;let i=performance.now(),a=()=>{i=performance.now()};for(let e of[`pointerdown`,`keydown`,`wheel`])addEventListener(e,a,{passive:!0});let o=new z,s=new z,c=0,l=0,u=0,d=0,f=performance.now()+900,p=performance.now()+1800,m=!1,h=()=>{if(!t[0].parent)return;let r=performance.now();r>f&&(u=(Math.random()-.5)*.07,d=(Math.random()-.5)*.04,f=r+700+Math.random()*2600);let a=r-i>1e4;a&&r<p&&p-r<400&&(p=r+400),a&&(u=d=0,f=r+1e3);let g=r-p,_=g<0?0:g<70?g/70:g<200?1-(g-70)/130:0;$===`eyes`&&(_=0),g>=200&&(p=m?r+120:r+2400+Math.random()*3800,m=!m&&Math.random()<.18),_=_*_*(3-2*_);for(let[e,t]of n)e.morphTargetInfluences&&(e.morphTargetInfluences[t]=_);e.camera.getWorldPosition(o);for(let e of t){s.copy(o),e.parent.worldToLocal(s).sub(e.position);let t=Ze.clamp(Math.atan2(s.x,s.z)*.55,-.22,.22)+u,n=Ze.clamp(-Math.atan2(s.y,Math.hypot(s.x,s.z))*.55,-.12,.12)+d;c+=(t-c)*.22,l+=(n-l)*.22,e.rotation.set(l,c,0,`YXZ`)}jl=requestAnimationFrame(h)};jl=requestAnimationFrame(h)}var Pl=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],Fl=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398];function Il(){let e=Q,t=e.meshes[0];if(!t?.geometry.index)return;let n=t.geometry,r=n.getAttribute(`position`),i=Array.from(n.index.array),a=i.length/3;if(r.count>=478)for(let[e,t]of[[Pl,468],[Fl,473]])for(let n=0;n<e.length;n++)i.push(t,e[n],e[(n+1)%e.length]);if(n.setIndex(i),n.computeVertexNormals(),r.count>=468){e.map.set(t,ls(r,i,a));return}let o=new Be().setFromBufferAttribute(r),s=(o.min.x+o.max.x)/2,c=(o.min.y+o.max.y)/2,l=(o.max.y-o.min.y)/2||1,u=new Map;for(let e=0;e<i.length/3;e++){let t=0,n=0;for(let a=0;a<3;a++)t+=r.getX(i[e*3+a]),n+=r.getY(i[e*3+a]);let o=e>=a?`eyes`:Yo((t/3-s)/l*.9,(n/3-c)/l,1);o===`scalp`&&(o=`forehead`),o!==`all`&&(u.get(o)??u.set(o,[]).get(o)).push(e)}e.map.set(t,u)}async function Ll(){if(wl){X(`#guide`).hidden||hd();{let e=$;$=null,Mu.hidden||Pu(!1),$=e}$&&Cu(),Cl&&kl(`chargement`);try{if(Z?.essai?.tournee&&Z.essai.reperer){let{installerTournee:e}=await an(async()=>{let{installerTournee:e}=await import(`./tournee3d-pAXqfhpa.js`);return{installerTournee:e}},__vite__mapDeps([4,5,3]),import.meta.url);window.__avirsoTournee=await e(Q,Z.essai.tournee,Z.essai.reperer,Z.essai.categoriser??null),Il(),window.__avirsoTournee.zones().then(()=>su())}else if(Z?.essai&&El){await Q.loadGLB(wl[0],wl[1]);let e=await(await fetch(Ol.reperes)).json(),t=Q.custom,{personnaliserMH:n}=await an(async()=>{let{personnaliserMH:e}=await import(`./teteMH-BLC0U214.js`);return{personnaliserMH:e}},__vite__mapDeps([6,3,7,8,9]),import.meta.url),r=await n(Q,t,Z.essai.tete.vues,e,Z.essai.categoriser??null);window.__avirsoTete=r,Z.essai.styles||Nd(t,r.coiffure)}else if(Z?.essai){let{installerRelief:e}=await an(async()=>{let{installerRelief:e}=await import(`./relief-h1qGJYjC.js`);return{installerRelief:e}},__vite__mapDeps([5,3]),import.meta.url);window.__avirsoRelief=await e(Q,Z.essai.tete.vues,Z.essai.decouper),Il()}else await Q.loadGLB(wl[0],wl[1])}catch{document.documentElement.dataset.visage=`demo`,zl(!1),kl(`echec`);return}if(Z?.essai?.styles?.photos.length){let{brancherEssaiStyles:e}=await an(async()=>{let{brancherEssaiStyles:e}=await import(`./essaiStyles-D9as1aZN.js`);return{brancherEssaiStyles:e}},[],import.meta.url);e(Z.essai.styles.photos,Z.essai.styles.accord)}Q.custom?.traverse(e=>{if(e instanceof H)for(let t of[].concat(e.material))t.alphaTest>0&&(t.alphaToCoverage=!0,t.alphaTest=.25,t.needsUpdate=!0)}),Nl(),Vl(),document.documentElement.dataset.visage=`atlas`,cu(!0),kl(``),zl(!1)}}var Rl=0;function zl(e){let t=document.querySelector(`.ac`),n=document.querySelector(`#attente`);clearTimeout(Rl),t.classList.toggle(`attente`,e),document.querySelector(`#choisir`)?.toggleAttribute(`disabled`,e),n.innerHTML=`<span class="ap-modele-pt" aria-hidden="true"></span><span>Chargement du visage…</span>`,e&&(Rl=window.setTimeout(()=>{n.innerHTML=`<span>Le chargement est plus long que prévu.</span><button class="ap-modele-b" id="attente-simplifie">Continuer avec le modèle simplifié</button>`,n.querySelector(`#attente-simplifie`).addEventListener(`click`,()=>{Cl=!0,zl(!1),kl(`chargement`)})},12e3))}function Bl(){return document.documentElement.dataset.visage=`chargement`,Cl?kl(`chargement`):(kl(``),zl(!0)),bl=Al().then(async e=>{wl=e,Cl?(document.documentElement.dataset.visage=`pret`,kl(`pret`)):await Ll()}).catch(()=>{document.documentElement.dataset.visage=`demo`,zl(!1),kl(`echec`)}),bl}!xl&&Dl&&typeof Q.loadGLB==`function`&&queueMicrotask(()=>void Bl());function Vl(){let e=Q,t=e.custom??e.personal;if(!t)return;t.updateMatrixWorld(!0);let n=new Be,r=new z;for(let[t,i]of e.map){let e=t.geometry.getAttribute(`position`),a=t.geometry.index;for(let o of[`forehead`,`chin`,`cheeks`,`jaw`,`nose`])for(let s of i.get(o)??[])for(let i=0;i<3;i++){let o=a?a.getX(s*3+i):s*3+i;r.fromBufferAttribute(e,o),t.localToWorld(r),n.expandByPoint(r)}}if(n.isEmpty())return;let i=n.getSize(new z).y,a=n.getCenter(new z),o=innerWidth>=700,s=(o?1.25:il?2.05:1.6)*(Z?.essai?.tournee?.66:Z?.essai?.68:1)/Math.max(i,.001);t.scale.multiplyScalar(s),t.position.sub(a).multiplyScalar(s).add(new z(0,o?.12:il?.04:Z?.essai?.tournee?.16:.32,0)),t.updateMatrixWorld(!0),e.resetFrame()}var $=null,Hl=``,Ul=`explorer`,Wl=0,Gl=null,Kl=new Set,ql=[`cheeks`,`eyes`,`brows`,`temples`,`ears`,`jaw`],Jl=null,Yl=null,Xl=0,Zl=null;function Ql(){cancelAnimationFrame(Xl),Yl&&=(Yl.traverse(e=>{(e instanceof H||e instanceof dt||e instanceof Ft)&&(e.geometry.dispose(),e.material.dispose())}),Yl.removeFromParent(),null),Zl&&(Zl.value=-1)}function $l(){let e=null;return Q.custom?.traverse(t=>{!e&&t instanceof H&&/cheveux/i.test(t.name)&&(e=t)}),e}function eu(){let e=$l();if(!e)return null;let t=e.material;if(!t.userData.avirsoT){let e={value:-1};t.userData.avirsoT=e,t.onBeforeCompile=t=>{t.uniforms.uLum=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vUvL;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vUvL = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uLum; varying vec2 vUvL;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (uLum >= 0.0) { float b = exp(-pow(((1.0 - vUvL.y) - fract(uLum)) * 16.0, 2.0)); totalEmissiveRadiance += vec3(0.62, 0.66, 0.72) * b * 0.22; }`)},t.needsUpdate=!0}return t.userData.avirsoT}function tu(e){let t=$l();if(!t)return;let n=t.material,r=e?.22:1;n.opacity!==r&&(n.transparent=e,n.opacity=r,n.depthWrite=!e,n.needsUpdate=!0)}var nu=[`hair`,`beard`,`neck`],ru=()=>window.__avirsoTournee??null,iu=new WeakMap,au=null;function ou(){if(ru())return au;let e=Q,t=e.meshes?.[0];if(!Z?.essai||!t?.geometry.index)return null;let n=t.geometry.getAttribute(`position`).count;if(n<468||n>600)return null;let r=iu.get(t);return r||(r=bs([{mesh:t,carte:e.map.get(t)??new Map,limite:468}]),t.add(r.groupe),iu.set(t,r)),r}async function su(){let e=ru(),t=Q,n=t.meshes[0];if(!e?.panneau||!n?.geometry.index||au)return;let r=await e.lisiere().catch(()=>null),i=e.pointsCourants();if(!i)return;let a=ks(n.geometry.index.array,t.map.get(n)??new Map,e.cote,r);a.installer(i),e.panneau.add(a.groupe),e.suivreImages(()=>{let t=e.pointsCourants();t&&a.maj(t)}),e.brancherZones((e,t)=>a.zoneAu(e,t)),au=a,$&&(a.allumer($),a.montrer(1,Zc))}function cu(e=!1){let t=Q.overlay;Jl&&=(Jl.geometry.dispose(),Jl.material.dispose(),Jl.removeFromParent(),null),Ql();let n=Q,r=!1,i=ou();i?.allumer($),i?.montrer(+!!$,Zc);let a=ru();if(a?.surligner($&&nu.includes($)?$:null),a&&$&&nu.includes($))r=!0;else if(i&&$)r=!0;else if($===`hair`)Zl=eu(),r=!!Zl;else if($)for(let[e,t]of n.map??[]){let n=t.get($);if(n?.length){Yl=Ec(e,n,$===`brows`?.0026:45e-5),e.add(Yl),r=!0;break}}if(t&&(t.visible=!r),tu($===`scalp`),t?.traverse(e=>{if(e instanceof Ft){let t=e.material;t.color.set(`#FFFFFF`),t.transparent=!0,t.opacity=.55,t.depthWrite=!1}}),!r)return;let o=performance.now(),s=1.4,c=()=>{let t=Math.min((performance.now()-o)/1e3,s),n=Zc||t>=s;if(Yl){let r=Yl.userData.uniforms;r.uT.value=n?s:t,r.uApparition.value=Zc||e?1.2:Math.min(1.2,t/.9),r.uBalayage.value=n?2:-.12+t/s*1.24}Zl&&(Zl.value=n?1.35:1.35*t/s),n||(Xl=requestAnimationFrame(c))};Xl=requestAnimationFrame(c)}var lu=document.querySelector(`.ac`),uu=!1;function du(){if(!uu){uu=!0,lu.classList.remove(`intro`,`i-contour`,`i-lumiere`,`i-maillage`),lu.classList.add(`i-fin`),$||Q.select(null,!1),X(`#passer`).hidden=!0;try{sessionStorage.setItem(`avirso.intro`,`1`)}catch{}fu()}}async function fu(){let e=Array.from(document.querySelectorAll(`#ens .ap-t`));e.forEach(e=>e.closest(`.ap-l`)?.classList.add(`attend`));for(let[t,n]of e.entries())n.closest(`.ap-l`)?.classList.remove(`attend`),await Au(n,`ens-`+t)}function pu(){gl?(setTimeout(()=>{uu||lu.classList.add(`i-lumiere`)},500),setTimeout(du,1700)):du()}X(`#passer`).addEventListener(`click`,du),queueMicrotask(()=>{Promise.race([bl,new Promise(e=>setTimeout(e,12e3))]).then(pu)});function mu(e){if(Cl=!0,il){wd(e);return}if(matchMedia(`(max-width: 899px)`).matches&&(X(`#ens-plier`).setAttribute(`aria-expanded`,`false`),X(`#ens`).classList.add(`pliee`)),!d[e]){Q.select($,!1),$&&cu();return}$=e,Hl=d[e].obs[0].id,fd=0,du(),Q.select(e,!1),cu(),e===`hair`?Eu(null):Eu(e,nu.includes(e)?.85:.5),lu.classList.add(`zone-active`),Ul!==`explorer`&&gd(`explorer`,!1),Pu(!1);let t=d[e],n=t.obs.length;X(`#carte-sym`).dataset.sym=e,X(`#carte-t`).textContent=t.titre,X(`#carte-a`).dataset.texte=t.accroche,Au(X(`#carte-a`),`carte-`+e),X(`#carte-n`).textContent=(Z?`${n} point${n>1?`s`:``} à explorer`:`${n} observation${n>1?`s`:``} dans cet exemple`)+(_u(e,0)?``:` · zone non tracée sur ce modèle 3D`);{let e=document.querySelector(`.ac-trait`);e.classList.remove(`trace`),e.getBoundingClientRect(),e.classList.add(`trace`)}X(`#carte`).hidden=!1,X(`#invite`).classList.add(`discret`),X(`#liste-zones`).hidden=!0,document.querySelector(`#choisir`)?.setAttribute(`aria-expanded`,`false`),xu()}var hu=new z;function gu(e){let t=Q;return e.project(t.camera),{x:(e.x+1)/2*_l.clientWidth,y:(1-e.y)/2*_l.clientHeight}}function _u(e,t=0){let n=ru();if(n&&nu.includes(e))return n.ancre(e);if(n&&au){let t=au.centre(e),r=n.panneau;if(t)return r.updateWorldMatrix(!0,!1),{...gu(r.localToWorld(t)),front:!0}}if(e!==`hair`)return Q.regionAnchor(e,t);let r=$l();if(!r)return Q.regionAnchor(e,t);r.updateWorldMatrix(!0,!1);let i=new Be().setFromObject(r);return{...gu(new z(i.min.x+(i.max.x-i.min.x)*.72,i.max.y-(i.max.y-i.min.y)*.18,i.max.z-(i.max.z-i.min.z)*.25)),front:!0}}var vu=null,yu=null;function bu(){let e=Q,t=e.map?.keys().next().value??null;if(t!==yu&&(vu=null,yu=t),!vu){let t=[];for(let[n,r]of e.map??[]){let e=n.geometry.getAttribute(`position`),i=n.geometry.getIndex(),a=[];for(let[t,n]of r){if(t===`neck`)continue;let r=Math.max(1,Math.floor(n.length/60));for(let t=0;t<n.length;t+=r)a.push(new z().fromBufferAttribute(e,i?i.getX(n[t]*3):n[t]*3))}a.length&&t.push({mesh:n,p:a})}let n=$l();if(n){let e=n.geometry.getAttribute(`position`),r=[],i=Math.max(1,Math.floor(e.count/400));for(let t=0;t<e.count;t+=i)r.push(new z().fromBufferAttribute(e,t));t.push({mesh:n,p:r})}if(!t.length)return null;vu=t}let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let{mesh:e,p:t}of vu){e.updateWorldMatrix(!0,!1);for(let o of t){let t=gu(hu.copy(o).applyMatrix4(e.matrixWorld));t.x<n&&(n=t.x),t.x>r&&(r=t.x),t.y<i&&(i=t.y),t.y>a&&(a=t.y)}}let o=_l.getBoundingClientRect();return{g:n+o.left,d:r+o.left,h:i+o.top,b:a+o.top}}function xu(){cancelAnimationFrame(Wl);let e=X(`#carte`),t=X(`#point`),n=X(`#trait-p`),r=()=>{let i=$&&!e.hidden?_u($,ql.includes($)?-1:0):null;if(!i)t.hidden=!0,n.setAttribute(`d`,``);else{let r=_l.getBoundingClientRect(),a=r.left+i.x,o=r.top+i.y,s=i.x<r.width/2,c=e.getBoundingClientRect(),l=c.width||220,u=c.height||130,d=innerWidth<700,f=bu(),p,m;if(d){p=Math.max(12,Math.min(innerWidth-l-12,(f?(f.g+f.d)/2:a)-l/2));let e=Math.max(o+64,f?Math.min(f.b+14,o+220):o+64),t=o-64-u;m=o<innerHeight*.5?e+u<=innerHeight-96?e:innerHeight-u-96:t>=64?t:64}else{let e=f?f.g-28-l:a-60-l,t=f?f.d+28:a+60,n=e>=12,r=t+l<=innerWidth-12;p=(s?n||!r:!r&&n)?e:t,p=Math.max(12,Math.min(innerWidth-l-12,p)),m=Math.max(110,Math.min(innerHeight-u-120,o-u/2))}e.style.left=p+`px`,e.style.top=m+`px`;let h=d?Math.max(p+24,Math.min(p+l-24,a)):p>a?p:p+l,g=d?m>o?m:m+u:m+u/2;t.hidden=!1,t.style.cssText=`left:${a}px;top:${o}px;opacity:${i.front?1:.35}`;let _=document.getElementById(`projecteur`);_&&(_.style.setProperty(`--x`,a+`px`),_.style.setProperty(`--y`,o+`px`),_.style.setProperty(`--r`,($&&nu.includes($)?30:$===`cheeks`||$===`forehead`?19:14)+`vmin`),_.classList.add(`on`));let v=h>=a?1:-1,y=d?{x:a+v*Math.min(26,Math.abs(h-a)),y:o+(g>o?26:-26)}:{x:a+v*26,y:o+(g<o?-Math.min(26,o-g):Math.min(26,g-o))},b=d?h:y.x,x=d?y.y:g;n.setAttribute(`d`,`M${a} ${o} L${y.x} ${y.y} L${b} ${x} L${h} ${g}`);let S=document.getElementById(`trait-c`);S.setAttribute(`cx`,String(y.x)),S.setAttribute(`cy`,String(y.y))}Wl=requestAnimationFrame(r)};Wl=requestAnimationFrame(r)}function Su(){document.getElementById(`projecteur`)?.classList.remove(`on`),X(`#carte`).hidden=!0,cancelAnimationFrame(Wl),X(`#point`).hidden=!0,X(`#trait-p`).setAttribute(`d`,``),document.getElementById(`trait-c`).setAttribute(`cx`,`-20`)}function Cu(){Eu(null),Ql(),tu(!1),ru()?.surligner(null),ou()?.montrer(0,Zc),$=null,lu.classList.remove(`zone-active`),Q.select(null,!1),Su(),X(`#invite`).classList.remove(`discret`)}X(`#carte-x`).addEventListener(`click`,Cu),X(`#carte-ouvrir`).addEventListener(`click`,()=>{Gl=X(`#carte-ouvrir`),Hu()}),document.querySelector(`#choisir`)?.addEventListener(`click`,()=>{Cl=!0;let e=X(`#liste-zones`);e.hidden=!e.hidden,!e.hidden&&matchMedia(`(max-width: 899px)`).matches&&(X(`#ens-plier`).setAttribute(`aria-expanded`,`false`),X(`#ens`).classList.add(`pliee`)),document.querySelector(`#choisir`)?.setAttribute(`aria-expanded`,String(!e.hidden)),e.hidden||X(`button`,e).focus()});var wu=null,Tu=0;function Eu(e,t=.5){let n=Q;if(!n.camera||!n.controls)return;let r=n.camera,i=n.controls,a,o;if(cancelAnimationFrame(Tu),e){let n=_u(e);if(!n)return;wu??={pos:r.position.clone(),cib:i.target.clone(),min:i.minDistance};let s=i.target.clone().project(r).z;o=new z(n.x/_l.clientWidth*2-1,1-n.y/_l.clientHeight*2,s).unproject(r);let c=r.position.clone().sub(i.target).normalize(),l=wu.pos.distanceTo(wu.cib)*t;a=o.clone().add(c.multiplyScalar(l)),i.minDistance=Math.min(i.minDistance,l*.9)}else{if(!wu)return;a=wu.pos.clone(),o=wu.cib.clone()}let s=r.position.clone(),c=i.target.clone(),l=performance.now(),u=!e,d=()=>{let e=Zc?1:Math.min(1,(performance.now()-l)/700),t=e*e*(3-2*e);r.position.lerpVectors(s,a,t),i.target.lerpVectors(c,o,t),i.update(),e<1?Tu=requestAnimationFrame(d):u&&wu&&(i.minDistance=wu.min,wu=null)};d()}var Du=0;function Ou(e){let t=Q;if(!t.camera||!t.controls)return;Cl=!0;let n=t.camera,r=t.controls.target,i=n.position.clone().sub(r),a=Math.hypot(i.x,i.z),o=Math.atan2(i.x,i.z),s=e*Ze.degToRad(50),c=performance.now();cancelAnimationFrame(Du);let l=()=>{let e=Zc?1:Math.min(1,(performance.now()-c)/450),i=e*e*(3-2*e),u=o+(s-o)*i;n.position.set(r.x+Math.sin(u)*a,n.position.y,r.z+Math.cos(u)*a),t.controls.update(),e<1&&(Du=requestAnimationFrame(l))};l(),document.querySelectorAll(`[data-vue]`).forEach(t=>t.setAttribute(`aria-pressed`,String(+t.dataset.vue===e)))}document.querySelectorAll(`[data-vue]`).forEach(e=>e.addEventListener(`click`,()=>{Sl?(vd?.fermer(),Sl.montrerVue(+e.dataset.vue==0?0:1),document.querySelectorAll(`[data-vue]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)))):Ou(+e.dataset.vue)})),document.querySelector(`[data-vue="0"]`)?.setAttribute(`aria-pressed`,`true`),document.querySelectorAll(`[data-z]`).forEach(e=>e.addEventListener(`click`,()=>{mu(e.dataset.z),X(`#carte-ouvrir`).focus()}));var ku=0;async function Au(e,n){let r=e.dataset.texte??e.textContent??``;e.dataset.texte=r,e.innerHTML=`<span class="av-sr">${t(r)}</span><span class="ac-ecrit" aria-hidden="true"></span>`;let i=X(`.ac-ecrit`,e);if(Zc||Kl.has(n)){i.textContent=r;return}Kl.add(n);let a=ku;e.classList.add(`ecrit`);for(let t=0;t<r.length;t++){if(a!==ku||!i.isConnected){i.textContent=r,e.classList.remove(`ecrit`);return}i.textContent=r.slice(0,t+1);let n=r[t];await new Promise(e=>setTimeout(e,n===`.`||n===`:`?220:n===`,`?120:n===` `?22+Math.random()*18:14+Math.random()*16))}e.classList.remove(`ecrit`)}var ju=()=>{ku++,document.querySelectorAll(`.ac-ecrit`).forEach(e=>{let t=e.parentElement;e.textContent=t.dataset.texte??``,t.classList.remove(`ecrit`)})};document.addEventListener(`pointerdown`,e=>{e.target?.closest?.(`.ecrit`)&&ju()});var Mu=X(`#feuille`);function Nu(e,t=!0){Mu.innerHTML=e,Mu.hidden=!1,document.querySelector(`.ac`).classList.add(`ouverte`),requestAnimationFrame(()=>Mu.classList.add(`vue`)),X(`#f-fermer`,Mu)?.addEventListener(`click`,()=>Pu(!0)),t&&X(`#f-titre`,Mu)?.focus()}function Pu(e){Mu.hidden||(Bu(0),Mu.classList.remove(`vue`),Mu.hidden=!0,document.querySelector(`.ac`).classList.remove(`ouverte`),ku++,Ul!==`explorer`&&gd(`explorer`,!1),$&&mu($),e&&(Gl&&document.body.contains(Gl)&&!Gl.closest(`[hidden]`)?Gl:document.querySelector(`#choisir`)??X(`#stage`)).focus())}var Fu=(e,n)=>`<div class="ac-poignee"></div><div class="ac-tete">${$?`<span class="ap-sym tete" data-sym="${$}"></span>`:``}<div><p class="ac-ex">${e}</p><h2 id="f-titre" tabindex="-1">${t(n)}</h2></div>
  <div class="ac-tete-b"><button class="ac-x" id="f-fermer" aria-label="Fermer le panneau">✕</button></div></div>`,Iu=0,Lu=0,Ru=document.createElement(`i`),zu=document.createElement(`i`);Ru.hidden=zu.hidden=!0;function Bu(e){Iu=e,Ru.hidden=e<1,zu.hidden=e<2}function Vu(){Iu>0&&(Bu(Iu-1),ud(),X(`#f-titre`,Mu)?.focus())}function Hu(){if(!$)return;Su(),matchMedia(`(max-width: 899px)`).matches&&Eu($,.3);let e=d[$];Nu(`${Fu(ml.sur,e.titre)}<div class="ac-defile"><div class="ac-corps" id="f-corps" aria-live="polite"></div>
    <a class="ap-synth" id="synth-zone" href="${pl}#zone-${$}">Retrouver ${t(e.titre.toLowerCase())} ${ml.synthZone}<span aria-hidden="true">→</span></a></div>`),Bu(0),Lu=0,ud()}var Uu=e=>`<span class="av-pill ${e.sens===`obs`?`obs`:e.sens===`doute`?`doute`:`warn`}">${Qc[e.sens]}</span>`,Wu=e=>e.sens===`obs`?e.conseils??[]:[],Gu=()=>Z?localStorage:sessionStorage,Ku=e=>e.replace(/^avirso\./,ml.storage),qu=(e,t)=>{try{let n=Gu().getItem(Ku(e));return n?JSON.parse(n):t}catch{return t}},Ju=(e,t)=>{try{Gu().setItem(Ku(e),JSON.stringify(t))}catch{}},Yu=qu(`avirso.reponses`,{}),Xu=qu(`avirso.plan`,[]),Zu=e=>{for(let[t,n]of Object.entries(d))for(let r of n.obs){let n=(r.conseils??[]).indexOf(e);if(n>=0)return`${t}|${r.id}|${n}`}return``},Qu=e=>Xu.includes(Zu(e));function $u(e){let t=Zu(e);Xu=Xu.includes(t)?Xu.filter(e=>e!==t):[...Xu,t],Ju(`avirso.plan`,Xu),ed()}function ed(){let e=document.getElementById(`plan-n`);e&&(e.textContent=String(Xu.length))}var td=e=>{let[t,n,r]=e.split(`|`),i=d[t]?.obs.find(e=>e.id===n);return i?.conseils?.[+r]?{z:t,o:i,k:i.conseils[+r]}:null};function nd(e){let t=n(e);if(t.includes(`ceramides`)&&Yu.peau)return`Vous m’avez dit : « `+(i[1].choix.find(e=>e[0]===Yu.peau)?.[1]??``)+` ». `+a[Yu.peau];let r=t.filter(e=>Yu.deja?.includes(e));return r.length?`Vous utilisez déjà ${r.map(e=>p[e].type.toLowerCase()).join(`, `)} : je ne vous en fais pas racheter, gardez le vôtre.`:e.geste&&Yu.temps===`court`?`Vous avez 5 minutes par jour : faites ce geste deux fois par semaine, le soir, plutôt que chaque jour.`:t.length&&Yu.budget===`serre`&&!t.some(e=>f.includes(e))?`Avec un budget serré, ce produit passe après l’essentiel (nettoyant, crème, protection solaire, baume) : à ajouter plus tard.`:t.includes(`spf50`)?`Si vous ne deviez garder qu’un produit, ce serait celui-ci : c’est le geste dont l’effet anti-âge est le mieux prouvé.`:``}function rd(e,n=0){let r=i[n],a=`multiple`in r&&r.multiple,o=Yu[r.id];Od(`<div class="ac-tete"><div><p class="ac-ex">Personnaliser · question ${n+1} sur ${i.length}</p><h2 id="m-titre" tabindex="-1">${t(r.titre)}</h2></div><button class="ac-x" id="m-fermer" aria-label="Fermer">✕</button></div>
    <div class="ac-defile"><div class="ap-choix" role="${a?`group`:`radiogroup`}">${r.choix.map(([e,n])=>`<button data-v="${e}" aria-pressed="${a?Array.isArray(o)&&o.includes(e):o===e}">${t(n)}</button>`).join(``)}</div>
    <div class="ap-q-nav">${n?`<button class="ac-lien" id="q-prec">← Précédente</button>`:`<span></span>`}<button class="ap-b-q" id="q-suiv">${n===i.length-1?`Voir mon plan`:`Suivante →`}</button></div></div>`,e),Td.querySelectorAll(`[data-v]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.v;if(a){let n=new Set(Yu.deja??[]);n.has(t)?n.delete(t):n.add(t),Yu.deja=[...n],e.setAttribute(`aria-pressed`,String(n.has(t)))}else Yu[r.id]=t,Td.querySelectorAll(`[data-v]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)));Ju(`avirso.reponses`,Yu)})),X(`#q-prec`,Td)?.addEventListener(`click`,()=>rd(e,n-1)),X(`#q-suiv`,Td).addEventListener(`click`,()=>{n<i.length-1?rd(e,n+1):(kd(),id(e))})}function id(e){let r=Xu.map(td).filter(Boolean),a=Yu.objectif,o=r.length?[]:[[`cheeks`,`peau`,`spf50`],[`hair`,`tension`,``],[`eyes`,`contour`,``]].flatMap(([e,t,n])=>{let r=d[e]?.obs.find(e=>e.id===t),i=r&&(r.conseils??[]).find(e=>!n||e.produit===n);return r&&i?[{z:e,o:r,k:i}]:[]}),s=r.length?r:o,u=Yu.temps===`court`,m=Yu.budget===`serre`,h=new Set(Yu.deja??[]),_=c.filter(e=>!(u&&e.geste&&e.quand!==`Chaque semaine`)),v=[...new Set([..._.flatMap(e=>e.produit?[e.produit]:[]),...s.flatMap(e=>n(e.k))])].filter(e=>!h.has(e)&&(!m||f.includes(e)||s.some(t=>n(t.k).includes(e)))),y=[...new Set(s.flatMap(e=>e.k.fiche&&l(e.k.fiche).pro?[e.k.fiche]:[]))],b=[a?`Votre priorité : ${i[0].choix.find(e=>e[0]===a)?.[1].toLowerCase()}.`:``,u?`Vous avez 5 minutes par jour : j’ai gardé les gestes pour la semaine.`:``,m?`Budget serré : la liste commence par l’essentiel.`:``,h.size?`Vous avez déjà ${h.size} produit${h.size>1?`s`:``} : je ne les fais pas racheter.`:``].filter(Boolean).join(` `);Nu(`${Fu(`Votre accompagnement`,`Mon plan`)}<div class="ac-defile">
    <p class="ap-iris"><i>IRIS</i>${t(b||`Voici votre plan. Ajoutez des conseils depuis chaque zone, ou répondez aux 5 questions pour que je l’adapte.`)}</p>
    ${Object.keys(Yu).length?``:`<button class="ap-b-q" id="plan-q">Personnaliser en 5 questions</button>`}
    <p class="ap-niv-t">${r.length?`Vos priorités`:`Par où commencer`}</p>
    <ol class="ap-plan-l">${s.map(e=>`<li><button data-aller-plan="${e.z}"><small>${t(d[e.z].titre)} · ${t(e.k.famille??``)}</small><b>${t(e.k.proposition)}</b><span>${t(e.k.application)}</span></button></li>`).join(``)}</ol>
    <p class="ap-niv-t">Votre routine</p>
    <div class="ap-routine">${[`Matin`,`Dehors`,`Soir`,`Chaque semaine`].map(e=>`<div><b>${e}</b><ol>${_.filter(t=>t.quand===e).map(e=>`<li>${t(e.action)}${e.produit&&h.has(e.produit)?` <em>(le vôtre)</em>`:``}</li>`).join(``)}</ol></div>`).join(``)}</div>
    <p class="ap-niv-t">Votre liste de produits <small>${v.length} produit${v.length>1?`s`:``}, sans doublon</small></p>
    <ul class="ap-achats">${v.map(e=>`<li><b>${t(p[e].type)}</b><span>${t(p[e].texture)}</span><small>Sert : ${[...new Set(g(e).map(e=>d[e.zone]?.titre))].filter(Boolean).map(e=>t(e)).join(`, `)||`la routine`}</small></li>`).join(``)}</ul>
    ${y.length?`<p class="ap-niv-t">À montrer aux pros</p><div class="ap-autres">${y.map(e=>`<button data-fiche="${e}">Fiche pour votre ${t(l(e).pro.toLowerCase())}</button>`).join(``)}</div>`:``}
    <a class="ap-synth" href="${pl}#routine">Version complète à imprimer<span aria-hidden="true">→</span></a></div>`),Mu.querySelectorAll(`[data-fiche]`).forEach(e=>e.addEventListener(`click`,()=>Ad(e.dataset.fiche,e))),Mu.querySelectorAll(`[data-aller-plan]`).forEach(e=>e.addEventListener(`click`,()=>{Pu(!1),mu(e.dataset.allerPlan)})),X(`#plan-q`,Mu)?.addEventListener(`click`,e=>rd(e.currentTarget))}var ad={flacon:`<path d="M9.5 3.5h5v3h-5z"/><path d="M8 6.5h8a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V8A1.5 1.5 0 0 1 8 6.5z"/><path d="M9.5 12h5"/>`,tube:`<path d="M8 3.5h8l-1 13H9z"/><path d="M9 16.5h6v4H9z"/><path d="M10 8h4"/>`,goutte:`<path d="M12 3.5c3 4 5.5 7 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 10.5 9 7.5 12 3.5z"/>`,pierre:`<path d="M5 15c0-5 3.5-10 8.5-10 3.4 0 5.5 2.6 5.5 5.6 0 5-4.6 8.9-9.2 8.9C6.9 19.5 5 17.6 5 15z"/><path d="M15.5 8.5c.8.6 1.2 1.6 1 2.6"/>`,stick:`<path d="M9 9.5h6v11H9z"/><path d="M10 9.5V6l2-2.5L14 6v3.5"/><path d="M9 14h6"/>`,pot:`<ellipse cx="12" cy="9" rx="7" ry="2.5"/><path d="M5 9v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V9"/>`,brosse:`<path d="M12 3.5v9"/><path d="M9.5 12.5h5l-.6 8h-3.8z"/><path d="M10.5 5.5h3M10.5 8h3"/>`,peigne:`<path d="M4.5 8.5h15v3h-15z"/><path d="M6 11.5v6M8.5 11.5v6M11 11.5v6M13.5 11.5v6M16 11.5v6M18.5 11.5v6"/>`,anneau:`<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="3.5"/>`,oreiller:`<path d="M4.5 8c0-1.7 1.3-3 3-3h9c1.7 0 3 1.3 3 3v8c0 1.7-1.3 3-3 3h-9c-1.7 0-3-1.3-3-3z"/><path d="M8 9.5c2.5 1.2 5.5 1.2 8 0"/>`},od={nettoyant:`flacon`,ceramides:`tube`,spf50:`tube`,"baume-spf":`stick`,"baume-nuit":`pot`,huile:`goutte`,pierre:`pierre`,"bb-creme":`tube`,correcteur:`stick`,"blush-creme":`pot`,enlumineur:`pot`,"gel-sourcils":`brosse`,"crayon-sourcils":`stick`,"fard-noisette":`pot`,"liner-feutre":`stick`,mascara:`brosse`,"rouge-levres":`stick`,demaquillant:`flacon`,shampoing:`flacon`,"apres-shampoing":`flacon`,"creme-coiffante":`pot`,elastiques:`anneau`,"taie-satin":`oreiller`},sd=e=>`<span class="ap-icone-p" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ad[od[e]??`flacon`]}</svg></span>`;function cd(e,n){let r=p[e],i=[...new Set(g(e).map(e=>e.zone))].filter(e=>e!==n),a=o({produit:e});return`<div class="ap-produit">${sd(e)}<span><small>Produit adapté · ${t(r.famille.toLowerCase())}${Yu.deja?.includes(e)?` · vous l’avez déjà`:``}</small><b>${t(r.type)}</b><em>${t(r.texture)}</em>
    ${r.choisir?`<span class="ap-p-l"><i>Choisir</i>${t(r.choisir)}</span>`:``}${r.eviter?`<span class="ap-p-l"><i>Éviter</i>${t(r.eviter)}</span>`:``}
    ${i.length?`<span class="ap-p-lien">Le même produit sert aussi : ${i.map(e=>`<button data-aller="${e}">${t(d[e]?.titre??e)}</button>`).join(``)}</span>`:``}
    ${a.length?`<span class="ap-p-lien">Dans la routine : ${a.map(t).join(`, `).toLowerCase()}</span>`:``}</span></div>`}function ld(e,t){let n=`${e.label} ${t?.proposition??``} ${t?.objectif??``}`.toLowerCase();if(/solaire|spf|soleil|uv/.test(n))return`soleil`;if(/sommeil|nuit/.test(n))return`sommeil`;let r={Soin:`peau`,Beauté:`couleur`,Coiffure:`coupe`,"Hygiène de vie":`alimentation`,"Chez le pro":`produits`};if(t?.famille&&r[t.famille])return r[t.famille];for(let[e,t]of[[/peau|rougeur|teint|pore/,`peau`],[/cheveu|volume|frange|coupe/,`coupe`],[/lèvre|bouche/,`levres`],[/sourcil/,`sourcils`],[/œil|yeux|cil|regard/,`yeux`],[/barbe|rasage/,`barbe`],[/nez/,`nez`]])if(e.test(n))return t;return nn($)}function ud(){let e=d[$],r=e.obs.find(e=>e.id===Hl)??e.obs[0],i=X(`#f-corps`),a=n=>`<nav class="ap-ariane" aria-label="Niveau de lecture"><button data-niv="0">${t(e.titre)}</button>${n>=1?`<span aria-hidden="true">›</span>${n===1?`<b>${t(r.label)}</b>`:`<button data-niv="1">${t(r.label)}</button>`}`:``}${n===2?`<span aria-hidden="true">›</span><b>Solution</b>`:``}</nav>`;if(Iu===0){let r=e.obs.map(e=>({x:e,k:sn(Wu(e))})),a=r.map(({x:e,k:t})=>({picto:ld(e,t),titre:e.label,constat:e.texte,detail:e.id,consequence:t?`${t.objectif} : ${t.proposition.charAt(0).toLowerCase()}${t.proposition.slice(1)}.`:e.sens===`obs`?``:`À confirmer avant de conseiller (lumière, angle de la capture).`,action:t?t.application:``})),o=r.map(e=>e.k).filter(e=>!!e),s=[...new Set([...o.flatMap(n),...dl(e.obs.flatMap(e=>Wu(e).filter(e=>!e.geste).flatMap(n))),...e.obs.flatMap(e=>Wu(e).flatMap(n))])],c=`<h3 class="pc-fin-t">Ce qu’il vous faut</h3>
      <ul class="pc-fin-actions">${r.filter(e=>e.k).map(({x:e,k:n})=>`<li><span class="ap-sym petit" data-sym="${ld(e,n)}"></span><span><b>${t(n.proposition)}</b> · ${t(n.application)}</span></li>`).join(``)}</ul>
      ${ul(s)}
      ${o.length?`<button class="pc-plan-tout">${o.every(Qu)?`✓ Dans mon plan`:`Ajouter ces conseils à mon plan`}</button>`:``}`;i.innerHTML=`<p class="ac-resume" id="f-resume">${t(e.resume)}</p>${pc({sujets:a,fin:c,petit:!0})}`,mc(i,Lu),i.querySelector(`.pc-plan-tout`)?.addEventListener(`click`,e=>{o.filter(e=>!Qu(e)).forEach($u),e.currentTarget.textContent=`✓ Dans mon plan`}),i.querySelectorAll(`.pc-suivant,.pc-premier`).forEach(e=>e.addEventListener(`click`,()=>{let e=i.querySelector(`.pc-points`).textContent;Lu=i.querySelector(`.pc-fin`).hidden?parseInt(e)-1:a.length})),Au(X(`#f-resume`),`z-`+$)}else if(Iu===1){let e=Wu(r),n=Yu.objectif,o=s.map(t=>[t,e.map((e,t)=>[e,t]).filter(([e])=>e.famille===t)]).filter(([,e])=>e.length);i.innerHTML=`${a(1)}<ol class="ap-fil">
      <li><span class="n">1</span><div><small>${t(Z?r.label:_(r.label))}</small><p class="ap-t">${t(r.texte)}</p>${r.mesure?`<details class="ap-pourquoi ap-chiffres"><summary>Voir les chiffres</summary><p class="ap-mesure"><i>${ml.mesure}</i>${t(r.mesure)}</p></details>`:``}${Z?``:Uu(r)}</div></li>
      ${Z&&!r.vaBien?``:`<li><span class="n">2</span><div><small>Ce qui vous va</small>${r.vaBien?`<p>${t(r.vaBien)}</p>`:r.sens===`obs`?``:`<p class="ac-vide">Rien n’est conclu tant que ce point reste à confirmer (lumière, angle de la capture).</p>`}
        ${r.comprendre?`<details class="ap-pourquoi"><summary>Pourquoi</summary><p>${t(r.comprendre)}</p></details>`:``}${r.lie?.length?`<p class="ap-p-lien">À relier à : ${r.lie.filter(e=>d[e]).map(e=>`<button data-aller="${e}">${t(d[e].titre)}</button>`).join(``)}</p>`:``}</div></li>`}
      <li><span class="n">${Z&&!r.vaBien?2:3}</span><div><small>Prendre soin de vous</small>${o.length?o.map(([e,r])=>`<p class="ap-famille">${t(e)}</p><ul class="ap-pistes">${r.map(([e,r])=>`<li><button data-k="${r}"><span><em>${t(e.objectif)}${n&&n!==`tout`&&e.pour?.includes(n)?` · <b class="ap-pour">pour votre objectif</b>`:``}${Qu(e)?` · <b class="ap-pour">dans votre plan</b>`:``}</em><b>${t(e.proposition)}</b></span><i aria-hidden="true">›</i></button></li>`).join(``)}</ul>`).join(``):`<p class="ac-vide">${r.sens===`obs`?Z?`Ces proportions sont descriptives : rien à faire de particulier. Les conseils sont dans les autres points de la zone.`:`Ce point est purement descriptif : rien à faire de particulier.`:`Aucun conseil tant que ce point reste à confirmer.`}</p>`}</div></li></ol>`;let c=i.querySelector(`.ap-t`);c&&Au(c,`${$}-${r.id}-voir`)}else{let e=Wu(r);fd>=e.length&&(fd=0);let s=e[fd];i.innerHTML=`${a(2)}${s?`<div class="ac-conseil ap-solution"><small>${t(s.famille??`Conseil`)} · ${t(s.objectif)}</small><b>${t(s.proposition)}</b>
        ${s.preuve?`<p class="ap-preuve p-${s.preuve===`forte`?`f`:s.preuve===`modérée`?`m`:`b`}${s.nature?` n-${s.nature.cle===`tendance`?`t`:s.nature.cle===`hypothèse`?`h`:`x`}`:``}"><i${s.nature?` title="${t(s.nature.explication)}"`:``}>${s.nature?t(s.nature.etiquette):`Preuve ${t(s.preuve)}`}</i>${s.source?`<a href="${t(s.source.url)}" target="_blank" rel="noopener">${t(s.source.titre)}</a>`:``}${s.nature?`<small class="ap-nature">${t(s.nature.explication)}</small>`:``}</p>`:``}
        <p><span class="et">${ml.pourquoi}</span>${t(s.lien)}</p><p><span class="et">Comment faire</span><span class="ap-t">${t(s.application)}</span></p>
        ${nd(s)?`<p class="ap-iris"><i>IRIS</i>${t(nd(s))}</p>`:``}
        ${n(s).map(e=>cd(e,$)).join(``)}
        ${s.exemples?.length?`<details class="ap-exemples"><summary>Exemples de produits <small>${s.exemples.length} · ce que disent les marques</small></summary><ul>${s.exemples.map(e=>`<li><b>${t(e.marque)} — ${t(e.produit)}</b><em>${t(e.categorie)} · ${t(e.pour)}</em><span>${t(e.affirmation)}</span>${e.remarque?`<span class="ap-ex-r">${t(e.remarque)}</span>`:``}<a href="${t(e.url)}" target="_blank" rel="noopener">Page lue</a></li>`).join(``)}</ul><p class="ap-ex-n">Promesses des marques, relevées le 24/11/2026 : ce ne sont pas des preuves. AVIRSO ne touche rien sur ces produits.</p></details>`:``}
        ${s.geste?`<button class="ap-geste-b" data-geste="${s.geste}" data-etape="${s.etape??0}"><span class="ap-pt" aria-hidden="true"></span>Voir le geste sur le visage · ${t(h[s.geste].titre)}, étape ${(s.etape??0)+1}</button>${o({geste:s.geste}).length?`<p class="ap-routine-m">Dans la routine : ${o({geste:s.geste}).map(t).join(`, `).toLowerCase()}</p>`:``}`:``}
        ${s.fiche?`<button class="ac-lien" data-fiche="${s.fiche}">${el(`f`,`kp-g`)}${l(s.fiche).pro?`Fiche pour votre `+t(l(s.fiche).pro.toLowerCase()):`Fiche : `+t(l(s.fiche).titre)}</button>`:``}
        <button class="ap-ajout${Qu(s)?` on`:``}" id="ajout-plan" aria-pressed="${Qu(s)}">${Qu(s)?`✓ Dans mon plan`:`+ Ajouter à mon plan`}</button></div>`:``}
      ${e.length>1?`<p class="ap-niv-t">Autres conseils pour « ${t(r.label)} »</p><div class="ap-autres">${e.map((e,n)=>n===fd?``:`<button data-k="${n}">${t(e.objectif)}</button>`).join(``)}</div>`:``}`;let c=i.querySelector(`.ap-t`);c&&Au(c,`${$}-${r.id}-sol-${fd}`),i.querySelector(`#ajout-plan`)?.addEventListener(`click`,()=>{$u(s),ud()})}i.querySelectorAll(`[data-obs]`).forEach(e=>e.addEventListener(`click`,()=>{Hl=e.dataset.obs,fd=0,Bu(1),ud(),dd()})),i.querySelectorAll(`[data-k]`).forEach(e=>e.addEventListener(`click`,()=>{fd=+e.dataset.k,Bu(2),ud(),dd()})),i.querySelectorAll(`[data-niv]`).forEach(e=>e.addEventListener(`click`,()=>{let t=+e.dataset.niv;for(;Iu>t;)Bu(Iu-1);ud(),dd()})),i.querySelectorAll(`[data-fiche]`).forEach(e=>e.addEventListener(`click`,()=>Ad(e.dataset.fiche,e))),i.querySelectorAll(`[data-geste]`).forEach(e=>e.addEventListener(`click`,()=>md(e.dataset.geste,e,+(e.dataset.etape??0)))),i.querySelectorAll(`[data-aller]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.aller;Pu(!1),mu(t)})),i.classList.remove(`ap-entre`),i.offsetWidth,i.classList.add(`ap-entre`)}function dd(){let e=X(`#f-corps`);(e.querySelector(`.ap-ariane b, .ap-niv-t`)??e).setAttribute(`tabindex`,`-1`),(e.querySelector(`.ap-ariane b, .ap-niv-t`)??e).focus({preventScroll:!0}),Mu.querySelector(`.ac-defile`)?.scrollTo({top:0})}var fd=0,pd=0;function md(e,n,r=0){let i=h[e];Gl=n,Mu.hidden=!0,document.querySelector(`.ac`).classList.remove(`ouverte`),document.querySelector(`.ac`).classList.add(`guide`);let a=X(`#guide`);a.innerHTML=`<div class="ap-guide-t"><small>${t(i.outil)} · ${t(i.frequence)}</small><b>${t(i.titre)}</b></div>
    <p class="ap-guide-prep">${t(i.preparation)}</p>
    <ol class="ap-etapes">${i.etapes.map((e,n)=>`<li data-e="${n}" tabindex="0"><span class="n">${n+1}</span><span><b>${t(e.titre)}</b><em>${t(e.action)}</em><small>${t(e.direction)} · ${t(e.pression)}${e.angle?` · `+t(e.angle):``} · ${t(e.duree)}</small></span></li>`).join(``)}</ol>
    <p class="ac-attention">${t(i.attention)}</p>
    <div class="ap-guide-nav"><button class="ac-lien" id="guide-prec">← Étape précédente</button><button class="ac-lien" id="guide-suiv">Étape suivante →</button></div>
    <button class="ac-lien" id="guide-retour">Revenir à la solution</button>`,a.hidden=!1,a.scrollTop=0,X(`#guide-retour`).addEventListener(`click`,hd),X(`#guide-prec`).focus({preventScroll:!0}),Yl&&(Yl.visible=!1);let o=X(`#guide-pt`),s=X(`#guide-tr`),c=Math.min(r,i.etapes.length-1),l=performance.now(),u=e=>{c=(e+i.etapes.length)%i.etapes.length,l=performance.now(),a.querySelector(`[data-e="${c}"]`)?.scrollIntoView({block:`nearest`})};a.querySelectorAll(`[data-e]`).forEach(e=>{let t=()=>u(+e.dataset.e);e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())})}),X(`#guide-prec`).addEventListener(`click`,()=>u(c-1)),X(`#guide-suiv`).addEventListener(`click`,()=>u(c+1));let d=()=>{let e=i.etapes[c],t=_l.getBoundingClientRect();a.querySelectorAll(`[data-e]`).forEach(e=>e.classList.toggle(`on`,e.getAttribute(`data-e`)===String(c)));let n=_u(e.de,ql.includes(e.de)?-1:0),r=_u(e.vers,ql.includes(e.vers)?-1:0);if(!n||!r){o.hidden=!0,s.setAttribute(`d`,``),pd=requestAnimationFrame(d);return}let u=e.prolonge??1,f=t.left+n.x,p=t.top+n.y,m=t.left+n.x+(r.x-n.x)*u,h=t.top+n.y+(r.y-n.y)*u+(e.de===e.vers?40:0),g=(f+m)/2,_=Math.min(p,h)+(h-p)*.2-18;s.setAttribute(`d`,`M${f} ${p} Q${g} ${_} ${m} ${h}`);let v=Zc?1:(performance.now()-l)%1600/1600,y=1-v;o.hidden=!1,o.style.left=y*y*f+2*y*v*g+v*v*m+`px`,o.style.top=y*y*p+2*y*v*_+v*v*h+`px`,pd=requestAnimationFrame(d)};cancelAnimationFrame(pd),u(c),pd=requestAnimationFrame(d)}function hd(){Yl&&(Yl.visible=!0),cancelAnimationFrame(pd),X(`#guide`).hidden=!0,X(`#guide-pt`).hidden=!0,X(`#guide-tr`).setAttribute(`d`,``),document.querySelector(`.ac`).classList.remove(`guide`),Mu.hidden=!1,document.querySelector(`.ac`).classList.add(`ouverte`),(Gl??X(`#f-titre`)).focus()}function gd(e,n=!0){if(Ul=e,n){if(e===`explorer`)Pu(!1);else{if(Su(),Gl=X(`#v-`+e),e===`ensemble`)Nu(`${Fu(ml.sur,`Vue d’ensemble`)}<div class="ac-defile"><p class="ac-resume" id="f-resume">${t(u.resume)}</p>
    <dl class="ac-traits">${u.traits.map(([e,n])=>`<div><dt>${t(e)}</dt><dd>${t(n)}</dd></div>`).join(``)}</dl>
    <h3 class="ac-h3">Ce qui relie les observations</h3>${u.relations.map(e=>`<div class="ac-detail ac-rel"><b>${t(e.titre)}</b><span>${t(e.texte)}</span>
      <span class="ac-zones">${e.zones.map(e=>`<button class="ac-mini" data-aller="${e}">${t(d[e]?.titre??Ko[e])}</button>`).join(``)}</span></div>`).join(``)}
    <h3 class="ac-h3">Conseils transversaux</h3>${u.transversaux.map(e=>`<div class="ac-detail"><b>${t(e.titre)}</b><span>${t(e.texte)}</span><button class="ac-lien" data-fiche="${e.fiche}">${el(`f`,`kp-g`)}Voir la fiche exemple</button></div>`).join(``)}
    <p class="ac-note">Relations rédigées pour l’exemple à partir des observations ci-dessus ; aucune conclusion n’est calculée automatiquement.</p></div>`);else{let e=hl.reduce((e,t)=>e+d[t].obs.length,0),n=hl.slice(0,5).map(e=>d[e]).map(e=>`<li><b>${t(e.titre)}</b> · ${t(e.resume)}</li>`).join(``),i=r.filter(e=>!Dc.has(e.id)),a=[...new Set(i.map(e=>e.usage))];Nu(`${Fu(`Exemple · ce que vous pourriez conserver`,`Dossier exemple`)}<div class="ac-defile">
      <div class="ac-detail"><small>${el(`d`,`kp-o`)} Synthèse exemple</small><b>Profil en bref</b><span>${t(u.resume)}</span>
        <ul class="ac-puces">${n}</ul><span class="ac-note">${e} observations rédigées dans cet exemple, sur ${hl.length} zones.</span>
        <a class="ac-lien" href="./synthese-exemple.html">${el(`v`,`kp-e`)}Voir la synthèse exemple</a></div>
      <h3 class="ac-h3">Fiches pratiques</h3>
      ${a.map(e=>`<div class="ac-usage"><p class="ac-usage-t">${t(e)}</p>${i.filter(t=>t.usage===e).map(e=>`<button class="ac-fiche-b" data-fiche="${e.id}">${el(`f`,`kp-g`)}<span><b>${t(e.titre)}</b><small>${Nc(e.id)?``:t(e.duree)+` · `}${e.zones.map(e=>t(d[e]?.titre??Ko[e])).join(`, `)}</small></span></button>`).join(``)}</div>`).join(``)}
      <p class="ac-note">Exemples éditoriaux sur un visage fictif. Le dossier personnel dépend de l’offre réellement disponible.</p></div>`)}Mu.querySelectorAll(`[data-fiche]`).forEach(e=>e.addEventListener(`click`,()=>Ad(e.dataset.fiche,e))),Mu.querySelectorAll(`[data-aller]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.aller;Pu(!1),mu(t),X(`#carte-ouvrir`).focus()})),e===`ensemble`&&Au(X(`#f-resume`),`ensemble`)}}}X(`#ens-plier`).addEventListener(`click`,()=>{let e=X(`#ens-plier`),t=e.getAttribute(`aria-expanded`)===`true`;e.setAttribute(`aria-expanded`,String(!t)),X(`#ens`).classList.toggle(`pliee`,t)});function _d(e,t){let n=document.getElementById(`styles-ouvrir`);if(!n){document.querySelector(`.ac-cta, #cta`)?.click();return}n.click(),document.querySelector(`[data-onglet="${{coupe:`coupes`,couleur:`couleurs`,barbe:`barbes`}[e]}"]`)?.click();let r=document.querySelector(`[data-style-${e}="${CSS.escape(t)}"]`);r?.click(),r?.scrollIntoView({block:`center`})}var vd=null;function yd(e){vd??=Hc(_l,Z?{photos:Z.essai?.styles?.photos??[],accord:Z.essai?.styles?.accord??!1,glabre:nl?.profil?.barbe===!1}:{demo:!0,versVisage:()=>document.querySelector(`.ac-cta, #cta`)?.click()}),Cd(),vd.essayer(e)}function bd(){X(`#ens-plier`).setAttribute(`aria-expanded`,`true`),X(`#ens`).classList.remove(`pliee`)}var xd=null;function Sd(e){$=e,X(`#stage`).dataset.zone=e,Sl?.montrerZone(e),Q.select(e,!1),cu(),e===`hair`?Eu(null):Eu(e,nu.includes(e)?.85:.5)}function Cd(){$&&($=null,delete X(`#stage`).dataset.zone,Sl?.montrerZone(null),Q.select(null,!1),cu(),Eu(null))}function wd(e){du(),Sd(e);let t=al[e];t&&rl.some(e=>e.id===t)&&(bd(),xd?.allerChapitre(t))}il?(xd=uc(X(`#ens .gd`),{chapitres:rl,reduit:Zc,vignette:(e,t)=>!Z&&Rc.has(`${e}-${t}`)?`./essais-demo/${e}-${t}_face.webp`:void 0,onglets:document.querySelector(`.gd-onglets`),surOnglet:()=>{du(),bd()},surTeinte:e=>{let t=X(`#stage`);e?(t.style.setProperty(`--teinte`,e),t.dataset.teinte=`1`,$&&Cd()):(delete t.dataset.teinte,t.style.removeProperty(`--teinte`))},surZone:(e,t)=>{if(!t&&$&&e.includes($))return;t&&vd?.fermer();let n=e.find(e=>e in d);n&&Sd(n)},surEcran:e=>{vd?.fermer(),$&&e!==al[$]&&Cd()},surEssai:e=>{e?yd(e):vd?.fermer()}}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&vd?.ouvert()?vd.fermer():e.key===`Escape`&&$&&Cd()})):mc(X(`#ens [data-ens-panneau="bilan"]`)),ol&&!il&&(mc(X(`#ens [data-ens-panneau="visagiste"]`)),X(`#ens`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-ens-onglet]`);if(t){document.querySelectorAll(`#ens [data-ens-onglet]`).forEach(e=>e.setAttribute(`aria-selected`,String(e===t))),document.querySelectorAll(`#ens [data-ens-panneau]`).forEach(e=>{e.hidden=e.dataset.ensPanneau!==t.dataset.ensOnglet});return}let n=e.target.closest(`.pc-essayer`);n&&_d(n.dataset.essayer??``,n.dataset.id??``)})),document.querySelectorAll(`[data-aller-bilan]`).forEach(e=>e.addEventListener(`click`,()=>mu(e.dataset.allerBilan))),X(`#plan-ouvrir`).addEventListener(`click`,e=>{Gl=e.currentTarget,il?(bd(),xd?.allerChapitre(`fiche`)):id(e.currentTarget)}),ed(),matchMedia(`(max-width: 899px)`).matches&&!Z?.ia&&!il&&(X(`#ens-plier`).setAttribute(`aria-expanded`,`false`),X(`#ens`).classList.add(`pliee`));var Td=X(`#modale`),Ed=X(`#voile`),Dd=null;function Od(e,t){Dd=t,Td.innerHTML=e,Td.hidden=Ed.hidden=!1,X(`#m-fermer`,Td).addEventListener(`click`,kd),X(`#m-titre`,Td).focus()}function kd(){Td.hidden=Ed.hidden=!0,Td.innerHTML=``,Dd?.focus()}Ed.addEventListener(`click`,kd),Td.addEventListener(`keydown`,e=>{if(e.key!==`Tab`)return;let t=Array.from(Td.querySelectorAll(`button,a[href],[tabindex="0"],#m-titre`)).filter(e=>!e.hidden);if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())});function Ad(e,n){let r=l(e);Od(`<div class="ac-tete"><div><p class="ac-ex">${r.pro?`À donner à votre `+t(r.pro.toLowerCase()):`Fiche · `+t(r.usage)} · ${t(r.duree)}</p><h2 id="m-titre" tabindex="-1">${t(r.titre)}</h2></div><button class="ac-x" id="m-fermer" aria-label="Fermer la fiche">✕</button></div>
    <div class="ac-defile"><div class="ac-detail"><small>${r.pro?`Ce qui a été relevé`:`Pourquoi cette fiche`}</small><span>${t(r.pourquoi)}</span><span class="ac-zones">${r.zones.map(e=>`<span class="ac-mini">${t(d[e]?.titre??Ko[e])}</span>`).join(``)}</span></div>
    ${Nc(r.id)?`<p class="ac-vide">${Nc(r.id)}</p>`:`<ol class="ac-etapes">${jc(r.id,r.etapes).map((e,n)=>`<li><span class="n">${n+1}</span><span>${t(e)}</span></li>`).join(``)}</ol>`}
    ${Mc(r.id,r.attention)?`<p class="ac-attention"><span class="av-pill doute">Attention</span> ${t(r.attention)}</p>`:``}
    ${r.pro?`<a class="ap-synth" href="${pl}#fiche-${r.id}">Version imprimable dans la synthèse<span aria-hidden="true">→</span></a>`:``}</div>`,n)}var jd=`./essai.html`;document.querySelector(`#cta`)?.addEventListener(`click`,async()=>{let e=X(`#cta`);Od(`<div class="ac-tete"><div><p class="ac-ex">Sur ton visage</p><h2 id="m-titre" tabindex="-1">Fais-le avec ton visage.</h2></div><button class="ac-x" id="m-fermer" aria-label="Fermer">✕</button></div><div class="ac-defile"><ol class="ac-etapes">
      <li><b>Tes photos</b><span>Face et profils, guidées par la caméra. Environ une minute.</span></li>
      <li><b>L’analyse</b><span>Une à deux minutes d’attente.</span></li>
      <li><b>Ton rendez-vous</b><span>Les mêmes étapes que l’exemple, sur ton visage.</span></li></ol>
      <p class="ac-note">Tes photos sont vérifiées sur ton téléphone. Rien n’est envoyé sans ton accord.</p>
      <p class="ac-note ac-prix"><b>14,90 €</b> à l’ouverture, en une fois. Prix de test, pas définitif. Aujourd’hui : gratuit, aucun paiement n’est demandé.</p>
      <a class="av-cta ac-cta" id="m-commencer" href="${jd}"><span>Commencer</span></a></div>`,e)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&(X(`#guide`).hidden?Td.hidden?Mu.hidden?X(`#carte`).hidden||Cu():Iu>0?Vu():Pu(!0):kd():hd())}),window.avirsoAccueil={clignement:()=>{let e=0;return Q.custom?.traverse(t=>{t instanceof H&&t.morphTargetDictionary&&`clignement`in t.morphTargetDictionary&&(e=Math.max(e,t.morphTargetInfluences[t.morphTargetDictionary.clignement]))}),e},selectionner:mu,ouvrirPanneau:Hu,changerVue:gd,toutAfficher:ju,finIntro:du,scene:()=>Q,obs:e=>e};{document.body.append(Ru,zu);let e=[[Td,()=>kd()],[zu,()=>Vu()],[Ru,()=>Vu()],[Mu,()=>Pu(!0)],[X(`#carte`),()=>Cu()]],t=0,n=0,r=new MutationObserver(()=>{let r=e.filter(e=>!e[0].hidden).length;if(r>t)for(let e=t;e<r;e++)history.pushState({avirso:e+1},``);else r<t&&(n++,history.go(r-t));t=r});for(let[t]of e)r.observe(t,{attributes:!0,attributeFilter:[`hidden`]});addEventListener(`popstate`,()=>{n>0?n--:t>0&&(t--,e.find(e=>!e[0].hidden)?.[1]())})}tn(),vc(Q,`#ens, #carte, #liste-zones, .ap-guide, .ap-moi-b:not(:first-child), .ac-invite`);var Md=[[`peinte`,`Ta coupe`],[`court_boucle`,`Court bouclé`],[`court_lisse`,`Court lisse`],[`afro`,`Afro`],[`tresses`,`Tresses`],[`locks`,`Locks`],[`mi_long`,`Mi-long`],[`long_lisse`,`Long lisse`],[`long_boucle`,`Long bouclé`],[`plaques`,`Plaqués`]];function Nd(e,t){let n=document.getElementById(`coupes`),r=e.userData.changerCoiffure;if(!n||!r)return;let i=t===`aucune`?`peinte`:t;n.innerHTML=`<span class="ap-coupes-t">Essayer une coupe</span><div class="ap-coupes-l">${Md.map(([e,t])=>`<button data-coupe="${e}" aria-pressed="${e===i}">${t}</button>`).join(``)}</div>`,n.hidden=!1;let a=document.getElementById(`carte`),o=document.getElementById(`feuille`),s=()=>{n.hidden=!!(a&&!a.hidden||o&&!o.hidden)},c=new MutationObserver(s);[a,o].forEach(e=>e&&c.observe(e,{attributes:!0,attributeFilter:[`hidden`]})),s(),n.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-coupe]`);if(t&&t.getAttribute(`aria-pressed`)!==`true`&&!n.dataset.occupe){n.dataset.occupe=`1`,n.querySelectorAll(`[data-coupe]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),t.classList.add(`charge`);try{await r(t.dataset.coupe)}catch{t.classList.remove(`charge`),t.setAttribute(`aria-pressed`,`false`)}t.classList.remove(`charge`),delete n.dataset.occupe}})}export{Sa as a,us as i,Lc as n,Pc as r,Xc as t};