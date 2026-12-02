const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vision_bundle-BdAmXSCJ.js","./vision_bundle-BxcY8zL4.js","./GLTFExporter-o3Qvo18p.js","./three.core-CyMxB8rD.js","./tournee3d-BFLvomYU.js","./relief-F4170eTg.js","./zonesVisage-CoxsxOwe.js","./teteMH-DHZfJhwV.js","./preload-helper-DclECHGd.js","./relief-CGdRbcdy.js","./essaiStyles-CXtyDXoS.js","./catalogueStyles-ghFwVxCr.js","./coupesIA-JbydiCTl.js","./serveur-BZSGto8V.js"])))=>i.map(i=>d[i]);
import{t as e}from"./shell-DFIvSbaD.js";import{_ as t,a as n,c as r,f as i,g as a,i as o,l as s,m as c,n as l,p as u,r as d,s as f,t as p,u as m,v as h,y as g}from"./contenu-By5XLtHi.js";import{$ as _,B as v,Bn as y,C as b,Ct as x,D as S,Dt as C,E as w,En as T,Et as E,F as D,Hn as O,Ht as k,Jn as A,Kn as j,L as ee,Lt as te,M,Mn as N,N as P,Nn as F,O as ne,Ot as re,P as ie,Pn as I,Pt as ae,Qn as oe,R as se,S as ce,Sn as le,Sr as ue,St as de,T as fe,Tn as pe,Tt as me,Un as he,Vt as ge,W as _e,Xn as ve,Yn as ye,Z as be,_ as xe,_r as Se,_t as Ce,a as we,ar as L,at as Te,b as Ee,bn as De,br as Oe,bt as R,c as ke,cr as Ae,d as je,dr as Me,dt as z,er as Ne,f as Pe,fr as Fe,ft as B,g as V,gr as Ie,gt as Le,hr as Re,ir as H,it as ze,j as Be,jn as Ve,jt as He,k as Ue,kt as We,lr as Ge,lt as Ke,m as qe,mr as Je,mt as U,nr as Ye,nt as Xe,o as Ze,or as Qe,ot as $e,p as et,pr as tt,pt as nt,qn as rt,r as it,rr as at,rt as ot,s as st,tr as ct,tt as W,u as lt,ur as ut,v as dt,vn as ft,vr as pt,w as mt,wn as ht,x as gt,xn as _t,xr as G,xt as vt,y as yt,yn as bt,yr as xt,yt as St,z as Ct,zn as wt}from"./three.core-CyMxB8rD.js";import{t as Tt}from"./GLTFLoader-02M_FOHs.js";import{t as Et}from"./preload-helper-DclECHGd.js";import{n as Dt}from"./zonesVisage-CoxsxOwe.js";import{a as Ot,i as kt,n as At,r as jt,t as Mt}from"./parcours-DkLyyUHO.js";import{t as Nt}from"./prixProduits-AjOn5_30.js";import{n as Pt,r as Ft}from"./coupesIA-JbydiCTl.js";function It(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Lt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},q={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},Rt={basic:{uniforms:xt([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:xt([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:xt([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:xt([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:xt([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new et(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:xt([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:xt([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:xt([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:xt([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:xt([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:xt([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:xt([q.common,q.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:xt([q.lights,q.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Rt.physical={uniforms:xt([Rt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var zt={r:0,b:0,g:0},Bt=new nt,Vt=new B;Vt.set(-1,0,0,0,1,0,0,0,1);function Ht(e,t,n,r,i,a){let o=new et(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new Ze(1,1,1),new I({name:`BackgroundCubeMaterial`,uniforms:Me(Rt.backgroundCube.uniforms),vertexShader:Rt.backgroundCube.vertexShader,fragmentShader:Rt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vt),l.material.toneMapped=qe.getTransfer(i.colorSpace)!==N,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new We(2,2),new I({name:`BackgroundMaterial`,uniforms:Me(Rt.background.uniforms),vertexShader:Rt.background.vertexShader,fragmentShader:Rt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=qe.getTransfer(i.colorSpace)!==N,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(zt,Se(e)),n.buffers.color.setClear(zt.r,zt.g,zt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ut(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Wt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Gt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(G(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Kt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new re,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var qt=class extends Ge{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ze(5,5,5),i=new I({name:`CubemapFromEquirect`,uniforms:Me(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Xe),new xe(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Jt=256,Yt=3,Xt=20,Zt=256,Qt=16,$t=3,en=new L,tn=new et,nn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xe(1,10,null),this._boxMesh=new U(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=en}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(tn));let h=new xe(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=un(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ln(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jt,Re(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Jt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rn(e,!1,!1),n=Math.log2(e)-Yt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=un()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ln()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=on(),this._integrationMaterial=sn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Qt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-$t)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Zt*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function rn(e,t,n){return new qt(e,{minFilter:ot,generateMipmaps:t,type:se,colorSpace:Te,depthBuffer:n})}function an(e,t,n){return new I({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function on(){return an(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zt}u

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
	`)}function sn(){return an(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qt}},`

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
	`)}function cn(){return an(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xt}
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
	`)}function ln(){return an(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function un(){return an(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new qt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new nn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new nn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function fn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ue(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?A:rt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function mn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function hn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Je(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function gn(e,t,n){let r=new WeakMap,i=new Qe;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ce(h,p,m,u);g.type=M,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function _n(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var vn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yn(e,t,n,r,i,a){let o=new Ge(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ke;u.setAttribute(`position`,new Be([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Be([0,2,0,0,2,0],2));let d=new De({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new U(u,d),p=new E(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ge(t,n,{type:se,depthBuffer:!1,stencilBuffer:!1}),c=new Ge(t,n,{type:se,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new w(t,n),a===!0&&(l.format=fe,l.type=oe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},qe.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var bn=new he,xn=new w(1,1),Sn=new dt(1),Cn=new ce,wn=new gt,Tn=new yt,En=[],Dn=[],On=new Float32Array(16),kn=new Float32Array(9),An=new Float32Array(4);function jn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=En[i];if(a===void 0&&(a=new Float32Array(i),En[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Mn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Nn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Pn(e,t){let n=Dn[t];n===void 0&&(n=new Int32Array(t),Dn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Fn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function In(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mn(n,t))return;e.uniform2fv(this.addr,t),Nn(n,t)}}function Ln(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Mn(n,t))return;e.uniform3fv(this.addr,t),Nn(n,t)}}function Rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mn(n,t))return;e.uniform4fv(this.addr,t),Nn(n,t)}}function zn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nn(n,t)}else{if(Mn(n,r))return;An.set(r),e.uniformMatrix2fv(this.addr,!1,An),Nn(n,r)}}function Bn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nn(n,t)}else{if(Mn(n,r))return;kn.set(r),e.uniformMatrix3fv(this.addr,!1,kn),Nn(n,r)}}function Vn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nn(n,t)}else{if(Mn(n,r))return;On.set(r),e.uniformMatrix4fv(this.addr,!1,On),Nn(n,r)}}function Hn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Un(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mn(n,t))return;e.uniform2iv(this.addr,t),Nn(n,t)}}function Wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mn(n,t))return;e.uniform3iv(this.addr,t),Nn(n,t)}}function Gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mn(n,t))return;e.uniform4iv(this.addr,t),Nn(n,t)}}function Kn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mn(n,t))return;e.uniform2uiv(this.addr,t),Nn(n,t)}}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mn(n,t))return;e.uniform3uiv(this.addr,t),Nn(n,t)}}function Yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mn(n,t))return;e.uniform4uiv(this.addr,t),Nn(n,t)}}function Xn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Zn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Xn(xn):bn,n.setTexture2D(t||a,i)}function Qn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wn,i)}function $n(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Xn(Sn):Tn,n.setTextureCube(t||a,i)}function er(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cn,i)}function tr(e){switch(e){case 5126:return Fn;case 35664:return In;case 35665:return Ln;case 35666:return Rn;case 35674:return zn;case 35675:return Bn;case 35676:return Vn;case 5124:case 35670:return Hn;case 35667:case 35671:return Un;case 35668:case 35672:return Wn;case 35669:case 35673:return Gn;case 5125:return Kn;case 36294:return qn;case 36295:return Jn;case 36296:return Yn;case 35678:case 36198:case 36298:case 36306:case 35682:return Zn;case 35679:case 36299:case 36307:return Qn;case 35680:case 36300:case 36308:case 36293:return $n;case 36289:case 36303:case 36311:case 36292:return er}}function nr(e,t){e.uniform1fv(this.addr,t)}function rr(e,t){let n=jn(t,this.size,2);e.uniform2fv(this.addr,n)}function ir(e,t){let n=jn(t,this.size,3);e.uniform3fv(this.addr,n)}function ar(e,t){let n=jn(t,this.size,4);e.uniform4fv(this.addr,n)}function or(e,t){let n=jn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sr(e,t){let n=jn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cr(e,t){let n=jn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lr(e,t){e.uniform1iv(this.addr,t)}function ur(e,t){e.uniform2iv(this.addr,t)}function dr(e,t){e.uniform3iv(this.addr,t)}function fr(e,t){e.uniform4iv(this.addr,t)}function pr(e,t){e.uniform1uiv(this.addr,t)}function mr(e,t){e.uniform2uiv(this.addr,t)}function hr(e,t){e.uniform3uiv(this.addr,t)}function gr(e,t){e.uniform4uiv(this.addr,t)}function _r(e,t,n){let r=this.cache,i=t.length,a=Pn(n,i);Mn(r,a)||(e.uniform1iv(this.addr,a),Nn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Xn(xn):bn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vr(e,t,n){let r=this.cache,i=t.length,a=Pn(n,i);Mn(r,a)||(e.uniform1iv(this.addr,a),Nn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wn,a[e])}function yr(e,t,n){let r=this.cache,i=t.length,a=Pn(n,i);Mn(r,a)||(e.uniform1iv(this.addr,a),Nn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Xn(Sn):Tn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function br(e,t,n){let r=this.cache,i=t.length,a=Pn(n,i);Mn(r,a)||(e.uniform1iv(this.addr,a),Nn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cn,a[e])}function xr(e){switch(e){case 5126:return nr;case 35664:return rr;case 35665:return ir;case 35666:return ar;case 35674:return or;case 35675:return sr;case 35676:return cr;case 5124:case 35670:return lr;case 35667:case 35671:return ur;case 35668:case 35672:return dr;case 35669:case 35673:return fr;case 5125:return pr;case 36294:return mr;case 36295:return hr;case 36296:return gr;case 35678:case 36198:case 36298:case 36306:case 35682:return _r;case 35679:case 36299:case 36307:return vr;case 35680:case 36300:case 36308:case 36293:return yr;case 36289:case 36303:case 36311:case 36292:return br}}var Sr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tr(t.type)}},Cr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xr(t.type)}},wr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tr=/(\w+)(\])?(\[|\.)?/g;function Er(e,t){e.seq.push(t),e.map[t.id]=t}function Dr(e,t,n){let r=e.name,i=r.length;for(Tr.lastIndex=0;;){let a=Tr.exec(r),o=Tr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Er(n,l===void 0?new Sr(s,e,t):new Cr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wr(s),Er(n,e)),n=e}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Dr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function kr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ar=37297,jr=0;function Mr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Nr=new B;function Pr(e){qe._getMatrix(Nr,qe.workingColorSpace,e);let t=`mat3( ${Nr.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(e)){case $e:return[t,`LinearTransferOETF`];case N:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Fr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Mr(e.getShaderSource(t),r)}return i}function Ir(e,t){let n=Pr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Lr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Rr(e,t){let n=Lr[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zr=new L;function Br(){return qe.getLuminanceCoefficients(zr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zr.x.toFixed(4)}, ${zr.y.toFixed(4)}, ${zr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wr).join(`
`)}function Hr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ur(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wr(e){return e!==``}function Gr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jr(e){return e.replace(qr,Yr)}function Yr(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Jr(n)}var Xr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zr(e){return e.replace(Xr,Qr)}function Qr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function $r(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ei={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ti(e){return ei[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ni={302:`ENVMAP_MODE_REFRACTION`};function ri(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ni[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ii={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ai(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ii[e.combine]||`ENVMAP_BLENDING_NONE`}function oi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ti(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ri(n),d=ai(n),f=Vr(n),p=Hr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(h=[$r(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wr).join(`
`),g=[$r(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:Rr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Ir(`linearToOutputTexel`,n.outputColorSpace),Br(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wr).join(`
`)),o=Jr(o),o=Gr(o,n),o=Kr(o,n),s=Jr(s),s=Gr(s,n),s=Kr(s,n),o=Zr(o),s=Zr(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=kr(i,i.VERTEX_SHADER,v),x=kr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Fr(i,b,`vertex`),n=Fr(i,x,`fragment`);Je(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Or(i,m),w=Ur(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ar)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var si=0,ci=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new li(e),t.set(e,n)),n}},li=class{constructor(e){this.id=si++,this.code=e,this.usedTimes=0}};function ui(e){return e===1030||e===37490||e===36285}function di(e,t,n,r,i,a){let o=new be,s=new ci,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Rt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,L=he&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=ge&&!!i.transmissionMap,R=ge&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,z=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?Pe.length-1:null,envMapSize:F?Pe[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:I,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&ui(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:L,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:ge,transmissionMap:Oe,thicknessMap:R,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:R&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(I||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&qe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&qe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:z&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(z&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Rt[t];n=ye.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new oi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function fi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function pi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||pi),r.length>1&&r.sort(t||mi),i.length>1&&i.sort(t||mi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function gi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new hi,e.set(t,[i])):n>=r.length?(i=new hi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _i(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new et};break;case`SpotLight`:n={position:new L,direction:new L,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new et,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new et,groundColor:new et};break;case`RectAreaLight`:n={color:new et,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function vi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yi=0;function bi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xi(e){let t=new _i,n=vi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new nt,o=new nt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(bi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=yi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Si(e){let t=new xi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ci(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Si(e),t.set(n,[a])):r>=i.length?(a=new Si(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ti=`uniform sampler2D shadow_pass;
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
}`,Ei=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Di=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Oi=new nt,ki=new L,Ai=new L;function ji(e,t,n){let r=new ie,i=new H,a=new H,o=new Qe,s=new Le,c=new Ce,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new I({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:wi,fragmentShader:Ti}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute(`position`,new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new U(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ge(i.x,i.y,{format:ft,type:se,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new w(i.x,i.y,M),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=mt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=vt,d.map.depthTexture.magFilter=vt}else l.isPointLight?(d.map=new qt(i.x),d.map.depthTexture=new dt(i.x,Ne)):(d.map=new Ge(i.x,i.y),d.map.depthTexture=new w(i.x,i.y,Ne)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=mt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Xe,d.map.depthTexture.magFilter=Xe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=vt,d.map.depthTexture.magFilter=vt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ki.setFromMatrixPosition(l.matrixWorld),e.position.copy(ki),Ai.copy(e.position),Ai.add(Ei[t]),e.up.copy(Di[t]),e.lookAt(Ai),e.updateMatrixWorld(),n.makeTranslation(-ki.x,-ki.y,-ki.z),Oi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Oi,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ge(i.x,i.y,{format:ft,type:se}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Mi(e,t){function n(){let t=!1,n=new Qe,r=null,i=new Qe(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=T[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new et(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),I=new Qe().fromArray(re),ae=new Qe().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),ce(e.CULL_FACE),he(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==D){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Je(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Je(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Je(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),E=0,_=t,D=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),E=l),_=t,D=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ve(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ye(t){t!==A&&(M&&e.lineWidth(t),A=t)}function be(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(j!==n||ee!==r)&&(j=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+te-1),F!==t&&(e.activeTexture(t),F=t)}function Ce(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+te-1:F);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function we(){let t=ne[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function L(){try{e.compressedTexImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function z(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function Fe(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new et(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,ee=null,I.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:L,compressedTexImage3D:Te,texImage2D:je,texImage3D:Me,pixelStorei:Ne,getParameter:z,updateUBOMapping:B,uniformBlockBinding:V,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:R,scissor:Pe,viewport:Fe,reset:Ie}}function Ni(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):tt(`canvas`)}function v(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?$e:qe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function O(e){A(e.target)}function k(e){j(e.target)}function A(e){e.removeEventListener(`dispose`,O),D(e),te(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function j(e){e.removeEventListener(`dispose`,k),D(e),N(e)}function ee(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):A(t))}m.clear(),d.clear()}function te(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&A(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(){P=0}function ne(){return P}function re(e){P=e}function ie(){let e=P;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e}function I(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&Me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function se(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[pe]:e.REPEAT,[je]:e.CLAMP_TO_EDGE,[R]:e.MIRRORED_REPEAT},ue={[vt]:e.NEAREST,[x]:e.NEAREST_MIPMAP_NEAREST,[de]:e.NEAREST_MIPMAP_LINEAR,[Xe]:e.LINEAR,[ze]:e.LINEAR_MIPMAP_NEAREST,[ot]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&G(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=I(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=qe.getPrimaries(qe.workingColorSpace),r=o.colorSpace===``?null:qe.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=z(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=C(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,E=T(o,t);if(o.isDepthTexture)m=w(o.format===fe,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),S&&ve(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=Ie(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=Ie(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ne(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ne(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=qe.getPrimaries(qe.workingColorSpace),r=o.colorSpace===``?null:qe.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=z(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=C(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=T(o,h);he(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=w(o.format===fe,o.type),E){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){S&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,S&&E){k.length>0&&O++;let t=Ne(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ke(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);Ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=ke(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function L(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&we(t)}function Te(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ae(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ke(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),xe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)}function Ee(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let De=[];function Oe(t){if(t.samples>0){if(Ae(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function ke(e){return Math.min(i.maxSamples,e.samples)}function Ae(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Me(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(qe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Je(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=F,this.getTextureUnits=ne,this.setTextureUnits=re,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=se,this.setTextureCube=ce,this.rebindTextures=L,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ae,this.dispose=ee}function Pi(e,t){function n(n,r=``){let i,a=qe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ii=`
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

}`,Li=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ue(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new I({vertexShader:Fi,fragmentShader:Ii,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ri=class extends ne{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Li,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,T=null,E=null,D=new C;D.viewport=new Qe;let O=new C;O.viewport=new Qe;let k=[D,O],A=new it,j=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ut,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ut,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ut,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}j=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,P),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?fe:mt,a=_.stencil?oe:Ne);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ge(d.textureWidth,d.textureHeight,{format:ge,type:ve,depthTexture:new w(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ge(f.framebufferWidth,f.framebufferHeight,{format:ge,type:ve,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(j!==A.near||ee!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ee=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;F(A,i);for(let e=0;e<a.length;e++)F(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,A,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=te*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new C,o.layers.enable(n),o.viewport=new Qe,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ue,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let I=new It;I.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},zi=new nt,Bi=new B;Bi.set(-1,0,0,0,1,0,0,0,1);function Vi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Se(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(zi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Bi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Hi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ui=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function Gi(){return Wi===null&&(Wi=new b(Ui,16,16,ft,se),Wi.name=`DFG_LUT`,Wi.minFilter=Xe,Wi.magFilter=Xe,Wi.wrapS=je,Wi.wrapT=je,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Ki=class{constructor(e={}){let{canvas:t=Fe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ve}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([k,bt,ht]),g=new Set([ve,Ne,at,oe,ct,Ye]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,O=null,A=null,j=null,ee=null;this._outputColorSpace=Ve;let te=0,M=0,N=null,P=-1,F=null,ne=new Qe,re=new Qe,I=null,ae=new et(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,me=new Qe(0,0,le,ue),he=new Qe(0,0,le,ue),ge=!1,_e=new ie,ye=new D,be=!1,xe=!1,Se=new nt,Ce=new L,we=new Qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return N===null?de:1}let R=n;function ke(e,n){return t.getContext(e,n)}let je,Me,z,Pe,B,V,Ie,Le,Re,H,ze,Be,He,Ue,We,Ke,U,Xe,Ze,$e,tt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),R===null){let t=`webgl2`;if(R=ke(t,e),R===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Je(`WebGLRenderer: `+e.message),e}function st(){je=new fn(R),je.init(),tt=new Pi(R,je),Me=new Gt(R,je,e,tt),z=new Mi(R,je),Me.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),A=R.createFramebuffer(),j=R.createFramebuffer(),ee=R.createFramebuffer(),Pe=new hn(R),B=new fi,V=new Ni(R,je,z,B,Me,tt,Pe),Ie=new dn(T),Le=new Lt(R),rt=new Ut(R,Le),Re=new pn(R,Le,Pe,rt),H=new _n(R,Re,Le,rt,Pe),Xe=new gn(R,Me,V),We=new Kt(B),ze=new di(T,Ie,je,Me,rt,We),Be=new Vi(T,B),He=new gi,Ue=new Ci(je),U=new Ht(T,Ie,z,H,p,s),Ke=new ji(T,H,Me),it=new Hi(R,Pe,Me,z),Ze=new Wt(R,je,Pe),$e=new mn(R,je,Pe),Pe.programs=ze.programs,T.capabilities=Me,T.extensions=je,T.properties=B,T.renderLists=He,T.shadowMap=Ke,T.state=z,T.info=Pe}m!==1009&&(w=new yn(m,t.width,t.height,o,r,i));let W=new Ri(T,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){W.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Je(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),z.viewport(ne.copy(me).multiplyScalar(De()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),z.scissor(re.copy(he).multiplyScalar(De()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){z.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=U.getClearColor(),r=U.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),U.dispose(),He.dispose(),Ue.dispose(),V.dispose(),B.dispose(),Ie.dispose(),H.dispose(),Re.dispose(),rt.dispose(),it.dispose(),ze.dispose(),W.dispose(),W.removeEventListener(`sessionstart`,xt),W.removeEventListener(`sessionend`,St),Ct.stop()};function lt(e){e.preventDefault(),pt(`WebGLRenderer: Context Lost.`),E=!0}function ut(){pt(`WebGLRenderer: Context Restored.`),E=!1;let e=Pe.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;st(),Pe.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function dt(e){Je(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),mt(t)}function mt(e){gt(e),B.remove(e)}function gt(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){ze.releaseProgram(e)}),e.isShaderMaterial&&ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Le.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*De()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*De()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),be===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),x=Ue.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),O!==null&&O.updateLights(x.state.lightsArray),xe=this.localClippingEnabled,be=We.init(this.clippingPlanes,xe),be===!0&&We.setGlobalState(this.clippingPlanes,t),O!==null&&Ke.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),x=C.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new It;Ct.setAnimationLoop(yt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){vt=e,W.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},W.addEventListener(`sessionstart`,xt),W.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Je(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;O!==null&&O.renderStart(e,t);let n=W.enabled===!0&&W.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(t),t=W.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ue.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):_e.setFromProjectionMatrix(Se,Ae,t.reversedDepth),xe=this.localClippingEnabled,be=We.init(this.clippingPlanes,xe),b=He.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,T.sortObjects)}wt(e,t,0,T.sortObjects),b.finish(),O!==null&&O.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(fe,pe),Ee=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ee&&U.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&We.beginShadows();let i=x.state.shadowsArray;if(Ke.render(i,e,t),be===!0&&We.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Et(n,r,e,a)}Ee&&U.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(b,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Ee&&U.render(e),Tt(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),be===!0&&We.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=H.update(e),a=e.material;a.visible&&b.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=H.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,we.z,s,t)}}else a.visible&&b.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),be===!0&&We.setGlobalState(T.clippingPlanes,n),r&&z.viewport(ne.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ge(1,1,{generateMipmaps:!0,type:e?se:ve,minFilter:ot,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),ce=T.getClearAlpha(),ce<1&&T.setClearColor(16777215,.5),T.clear(),Ee&&U.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),be===!0&&We.setGlobalState(T.clippingPlanes,r),Dt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,ce),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=Te);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ze.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=ze.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,s),e.onBeforeCompile(s,T),d=ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Nt(e,s),r.needsLights=K(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Or.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Te),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:qe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(be===!0&&(xe===!0||e!==F)){let t=e===F&&r.id===P;We.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?jt(r,t,i,s,h):At(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,w,v));let E=!1,D=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(E=!0,D=!0,k=!0),r.id!==P&&(P=r.id,D=!0),E||F!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,Ce.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,D=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Xe.update(i,n,w),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Gi()),D){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Ft(j,k),a&&r.fog===!0&&Be.refreshFogUniforms(j,a),Be.refreshMaterialUniforms(j,r,de,ue,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Or.upload(R,Mt(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Or.upload(R,Mt(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,w),it.bind(n,w)}}return w}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function K(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,te=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),I=e.scissorTest,z.viewport(ne),z.scissor(re),z.setScissorTest(I),P=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),I=e.scissorTest}else ne.copy(me).multiplyScalar(de).floor(),re.copy(he).multiplyScalar(de).floor(),I=ge;if(n!==0&&(r=A),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ne),z.scissor(re),z.setScissorTest(I),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function q(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=q(o);if(u.__formatReadable===!1){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=q(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Oe(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,j),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){te=0,M=0,N=null,z.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ae}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}},qi={type:`change`},Ji={type:`start`},Yi={type:`end`},Xi=new _t,Zi=new re,Qi=Math.cos(70*z.DEG2RAD),$i=new L,ea=2*Math.PI,J={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ta=1e-6,na=class extends V{constructor(e,t=null){super(e,t),this.state=J.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Ke.ROTATE,MIDDLE:Ke.DOLLY,RIGHT:Ke.PAN},this.touches={ONE:O.ROTATE,TWO:O.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ae,this._lastTargetPosition=new L,this._quat=new ae().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new y,this._sphericalDelta=new y,this._scale=1,this._panOffset=new L,this._rotateStart=new H,this._rotateEnd=new H,this._rotateDelta=new H,this._panStart=new H,this._panEnd=new H,this._panDelta=new H,this._dollyStart=new H,this._dollyEnd=new H,this._dollyDelta=new H,this._dollyDirection=new L,this._mouse=new H,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ia.bind(this),this._onPointerDown=ra.bind(this),this._onPointerUp=aa.bind(this),this._onContextMenu=fa.bind(this),this._onMouseWheel=ca.bind(this),this._onKeyDown=la.bind(this),this._onTouchStart=ua.bind(this),this._onTouchMove=da.bind(this),this._onMouseDown=oa.bind(this),this._onMouseMove=sa.bind(this),this._interceptControlDown=pa.bind(this),this._interceptControlUp=ma.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=J.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qi),this.update(),this.state=J.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;$i.copy(t).sub(this.target),$i.applyQuaternion(this._quat),this._spherical.setFromVector3($i),this.autoRotate&&this.state===J.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=ea:n>Math.PI&&(n-=ea),r<-Math.PI?r+=ea:r>Math.PI&&(r-=ea),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if($i.setFromSpherical(this._spherical),$i.applyQuaternion(this._quatInverse),t.copy(this.target).add($i),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=$i.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new L(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new L(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=$i.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Xi.origin.copy(this.object.position),Xi.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xi.direction))<Qi?this.object.lookAt(this.target):(Zi.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xi.intersectPlane(Zi,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>ta||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ta||this._lastTargetPosition.distanceToSquared(this.target)>ta?(this.dispatchEvent(qi),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?ea/60/60*this.autoRotateSpeed:ea/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$i.setFromMatrixColumn(t,0),$i.multiplyScalar(-e),this._panOffset.add($i)}_panUp(e,t){this.screenSpacePanning===!0?$i.setFromMatrixColumn(t,1):($i.setFromMatrixColumn(t,0),$i.crossVectors(this.object.up,$i)),$i.multiplyScalar(e),this._panOffset.add($i)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;$i.copy(r).sub(this.target);let i=$i.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ea*this._rotateDelta.x/t.clientHeight),this._rotateUp(ea*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ea*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ea*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ea*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ea*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ea*this._rotateDelta.x/t.clientHeight),this._rotateUp(ea*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new H,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ra(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function ia(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function aa(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Yi),this.state=J.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function oa(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=J.DOLLY;break;case Ke.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=J.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=J.ROTATE}break;case Ke.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=J.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=J.PAN}break;default:this.state=J.NONE}this.state!==J.NONE&&this.dispatchEvent(Ji)}function sa(e){switch(this.state){case J.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case J.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case J.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function ca(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===J.NONE&&(e.preventDefault(),this.dispatchEvent(Ji),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Yi))}function la(e){this.enabled!==!1&&this._handleKeyDown(e)}function ua(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case O.ROTATE:if(this.enableRotate===!1){this.state=J.NONE;break}this._handleTouchStartRotate(e),this.state=J.TOUCH_ROTATE;break;case O.PAN:if(this.enablePan===!1){this.state=J.NONE;break}this._handleTouchStartPan(e),this.state=J.TOUCH_PAN;break;default:this.state=J.NONE}break;case 2:switch(this.touches.TWO){case O.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=J.TOUCH_DOLLY_PAN;break;case O.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=J.TOUCH_DOLLY_ROTATE;break;default:this.state=J.NONE}break;default:this.state=J.NONE}this.state!==J.NONE&&this.dispatchEvent(Ji)}function da(e){switch(this._trackPointer(e),this.state){case J.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case J.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case J.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case J.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=J.NONE}}function fa(e){this.enabled!==!1&&e.preventDefault()}function pa(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function ma(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var ha={all:`Visage entier`,forehead:`Front`,temples:`Tempes`,brows:`Sourcils`,eyes:`Yeux`,nose:`Nez`,cheeks:`Joues`,mouth:`Bouche et lèvres`,jaw:`Mâchoire`,chin:`Menton`,ears:`Oreilles`,scalp:`Crâne`,hair:`Cheveux`,beard:`Barbe`,neck:`Cou`},ga=Object.keys(ha),_a=(e,t,n,r,i,a)=>((e-n)/i)**2+((t-r)/a)**2<1;function va(e,t,n){if(n<.14||t>.94)return`scalp`;let r=Math.abs(e);return _a(r,t,.33,.47,.205,.06)?`brows`:_a(r,t,.33,.29,.16,.08)?`eyes`:t>-.27&&t<.36&&r<.075+.1*Math.max(0,(.36-t)/.63)**1.6?`nose`:_a(e,t,0,-.435,.27,.11)?`mouth`:_a(e,t,0,-.72,.27,.13)?`chin`:_a(r,t,.385,-.05,.245,.235)?`cheeks`:t>.47?`forehead`:r>.6&&t>.02?`temples`:t<-.25&&(r>.42||t<-.6&&r>.24)?n>.2&&r<.74?`jaw`:`scalp`:`all`}function ya(e){return e===`all`?ga.filter(e=>![`all`,`scalp`,`hair`,`beard`,`neck`,`ears`].includes(e)):[e]}function ba(e,t,n){if(!e||typeof e!=`object`)throw Error(`Carte de régions absente`);let r=e;if(r.version!==1||r.meshName!==n||!r.regions||typeof r.regions!=`object`)throw Error(`Carte incompatible : version ou meshName`);let i=new Set;for(let[e,n]of Object.entries(r.regions)){if(!ga.includes(e)||!Array.isArray(n))throw Error(`Région invalide : `+e);for(let e of n){if(!Number.isInteger(e)||e<0||e>=t||i.has(e))throw Error(`Index de triangle invalide ou dupliqué`);i.add(e)}}if(!i.size)throw Error(`Carte de régions vide`);return r}var xa=class{container;events;scene=new F;camera=new C(35,1,.01,100);renderer;controls;root=new ee;meshes=[];overlay=new ee;map=new Map;raycaster=new le;mouse=new H;dragged=!1;pointer=new H;animationId=0;clock=new Pe;smile=!1;blink=!1;mouthOpen=!1;expressionTime=0;demo=null;custom=null;personal=null;active=null;disposed=!1;pbrRoughness=.62;pbrExposure=1.18;loadedAssetLabel=``;skinOriginal=new WeakMap;resize;constructor(e,t={}){this.container=e,this.events=t,this.renderer=new Ki({antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)),this.renderer.outputColorSpace=Ve,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=this.pbrExposure,e.append(this.renderer.domElement),this.camera.position.set(0,0,8),this.controls=new na(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.enablePan=!1,this.controls.minDistance=4.3,this.controls.maxDistance=11,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI,this.controls.target.set(0,-.05,0),this.scene.add(this.root,this.overlay),this.scene.add(new Ct(`#b7c6ff`,`#2f1727`,1.9));let n=new S(`#fff2df`,2);n.position.set(2,3,4),this.scene.add(n);let r=new S(`#9995ff`,1.6);r.position.set(-3,1,-2),this.scene.add(r),this.makeDemo();let i=this.renderer.domElement;i.addEventListener(`pointerdown`,e=>{this.pointer.set(e.clientX,e.clientY),this.dragged=!1}),i.addEventListener(`pointermove`,e=>{Math.hypot(e.clientX-this.pointer.x,e.clientY-this.pointer.y)>7&&(this.dragged=!0)}),i.addEventListener(`pointerup`,e=>{this.dragged||this.pick(e.clientX,e.clientY)}),this.resize=new ResizeObserver(()=>this.onResize()),this.resize.observe(e),this.onResize(),this.loop()}skin=new St({color:`#c78f79`,roughness:.72,metalness:0});hairMat=new St({color:`#25212a`,roughness:.86});makeDemo(){this.root.clear(),this.map.clear(),this.meshes=[];let e=new ee;e.name=`ATLAS_MODELE_01_REFERENCE_NON_SCANNE`,this.demo=e;let t=new wt(1,128,104);t.scale(.79,1.05,.73);let n=t.toNonIndexed();t.dispose();let r=n.getAttribute(`position`),i=n.getAttribute(`uv`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e);r.getZ(e),i.setXY(e,z.clamp(.5+t*.355,.03,.97),z.clamp(.51+n*.315,.04,.98));let a=z.smoothstep(-n,.23,1.05);r.setX(e,t*(1-a*.16))}n.computeVertexNormals();let a=new he;a.colorSpace=Ve,a.anisotropy=Math.min(this.renderer.capabilities.getMaxAnisotropy(),8);let o=new St({map:a,roughness:.9,metalness:0,side:0}),s=new U(n,o);s.name=`ATLAS_01_photo_projection`,e.add(s),this.registerDemo(s);let c=new St({color:`#b97e62`,roughness:.9}),l=new wt(.16,18,20);for(let t of[-1,1]){let n=new U(l,c);n.name=`ATLAS_01_oreille`,n.position.set(t*.78,-.08,-.01),n.scale.set(.65,1.45,.72),e.add(n),this.registerFixed(n,`ears`);let r=new U(new j(.092,.014,9,38),new St({color:`#e2b776`,metalness:.8,roughness:.24}));r.position.set(t*.86,-.24,.035),e.add(r)}let u=new U(new Ee(.35,.42,.69,40),c);u.name=`ATLAS_01_cou`,u.position.set(0,-1.24,-.04),u.scale.z=.84,e.add(u),this.registerFixed(u,`neck`);let d=new St({vertexColors:!0,roughness:.93,metalness:0}),f=new v(1,1),p=new _e(f,d,380);p.name=`ATLAS_01_cheveux_boucles`;let m=new me,h=[`#1b1214`,`#29191a`,`#37211e`,`#4a2b23`,`#5b392e`,`#35201d`],g=9401,_=()=>(g=g*1664525+1013904223>>>0,g/4294967296),y=0;for(let e=0;e<440&&y<380;e++){let e=_()*Math.PI*2,t=_()*2-1,n=Math.sqrt(1-t*t),r=Math.cos(e)*n,i=Math.sin(e)*n,a=t,o=a>.43,s=i<.17,c=Math.abs(r)>.67;if(!o&&!s&&!c)continue;let l=r*(.81+(_()-.5)*.15),u=a*1+.2,d=i*.8-(s?.08:0);if(c&&a<.2&&(u-=_()*.52,l+=Math.sign(r)*_()*.17),!s&&!o&&u>-.15&&Math.abs(l)<.63)continue;let f=.105+_()*.1;m.position.set(l,u,d),m.scale.set(f*(.75+_()*.5),f*(.85+_()*.55),f*(.7+_()*.7)),m.rotation.set(_()*2,_()*2,_()*2),m.updateMatrix(),p.setMatrixAt(y,m.matrix),p.setColorAt(y,new et(h[Math.floor(_()*h.length)])),y++}p.count=y,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),e.add(p);let b=new U(new wt(.81,40,32,Math.PI,Math.PI,0,Math.PI),new St({color:`#281a1d`,roughness:.95}));b.scale.set(1,1.3,.9),b.position.z=-.12,e.add(b),this.registerFixed(b,`scalp`),e.position.y=.04,this.root.add(e),this.active=null,this.resetFrame()}registerDemo(e){let t=e.geometry.attributes.position,n=new Map;for(let e=0;e<t.count;e+=3){let r=va((t.getX(e)+t.getX(e+1)+t.getX(e+2))/3,(t.getY(e)+t.getY(e+1)+t.getY(e+2))/3,(t.getZ(e)+t.getZ(e+1)+t.getZ(e+2))/3);n.has(r)||n.set(r,[]),n.get(r).push(e/3)}this.map.set(e,n),this.meshes.push(e)}registerFixed(e,t){let n=e.geometry.index?e.geometry.index.count/3:e.geometry.attributes.position.count/3,r=new Map;r.set(t,Array.from({length:n},(e,t)=>t)),this.map.set(e,r),this.meshes.push(e)}makeOverlay(e,t){let n=e.geometry,r=n.getAttribute(`position`),i=n.index,a=[],o=new L,s=new L,c=n.getAttribute(`normal`),l=e.matrixWorld,u=e=>{o.fromBufferAttribute(r,e),c?s.fromBufferAttribute(c,e).normalize():s.set(0,0,1),o.addScaledVector(s,.008).applyMatrix4(l),a.push(o.x,o.y,o.z)},d=Math.max(1,Math.ceil(t.length/7800));for(let e=0;e<t.length;e+=d){let n=t[e]*3,r=i?i.getX(n):n,a=i?i.getX(n+1):n+1,o=i?i.getX(n+2):n+2;u(r),u(a),u(a),u(o),u(o),u(r)}let f=new ke;return f.setAttribute(`position`,new Be(a,3)),new W(f,new _({color:`#c899ff`,transparent:!0,opacity:.64,depthTest:!0}))}select(e,t=!0){this.active=e;let n=this.demo?.getObjectByName(`ATLAS_01_cheveux_boucles`);if(n){let t=n.material;t.emissive.set(e===`hair`?`#402047`:`#000000`),t.emissiveIntensity=e===`hair`?.28:0}if(this.overlay.traverse(e=>{e instanceof W&&(e.geometry.dispose(),e.material.dispose())}),this.overlay.clear(),e){this.root.updateMatrixWorld(!0);for(let t of this.meshes){let n=this.map.get(t);if(!n)continue;let r=ya(e).flatMap(e=>n.get(e)||[]);r.length&&this.overlay.add(this.makeOverlay(t,r))}t&&this.events.onRegion?.(e)}}pick(e,t){let n=this.renderer.domElement.getBoundingClientRect();this.mouse.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.mouse,this.camera);let r=[];this.root.traverse(e=>{e instanceof U&&r.push(e)});let i=this.raycaster.intersectObjects(r,!1);if(this.pickOverride){let e=this.pickOverride(i);Promise.resolve(e).then(e=>{e?this.select(e):e===void 0&&this.pickDefault(i)})}else this.pickDefault(i)}pickOverride=null;pickDefault(e){let t=e[0];if(!t||!(t.object instanceof U))return;if(t.object.name===`ATLAS_01_cheveux_boucles`){this.select(`hair`);return}let n=this.map.get(t.object);if(!n||t.faceIndex===null){this.events.onNotice?.(`Cette zone du GLB nécessite une carte anatomique explicite.`);return}let r=Array.from(n.entries()).find(([,e])=>e.includes(t.faceIndex))?.[0];r&&this.select(r)}setPBR(e,t){this.pbrRoughness=z.clamp(e,.15,1),this.pbrExposure=z.clamp(t,.55,2.2),this.renderer.toneMappingExposure=this.pbrExposure,this.custom&&this.applyPBR(this.custom),this.personal&&this.applyPBR(this.personal)}applyPBR(e){e.traverse(e=>{e instanceof U&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{if(!(e instanceof St))return;this.skinOriginal.has(e)||this.skinOriginal.set(e,{roughness:e.roughness,metalness:e.metalness});let t=this.skinOriginal.get(e);e.roughness=z.clamp(t.roughness*this.pbrRoughness/.62,.04,1),e.metalness=t.metalness,e.needsUpdate=!0})})}async loadBundledReference(){let e=await fetch(`/ATLAS_ANGELICA_3D.glb`,{cache:`no-store`});if(!e.ok)throw Error(`GLB de référence indisponible : `+e.status);let t=await e.blob(),n=new File([t],`ATLAS_ANGELICA_3D.glb`,{type:`model/gltf-binary`});await this.loadGLB(n),this.events.onNotice?.(`Référence Angelica chargée pour tester le rendu PBR. Ce n’est pas la reconstruction du portrait ATLAS 01.`)}async loadBundledFinal(){let[e,t]=await Promise.all([fetch(`/ATLAS_VISAGE_FINAL.glb`,{cache:`no-store`}),fetch(`/ATLAS_VISAGE_FINAL.regions.json`,{cache:`no-store`})]);if(!e.ok)throw Error(`ATLAS_VISAGE_FINAL.glb indisponible : `+e.status);let n=new File([await e.blob()],`ATLAS_VISAGE_FINAL.glb`,{type:`model/gltf-binary`}),r=t.ok?new File([await t.blob()],`ATLAS_VISAGE_FINAL.regions.json`,{type:`application/json`}):void 0;await this.loadGLB(n,r),this.events.onNotice?.(`ATLAS_VISAGE_FINAL chargé : géométrie FLAME ajustée sur la photo de face, cheveux = démonstration approximative.`)}async loadGLB(e,t){let n=URL.createObjectURL(e);try{let{scene:r}=await new Tt().loadAsync(n),i=[];if(r.traverse(e=>{e instanceof U&&i.push(e)}),!i.length)throw Error(`Aucun mesh dans le fichier GLB.`);if(this.root.clear(),this.root.add(r),this.custom=r,this.demo=null,this.personal=null,this.map.clear(),this.meshes=[],t){let e=JSON.parse(await t.text()),n=e.meshName,r=i.find(e=>e.name===n);if(!r)throw Error(`Le mesh indiqué dans la carte est introuvable.`);let a=ba(e,r.geometry.index?r.geometry.index.count/3:r.geometry.attributes.position.count/3,r.name),o=new Map;for(let[e,t]of Object.entries(a.regions))o.set(e,t);this.map.set(r,o),this.meshes.push(r),this.events.onNotice?.(`GLB et carte anatomique chargés.`)}else this.events.onNotice?.(`GLB chargé. Ajoute un JSON de régions pour activer la sélection précise.`);let a=new we().setFromObject(r),o=a.getSize(new L),s=a.getCenter(new L);r.position.sub(s);let c=2.3/Math.max(o.x,o.y,o.z,.001);r.scale.setScalar(c),this.root.updateMatrixWorld(!0),this.applyPBR(r),this.loadedAssetLabel=e.name,this.select(null),this.resetFrame(),this.events.onNotice?.(`Modèle importé : `+e.name)}finally{URL.revokeObjectURL(n)}}async loadPersonalFace(e){if(e.landmarks.length<468)throw Error(`Pas assez de points pour construire le visage 3D.`);let t=new Image;t.src=e.image,await t.decode();let n=new he(t);n.colorSpace=Ve,n.flipY=!0,n.needsUpdate=!0;let r=e.landmarks,i=Math.min(...r.slice(0,468).map(e=>e.x)),a=Math.max(...r.slice(0,468).map(e=>e.x)),o=Math.min(...r.slice(0,468).map(e=>e.y)),s=Math.max(...r.slice(0,468).map(e=>e.y)),c=(i+a)/2,l=(o+s)/2,u=2/Math.max(s-o,.1),d=[],f=[];for(let e of r)d.push((e.x-c)*u,-(e.y-l)*u,-e.z*u),f.push(e.x,1-e.y);let{FaceLandmarker:p}=await Et(async()=>{let{FaceLandmarker:e}=await import(`./vision_bundle-BdAmXSCJ.js`);return{FaceLandmarker:e}},__vite__mapDeps([0,1]),import.meta.url),m=p.FACE_LANDMARKS_TESSELATION,h=[],g=new Map;for(let e=0;e+2<m.length;e+=3){let t=[m[e].start,m[e].end,m[e+1].end];if(t.some(e=>e>=r.length))continue;h.push(...t);let n=t.reduce((e,t)=>e+(r[t].x-c)/(a-i),0)/3,u=t.reduce((e,t)=>e+(r[t].y-l)/(s-o),0)/3,d=`cheeks`;u<-.25?d=Math.abs(n)<.3?`forehead`:`temples`:u<-.05&&Math.abs(n)>.12&&Math.abs(n)<.44?d=`eyes`:u<-.02&&Math.abs(n)<.15?d=`nose`:u>.12&&u<.3&&Math.abs(n)<.24?d=`mouth`:u>.34&&(d=Math.abs(n)<.2?`chin`:`jaw`);let f=h.length/3-1;g.has(d)||g.set(d,[]),g.get(d).push(f)}if(h.length<300)throw Error(`La topologie MediaPipe est indisponible.`);let _=new ke;_.setAttribute(`position`,new Be(d,3)),_.setAttribute(`uv`,new Be(f,2)),_.setIndex(h),_.computeVertexNormals();let v=new St({map:n,side:2,roughness:this.pbrRoughness,metalness:0}),y=new U(_,v);y.name=`VISAGE_PERSONNEL_MEDIAPIPE`;let b=new ee;b.name=`SCAN_PERSONNEL_VISAGE_PARTIEL`,b.add(y),this.root.clear(),this.root.add(b),this.demo=null,this.custom=null,this.personal=b,this.map.clear(),this.meshes=[y],this.map.set(y,g),this.applyPBR(b),this.select(null),this.resetFrame(),this.events.onNotice?.(`Vrai maillage du visage chargé. Arrière de la tête non reconstruit.`)}async exportPersonalGLB(){if(!this.personal)throw Error(`Crée d’abord ton maillage facial.`);let{GLTFExporter:e}=await Et(async()=>{let{GLTFExporter:e}=await import(`./GLTFExporter-o3Qvo18p.js`);return{GLTFExporter:e}},__vite__mapDeps([2,3]),import.meta.url),t=await new e().parseAsync(this.personal,{binary:!0,onlyVisible:!0}),n=new Blob([t],{type:`model/gltf-binary`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`atlas-mon-visage-3d-partiel.glb`,i.click(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}resetDemo(){this.personal=null,this.makeDemo(),this.events.onNotice?.(`Modèle de démonstration rétabli.`)}zoom(e){let t=this.controls.target,n=this.camera.position.clone().sub(t),r=z.clamp(n.length()/e,this.controls.minDistance,this.controls.maxDistance);this.camera.position.copy(t.clone().add(n.setLength(r))),this.controls.update()}regionAnchor(e,t=0){this.root.updateMatrixWorld(!0);let n=new L,r=new L,i=0;for(let a of this.meshes){let o=this.map.get(a)?.get(e);if(!o?.length)continue;let s=a.geometry.getAttribute(`position`),c=a.geometry.getIndex(),l=Math.max(1,Math.floor(o.length/200));for(let e=0;e<o.length;e+=l)for(let l=0;l<3;l++){let u=c?c.getX(o[e]*3+l):o[e]*3+l;r.fromBufferAttribute(s,u),t&&r.x*t<=0||(r.applyMatrix4(a.matrixWorld),n.add(r),i++)}}if(!i)return null;let a=n.divideScalar(i),o=this.controls.target,s=a.clone().sub(o).dot(this.camera.position.clone().sub(o))>0;return a.project(this.camera),{x:(a.x+1)/2*this.container.clientWidth,y:(1-a.y)/2*this.container.clientHeight,front:s}}resetFrame(){let e=Math.max(.35,this.container.clientWidth/Math.max(1,this.container.clientHeight)),t=e<.59?8.2:e<.8?7.3:5.8;this.camera.position.set(0,.02,t),this.controls.target.set(0,-.04,0),this.controls.update()}setExpression(e){e===`smile`&&(this.smile=!this.smile),e===`blink`&&(this.blink=!this.blink),e===`mouth`&&(this.mouthOpen=!this.mouthOpen),this.expressionTime=0,this.events.onNotice?.(`Animation de démonstration. Pour des expressions personnalisées, fournir un GLB avec morph targets.`)}loop=()=>{if(this.disposed)return;this.animationId=requestAnimationFrame(this.loop);let e=this.clock.getDelta();if(this.expressionTime+=e,this.demo){let e=this.demo.getObjectByName(`DEMO_lips`);e&&(e.scale.y=z.lerp(e.scale.y,this.mouthOpen?.49:.18,.18)),this.demo.children.filter(e=>e.name===`DEMO_eye`).forEach(e=>{e.scale.y=z.lerp(e.scale.y,this.blink?.02:.26,.2)}),e&&(e.scale.x=z.lerp(e.scale.x,this.smile?1.25:1,.16))}this.custom&&this.custom.traverse(e=>{if(e instanceof U&&e.morphTargetDictionary&&e.morphTargetInfluences)for(let[t,n]of[[`mouthSmileLeft`,this.smile?.75:0],[`mouthSmileRight`,this.smile?.75:0],[`eyeBlinkLeft`,+!!this.blink],[`eyeBlinkRight`,+!!this.blink],[`jawOpen`,this.mouthOpen?.65:0]]){let r=e.morphTargetDictionary[t];r!==void 0&&(e.morphTargetInfluences[r]=z.lerp(e.morphTargetInfluences[r],n,.2))}}),this.active&&this.custom&&this.custom.children.length&&this.expressionTime<.4&&this.select(this.active,!1),this.controls.update(),this.renderer.render(this.scene,this.camera),this.afterRender?.(this.renderer)};afterRender=null;onResize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}dispose(){this.disposed=!0,cancelAnimationFrame(this.animationId),this.resize.disconnect(),this.controls.dispose(),this.select(null),this.renderer.dispose(),this.renderer.domElement.remove()}},Sa={forehead:1,temples:2,brows:3,eyes:4,nose:5,cheeks:6,mouth:7,chin:8,jaw:9},Ca=`float onde(vec3 p){ return 0.62+0.38*sin(p.y*uK - uT*1.6 + sin(p.x*uK*0.7)*0.8); }`,wa=`uniform float uA; uniform float uZone; uniform float uDec; uniform float uT; uniform float uK;`,Ta=`${wa} attribute float aZ; varying float vA; ${Ca}
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDec,1.0); gl_Position=projectionMatrix*mv;
  float face=smoothstep(0.22,0.7,abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))));      // pas de liseré plus vif au bord du visage
  vA=uA*face*(abs(aZ-uZone)<0.5 ? 0.6*onde(position) : 0.13); }`,Ea=`varying float vA; void main(){ if(vA<0.004) discard; gl_FragColor=vec4(1.0,1.0,1.0,vA); }`,Da=`${wa} uniform float uTaille; attribute float aZ; varying float vA; ${Ca}
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDec*1.3,1.0); gl_Position=projectionMatrix*mv;
  float face=smoothstep(0.22,0.7,abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)))); float on=abs(aZ-uZone)<0.5?1.0:0.0;
  vA=uA*face*mix(0.42,onde(position),on); gl_PointSize=uTaille*mix(0.8,1.25,on); }`,Oa=`varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c);
  float a=((1.0-smoothstep(0.12,0.22,r))+(1.0-smoothstep(0.2,0.5,r))*0.3)*vA; if(a<0.01) discard; gl_FragColor=vec4(1.0,1.0,1.0,a); }`,ka=`${wa} attribute float aZ; varying float vA; ${Ca}
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDec*0.5,1.0); gl_Position=projectionMatrix*mv;
  float face=clamp(abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)))*1.6,0.0,1.0); vA=uA*face*(abs(aZ-uZone)<0.5?0.1*onde(position):0.0); }`,Aa=`varying float vA; void main(){ if(vA<0.004) discard; gl_FragColor=vec4(1.0,0.99,0.97,vA); }`;function ja(e,t=35e-5){let n=[],r=[],i=[],a=[],o=[];for(let t of e){let e=t.mesh.geometry;e.computeVertexNormals();let s=e.getAttribute(`position`),c=e.getAttribute(`normal`),l=e.getIndex(),u=n.length/3,d=t.limite??s.count;for(let e=0;e<s.count;e++)n.push(s.getX(e),s.getY(e),s.getZ(e)),r.push(c.getX(e),c.getY(e),c.getZ(e)),i.push(0),e<d&&a.push(u+e);let f=new Map;for(let[e,n]of t.carte)for(let t of n)f.set(t,Sa[e]??0);for(let e=0;e<l.count/3;e++){let t=l.getX(e*3),n=l.getX(e*3+1),r=l.getX(e*3+2);if(t>=d||n>=d||r>=d)continue;let a=f.get(e)??0;o.push([u+t,u+n,u+r,a]);for(let e of[t,n,r])i[u+e]||(i[u+e]=a)}}let s=new Map,c=new Set,l=[],u=[],d=[],f=[],p=(e,t)=>{let a=e<t?`${e}_${t}`:`${t}_${e}`,o=s.get(a);if(o===void 0){o=n.length/3,s.set(a,o);for(let i=0;i<3;i++)n.push((n[e*3+i]+n[t*3+i])/2),r.push((r[e*3+i]+r[t*3+i])/2);i.push(0)}return o};for(let[e,t,n,r]of o){let i=p(e,t),a=p(t,n),o=p(n,e);for(let[s,d]of[[e,i],[i,t],[t,a],[a,n],[n,o],[o,e],[i,a],[a,o],[o,i]]){let e=s<d?`${s}_${d}`:`${d}_${s}`;c.has(e)||(c.add(e),l.push(s,d),u.push(r))}d.push(e,t,n),f.push(r)}let m=1/0,h=-1/0;for(let e=1;e<n.length;e+=3)m=Math.min(m,n[e]),h=Math.max(h,n[e]);let g={uA:{value:0},uZone:{value:-1},uDec:{value:t},uT:{value:0},uK:{value:6*Math.PI/Math.max(1e-6,h-m)},uTaille:{value:2.1*Math.min(2,window.devicePixelRatio||1)}},_=new ee;_.name=`avirso-voile`,_.visible=!1;let v=(e,t,i,a,o,s)=>{let c=[],l=[],u=[];t.forEach((e,t)=>{c.push(n[e*3],n[e*3+1],n[e*3+2]),l.push(r[e*3],r[e*3+1],r[e*3+2]),u.push(i(t))});let d=new ke;d.setAttribute(`position`,new Be(c,3)),d.setAttribute(`normal`,new Be(l,3)),d.setAttribute(`aZ`,new Be(u,1));let f=new I({vertexShader:a,fragmentShader:o,uniforms:g,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2}),p=e===`lignes`?new W(d,f):e===`points`?new He(d,f):new U(d,f);p.renderOrder=s,p.frustumCulled=!1,_.add(p)};v(`surface`,d,e=>f[Math.floor(e/3)],ka,Aa,3),v(`lignes`,l,e=>u[e>>1],Ta,Ea,4),v(`points`,a,e=>i[a[e]],Da,Oa,5);let y=0,b=0,x=performance.now(),S=!1,C=()=>{g.uT.value=(performance.now()-x)/1e3,_.visible&&!S&&(b=requestAnimationFrame(C))};return{groupe:_,allumer(e){g.uZone.value=e&&Sa[e]?Sa[e]:-1},montrer(e,t=!1){cancelAnimationFrame(y),S=t;let n=g.uA.value,r=performance.now();e>0&&!_.visible&&(_.visible=!0,x=performance.now(),cancelAnimationFrame(b),t||(b=requestAnimationFrame(C)));let i=()=>{let a=t?1:Math.min(1,(performance.now()-r)/700);g.uA.value=n+(e-n)*a*a*(3-2*a),a<1?y=requestAnimationFrame(i):e===0&&(_.visible=!1,cancelAnimationFrame(b))};i()}}}var Ma={forehead:1,temples:2,brows:3,eyes:4,nose:5,cheeks:6,mouth:7,chin:8,jaw:9},Na=Object.fromEntries(Object.entries(Ma).map(([e,t])=>[t,e])),Pa=`uniform float uA; uniform float uZone; uniform float uT; uniform float uK; attribute float aZ; attribute float aV; varying float vA;
float onde(vec3 p){ return 0.62+0.38*sin(-p.y*uK - uT*1.6 + sin(p.x*uK*0.7)*0.8); }`,Fa=`${Pa} void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); vA=uA*aV*(abs(aZ-uZone)<0.5 ? 0.6*onde(position) : 0.13); }`,Ia=`${Pa} void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); vA=uA*aV*(abs(aZ-uZone)<0.5 ? 0.1*onde(position) : 0.0); }`,La=`${Pa} uniform float uTaille; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  float on=abs(aZ-uZone)<0.5?1.0:0.0; vA=uA*aV*mix(0.42,onde(position),on); gl_PointSize=uTaille*mix(0.8,1.25,on); }`,Ra=`varying float vA; void main(){ if(vA<0.004) discard; gl_FragColor=vec4(1.0,1.0,1.0,vA); }`,za=`varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c);
  float a=((1.0-smoothstep(0.12,0.22,r))+(1.0-smoothstep(0.2,0.5,r))*0.3)*vA; if(a<0.01) discard; gl_FragColor=vec4(1.0,1.0,1.0,a); }`;function Ba(e,t,n,r){let i=new Map;for(let[e,n]of t)for(let t of n)i.set(t,Ma[e]??0);let a=[],o=[];for(let t=0;t<e.length/3;t++){let n=e[t*3],r=e[t*3+1],s=e[t*3+2];n>=468||r>=468||s>=468||(a.push(n,r,s),o.push(i.get(t)??0))}let s=r?.base.length??0,c=(e,t)=>t===0?r.base[e]:468+e*3+(t-1),l=468+s*3;if(r){for(let e=0;e<s-1;e++)if(!(Math.min(r.parts[e],r.parts[e+1])<.02))for(let t=0;t<3;t++){let n=[c(e,t),c(e+1,t),c(e+1,t+1),c(e,t),c(e+1,t+1),c(e,t+1)];a.push(...n),o.push(0,0)}}let u=new Map,d=[],f=new Set,p=[],m=[],h=l,g=(e,t)=>{let n=e<t?`${e}_${t}`:`${t}_${e}`,r=u.get(n);return r===void 0&&(r=h++,u.set(n,r),d.push([e,t])),r},_=a.length/3;for(let e=0;e<_;e++){let[t,n,r]=[a[e*3],a[e*3+1],a[e*3+2]],i=g(t,n),o=g(n,r),s=g(r,t);for(let[a,c]of[[t,i],[i,n],[n,o],[o,r],[r,s],[s,t],[i,o],[o,s],[s,i]]){let t=a<c?`${a}_${c}`:`${c}_${a}`;f.has(t)||(f.add(t),p.push(a,c),m.push(e))}}let v=new Float32Array(h),y=new Float32Array(h),b=new Float32Array(h),x=new Float32Array(h),S={uA:{value:0},uZone:{value:-1},uT:{value:0},uK:{value:6*Math.PI/(n*.5)},uTaille:{value:2.1*Math.min(2,window.devicePixelRatio||1)}},C=new ee;C.name=`avirso-voile-image`,C.visible=!1,C.renderOrder=2;let w=[],T=(e,t,n,r,i,a)=>{let o=new ke;o.setAttribute(`position`,new st(new Float32Array(t.length*3),3)),o.setAttribute(`aV`,new st(new Float32Array(t.length),1)),o.setAttribute(`aZ`,new st(Float32Array.from(t,(e,t)=>n(t)),1));let s=new I({vertexShader:r,fragmentShader:i,uniforms:S,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2}),c=e===`l`?new W(o,s):e===`p`?new He(o,s):new U(o,s);return c.renderOrder=a,c.frustumCulled=!1,C.add(c),w.push({geo:o,ids:t}),o},E=new Float32Array(_);o.forEach((e,t)=>{E[t]=e});let D=Array.from({length:l},(e,t)=>t),O=!1;function k(e){for(let t=0;t<468;t++)v[t]=e[t].x,y[t]=e[t].y,b[t]=e[t].z;if(r){let e=Math.hypot(v[152]-v[10],y[152]-y[10]),t=(v[234]+v[454])/2,n=(y[10]+y[152])/2+.12*(y[152]-y[10]);r.base.forEach((i,a)=>{let o=v[i]-t,s=y[i]-n,c=Math.hypot(o,s)||1;o/=c,s/=c;for(let t=1;t<=3;t++){let n=468+a*3+(t-1),c=t/3*r.parts[a]*e;v[n]=v[i]+o*c,y[n]=y[i]+s*c,b[n]=b[i]+c*.5}})}for(let[e,[t,n]]of d.map((e,t)=>[l+t,e]))v[e]=(v[t]+v[n])/2,y[e]=(y[t]+y[n])/2,b[e]=(b[t]+b[n])/2;x.fill(0);let t=new Float32Array(h),i=(e,t,n)=>{let r=v[t]-v[e],i=y[t]-y[e],a=b[t]-b[e],o=v[n]-v[e],s=y[n]-y[e],c=b[n]-b[e],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=Math.abs(d/(Math.hypot(l,u,d)||1));return Math.min(1,Math.max(0,(f-.22)/.48))};for(let e=0;e<_;e++){let n=a[e*3],r=a[e*3+1],o=a[e*3+2],s=u.get(n<r?`${n}_${r}`:`${r}_${n}`),c=u.get(r<o?`${r}_${o}`:`${o}_${r}`),l=u.get(o<n?`${o}_${n}`:`${n}_${o}`),d=i(n,r,o);for(let e of[n,r,o,s,c,l])x[e]+=d,t[e]++}for(let e=0;e<h;e++)x[e]=t[e]?x[e]/t[e]:0;for(let{geo:e,ids:t}of w){let r=e.getAttribute(`position`),i=e.getAttribute(`aV`);t.forEach((e,t)=>{r.setXYZ(t,(v[e]-.5)*n,(.5-y[e])*n,1),i.setX(t,x[e])}),r.needsUpdate=!0,i.needsUpdate=!0}O=!0}function A(){if(!r)return;let e=(v[234]+v[454])/2,t=Math.max(Math.abs(v[46]-e),Math.abs(v[276]-e)),n=o.findIndex((e,t)=>a[t*3]>=468||a[t*3+1]>=468||a[t*3+2]>=468);if(!(n<0))for(let r=n;r<_;r++){let n=(v[a[r*3]]+v[a[r*3+1]]+v[a[r*3+2]])/3;E[r]=Math.abs(n-e)>t*1.02?Ma.temples:Ma.forehead}}return{groupe:C,installer(e){k(e),A();let t=[],n=[];for(let e=0;e<_;e++)t.push(a[e*3],a[e*3+1],a[e*3+2]),n.push(E[e]);T(`s`,t,e=>n[Math.floor(e/3)],Ia,Ra,3),T(`l`,p,e=>E[m[e>>1]],Fa,Ra,4);let r=new Float32Array(l);for(let e=_-1;e>=0;e--)for(let t=0;t<3;t++){let n=a[e*3+t];n<l&&(r[n]=E[e])}T(`p`,D,e=>r[D[e]],La,za,5),k(e)},maj:k,allumer(e){S.uZone.value=e&&Ma[e]?Ma[e]:-1},zoneAu(e,t){if(!O)return null;for(let n=0;n<_;n++){let r=a[n*3],i=a[n*3+1],o=a[n*3+2],s=(e-v[i])*(y[r]-y[i])-(v[r]-v[i])*(t-y[i]),c=(e-v[o])*(y[i]-y[o])-(v[i]-v[o])*(t-y[o]),l=(e-v[r])*(y[o]-y[r])-(v[o]-v[r])*(t-y[r]);if(!((s<0||c<0||l<0)&&(s>0||c>0||l>0))&&x[r]+x[i]+x[o]>.15)return Na[E[n]]??null}return null},centre(e){let t=Ma[e];if(!t||!O)return null;let r=0,i=0,o=0;for(let e=0;e<_;e++)if(E[e]===t)for(let t=0;t<3;t++){let n=a[e*3+t];r+=v[n],i+=y[n],o++}return o?new L((r/o-.5)*n,(.5-i/o)*n,1):null},montrer:(()=>{let e=0,t=0,n=0,r=()=>{S.uT.value=(performance.now()-n)/1e3,C.visible&&(t=requestAnimationFrame(r))};return(i,a=!1)=>{cancelAnimationFrame(e);let o=S.uA.value,s=performance.now();i>0&&!C.visible&&(C.visible=!0,n=performance.now(),cancelAnimationFrame(t),a||(t=requestAnimationFrame(r)));let c=()=>{let n=a?1:Math.min(1,(performance.now()-s)/700);S.uA.value=o+(i-o)*n*n*(3-2*n),n<1?e=requestAnimationFrame(c):i===0&&(C.visible=!1,cancelAnimationFrame(t))};c()}})()}}var Va=[`harmonie`,`cheveux`,`peau`,`grain`,`barbe`,`regard`,`lunettes`,`couleurs`,`soins`],Ha=[`harmonie`,`couleurs`],Ua=e=>typeof e==`string`&&e.trim().length>0,Wa=e=>!!e&&Ua(e.nom)&&Ua(e.pourquoi);function Ga(e){let t=[];(!Array.isArray(e.vu)||e.vu.length<2||e.vu.length>4||!e.vu.every(e=>Ua(e.texte)))&&t.push(`vu`),(!Array.isArray(e.sens)||e.sens.length<1||e.sens.length>3||!e.sens.every(Ua))&&t.push(`sens`),Ua(e.objectif)||t.push(`objectif`);let n=e.conseils;return n&&Wa(n.premier)&&Wa(n.sur)&&Wa(n.audacieux)&&Ua(n.eviter)||t.push(`conseils`),(!Array.isArray(e.routine)||e.routine.length<3||e.routine.length>4||!e.routine.every(e=>Ua(e.geste)))&&t.push(`routine`),(!Array.isArray(e.produits)||e.produits.length<1&&!Ha.includes(e.id)||!e.produits.every(e=>Ua(e.type)))&&t.push(`produits`),t}function Ka(e,t){return Va.flatMap(n=>{if(n===`barbe`&&e.barbe!==!0)return[];let r=t.find(e=>e.id===n);return r&&Ga(r).length===0?[r]:[]})}var qa={nettoyant:[{marque:`La Roche-Posay`,produit:`Toleriane Purifying Foaming Cleanser`,critere:`nettoyant visage sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337875545822/toleriane-purifying-foaming-cleanser-la-roche-posay`,coreenne:!1},{marque:`CeraVe`,produit:`Hydrating cream-to-foam cleanser`,critere:`nettoyant visage sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337875743563/hydrating-cream-to-foam-cleanser-cerave`,coreenne:!1},{marque:`COSRX`,produit:`Low PH good morning gel cleanser`,critere:`nettoyant visage sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/8809416470511/low-ph-good-morning-gel-cleanser-cosrx`,coreenne:!0}],ceramides:[{marque:`CeraVe`,produit:`Moisturising Lotion / Loción Hidratante`,critere:`contient des céramides (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337875597210/moisturising-lotion-locion-hidratante-cerave`,coreenne:!1},{marque:`Cetaphil`,produit:`Pro Moisturizing Lotion`,critere:`contient des céramides (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3499320008174/pro-moisturizing-lotion-cetaphil`,coreenne:!1},{marque:`Aveeno`,produit:`eczema care moisturizing cream`,critere:`contient des céramides (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0062600060402/eczema-care-moisturizing-cream-aveeno`,coreenne:!1}],spf50:[{marque:`A-Derma`,produit:`Protect Crème SPF50+`,critere:`indice 50 annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3282770202120/protect-creme-spf50-a-derma`,coreenne:!1},{marque:`La Roche-Posay`,produit:`Anthelios Ka SPF50+`,critere:`indice 50 annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3337872413391/anthelios-ka-spf50-la-roche-posay`,coreenne:!1},{marque:`SKIN1004`,produit:`Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF 50+`,critere:`indice 50 annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/8809913830450/madagascar-centella-hyalu-cica-water-fit-sun-serum-spf-50-skin1004`,coreenne:!0}],"baume-spf":[{marque:`Doctissimo`,produit:`Sunny smile Soin des lèvres SPF 30 Haute protection`,critere:`baume à lèvres SPF avec filtre minéral (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3040690666213/sunny-smile-soin-des-levres-spf-30-haute-protection-doctissimo`,coreenne:!1},{marque:`HEMA`,produit:`Baume à Lèvres SPF 30`,critere:`baume à lèvres SPF avec filtre minéral (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/8718537597598/baume-a-levres-spf-30-hema`,coreenne:!1}],"baume-nuit":[{marque:`Vaseline`,produit:`lip therapy`,critere:`à base de vaseline (petrolatum), sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/50064861/vaseline-lip-therapy-unilever`,coreenne:!1},{marque:`Aquaphor`,produit:`Healing Balm Stick`,critere:`à base de vaseline (petrolatum), sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0056594021464/aquaphor-healing-balm-stick`,coreenne:!1},{marque:`Eucerin`,produit:`Original Healing Rice Creme`,critere:`à base de vaseline (petrolatum), sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0072140000219/eucerin-original-healing-rice-creme`,coreenne:!1}],huile:[{marque:`Melvita`,produit:`Huile Végétale Ricin Bio - 50 ML - Melvita`,critere:`huile végétale pure ou squalane, sans parfum`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3284410026141/huile-vegetale-ricin-bio-50-ml-melvita`,coreenne:!1},{marque:`Florame`,produit:`Huile végétale vierge bio Rosier muscat`,critere:`huile végétale pure ou squalane, sans parfum`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3516170021655/huile-vegetale-vierge-bio-rosier-muscat-florame`,coreenne:!1},{marque:`Bio Organique`,produit:`Huile de jojoba`,critere:`huile végétale pure ou squalane, sans parfum`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3701068300015/huile-de-jojoba-bioorganique`,coreenne:!1}],"bb-creme":[{marque:`L'Oréal`,produit:`Nude Magique BB Cream`,critere:`BB crème (plusieurs teintes)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600522082651/nude-magique-bb-cream-l-oreal`,coreenne:!1},{marque:`Mixa`,produit:`BB Crème Solaire Teinté SPF 50+`,critere:`BB crème (plusieurs teintes)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600550362534/bb-creme-solaire-teinte-spf-50-mixa`,coreenne:!1},{marque:`Nuxe`,produit:`Bb crème`,critere:`BB crème (plusieurs teintes)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3264680005978/bb-creme-nuxe`,coreenne:!1}],correcteur:[{marque:`L'Oréal`,produit:`Infallible Full Wear Concealer 320 Porcelain`,critere:`correcteur anti-cernes`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0071249382394/infallible-full-wear-concealer-320-porcelain-l-oreal`,coreenne:!1},{marque:`NYX`,produit:`HD Photogenic Undereye Concealer Wand`,critere:`correcteur anti-cernes`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0800897123277/hd-photogenic-undereye-concealer-wand-nyx`,coreenne:!1},{marque:`Maybelline New York`,produit:`Fit Me 05 Ivory Concealer`,critere:`correcteur anti-cernes`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/30155831/maybelline-new-york-fit-me-05-ivory-concealer`,coreenne:!1}],"blush-creme":[{marque:`L'Oréal`,produit:`Lumi Liquid Blush True Rose 10mL`,critere:`blush crème ou stick`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/9344329261102/l-oreal-paris-lumi-liquid-blush-true-rose-10ml`,coreenne:!1},{marque:`Sephora`,produit:`Blush crème multi-usages`,critere:`blush crème ou stick`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3378872193524/blush-creme-multi-usages-sephora`,coreenne:!1},{marque:`MAKEUP BY MARIO`,produit:`Soft Pop Blush Stick`,critere:`blush crème ou stick`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0810050386296/soft-pop-blush-stick-makeup-by-mario`,coreenne:!1}],enlumineur:[{marque:`Physicians Formula`,produit:`Butter Highlighter Pearl`,critere:`enlumineur`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0044386120174/physicians-formula-butter-highlighter-pearl`,coreenne:!1},{marque:`REFINE Beauty`,produit:`Oh My Glow Blush+Highlighter - 02 Hotmama`,critere:`enlumineur`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0762497770704/refine-oh-my-glow-blush-highlighter-02-hotmama-refine-beauty`,coreenne:!1},{marque:`L'Oréal`,produit:`Highlighter Wult Coco Fever 01`,critere:`enlumineur`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600523864058/l-oreal-highlighter-wult-coco-fever-01-l-oreal-norge-as`,coreenne:!1}],"gel-sourcils":[{marque:`Cien`,produit:`Brow perfect eyebrow gel`,critere:`gel sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4056489017332/brow-perfect-eyebrow-gel-cien`,coreenne:!1},{marque:`Trend It Up`,produit:`Lash & BROW FIXING GEL Ituptrend`,critere:`gel sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4066447359541/lash-brow-fixing-gel-ituptrend-trend-t-up`,coreenne:!1},{marque:`Maybelline New York`,produit:`Brow Tattoo Gel Medium Brown 002`,critere:`gel sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600531417758/maybelline-brow-tattoo-gel-medium-brown-002-l-oreal-norge-as`,coreenne:!1}],"crayon-sourcils":[{marque:`Bourjois`,produit:`Crayon Sourcil Précision Châtain 03`,critere:`crayon sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3052503810393/crayon-sourcil-precision-chatain-03-bourjois`,coreenne:!1},{marque:`Maybelline New York`,produit:`Brow Ultra Slim Eyebrow Pencil - Soft Brown each`,critere:`crayon sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0041554572308/maybelline-brow-ultra-slim-eyebrow-pencil-soft-brown-each-l-oreal`,coreenne:!1},{marque:`Clarins`,produit:`Crayon sourcils`,critere:`crayon sourcils`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3380814213511/crayon-sourcils-clarins`,coreenne:!1}],"fard-noisette":[{marque:`Bourjois`,produit:`ombre à paupières`,critere:`fard à paupières`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3052503960203/ombre-a-paupieres-bourjois`,coreenne:!1},{marque:`Maybelline New York`,produit:`Countdown eyeshadow palette`,critere:`fard à paupières`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600531512088/countdown-eyeshadow-palette-maybelline-new-york`,coreenne:!1},{marque:`Lavera`,produit:`Beautiful Mineral Eyeshadow - Matt'n Ginger 29`,critere:`fard à paupières`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4021457626250/beautiful-mineral-eyeshadow-matt-n-ginger-29-lavera`,coreenne:!1}],"liner-feutre":[{marque:`e.l.f.`,produit:`eyeliner pen (coffee)`,critere:`eye-liner feutre`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/01678832/eyeliner-pen-coffee-e-l-f`,coreenne:!1},{marque:`Essence`,produit:`01 Deep Black Waterproof Eyeliner Pen`,critere:`eye-liner feutre`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/4250587772173/essence-01-deep-black-waterproof-eyeliner-pen`,coreenne:!1},{marque:`Pink 21`,produit:`Marker Eyeliner`,critere:`eye-liner feutre`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/6952938456685/marker-eyeliner-pink-21`,coreenne:!1}],mascara:[{marque:`Kiko`,produit:`longeyes+ Active Mascara`,critere:`mascara`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/09597761/longeyes-active-mascara-kiko`,coreenne:!1},{marque:`Bourjois`,produit:`Mascara maxi volume instantané ultra black`,critere:`mascara`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3052503706283/mascara-maxi-volume-instantane-ultra-black-bourjois`,coreenne:!1},{marque:`L'Oréal`,produit:`UNLIMITED mascara Waterploof`,critere:`mascara`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600523670079/unlimited-mascara-waterploof-l-oreal`,coreenne:!1}],"rouge-levres":[{marque:`Clinique`,produit:`Dramatically Different Lipstick Shaping Lip Colour, 44 Raspberry Glace`,critere:`rouge à lèvres`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0020714922689/clinique-dramatically-different-lipstick-shaping-lip-colour-44-raspberry-glace`,coreenne:!1},{marque:`Maybelline New York`,produit:`SuperStay Matte Ink 65 Seductress Lipstick`,critere:`rouge à lèvres`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600531469498/maybelline-new-york-superstay-matte-ink-65-seductress-lipstick-l-oreal-norge-as`,coreenne:!1},{marque:`Rimmel`,produit:`The Only 1 Rouge à lèvres 120`,critere:`rouge à lèvres`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3614222677789/the-only-1-rouge-a-levres-120-rimmel`,coreenne:!1}],demaquillant:[{marque:`Bioderma`,produit:`Créaline TS H2O Solution micellaire`,critere:`eau micellaire sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3401573670053/crealine-ts-h2o-solution-micellaire-bioderma`,coreenne:!1},{marque:`L'Oréal`,produit:`Solution Micellaire`,critere:`eau micellaire sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600522365884/solution-micellaire-l-oreal`,coreenne:!1},{marque:`Uriage`,produit:`Eau Micellaire Thermale Peaux Intolérantes`,critere:`eau micellaire sans parfum (liste INCI)`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3661434004582/uriage-eau-micellaire-thermale-peaux-intolerantes`,coreenne:!1}],shampoing:[{marque:`L'Oréal`,produit:`Ultra Doux Shampooing à l'extrait de Pamplemousse et de thé vert`,critere:`shampoing doux annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3215666800070/ultra-doux-shampooing-a-l-extrait-de-pamplemousse-et-de-the-vert-l-oreal`,coreenne:!1},{marque:`Ducray`,produit:`shampooing dermo-protecteur extra-doux`,critere:`shampoing doux annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3282770148282/shampooing-dermo-protecteur-extra-doux-ducray`,coreenne:!1},{marque:`Garnier`,produit:`Ultra doux shampoing hydratant`,critere:`shampoing doux annoncé`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600542074704/ultra-doux-shampoing-hydratant-l-oreal`,coreenne:!1}],"apres-shampoing":[{marque:`Maui Moisture`,produit:`Curl quench + coconut oil conditioner`,critere:`après-shampoing`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0022796170026/curl-quench-coconut-oil-conditioner-maui-moisture`,coreenne:!1},{marque:`OGX`,produit:`Coconut milk conditioner`,critere:`après-shampoing`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0022796970060/coconut-milk-conditioner-ogx`,coreenne:!1},{marque:`Unilever`,produit:`Eau démêlante Légèreté Brillance`,critere:`après-shampoing`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3014230501524/eau-demelante-legerete-brillance-unilever`,coreenne:!1}],"creme-coiffante":[{marque:`L'Oréal`,produit:`Stylista nutri curls (crème sculpteuse de boucles)`,critere:`crème ou gel coiffant`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/3600523715725/stylista-nutri-curls-creme-sculpteuse-de-boucles-l-oreal`,coreenne:!1},{marque:`Mielle`,produit:`Kalahari Melon & Aloe Vera Multi-Tasking Leave-In Conditioner`,critere:`crème ou gel coiffant`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0030772245699/kalahari-melon-aloe-vera-multi-tasking-leave-in-conditioner-mielle`,coreenne:!1},{marque:`SheaMoisture`,produit:`Coconut & Hibiscus Curl Enhancing Smoothie`,critere:`crème ou gel coiffant`,source:`Open Beauty Facts`,url:`http://world-en.openbeautyfacts.org/product/0764302290223/coconut-hibiscus-curl-enhancing-smoothie-sheamoisture`,coreenne:!1}],"peigne-dents-larges":[{marque:`Tangle Teezer`,produit:`Wide Tooth Comb`,critere:`Peigne double face conçu avec la communauté des cheveux bouclés pour démêler les cheveux 3C à 4C.`,source:`Tangle Teezer (site de la marque)`,url:`https://tangleteezer.com/products/wide-tooth-comb`,coreenne:!1},{marque:`Pattern Beauty`,produit:`Wide Tooth Comb`,critere:`Peigne à dents larges conseillé pour les cheveux crépus et très bouclés.`,source:`Bangstyle`,url:`https://www.bangstyle.com/posts/best-brushes-combs-hair-type-5826`,coreenne:!1},{marque:`Mason Pearson`,produit:`Rake Comb`,critere:`Dents très espacées à bouts arrondis, pour cheveux moyens à épais.`,source:`NBC Select`,url:`https://www.nbcnews.com/select/shopping/best-hair-brushes-combs-rcna122377`,coreenne:!1}],"brosse-boucles":[{marque:`Denman`,produit:`D3 Original Styling Brush`,critere:`Brosse de référence des salons afro pour définir les boucles.`,source:`Lookfantastic`,url:`https://lookfantastic.com/blog/advice/best-brushes-and-combs-for-curly-hair`,coreenne:!1},{marque:`Denman`,produit:`Curly Hair Brush D4`,critere:`Conseillée par une coiffeuse pour coiffer et définir des cheveux ondulés ou bouclés fins.`,source:`AOL (guide avec des experts)`,url:`https://www.aol.com/best-brushes-combs-hair-types-203914175.html`,coreenne:!1}],"eponge-twists":[{marque:`Conair`,produit:`Curl Collective Curl Sponge`,critere:`Éponge pour cheveux crépus naturels courts.`,source:`Walmart (fiche produit)`,url:`https://www.walmart.com/ip/1592943160`,coreenne:!1},{marque:`BEWAVE`,produit:`Magic Barber Twist Sponge`,critere:`Éponge à twists citée dans un tutoriel boucles et waves pour hommes.`,source:`Birchbox`,url:`https://www.birchbox.com/guide/article/mens-natural-hair-curls-and-waves-tutorial`,coreenne:!1}],"brosse-sanglier-souple":[{marque:`Diane`,produit:`Brosse 100 % poils de sanglier`,critere:`Souvent recommandée pour les waves ; avoir une brosse souple et une dure.`,source:`BlackDoctor.org`,url:`https://blackdoctor.org/how-to-get-360-waves`,coreenne:!1},{marque:`Crown Quality Products`,produit:`360 Sport Wave Caesar Boar Bristle Brush`,critere:`Brosse moyenne en poils de sanglier pour waves, cheveux moins crépus.`,source:`Crown Quality Products (site de la marque)`,url:`https://crownqualityproducts.squarespace.com/cqp-blog/tips-to-get-amazing-360-waves`,coreenne:!1}],"brosse-sanglier-dure":[{marque:`Diane`,produit:`8159 (poils durs)`,critere:`Brosse dure listée pour les cheveux épais dans un guide des waves.`,source:`CUNY City Tech (guide « How to get waves »)`,url:`https://openlab.citytech.cuny.edu/fanalixjoseph1111/files/2017/12/How-To-Get-Waves-PDF.pdf`,coreenne:!1},{marque:`Torino Pro`,produit:`Hard Bristle Brush`,critere:`Autre brosse dure du même guide.`,source:`CUNY City Tech (guide « How to get waves »)`,url:`https://openlab.citytech.cuny.edu/fanalixjoseph1111/files/2017/12/How-To-Get-Waves-PDF.pdf`,coreenne:!1}],durag:[{marque:`The Dons`,produit:`Well-Crafted Silk Durag`,critere:`Durag en soie cité pour garder waves et boucles, plus stable qu'un bonnet la nuit.`,source:`Blavity`,url:`https://blavity.com/best-bonnet-alternatives`,coreenne:!1}],"bonnet-satin":[{marque:`Kitsch`,produit:`Satin Sleep Cap`,critere:`Bonnet satin adapté aux tresses et aux nattes collées.`,source:`Who What Wear UK`,url:`https://www.whowhatwear.com/uk/silk-hair-wraps`,coreenne:!1},{marque:`Cantu`,produit:`Satin Bonnet`,critere:`Bonnet satin polyvalent.`,source:`Who What Wear UK`,url:`https://www.whowhatwear.com/uk/silk-hair-wraps`,coreenne:!1}],"taie-satin":[{marque:`Slip`,produit:`Taie d'oreiller en soie`,critere:`Meilleure douceur mesurée lors d'un test en laboratoire textile (mais froisse et fragile).`,source:`Good Housekeeping, repris par AOL`,url:`https://www.aol.com/silk-satin-hair-bonnets-sleeping-204800125.html`,coreenne:!1},{marque:`Blissy`,produit:`Silk Pillowcase`,critere:`Taie en soie citée comme alternative au bonnet.`,source:`Blavity`,url:`https://blavity.com/best-bonnet-alternatives`,coreenne:!1}],"serviette-microfibre":[{marque:`Kitsch`,produit:`Microfiber Hair Towel`,critere:`Serviette microfibre appréciée de la communauté des cheveux bouclés.`,source:`NaturallyCurly`,url:`https://www.naturallycurly.com/?p=679638`,coreenne:!1},{marque:`DevaCurl`,produit:`Serviette microfibre`,critere:`Conçue pour les cheveux texturés : absorbe sans frisottis.`,source:`Essence`,url:`https://www.essence.com/hair/microfiber-hair-towels/`,coreenne:!1}],diffuseur:[{marque:`DevaCurl`,produit:`Diffuseur (DevaFuser)`,critere:`Diffuseur cité pour sécher les boucles jusqu'aux racines.`,source:`The Mestiza Muse`,url:`https://themestizamuse.com/how-to-dry-curly-hair/`,coreenne:!1}],"brosse-plate":[{marque:`Denman`,produit:`Power Paddle`,critere:`Brosse plate classée meilleure pour les cheveux bouclés.`,source:`Who What Wear`,url:`https://www.whowhatwear.com/best-paddle-brushes`,coreenne:!1},{marque:`Aveda`,produit:`Wooden Paddle Brush`,critere:`Brosse plate classée meilleure pour les cheveux épais.`,source:`Who What Wear`,url:`https://www.whowhatwear.com/best-paddle-brushes/slide9`,coreenne:!1}],"brosse-barbe":[{marque:`Beardbrand`,produit:`Boar's Hair Beard Brush`,critere:`Brosse en poils de sanglier, à utiliser dès un mois de pousse.`,source:`Beardbrand (site de la marque)`,url:`https://www.beardbrand.com/blogs/urbanbeardsman/5-beard-tools-you-need`,coreenne:!1},{marque:`Cremo`,produit:`Boar's Hair Beard Brush`,critere:`Poils naturels, moins agressifs pour la barbe que les synthétiques.`,source:`Cremo (site de la marque)`,url:`https://cremocompany.com/blogs/blog/beard-brush-vs-beard-comb`,coreenne:!1}],"peigne-barbe":[{marque:`Beard Sorcery`,produit:`Sandalwood Beard Comb`,critere:`Peigne en bois de santal pour démêler et mettre en forme.`,source:`Beard Sorcery (site de la marque)`,url:`https://beardsorcery.com/book-of-beardcraft/beard-brush-vs-beard-comb-which-is-better`,coreenne:!1}],"tondeuse-sabots":[{marque:`Philips`,produit:`Norelco Multigroom 9000`,critere:`Meilleure tondeuse d'un banc d'essai de 17 modèles ; 12 sabots.`,source:`TechGearLab`,url:`https://www.techgearlab.com/topics/health-fitness/best-beard-trimmer`,coreenne:!1},{marque:`Wahl`,produit:`Aqua Blade`,critere:`Meilleure tondeuse à barbe au classement 2026 d'Expert Reviews.`,source:`Expert Reviews`,url:`https://www.expertreviews.co.uk/health-and-grooming/1406396/best-beard-trimmers-look-sharp-from-just-33`,coreenne:!1},{marque:`Remington`,produit:`Barba`,critere:`Meilleur petit budget au même classement.`,source:`Expert Reviews`,url:`https://www.expertreviews.co.uk/health-and-grooming/1406396/best-beard-trimmers-look-sharp-from-just-33`,coreenne:!1}]},Ja=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),Ya=e=>/^https?:\/\//i.test(e)?e:`#`,Xa=e=>e.toFixed(2).replace(`.`,`,`)+` €`,Za=e=>{let[t,n,r]=e.split(`-`);return`${+r}/${n}/${t}`};function Qa(e){let t=new Set,n=[];for(let r of e)for(let e of r.produits){let i=(e.cle||e.type).toLowerCase();if(t.has(i))continue;t.add(i);let a=e.cle?Nt.find(t=>t.type===e.cle):void 0,o=a?{marque:a.marque,produit:a.produit,url:a.url}:e.cle?(qa[e.cle]??[])[0]:void 0;a&&n.push({chapitre:r.titre,type:e.type,pourquoi:e.pourquoi,exemple:o,prix:a})}return n}function $a(e){let t=Qa(e);if(!t.length)return``;let n=[...new Set(t.map(e=>e.chapitre))],r=(e,n)=>`<article class="cp-carte" data-i="${n}" data-chapitre="${Ja(e.chapitre)}" aria-roledescription="carte" aria-label="${Ja(e.type)}, ${n+1} sur ${t.length}">
      <small class="cp-chap">${Ja(e.chapitre)}</small><b class="cp-type">${Ja(e.type)}</b>
      ${e.pourquoi?`<p class="cp-pourquoi">${Ja(e.pourquoi)}</p>`:``}
      ${e.exemple?`<p class="cp-ex"><span>Exemple</span> ${Ja(e.exemple.marque)} — ${Ja(e.exemple.produit)}${e.prix?.format?` (${Ja(e.prix.format)})`:``}</p>`:``}
      ${e.prix?`<p class="cp-prix"><b>${e.prix.remarque.startsWith(`à partir`)?`dès `:``}${Xa(e.prix.prix)}</b> <span>${/idealo/i.test(e.prix.vendeur)?`meilleure offre vue sur idealo`:`chez ${Ja(e.prix.vendeur)}`}, relevé le ${Za(e.prix.releve)}</span></p>
        <a class="cp-acheter" href="${Ja(Ya(e.prix.url))}" target="_blank" rel="noopener">${/idealo/i.test(e.prix.vendeur)?`Comparer les prix sur idealo`:`Voir chez ${Ja(e.prix.vendeur.replace(/ \(.*\)$/,``))}`}</a>`:`<p class="cp-sansprix">Prix pas encore relevé.</p>`}
    </article>`,i=n.map(e=>`<li><b>${Ja(e)}</b><span>${t.filter(t=>t.chapitre===e).length}</span></li>`).join(``);return`<div class="cp-resume"><p class="gd-dit">${t.length} produit${t.length>1?`s`:``} pour toi, avec le prix relevé.</p>
    <button type="button" class="cp-ouvrir">Voir mes produits</button><ul class="cp-liste">${i}</ul></div>
  <template class="cp-modele"><div class="cp-plein" role="dialog" aria-modal="true" aria-label="Tes produits">
    <div class="cp" data-cp>
      <div class="cp-haut"><b>Tes produits</b><button type="button" class="cp-fermer" aria-label="Fermer">✕</button></div>
      <div class="cp-chips" role="group" aria-label="Catégories">${n.map((e,t)=>`<button type="button" class="cp-chip" data-cp-chap="${Ja(e)}" aria-pressed="${t===0}">${Ja(e)}</button>`).join(``)}</div>
      <div class="cp-scene" aria-live="polite">${t.map(r).join(``)}</div>
      <div class="cp-nav"><button type="button" class="cp-prec" aria-label="Produit précédent">‹</button><span class="cp-n">1 / ${t.length}</span><button type="button" class="cp-suiv" aria-label="Produit suivant">›</button></div>
      <p class="cp-note">Prix publics relevés sur le web, sans partenariat ; ils peuvent avoir changé. Vérifie la liste d’ingrédients avant d’acheter.</p>
    </div></div></template>`}function eo(e,t){let n=e.querySelector(`template.cp-modele`),r=e.querySelector(`.cp-ouvrir`);if(!n||!r)return;let i=n.content.firstElementChild.cloneNode(!0);i.hidden=!0,document.body.appendChild(i);let a=()=>{i.hidden=!0,r.focus({preventScroll:!0})};r.addEventListener(`click`,e=>{e.stopPropagation(),i.hidden=!1,i.querySelector(`.cp-suiv`)?.focus({preventScroll:!0})}),i.querySelector(`.cp-fermer`).addEventListener(`click`,a),i.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),a())});for(let e of i.querySelectorAll(`[data-cp]`)){let n=Array.from(e.querySelectorAll(`.cp-carte`)),r=n.length,i=0,a=()=>{n.forEach((e,t)=>{let n=t-i,r=Math.abs(n);e.style.transform=`translateX(${n*62}%) translateZ(${-r*120}px) rotateY(${-Math.sign(n)*Math.min(r,2)*38}deg) scale(${1-Math.min(r,2)*.1})`,e.style.opacity=r>2?`0`:String(1-r*.35),e.style.zIndex=String(10-r),e.style.visibility=r>2?`hidden`:``,e.setAttribute(`aria-hidden`,String(n!==0)),e.querySelectorAll(`a`).forEach(e=>{e.tabIndex=n===0?0:-1})}),e.querySelector(`.cp-n`).textContent=`${i+1} / ${r}`;let a=n[i].dataset.chapitre;e.querySelectorAll(`.cp-chip`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.cpChap===a))),t&&n.forEach(e=>{e.style.transition=`none`})},o=e=>{i=(e+r)%r,a()};e.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(e.stopPropagation(),t.classList.contains(`cp-fermer`)||(t.classList.contains(`cp-prec`)?o(i-1):t.classList.contains(`cp-suiv`)?o(i+1):t.dataset.cpChap&&o(n.findIndex(e=>e.dataset.chapitre===t.dataset.cpChap))))});let s=null;e.addEventListener(`pointerdown`,e=>{s=e.clientX,e.stopPropagation()}),e.addEventListener(`pointerup`,e=>{if(e.stopPropagation(),s===null)return;let t=e.clientX-s;s=null,Math.abs(t)>=30&&o(i+(t<0?1:-1))}),e.addEventListener(`keydown`,e=>{e.key===`ArrowRight`&&(o(i+1),e.stopPropagation()),e.key===`ArrowLeft`&&(o(i-1),e.stopPropagation())}),a()}}var Y=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function to(e,t){return`<div class="gs ${e}"><div class="gs-tuiles" role="group">${t.map((e,t)=>`<button type="button" class="gs-tuile${e.cls?` `+e.cls:``}" data-k="${t}" aria-pressed="${t===0}" aria-label="${Y(e.nom)}"${e.attrs??``}>${e.tuile}</button>`).join(``)}</div>
    ${t.map((e,t)=>`<div class="gs-detail" data-k="${t}"${t?` hidden`:``}>${e.detail}</div>`).join(``)}</div>`}var no=e=>e?Nt.find(t=>t.type===e):void 0,ro=[`coupe`,`couleur`,`lunettes`],io=e=>/^https?:\/\//i.test(e)?e:`#`,ao=(e,t=``)=>`<span class="ap-sym ${t}" data-sym="${Y(e)}" aria-hidden="true"></span>`,oo=(e,t=`gd-dit`)=>`<p class="${t}">${Y(e)}</p>`,so=(e,t,n=``)=>`<section class="gd-fiche${n?` `+n:``}" data-titre="${Y(e)}"><h3 class="gd-fiche-t">${Y(e)}</h3>${t}</section>`,co=e=>`<div class="gd-pages"><div class="gd-pages-in">${e}</div></div>`,lo=()=>`<div class="gd-nav"><button class="gd-prec" type="button" aria-label="Fiche précédente">‹</button><span class="gd-pts" aria-hidden="true"></span><button class="gd-suivant" type="button">Suivant</button></div>`,uo=e=>e.split(` `)[0],fo=e=>`<nav class="gd-onglets" aria-label="Chapitres">${e.map(e=>`<button class="gd-onglet" type="button" data-onglet="${Y(e.id)}" aria-current="false" aria-label="${Y(e.titre)}">${ao(e.picto,`petit`)}<span>${Y(uo(e.titre))}</span></button>`).join(``)}<button class="gd-onglet" type="button" data-onglet="fiche" aria-current="false" aria-label="Ma fiche">${ao(`fiche`,`petit`)}<span>Ma fiche</span></button></nav>`,po=e=>{let t=e.vendeur.replace(/ \(.*\)$/,``);return`<a href="${Y(io(e.url))}" target="_blank" rel="noopener">${/idealo/i.test(t)?`comparer les prix sur ${Y(t)}`:`voir chez ${Y(t)}`}</a>`};function mo(e,t,n=!1){return`<div class="gd-produit gp${n?` gp-vedette`:``}">${ao(`produits`,`petit`)}<div><b>${Y(e.type)}</b>${e.pourquoi?`<span class="gd-pourquoi">${Y(e.pourquoi)}</span>`:``}
    <span class="gs-prix"><b>${t.remarque.startsWith(`à partir`)?`dès `:``}${t.prix.toFixed(2).replace(`.`,`,`)} €</b> ${Y(t.marque)} · ${po(t)} <small>· prix relevé le ${t.releve.split(`-`).reverse().slice(0,2).join(`/`)}, sans partenariat</small></span></div></div>`}var ho=e=>e.trim().split(/[\s’']/)[0],go=[`cheveux`,`barbe`,`lunettes`];function _o(e,t){let n=[e.conseils.premier,e.conseils.sur,e.conseils.audacieux],r=t[e.id]??{},i=n.find(e=>r[e.id]===`oui`);return i?{choix:i,aime:!0}:{choix:n.find(e=>r[e.id]!==`non`)??e.conseils.premier,aime:!1}}var vo=[`cheveux`,`barbe`,`harmonie`];function yo(e,t,n){let r=e.filter(e=>vo.includes(e.id)).sort((e,t)=>vo.indexOf(e.id)-vo.indexOf(t.id));if(!r.length)return``;let i=r.map(e=>({c:e,..._o(e,t)})),a=i.find(e=>e.choix.essai)??i[0],o=a.choix.essai&&n?.(a.choix.essai,a.choix.id),s=i.map(e=>`${e.c.titre} : ${e.choix.nom}. ${e.choix.pourquoi} À éviter : ${e.c.conseils.eviter}`).join(`
`);return`<div class="gd-verre gf-coiffeur${o?` gf-avec-img`:``}">${o?`<img class="gf-img" src="${Y(o)}" alt="${Y(a.choix.nom)}" loading="lazy"/>`:``}
      <div class="gf-lignes">${i.map((e,t)=>`<div class="gf-ligne"><small>${Y(e.c.titre)}${e.aime?` · Ta coupe choisie`.replace(`coupe`,e.c.id===`barbe`?`barbe`:`coupe`):``}</small><b>${Y(e.choix.nom)}</b>${t===0?`<span>${Y(e.choix.pourquoi)}</span>`:``}</div>`).join(``)}
      <span class="gf-eviter">À éviter : ${Y(a.c.conseils.eviter)}</span></div></div>
      <button type="button" class="gd-partager" data-partage="${Y(`Ma fiche Avirso
`+s)}">Partager ma fiche</button><span class="gd-partage-etat" role="status"></span>`}function bo(e){let t=e.chapitres,n=e.demo?`Ton visagiste de poche.`:`Voilà ce que je vois.`,r=`<section class="gd-ecran" data-ecran="ouverture"><div class="gd-haut"><span class="gd-chapitre">${e.demo?`Exemple sur un visage fictif`:`Ton visagiste`}</span></div>
    <h2 class="gd-titre" tabindex="-1">${n}</h2>
    ${co(so(n,`${e.demo?`<p class="gd-dit fort gd-promesse">Vois la coupe qui te va, comprends pourquoi, repars avec ta fiche pour le coiffeur.</p>`:``}<div class="gd-verre">${e.ouverture.phrases.map(e=>oo(e,`gd-phrase`)).join(``)}</div>`)+so(`Ton rendez-vous`,`<p class="gd-dit">${t.length} étapes, puis ta fiche. Glisse pour avancer.</p><ol class="gd-chaps" aria-label="Les étapes du rendez-vous">${t.map((e,t)=>`<li class="gd-chap">${ao(e.picto,`petit`)}<span>${t+1} ${Y(e.titre)}</span></li>`).join(``)}</ol>`))}
    ${lo()}</section>`,i=t.map((n,r)=>{let i=n.conseils,a=to(`gs-vu`,n.vu.map((e,t)=>({tuile:`${ao(n.picto,`petit`)}<span>${Y(e.etiquette||`Trait ${t+1}`)}</span>`,nom:e.etiquette||`Trait ${t+1}`,attrs:e.zone?` data-zone="${Y(e.zone)}"`:``,detail:oo(e.texte)}))),o=to(`gs-choix`,[...[[`Mon premier choix`,`1er choix`,i.premier],[`Le choix sûr`,`Sûr`,i.sur],[`Le choix audacieux`,`Audacieux`,i.audacieux]].map(([t,r,a])=>{let o=a.essai&&ro.includes(a.essai),s=o&&e.vignette?.(a.essai,a.id),c=a.hex&&/^#[0-9A-Fa-f]{6}$/.test(a.hex)?a.hex:``;return{tuile:`${s?`<img src="${Y(s)}" alt="" loading="lazy"/>`:c?`<i class="gs-teinte" style="background:${c}"></i>`:ao(o?`visage`:n.picto,`petit`)}<span>${r}</span>`,nom:`${t} : ${a.nom}`,attrs:o?` data-essai="${Y(a.essai)}" data-id="${Y(a.id)}" data-nom="${Y(a.nom)}"`:c?` data-teinte="${c}"`:``,cls:o?`gd-essayer`:``,detail:`<div class="gd-choix${a===i.premier?` premier`:``}"><small>${t}${o?` · touche la vignette pour la voir sur le visage`:``}</small><b>${Y(a.nom)}</b><span>${Y(a.pourquoi)}</span>
          ${go.includes(n.id)?`<span class="gd-avis-l" role="group" aria-label="Ton avis sur ${Y(a.nom)}"><button type="button" class="gd-avis" data-avis="oui" data-chap="${Y(n.id)}" data-id="${Y(a.id)}" aria-pressed="false">J’aime</button><button type="button" class="gd-avis" data-avis="non" data-chap="${Y(n.id)}" data-id="${Y(a.id)}" aria-pressed="false">Pas pour moi</button></span>`:``}</div>`}}),{tuile:`${ao(`eviter`,`petit`)}<span>À éviter</span>`,nom:`Ce que j’éviterais`,detail:`<p class="gd-eviter">${Y(i.eviter)}</p>`}]),s=to(`gs-routine`,n.routine.map((e,t)=>({tuile:`${e.picto?ao(e.picto,`petit`):``}<span>${t+1}. ${Y(ho(e.geste))}</span>`,nom:`Geste ${t+1} : ${e.geste}`,detail:`<div class="gd-geste"><b>${Y(e.geste)}</b><small>${Y(e.detail)}</small></div>`}))),c=n.produits.flatMap(e=>{let t=no(e.cle);return t?[[e,t]]:[]}),l=c.length?to(`gs-produits`,c.map(([e,t],n)=>({tuile:`${ao(`produits`,`petit`)}<span>${Y(e.type.split(/[ ,(]/)[0])}</span>`,nom:e.type,detail:mo(e,t,n===0)}))):``;return`<section class="gd-ecran" data-ecran="${Y(n.id)}" data-zones="${Y(n.zones.join(` `))}" hidden>
      <div class="gd-haut"><span class="gd-chapitre">${ao(n.picto,`petit`)}Étape ${r+1} sur ${t.length} · ${Y(n.titre)}</span><span class="gd-k"></span></div>
      <h2 class="gd-titre" tabindex="-1">Ce que je vois.</h2>
      ${co(so(`Ce que je vois.`,a)+so(`Ce que ça veut dire.`,`${oo(n.objectif,`gd-dit fort`)}${n.sens.map(e=>oo(e,`gd-dit gs-sens`)).join(``)}`)+so(n.id===`cheveux`?`Choisis ta coupe.`:n.id===`lunettes`?`Choisis ta monture.`:`Ce que je te conseille.`,o,`gd-f-choix`)+so(`Ta routine.`,s)+(l?so(`Ton produit.`,l,`gd-f-prod`):``))}
      ${lo()}</section>`}).join(``),a=t.find(e=>e.id===`couleurs`),o=t.filter(e=>!vo.includes(e.id)&&e.id!==`couleurs`&&e.id!==`lunettes`),s=yo(t,{},e.vignette),c=s?so(`À montrer à ton coiffeur.`,`<div class="gf-zone">${s}</div>`,`gd-f-coiffeur`):``,l=o.length?so(`Ta routine.`,o.map(e=>`<div class="gd-verre gf-routine">${ao(e.picto,`petit`)}<div><small>${Y(e.titre)}</small><b>${Y(e.conseils.premier.nom)}</b><ol>${e.routine.map(e=>`<li>${Y(e.geste)}</li>`).join(``)}</ol></div></div>`).join(``),`gd-f-routine`):``,u=a?so(`Tes couleurs.`,`<div class="gd-verre gf-couleurs"><ul>${[a.conseils.premier,a.conseils.sur,a.conseils.audacieux].map(e=>`<li>${e.hex&&/^#[0-9A-Fa-f]{6}$/.test(e.hex)?`<i class="gs-teinte" style="background:${e.hex}"></i>`:``}<b>${Y(e.nom)}</b></li>`).join(``)}</ul><span class="gf-eviter">À éviter : ${Y(a.conseils.eviter)}</span></div>`,`gd-f-couleurs`):``;return`<div class="gd"><p class="gd-annonce av-sr" aria-live="polite"></p>${r}${i}${`<section class="gd-ecran" data-ecran="fiche" hidden><div class="gd-haut"><span class="gd-chapitre">${ao(`fiche`,`petit`)}Ma fiche</span><span class="gd-k"></span></div>
    <h2 class="gd-titre" tabindex="-1">À montrer à ton coiffeur.</h2>
    ${co(c+l+u+($a(t)?so(`Tes produits.`,$a(t),`gd-f-produits`):``))}
    ${lo()}</section>`}</div>`}function xo(e,t){let n=Array.from(e.querySelectorAll(`.gd-ecran`)),r=n.map(e=>e.dataset.ecran),i=e.querySelector(`.gd-annonce`),a=e=>t.chapitres.find(t=>t.id===e)?.titre??``,o=0,s=-1,c=Array.from(t.onglets?.querySelectorAll(`[data-onglet]`)??[]);t.onglets?.classList.add(`gd-anneau`);let l=0;function u(e,n){let r=c.map(e=>e.dataset.onglet),i=r.indexOf(e);i<0&&(i=e===`fiche`?r.length-1:0),l=n??i;let a=(t.onglets?.clientWidth??360)/2,o=Math.max(120,a*.92),s=30*Math.PI/180;c.forEach((t,a)=>{let c=a-l,u=Math.abs(c),d=Math.max(-Math.PI/2,Math.min(Math.PI/2,c*s));t.setAttribute(`aria-current`,String(a===i&&r.includes(e))),t.style.transition=n===void 0?``:`none`,t.style.transform=`translateX(${Math.sin(d)*o}px) translateZ(${(Math.cos(d)-1)*o}px) rotateY(${d*180/Math.PI}deg) scale(${u<.5?1.12-u*.24:1})`,t.style.opacity=u>3?`0`:String(1-u*.22),t.style.zIndex=String(10-u),t.style.visibility=u>3?`hidden`:``,t.tabIndex=u>3?-1:0})}let d=new WeakMap,f=e=>getComputedStyle(e).columnWidth!==`auto`;function p(e,t=!0){let n=e.querySelector(`.gd-pages`),r=n?.querySelector(`.gd-pages-in`);if(!n||!r||e.getAnimations?.().some(e=>e.playState===`running`))return;let i=n.clientWidth;r.style.setProperty(`--pw`,i+`px`);let a=r.getBoundingClientRect().left,o=0;if(f(r)&&i){for(let e of r.querySelectorAll(`.gd-fiche *`))if(e.closest(`summary`)||!e.closest(`details:not([open])`))for(let t of e.getClientRects())t.width>0&&t.height>0&&(o=Math.max(o,Math.floor((t.left-a+2)/(i+20))))}let s=!f(r)||!i?1:o+1;d.set(e,Array.from(r.querySelectorAll(`.gd-fiche`)).map(e=>({k:s===1?0:Math.round((e.getBoundingClientRect().left-a)/(i+20)),titre:e.dataset.titre??``})));let c=t?Math.min(+(e.dataset.page??0),s-1):0;e.dataset.pages=String(s),m(e,c)}function m(e,t){let n=e.querySelector(`.gd-pages-in`);if(!n)return;let s=+(e.dataset.pages??1);t=Math.max(0,Math.min(s-1,t)),e.dataset.page=String(t),n.style.setProperty(`--page`,String(t));let c=f(n),l=c?[...d.get(e)??[]].reverse().find(e=>e.k<=t)?.titre??``:e.dataset.ecran&&a(e.dataset.ecran)||e.querySelector(`.gd-fiche`)?.getAttribute(`data-titre`)||``,u=e.querySelector(`.gd-titre`);u&&l&&(u.textContent=l);let p=c?d.get(e)??[]:[],m=p.length,h=Math.max(0,p.reduce((e,n,r)=>n.k<=t?r:e,0));e.querySelector(`.gd-pts`).innerHTML=m>1?p.map((e,t)=>`<i${t===h?` class="on"`:t<h?` class="fait"`:``}></i>`).join(``):``,e.dataset.fiche=String(h);let g=e.querySelector(`.gd-k`);g&&(g.textContent=m>1?`${h+1}/${m}`:``);let _=e.querySelector(`.gd-suivant`),v=r[o+1];_.textContent=t<s-1?`Suivant`:v===`fiche`?`Voir ma fiche`:v?`Ensuite : ${uo(a(v))}`:`Revoir le début`,e.querySelector(`.gd-prec`).disabled=o===0&&t===0,i.textContent=`${l}${s>1?` — fiche ${t+1} sur ${s}`:``}`}function h(i,a=!0,c=!1){o=Math.max(0,Math.min(r.length-1,i)),n.forEach((e,t)=>{e.hidden=t!==o});let l=r[o],d=n[o];d.dataset.page=`0`,p(d,!1),c&&m(d,(d.dataset.pages??1)-1);for(let e of[120,600,1500])window.setTimeout(()=>{n[o]===d&&p(d)},e);let f=e.closest(`.ap-ens`);f?f.scrollTop=0:e.getBoundingClientRect().top<0&&e.scrollIntoView({block:`start`}),t.surEcran?.(l),t.surTeinte?.(null),d.dataset.zones&&t.surZone?.(d.dataset.zones.split(` `).filter(Boolean)),u(l),s!==-1&&s!==o&&!t.reduit&&(d.classList.remove(`gd-tourne-d`,`gd-tourne-g`),d.offsetWidth,d.classList.add(o>s?`gd-tourne-d`:`gd-tourne-g`)),s=o,a&&d.querySelector(`.gd-titre`)?.focus({preventScroll:!0})}let g=e=>({k:+(e.dataset.page??0),n:+(e.dataset.pages??1)});function _(e){let t=n[o];p(t);let{k:i,n:a}=g(t);i+e>=0&&i+e<a?(m(t,i+e),p(t)):e>0&&o===r.length-1?h(0):e<0&&o===0||h(o+e,!0,e<0)}let v={};function y(r){let a=r.dataset.chap,s=r.dataset.id,c=r.dataset.avis,l=v[a]??={};if(l[s]===c)delete l[s];else if(l[s]=c,c===`oui`)for(let e of Object.keys(l))e!==s&&l[e]===`oui`&&delete l[e];let u=r.closest(`.gs`),d=Array.from(u.querySelectorAll(`.gs-tuile`));u.querySelectorAll(`.gd-avis`).forEach(e=>e.setAttribute(`aria-pressed`,String(l[e.dataset.id]===e.dataset.avis)));for(let e of d){let t=u.querySelector(`.gs-detail[data-k="${e.dataset.k}"] .gd-avis`);if(!t)continue;let n=l[t.dataset.id];n?e.dataset.avis=n:delete e.dataset.avis}if(l[s]===`non`){let e=d.findIndex(e=>e.getAttribute(`aria-pressed`)===`true`);d.slice(e+1).find(e=>e.querySelector(`img, .ap-sym`)&&u.querySelector(`.gs-detail[data-k="${e.dataset.k}"] .gd-avis`)&&e.dataset.avis!==`non`)?.click()}let f=e.querySelector(`.gd-f-coiffeur .gf-zone`);f&&(f.innerHTML=yo(t.chapitres,v,t.vignette)),i.textContent=l[s]===`oui`?`Ajouté à ta fiche coiffeur.`:l[s]===`non`?`Écarté.`:`Avis retiré.`,p(n[o])}async function b(e){let t=e.dataset.partage??``,n=e.parentElement?.querySelector(`.gd-partage-etat`);try{navigator.share?await navigator.share({title:`Ma fiche Avirso`,text:t}):(await navigator.clipboard.writeText(t),n&&(n.textContent=`Fiche copiée.`))}catch(e){e.name!==`AbortError`&&n&&(n.textContent=`Le partage n’a pas fonctionné.`)}}e.addEventListener(`click`,r=>{let i=r.target.closest(`button`);if(i&&e.contains(i)){if(i.classList.contains(`gd-partager`))b(i);else if(i.classList.contains(`gd-avis`))y(i);else if(i.classList.contains(`gd-suivant`))_(1);else if(i.classList.contains(`gd-prec`))_(-1);else if(i.classList.contains(`gs-tuile`)){let e=i.closest(`.gs`);e.querySelectorAll(`.gs-tuile`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===i))),e.querySelectorAll(`.gs-detail`).forEach(e=>{e.hidden=e.dataset.k!==i.dataset.k}),i.classList.contains(`gd-essayer`)?t.surEssai?.({essai:i.dataset.essai,id:i.dataset.id,nom:i.dataset.nom??i.dataset.id}):e.classList.contains(`gs-choix`)&&t.surEssai?.(null),e.classList.contains(`gs-choix`)&&t.surTeinte?.(i.dataset.teinte??null),i.dataset.zone&&t.surZone?.([i.dataset.zone],!0),p(n[o])}}}),e.addEventListener(`toggle`,()=>p(n[o]),!0),e.addEventListener(`load`,()=>p(n[o]),!0),e.addEventListener(`animationend`,e=>{e.target.classList?.contains(`gd-ecran`)&&p(n[o])});let x=0,S=new MutationObserver(()=>{clearTimeout(x),x=window.setTimeout(()=>p(n[o]),60)});e.querySelectorAll(`.gd-pages-in`).forEach(e=>S.observe(e,{childList:!0,subtree:!0,characterData:!0})),addEventListener(`resize`,()=>p(n[o])),document.fonts?.ready.then(()=>p(n[o])),e.querySelectorAll(`.gs-choix, .gs-produits`).forEach(e=>{let t=e.querySelector(`.gs-tuiles`),n=Array.from(t.querySelectorAll(`.gs-tuile`));if(n.length<2)return;e.classList.add(`en-anneau`);let r=0,i=null,a=0,o=36*Math.PI/180,s=(e,i=!1)=>{r=e;let a=Math.max(110,t.clientWidth*.46);n.forEach((t,n)=>{let r=n-e,s=Math.max(-Math.PI/2,Math.min(Math.PI/2,r*o));t.style.transition=i?`none`:``,t.style.transform=`translateX(${Math.sin(s)*a}px) translateZ(${(Math.cos(s)-1)*a}px) rotateY(${s*180/Math.PI}deg)`,t.style.opacity=String(Math.max(0,1-Math.abs(r)*.3)),t.style.zIndex=String(10-Math.round(Math.abs(r)))})},c=()=>Math.max(0,n.findIndex(e=>e.getAttribute(`aria-pressed`)===`true`));t.addEventListener(`pointerdown`,e=>{e.stopPropagation(),i={x:e.clientX,p:r,bouge:!1}}),t.addEventListener(`pointermove`,e=>{if(!i)return;let t=e.clientX-i.x;Math.abs(t)<8&&!i.bouge||(i.bouge=!0,s(Math.max(-.3,Math.min(n.length-.7,i.p-t/84)),!0))});let l=e=>{if(!i)return;let t=i.bouge;if(i=null,e.stopPropagation(),!t)return;a=performance.now()+350;let o=Math.max(0,Math.min(n.length-1,Math.round(r)));o===c()?s(o):n[o].click()};t.addEventListener(`pointerup`,l),t.addEventListener(`pointercancel`,l),t.addEventListener(`dragstart`,e=>e.preventDefault()),t.addEventListener(`click`,e=>{e.isTrusted&&performance.now()<a&&(e.stopPropagation(),e.preventDefault())},!0),e.addEventListener(`click`,()=>queueMicrotask(()=>s(c()))),new ResizeObserver(()=>s(c(),!0)).observe(t),s(0,!0)});let C=e.closest(`.ap-ens`)??e,w=null;C.addEventListener(`pointerdown`,e=>{w={x:e.clientX,y:e.clientY}}),C.addEventListener(`pointerup`,e=>{if(!w)return;let t=e.clientX-w.x,n=e.clientY-w.y;w=null,Math.abs(t)>=40&&Math.abs(t)>Math.abs(n)*1.5&&_(t<0?1:-1)}),C.addEventListener(`pointercancel`,()=>{w=null});let T=null,E=!1;return t.onglets?.addEventListener(`pointerdown`,e=>{T={x:e.clientX,y:e.clientY},E=!1}),t.onglets?.addEventListener(`pointermove`,e=>{if(!T)return;let t=e.clientX-T.x;if(Math.abs(t)<8)return;let n=c.map(e=>e.dataset.onglet),i=Math.max(0,n.indexOf(r[o]));u(r[o],Math.max(-.3,Math.min(n.length-.7,i-t/74)))}),t.onglets?.addEventListener(`pointercancel`,()=>{T=null,u(r[o])}),t.onglets?.addEventListener(`pointerup`,e=>{if(!T)return;let n=e.clientX-T.x,i=e.clientY-T.y;if(T=null,Math.abs(n)<30||Math.abs(n)<Math.abs(i)*1.5){u(r[o]);return}E=!0;let a=c.map(e=>e.dataset.onglet),s=Math.max(0,a.indexOf(r[o])),d=Math.round(l),f=a[Math.max(0,Math.min(a.length-1,d===s?s+(n<0?1:-1):d))];u(r[o]);let p=r.indexOf(f);p>=0&&p!==o&&(t.surOnglet?.(f),h(p))}),t.onglets?.addEventListener(`pointercancel`,()=>{T=null}),addEventListener(`resize`,()=>u(r[o])),t.onglets?.addEventListener(`click`,e=>{if(E){E=!1;return}let n=e.target.closest(`[data-onglet]`);if(!n)return;let i=r.indexOf(n.dataset.onglet);i<0||(t.surOnglet?.(n.dataset.onglet),h(i))}),eo(e,t.reduit),h(0,!1),{allerChapitre(e){let t=r.indexOf(e);t>=0&&h(t)}}}var So={profil:{genre:`femme`,barbe:!1},ouverture:{phrases:[`Ton visage est doux et équilibré : pommettes hautes, mâchoire arrondie, front haut.`,`Tes cheveux brun foncé sont lisses, mais tirés en arrière tous les jours : c’est par eux qu’on commence.`,`Ta peau claire porte des taches de rousseur : on en parlera pour le soleil et pour tes couleurs.`]},chapitres:[{id:`cheveux`,titre:`Cheveux`,picto:`cheveux`,zones:[`hair`],vu:[{texte:`Tes cheveux sont lisses, de fibre moyenne, mi-longs.`,etiquette:`Lisses`,zone:`hair`},{texte:`Ils sont brun foncé, d’une couleur uniforme aux reflets froids.`,etiquette:`Brun foncé`,zone:`hair`},{texte:`Tu les portes plaqués en arrière et attachés bas, tous les jours.`,etiquette:`Attachés tous les jours`,zone:`hair`}],sens:[`Une coiffure tirée au même endroit chaque jour fatigue la racine, surtout sur les tempes et le haut du front.`,`Plaqués en arrière, tes cheveux dégagent tout : ton front haut paraît encore plus haut.`],objectif:`Garder ton allure nette tout en reposant tes racines et en adoucissant le front.`,conseils:{premier:{id:`carre_long`,nom:`Carré long (lob)`,pourquoi:`Porté avec une raie sur le côté, il adoucit ton front haut, s’arrête sous la mâchoire et se passe d’attache quotidienne.`,essai:`coupe`},sur:{id:`mi_long_degrade`,nom:`Mi-long dégradé`,pourquoi:`Tu gardes ta longueur ; le dégradé donne du mouvement quand tu les laisses détachés.`,essai:`coupe`},audacieux:{id:`carre_frange`,nom:`Carré avec frange`,pourquoi:`La frange raccourcit visuellement ton front haut et souligne tes yeux noisette.`,essai:`coupe`},eviter:`Le chignon serré au même endroit tous les jours : change de hauteur ou laisse-les détachés certains jours.`},routine:[{geste:`Lave en douceur`,detail:`Un shampooing doux, deux à trois fois par semaine, en massant le cuir chevelu.`,picto:`routine_semaine`},{geste:`Nourris les longueurs`,detail:`Après-shampooing seulement sur les longueurs et les pointes, puis rince.`,picto:`routine_semaine`},{geste:`Attache sans tirer`,detail:`Élastiques sans métal, coiffure basse et lâche, jamais sur cheveux mouillés.`,picto:`routine_jour`},{geste:`Protège la nuit`,detail:`Une taie en satin limite le frottement et la casse.`,picto:`sommeil`}],produits:[{type:`Shampooing doux`,cle:`shampoing`,pourquoi:`Tes racines sont tirées tous les jours : un lavage doux les ménage.`},{type:`Après-shampooing`,cle:`apres-shampoing`,pourquoi:`Il démêle tes longueurs sans tirer avant de les attacher.`}]},{id:`peau`,titre:`Peau`,picto:`peau`,zones:[`cheeks`,`nose`,`forehead`,`temples`,`mouth`,`chin`,`jaw`],vu:[{texte:`Ta peau est claire, au grain fin et régulier.`,etiquette:`Claire, grain fin`,zone:`forehead`},{texte:`Des taches de rousseur parsèment le haut des joues et le nez.`,etiquette:`Taches de rousseur`,zone:`cheeks`},{texte:`Un léger brillant apparaît sur le nez ; le reste du visage est mat.`,etiquette:`Nez un peu brillant`,zone:`nose`},{texte:`Tes pommettes ont une légère coloration : lumière ou teint, à confirmer.`,etiquette:`Pommettes colorées`,zone:`cheeks`}],sens:[`Une peau claire marque vite au soleil, et les taches de rousseur foncent à chaque exposition.`,`Des pores visibles sur le nez, c’est normal : c’est là que la peau produit le plus de sébum (son gras naturel).`,`Le grain fin est un atout : une routine simple suffit pour le garder.`],objectif:`Protéger ta peau du soleil chaque jour, avec une routine courte.`,conseils:{premier:{id:`spf-quotidien`,nom:`Protection solaire tous les matins`,pourquoi:`C’est le geste qui compte le plus pour une peau claire, même par temps gris.`},sur:{id:`routine-trois`,nom:`Routine en trois gestes`,pourquoi:`Nettoyer, hydrater, protéger : facile à tenir dans la durée.`},audacieux:{id:`retinoide`,nom:`Rétinoïde, avec un dermatologue`,pourquoi:`Les rétinoïdes ont réduit les pores dans les essais ; sur une peau fine, on commence avec un avis médical.`},eviter:`Les gommages forts et répétés : ils irritent une peau fine et claire, et un pore ne se ferme pas.`},routine:[{geste:`Nettoie doucement`,detail:`Un nettoyant doux, le soir.`,picto:`routine_jour`},{geste:`Hydrate`,detail:`Une crème aux céramides, matin et soir.`,picto:`routine_jour`},{geste:`Protège`,detail:`SPF 50 le matin, et à renouveler si tu restes dehors.`,picto:`soleil`}],produits:[{type:`Nettoyant doux`,cle:`nettoyant`,pourquoi:`Ta peau claire au grain fin supporte mal les savons qui tirent.`},{type:`Crème aux céramides`,cle:`ceramides`,pourquoi:`Elle garde ton grain fin souple et confortable, matin et soir.`},{type:`Protection solaire SPF 50`,cle:`spf50`,pourquoi:`Tes taches de rousseur foncent à chaque soleil : c’est ta priorité.`}]},{id:`regard`,titre:`Regard et sourcils`,picto:`yeux`,zones:[`eyes`,`brows`],vu:[{texte:`Tes yeux sont en amande, le coin externe un peu relevé, d’un noisette entre brun doré et vert.`,etiquette:`Iris noisette`,zone:`eyes`},{texte:`Tes sourcils sont fournis, brun foncé, avec une arche douce, posés près de l’œil.`,etiquette:`Sourcils fournis`,zone:`brows`},{texte:`Une légère ombre se voit sous l’œil : lumière ou début de cerne, à confirmer.`,etiquette:`Ombre sous l’œil`,zone:`eyes`}],sens:[`Des sourcils fournis et proches de l’œil donnent déjà beaucoup de présence au regard.`,`L’ombre sous l’œil, si elle se confirme, se corrige très légèrement, sans masquer.`],objectif:`Mettre en valeur ton regard noisette en gardant tes sourcils naturels.`,conseils:{premier:{id:`sourcils-brosses`,nom:`Sourcils brossés vers le haut`,pourquoi:`Un gel transparent ouvre le regard sans toucher à leur forme.`},sur:{id:`correcteur-leger`,nom:`Correcteur léger sous l’œil`,pourquoi:`Une touche seulement au coin interne, estompée au doigt vers l’extérieur.`},audacieux:{id:`liner-fin`,nom:`Trait fin qui suit le coin relevé`,pourquoi:`Il prolonge la forme en amande de tes yeux.`},eviter:`Épiler le dessus des sourcils : tu perdrais l’arche douce qui va bien à ton visage.`},routine:[{geste:`Brosse tes sourcils`,detail:`Le matin, vers le haut puis vers l’extérieur.`,picto:`sourcils`},{geste:`Corrige si besoin`,detail:`Un point de correcteur au coin interne, tapoté.`,picto:`yeux`},{geste:`Démaquille doucement`,detail:`Le soir, sans frotter le contour de l’œil.`,picto:`routine_jour`}],produits:[{type:`Gel à sourcils transparent`,cle:`gel-sourcils`,pourquoi:`Tes sourcils fournis se brossent vers le haut et ouvrent ton regard.`},{type:`Correcteur léger`,cle:`correcteur`,pourquoi:`Pour l’ombre légère sous l’œil, seulement si elle se confirme.`},{type:`Démaquillant doux`,cle:`demaquillant`,pourquoi:`Le contour de tes yeux est fin : on démaquille sans frotter.`}]},{id:`couleurs`,titre:`Couleurs`,picto:`vetements`,zones:[`neck`],vu:[{texte:`Tes yeux noisette mêlent brun doré et vert.`,etiquette:`Noisette`,zone:`eyes`},{texte:`Tes cheveux brun foncé, aux reflets froids, contrastent fortement avec ta peau claire.`,etiquette:`Contraste fort`,zone:`hair`}],sens:[`Les couleurs proches du visage changent l’éclat du teint et la couleur que l’on perçoit dans tes yeux.`,`Ce contraste fort demande des couleurs profondes : les tons pâles l’éteignent.`],objectif:`Porter près du visage des couleurs qui réveillent ton regard noisette.`,conseils:{premier:{id:`vert-olive`,nom:`Vert olive`,pourquoi:`Il fait ressortir le vert de tes yeux noisette.`,hex:`#6B7A3A`},sur:{id:`bleu-marine`,nom:`Bleu marine`,pourquoi:`Profond et froid comme les reflets de tes cheveux, il garde le contraste de ton visage.`,hex:`#1F2A44`},audacieux:{id:`bordeaux`,nom:`Bordeaux`,pourquoi:`Proche du prune, il fait ressortir les reflets verts de tes yeux.`,hex:`#6D1F2C`},eviter:`Les tons pâles et délavés près du visage (beige sable, gris clair) : ils éteignent le contraste de ton visage.`},routine:[{geste:`Commence par le haut`,detail:`Un haut ou une écharpe dans l’une de tes couleurs, près du visage.`,picto:`vetements`},{geste:`Garde les tons pâles en bas`,detail:`Beige ou gris clair, oui ; plutôt loin du visage.`,picto:`vetements`},{geste:`Teste à la lumière du jour`,detail:`Devant une fenêtre, regarde l’effet sur tes yeux.`,picto:`soleil`}],produits:[]},{id:`harmonie`,titre:`Harmonie`,picto:`visage`,zones:[`forehead`,`nose`,`chin`],vu:[{texte:`Ton visage est ovale, un peu plus long que large, avec des pommettes hautes.`,etiquette:`Ovale`,zone:`jaw`},{texte:`Ton front est haut, d’autant plus visible que tes cheveux sont tirés en arrière.`,etiquette:`Front haut`,zone:`forehead`},{texte:`Le nez et le bas de ton visage ont une hauteur proche.`,etiquette:`Étages proches`,zone:`nose`},{texte:`Tes deux côtés diffèrent très peu, comme sur tout visage.`,etiquette:`Côtés naturels`,zone:`cheeks`}],sens:[`Aucune proportion n’est « idéale » : les études montrent que les « trois tiers égaux » ne se vérifient sur aucun groupe de vrais visages.`,`Ce qui change l’équilibre perçu, c’est ce que tu montres ou caches : la frange, le volume, la monture.`],objectif:`Adoucir la hauteur du front avec ta coiffure, sans rien changer à ton visage.`,conseils:{premier:{id:`carre-long-raie`,nom:`Carré long, raie sur le côté`,pourquoi:`La raie décalée casse la ligne droite de ton front dégagé, et la longueur sous la mâchoire accompagne ton ovale. C’est la coupe de l’étape suivante.`},sur:{id:`volume-cotes`,nom:`Volume sur les côtés`,pourquoi:`Un peu de volume au niveau des tempes équilibre la hauteur de ton front, sans rien couper.`},audacieux:{id:`frange-legere`,nom:`Frange légère`,pourquoi:`Elle couvre une partie de ton front haut et ramène le regard vers tes yeux noisette.`},eviter:`Juger tes proportions sur une photo prise tête penchée : l’angle change la hauteur apparente des étages.`},routine:[{geste:`Varie ta coiffure`,detail:`Une ou deux fois par semaine, cheveux détachés ou raie sur le côté.`,picto:`coupe`},{geste:`Apporte ta fiche au coiffeur`,detail:`À ta prochaine coupe, pour parler frange et volume.`,picto:`cheveux`},{geste:`Photographie-toi tête droite`,detail:`Pour comparer deux coiffures : de face, même lumière.`,picto:`visage`}],produits:[]}]},Co=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function wo(e){let t=e.sujets.length;return`<div class="pc${e.petit?` petit`:``}">
    ${e.accroche?`<p class="pc-accroche">${Co(e.accroche)}</p>`:``}
    <p class="pc-transition" aria-live="polite"></p>
    <div class="pc-sujets">${e.sujets.map((e,t)=>`<article class="pc-sujet" data-i="${t}"${t?` hidden`:``}>
      <div class="pc-tete"><span class="ap-sym pc-sym" data-sym="${e.picto}"${t?``:` data-actif`}></span><h3 class="pc-titre">${Co(e.titre)}</h3></div>
      <p class="pc-ligne pc-constat">${Co(e.constat)}</p>
      ${e.consequence?`<p class="pc-ligne pc-consequence">${Co(e.consequence)}</p>`:``}
      ${e.action?`<p class="pc-ligne pc-action"><b>À faire</b> ${Co(e.action)}</p>`:``}
      ${e.html??``}
      ${e.zone?`<button class="ac-lien pc-voir" data-aller-bilan="${Co(e.zone)}">Voir sur le visage</button>`:``}
      ${e.detail?`<button class="ac-lien pc-detail" data-obs="${Co(e.detail)}">Détail et autres conseils</button>`:``}
    </article>`).join(``)}</div>
    <section class="pc-fin"${t?` hidden`:``}>${e.fin}</section>
    <div class="pc-nav"${t?``:` hidden`}><span class="pc-points" aria-live="polite">1 / ${t}</span><button class="pc-premier" hidden>Revoir depuis le début</button><button class="pc-tout" aria-pressed="false">Tout voir</button><button class="pc-suivant">Suivant</button></div>
  </div>`}function To(e,t=0,n){let r=t=>e.querySelector(t),i=Array.from(e.querySelectorAll(`.pc-sujet`)),a=i.length;if(!a)return;let o=r(`.pc-fin`),s=r(`.pc-points`),c=r(`.pc-suivant`),l=r(`.pc-tout`),u=r(`.pc-premier`),d=r(`.pc-transition`),f=Math.max(0,Math.min(a,t)),p=!1,m=()=>{let t=f>=a;i.forEach((e,t)=>{e.hidden=!p&&t!==f;let n=e.querySelector(`[data-sym]`);t===f?n.setAttribute(`data-actif`,``):n.removeAttribute(`data-actif`)}),o.hidden=p||!t,e.querySelector(`.pc`).classList.toggle(`tout`,p),s.textContent=`${Math.min(f+1,a)} / ${a}`,s.hidden=p,c.hidden=p||t,u.hidden=p||!t,l.textContent=p?`Un sujet à la fois`:`Tout voir`,l.setAttribute(`aria-pressed`,String(p))},h=e=>{f=Math.max(0,Math.min(a,e)),d.textContent=f<a?`On passe à ${i[f].querySelector(`.pc-titre`).textContent}`:`On passe à ce qu’il vous faut`,m(),n?.(f)};c.addEventListener(`click`,()=>h(f+1)),u.addEventListener(`click`,()=>h(0)),l.addEventListener(`click`,()=>{p=!p,d.textContent=``,m()}),m()}var Eo={coupe:{id:`degrade`,nom:`Dégradé bas (low fade)`,pourquoi:`Votre visage ovale et votre front dégagé s'accordent avec ce dégradé bas : il convient à toutes les textures, utile puisque la vôtre ne se voit pas.`,autres:[{id:`sleek_back`,nom:`Plaqué en arrière (sleek)`},{id:`textured_crop`,nom:`Crop texturé`}],fiches:[658,660,661,662]},couleur:{id:`brun`,nom:`Brun foncé`,pourquoi:`Vos cheveux brun foncé aux reflets chauds et votre sous-ton chaud vont ensemble : rester proche du naturel, avec un reflet doré, vous flatte.`,autres:[{id:`chatain`,nom:`Châtain`},{id:`acajou`,nom:`Acajou`}],fiches:[746,747,701]},barbe:{id:`aucune`,nom:`Rasé de près ou sans barbe`,pourquoi:`Menton, joues et lèvre supérieure sont sans poils visibles : un visage net convient. Si vous laissez pousser, une barbe courte nette va à un visage ovale.`,autres:[{id:`barbe_courte`,nom:`Barbe courte`},{id:`trois_jours`,nom:`Barbe de 3 jours`}],fiches:[741,742,743]},lunettes:{id:`wayfarer`,nom:`Wayfarer`,pourquoi:`Votre visage ovale accepte toutes les formes, et vos sourcils épais à l'arc marqué s'harmonisent avec un haut de monture affirmé.`,autres:[{id:`rectangulaire`,nom:`Rectangulaire`},{id:`aviateur`,nom:`Aviateur`}],fiches:[684,685]},vetements:{couleurs:[{id:`camel`,nom:`Camel`,hex:`#B9894F`},{id:`vert-olive`,nom:`Vert olive`,hex:`#6B6B3A`},{id:`terracotta`,nom:`Terracotta`,hex:`#C26A48`},{id:`chocolat`,nom:`Chocolat`,hex:`#4E3426`},{id:`bordeaux`,nom:`Bordeaux`,hex:`#6D1F2E`}],eviter:[{id:`lavande`,nom:`Lavande`,hex:`#B7A8D6`},{id:`blanc-pur`,nom:`Blanc pur`,hex:`#FFFFFF`}],pourquoi:`Votre sous-ton chaud, vos yeux noisette et vos cheveux brun foncé s'accordent avec des tons terreux et profonds. C'est une pratique de métier, pas une science.`,fiches:[748,713,673]},outils:[{id:`peigne-dents-larges`,nom:`Peigne à dents larges`,pourquoi:`Quelle que soit la texture, démêler les cheveux mouillés au peigne à dents larges limite la casse.`},{id:`tondeuse-sabots`,nom:`Tondeuse à sabots`,pourquoi:`Utile pour entretenir une barbe courte nette, si vous décidez d'en laisser pousser une.`}]},Do=`uniform vec4 uRect; uniform vec2 uRes; uniform float uMarge; varying vec2 vP;
void main(){ vec2 a=uRect.xy-uMarge, b=uRect.xy+uRect.zw+uMarge; vec2 p=mix(a,b,position.xy*0.5+0.5); vP=p; gl_Position=vec4(p/uRes*2.0-1.0,0.0,1.0); }`,Oo=`precision highp float;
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
}`;function ko(e,t){let n=e;if(!n.renderer||!(`afterRender`in n))return null;let r=new F,i=new E(-1,1,1,-1,0,1),a=new H,o=null,s=new Map,c=e=>{let t=s.get(e);return t||(t=new U(new We(2,2),new I({vertexShader:Do,fragmentShader:Oo,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uFond:{value:null},uRes:{value:new H},uRect:{value:new Qe},uRayon:{value:20},uK:{value:1},uVis:{value:1},uMarge:{value:16}}})),t.frustumCulled=!1,r.add(t),s.set(e,t)),t},l=new U(new We(2,2),new I({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:200,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205,uniforms:{uH:{value:1}},vertexShader:`void main(){ gl_Position=vec4(position.xy,0.0,1.0); }`,fragmentShader:`uniform float uH; void main(){ float y=1.0-gl_FragCoord.y/uH; gl_FragColor=vec4(0.0,0.0,0.0,smoothstep(0.70,0.92,y)); }`}));l.frustumCulled=!1;let u=new F;return u.add(l),n.afterRender=e=>{{let t=new H;e.getDrawingBufferSize(t),l.material.uniforms.uH.value=t.y;let n=e.autoClear;e.autoClear=!1,e.render(u,i),e.autoClear=n}let n=e.domElement.getBoundingClientRect();if(!n.width)return;e.getDrawingBufferSize(a);let d=a.x/n.width,f=0,p=new Set;document.querySelectorAll(t).forEach(e=>{let t=e.getBoundingClientRect(),r=getComputedStyle(e),i=+r.opacity,o=t.width>4&&t.height>4&&r.visibility!==`hidden`&&i>.01&&!e.closest(`[hidden]`)&&e.getClientRects().length>0,s=t.left>=n.left-1&&t.right<=n.right+1&&t.top>=n.top-1&&t.bottom<=n.bottom+1;if(!o||!s){e.dataset.verre&&delete e.dataset.verre;return}e.dataset.verre!==`gl`&&(e.dataset.verre=`gl`),p.add(e),f++;let l=c(e),u=l.material.uniforms;l.visible=!0,u.uRect.value.set((t.left-n.left)*d,(n.bottom-t.bottom)*d,t.width*d,t.height*d),u.uRayon.value=(parseFloat(r.borderTopLeftRadius)||16)*d,u.uK.value=d,u.uMarge.value=16*d,u.uRes.value.copy(a),u.uVis.value=Math.min(1,i)});for(let[e,t]of s)p.has(e)||(t.visible=!1,e.isConnected||(r.remove(t),t.geometry.dispose(),t.material.dispose(),s.delete(e)));if(!f)return;o&&o.image.width===a.x&&o.image.height===a.y||(o?.dispose(),o=new P(a.x,a.y),o.minFilter=o.magFilter=Xe),e.copyFramebufferToTexture(o);for(let e of s.values())e.material.uniforms.uFond.value=o;let m=e.autoClear;e.autoClear=!1,e.render(r,i),e.autoClear=m},{arreter(){n.afterRender=null,document.querySelectorAll(`[data-verre]`).forEach(e=>delete e.dataset.verre)}}}var Ao=`uniform float uT; uniform float uApparition; uniform float uBalayage;`,jo=`
attribute float aD; attribute float aE; attribute float aS; uniform float uDecalage;
varying float vD; varying float vE; varying float vS; varying vec3 vN; varying vec3 vV;
void main(){ vD=aD; vE=aE; vS=aS; vec4 mv=modelViewMatrix*vec4(position+normal*uDecalage,1.0); vN=normalize(normalMatrix*normal); vV=-mv.xyz; gl_Position=projectionMatrix*mv; }`,Mo=`${Ao} uniform vec3 uTeinte;
varying float vD; varying float vE; varying float vS; varying vec3 vN; varying vec3 vV;
void main(){
  float face=clamp(dot(normalize(vN),normalize(vV))*1.5,0.2,1.0);
  float bord=1.0-smoothstep(0.0,0.0006,vE);
  float bande=exp(-pow((vS-uBalayage)*14.0,2.0)), fil=exp(-pow((vS-uBalayage)*90.0,2.0));
  float a=(0.035+bord*0.55+bande*0.10+fil*0.35)*face;
  a*=1.0-smoothstep(uApparition-0.15,uApparition,vD);
  gl_FragColor=vec4(uTeinte,a);
}`,No=`${Ao}
attribute float aD; attribute float aS; attribute float aK; attribute float aPh; uniform float uTaille; uniform float uDecalage;
varying float vA; varying float vK;
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDecalage*1.6,1.0); gl_Position=projectionMatrix*mv;
  float bande=exp(-pow((aS-uBalayage)*12.0,2.0));
  float sc=0.45+0.55*pow(0.5+0.5*sin(uT*(1.6+aPh*1.8)+aPh*40.0),3.0);
  float face=clamp(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))*1.6,0.0,1.0);
  vA=(sc*0.75+bande*0.9)*face*(1.0-smoothstep(uApparition-0.12,uApparition,aD)); vK=aK;
  gl_PointSize=uTaille*(1.0+aK*0.35+bande*0.6); }`,Po=`uniform vec3 uTeinte; varying float vA; varying float vK;
void main(){ vec2 c=gl_PointCoord-0.5; float r=length(c); float coeur=1.0-smoothstep(0.12,0.22,r), halo=(1.0-smoothstep(0.2,0.5,r))*0.35;
  float a=(coeur+halo)*vA; if(a<0.01) discard; gl_FragColor=vec4(mix(uTeinte,vec3(1.0),coeur),a); }`,Fo=`${Ao}
attribute float aD; attribute float aS; uniform float uDecalage; varying float vA;
void main(){ vec4 mv=modelViewMatrix*vec4(position+normal*uDecalage*1.3,1.0); gl_Position=projectionMatrix*mv;
  float bande=exp(-pow((aS-uBalayage)*12.0,2.0));
  float face=clamp(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))*1.6,0.0,1.0);
  vA=(0.22+bande*0.55)*face*(1.0-smoothstep(uApparition-0.12,uApparition,aD)); }`,Io=`uniform vec3 uTeinte; varying float vA; void main(){ gl_FragColor=vec4(uTeinte,vA); }`;function Lo(e,t,n=45e-5){let r=e.geometry,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getIndex(),s=(e,t)=>o?o.getX(e*3+t):e*3+t,c=new Map,l=[],u=[],d=[],f=new L,p=new L;for(let e of t)for(let t=0;t<3;t++){let n=s(e,t);f.fromBufferAttribute(i,n);let r=`${Math.round(f.x*1e5)},${Math.round(f.y*1e5)},${Math.round(f.z*1e5)}`,o=c.get(r);o===void 0&&(o=l.length/3,c.set(r,o),l.push(f.x,f.y,f.z),p.fromBufferAttribute(a,n),u.push(p.x,p.y,p.z)),d.push(o)}let m=l.length/3,h=d.length/3,g=e=>new L(l[e*3],l[e*3+1],l[e*3+2]),_=Array.from({length:m},()=>new Map),v=new Map;for(let e=0;e<h;e++)for(let t=0;t<3;t++){let n=d[e*3+t],r=d[e*3+(t+1)%3],i=g(n).distanceTo(g(r));_[n].set(r,i),_[r].set(n,i);let a=n<r?`${n}_${r}`:`${r}_${n}`;v.set(a,(v.get(a)??0)+1)}let y=[];for(let[e,t]of v)if(t===1){let[t,n]=e.split(`_`).map(Number);y.push(t,n)}let b=e=>{let t=new Float64Array(m).fill(1/0),n=[],r=e=>{n.push(e);let t=n.length-1;for(;t>0;){let e=t-1>>1;if(n[e][0]<=n[t][0])break;[n[e],n[t]]=[n[t],n[e]],t=e}},i=()=>{let e=n[0],t=n.pop();if(n.length){n[0]=t;let e=0;for(;;){let t=2*e+1,r=t+1,i=e;if(t<n.length&&n[t][0]<n[i][0]&&(i=t),r<n.length&&n[r][0]<n[i][0]&&(i=r),i===e)break;[n[i],n[e]]=[n[e],n[i]],e=i}}return e};for(let n of e)t[n]=0,r([0,n]);for(;n.length;){let[e,n]=i();if(!(e>t[n]))for(let[i,a]of _[n])e+a<t[i]&&(t[i]=e+a,r([t[i],i]))}return t},x=y.length?b([...new Set(y)]):new Float64Array(m).fill(1),S=new Int32Array(m).fill(-1),C=[];for(let e=0;e<m;e++)if(S[e]<0){let t=[e],n=[];for(S[e]=C.length;t.length;){let e=t.pop();n.push(e);for(let n of _[e].keys())S[n]<0&&(S[n]=C.length,t.push(n))}let r=new L,i=0;for(let e of n){let t=Math.max(.02,u[e*3+2])**2;r.addScaledVector(g(e),t),i+=t}r.divideScalar(i);let a=e,o=-1/0;for(let e of n){let t=x[e]-.7*g(e).distanceTo(r);t>o&&(o=t,a=e)}C.push({centre:a,rayon:0})}let w=b(C.map(e=>e.centre));{let e=new Set(C.map(e=>e.centre)),t=new Float64Array(m);for(let n=0;n<12;n++){for(let n=0;n<m;n++){if(e.has(n)||!isFinite(w[n])){t[n]=w[n];continue}let r=w[n],i=1;for(let e of _[n].keys())isFinite(w[e])&&(r+=w[e],i++);t[n]=r/i}w.set(t)}}for(let e=0;e<m;e++)isFinite(w[e])&&(C[S[e]].rayon=Math.max(C[S[e]].rayon,w[e]));let T=new Float32Array(m),E=new Float32Array(m),D=new Float32Array(m),O=C.map(e=>{let t=g(e.centre),n=new L(u[e.centre*3],u[e.centre*3+1],u[e.centre*3+2]).normalize(),r=new L(0,1,0).projectOnPlane(n);return r.lengthSq()<1e-6&&r.set(1,0,0).projectOnPlane(n),r.normalize(),{c:t,nc:n,u:r,w:new L().crossVectors(n,r)}});for(let e=0;e<m;e++){let t=C[S[e]],n=O[S[e]],r=g(e).sub(n.c);T[e]=Math.min(1,w[e]/Math.max(t.rayon,1e-6)),E[e]=(Math.atan2(r.dot(n.w),r.dot(n.u))/(Math.PI*2)+1)%1,D[e]=x[e]}let k=C.map(()=>1/0),A=C.map(()=>-1/0);for(let e=0;e<m;e++){let t=S[e],n=l[e*3+1];n<k[t]&&(k[t]=n),n>A[t]&&(A[t]=n)}let j=new Float32Array(m);for(let e=0;e<m;e++){let t=S[e];j[e]=(l[e*3+1]-k[t])/Math.max(1e-6,A[t]-k[t])}let te={uT:{value:0},uApparition:{value:0},uBalayage:{value:.5},uDecalage:{value:n},uTeinte:{value:new et(.93,.97,1)},uTaille:{value:3.4*Math.min(2,window.devicePixelRatio||1)}},M=new ee;M.name=`avirso-biometrie`,M.userData.uniforms=te;{let e=[],t=[],n=[],r=[],i=[];for(let a=0;a<h*3;a++){let o=d[a];e.push(l[o*3],l[o*3+1],l[o*3+2]),t.push(u[o*3],u[o*3+1],u[o*3+2]),n.push(T[o]),r.push(D[o]),i.push(j[o])}let a=new ke;a.setAttribute(`position`,new Be(e,3)),a.setAttribute(`normal`,new Be(t,3)),a.setAttribute(`aD`,new Be(n,1)),a.setAttribute(`aE`,new Be(r,1)),a.setAttribute(`aS`,new Be(i,1));let o=new U(a,new I({vertexShader:jo,fragmentShader:Mo,uniforms:te,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));o.renderOrder=4,o.frustumCulled=!1,M.add(o)}let N=0;for(let e=0;e<h;e++){let t=g(d[e*3]),n=g(d[e*3+1]),r=g(d[e*3+2]);N+=n.sub(t).cross(r.sub(t)).length()/2}let P=Math.max(.0021,Math.min(.0048,Math.sqrt(N/(C.length*110)))),F=new Map,ne=(e,t,n)=>`${Math.floor(e/P)},${Math.floor(t/P)},${Math.floor(n/P)}`,re=[],ie=[],ae=(e,t)=>{let n=[],r=l[e*3],i=l[e*3+1],a=l[e*3+2],o=Math.ceil(t/P),s=Math.floor(r/P),c=Math.floor(i/P),u=Math.floor(a/P);for(let e=-o;e<=o;e++)for(let d=-o;d<=o;d++)for(let f=-o;f<=o;f++)for(let o of F.get(`${s+e},${c+d},${u+f}`)??[]){let e=l[o*3]-r,s=l[o*3+1]-i,c=l[o*3+2]-a;e*e+s*s+c*c<t*t&&n.push(o)}return n},oe=7,se=()=>(oe=oe*16807%2147483647)/2147483647,ce=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(se()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},le=(e,t,n)=>{for(let r of e)if(!ae(r,t).length){re.push(r),ie.push(n);let e=ne(l[r*3],l[r*3+1],l[r*3+2]);(F.get(e)??F.set(e,[]).get(e)).push(r)}};le(ce([...new Set(y)]),P*.8,1),le(C.map(e=>e.centre),P*.5,2),le(ce(Array.from({length:m},(e,t)=>t).filter(e=>D[e]>P*.5)),P,0);let ue=new Map;re.forEach((e,t)=>ue.set(e,t));{let e=[],t=[],n=[],r=[],i=[],a=[];re.forEach((o,s)=>{e.push(l[o*3],l[o*3+1],l[o*3+2]),t.push(u[o*3],u[o*3+1],u[o*3+2]),n.push(T[o]),r.push(j[o]),i.push(+!!ie[s]),a.push(se())});let o=new ke;o.setAttribute(`position`,new Be(e,3)),o.setAttribute(`normal`,new Be(t,3)),o.setAttribute(`aD`,new Be(n,1)),o.setAttribute(`aS`,new Be(r,1)),o.setAttribute(`aK`,new Be(i,1)),o.setAttribute(`aPh`,new Be(a,1));let s=new He(o,new I({vertexShader:No,fragmentShader:Po,uniforms:te,transparent:!0,depthWrite:!1,blending:2}));s.renderOrder=6,s.frustumCulled=!1,M.add(s)}{let e=new Set,t=[],n=[],r=[],i=[],a=(e,t)=>{let n=(l[e*3]+l[t*3])/2,r=(l[e*3+1]+l[t*3+1])/2,i=(l[e*3+2]+l[t*3+2])/2,a=e,o=1/0;for(let s of[e,t,..._[e].keys(),..._[t].keys()]){let e=l[s*3]-n,t=l[s*3+1]-r,c=l[s*3+2]-i,u=e*e+t*t+c*c;u<o&&(o=u,a=s)}let s=(u[e*3]+u[t*3])/2,c=(u[e*3+1]+u[t*3+1])/2,d=(u[e*3+2]+u[t*3+2])/2,f=Math.hypot(s,c,d)||1,p=((l[a*3]-n)*s+(l[a*3+1]-r)*c+(l[a*3+2]-i)*d)/f;return{x:n+s/f*Math.max(0,p),y:r+c/f*Math.max(0,p),z:i+d/f*Math.max(0,p),nx:s/f,ny:c/f,nz:d/f,d:(T[e]+T[t])/2,s:(j[e]+j[t])/2}},o=(e,a,o,s,c,l,u,d)=>{t.push(e,a,o),n.push(s,c,l),r.push(u),i.push(d)};for(let t of re){let n=ae(t,P*1.75).filter(e=>e!==t&&S[e]===S[t]).map(e=>({j:e,d:g(e).distanceTo(g(t))})).sort((e,t)=>e.d-t.d),r=[];for(let{j:i}of n){if(r.length>=5)break;let n=g(i).sub(g(t)).normalize();if(r.some(e=>e.dot(n)>.9))continue;r.push(n);let s=t<i?`${t}_${i}`:`${i}_${t}`;if(e.has(s))continue;e.add(s);let c=a(t,i);o(l[t*3],l[t*3+1],l[t*3+2],u[t*3],u[t*3+1],u[t*3+2],T[t],j[t]),o(c.x,c.y,c.z,c.nx,c.ny,c.nz,c.d,c.s),o(c.x,c.y,c.z,c.nx,c.ny,c.nz,c.d,c.s),o(l[i*3],l[i*3+1],l[i*3+2],u[i*3],u[i*3+1],u[i*3+2],T[i],j[i])}}let s=new ke;s.setAttribute(`position`,new Be(t,3)),s.setAttribute(`normal`,new Be(n,3)),s.setAttribute(`aD`,new Be(r,1)),s.setAttribute(`aS`,new Be(i,1));let c=new W(s,new I({vertexShader:Fo,fragmentShader:Io,uniforms:te,transparent:!0,depthWrite:!1}));c.renderOrder=5,c.frustumCulled=!1,M.add(c)}return M.userData.points=re.length,M}var Ro=new Set,zo=new Set,Bo=`Le guidage de ce geste n’est pas disponible dans cette démonstration.`,Vo=`Les étapes pratiques ne sont pas affichées.`,Ho=(e,t)=>Ro.has(e)||zo.has(e)?[]:t,Uo=(e,t)=>Ro.has(e)||zo.has(e)?void 0:t,Wo=e=>Ro.has(e)?Bo:zo.has(e)?Vo:``,Go=new Set([`coupe-carre_long`,`coupe-mi_long_degrade`,`coupe-carre_frange`]),Ko=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),qo=`./`.replace(/\/?$/,`/`),Jo=[`De face`,`De trois-quarts`];function Yo(e,t){let n=document.createElement(`div`);n.className=`ev`,n.hidden=!0,n.setAttribute(`role`,`region`),n.setAttribute(`aria-label`,`Essai sur le visage`),e.appendChild(n);let r=null,i=0,a=!1,o=null,s=()=>{r?.abort(),r=null,clearInterval(i)},c=(t,r,i)=>{n.innerHTML=`<div class="ev-haut"><b class="ev-t">${Ko(t)}</b><button class="ev-fermer" type="button" aria-label="Revenir au visage 3D">✕</button></div>
      <div class="ev-milieu" aria-live="polite">${r}</div>${i?`<p class="ev-mention">${i}</p>`:``}`,n.hidden=!1,e.dataset.essai=`ouvert`},l=(e,t,n,r)=>{let i=[...t.map((e,t)=>Jo[t]??`Vue ${t+1}`),...r?[`Avant`]:[]],a=r?[...t,r]:t;c(e,`<div class="ev-images">${a.map((t,n)=>`<img src="${t}" alt="${i[n]===`Avant`?`Ta photo de face, avant l’essai`:`${Ko(e)}, ${i[n].toLowerCase()}`}. Touche pour agrandir." ${n?`hidden`:``} data-vue-essai="${n}"/>`).join(``)}</div>
      ${a.length>1?`<div class="ev-vues" role="group" aria-label="Vue">${a.map((e,t)=>`<button type="button" data-voir="${t}" aria-pressed="${t===0}">${i[t]}</button>`).join(``)}</div>`:``}`,n)},u=(e,t)=>c(e,`<p class="ev-erreur" role="alert">${Ko(t)}</p><button class="ev-reessayer" type="button">Réessayer</button>`,``);async function d(e,a){s();let o=r=new AbortController,d=`« ${e.nom} » sur ton visage`,f=Date.now();c(d,`<div class="ev-attente" role="status"><i></i><span class="ev-attente-t">Le serveur dessine « ${Ko(e.nom)} » sur tes photos…</span><small>Environ 15 secondes, jusqu’à 2 minutes si le serveur démarre.</small></div>`,``),i=window.setInterval(()=>{let t=n.querySelector(`.ev-attente-t`);t&&(t.textContent=`Le serveur dessine « ${e.nom} » sur tes photos… ${Math.round((Date.now()-f)/1e3)} s`)},1e3);let p=e.essai===`lunettes`?{lunettes:e.id}:e.essai===`couleur`?{couleur:e.id}:{coupe:e.id};!t.demo&&t.glabre&&(p.glabre=`1`);try{let e=await Pt(a,p,o.signal,240);if(o!==r)return;clearInterval(i),l(d,[e.face,...e.vues.slice(0,1)].map(e=>`data:image/webp;base64,${e}`),`Image générée par un modèle sur ta photo : un aperçu, pas une promesse`,/^(data:image|blob:)/.test(a[0]??``)?a[0]:void 0)}catch(e){if(o!==r||o.signal.aborted)return;clearInterval(i),u(d,e.message||`L’essai a échoué.`)}}function f(e){if(o=e,t.demo){let t=`${e.essai}-${e.id}`;if(!Go.has(t)){c(`« ${e.nom} »`,`<p class="ev-dit">Ce choix ne s’essaie pas sur l’exemple.</p><button class="ev-cta" type="button">Fais-le sur ton visage</button>`,``);return}l(`« ${e.nom} » sur l’exemple`,[`face`,`vue0`].map(e=>`${qo}essais-demo/${t}_${e}.webp`),`Image générée par un modèle · visage fictif`)}else t.photos.length?(a||(a=!0,Ft()),t.accord?d(e,t.photos):c(`« ${e.nom} » sur ton visage`,`<label class="ev-accord"><input type="checkbox" id="ev-accord"/> <span>J’accepte l’envoi de mes photos à notre serveur (Modal, États-Unis) pour cet essai. Elles sont effacées aussitôt.</span></label>
        <button class="ev-lancer" type="button" disabled>Lancer l’essai</button>`,``)):c(`« ${e.nom} »`,`<p class="ev-dit">Tes photos ne sont plus disponibles dans cette page. Refais le parcours pour essayer ce choix.</p>`,``)}function p(){s(),o=null,n.hidden=!0,n.classList.remove(`ev-grand`),n.innerHTML=``,delete e.dataset.essai}n.addEventListener(`change`,e=>{let t=n.querySelector(`.ev-lancer`);t&&(t.disabled=!e.target.checked)}),n.addEventListener(`click`,e=>{if(e.target.matches(`.ev-images img`)){e.stopPropagation(),n.classList.toggle(`ev-grand`);return}let r=e.target.closest(`button`);r&&(e.stopPropagation(),r.classList.contains(`ev-fermer`)?p():r.dataset.voir?(n.querySelectorAll(`[data-vue-essai]`).forEach(e=>{e.hidden=e.dataset.vueEssai!==r.dataset.voir}),n.querySelectorAll(`[data-voir]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===r)))):r.classList.contains(`ev-cta`)&&t.demo?(p(),t.versVisage()):(r.classList.contains(`ev-reessayer`)||r.classList.contains(`ev-lancer`))&&o&&!t.demo&&(r.classList.contains(`ev-lancer`)&&(t.accord=!0),d(o,t.photos)))});for(let e of[`pointerdown`,`pointerup`,`wheel`,`touchstart`])n.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return{essayer:f,fermer:p,ouvert:()=>!n.hidden}}var Xo=(e,t)=>e[t],Zo=e=>Math.hypot(e[152].x-e[10].x,e[152].y-e[10].y),Qo=(e,t,n)=>({x:e[t].x+(e[t].x-e[t===10?152:10].x)*n,y:e[t].y+(e[t].y-e[t===10?152:10].y)*n}),$o={hair:{centres:e=>[Qo(e,10,.16)],rayon:.3},forehead:{centres:e=>[Xo(e,151)],rayon:.2},temples:{centres:e=>[Xo(e,54),Xo(e,284)],rayon:.1},brows:{centres:e=>[Xo(e,105),Xo(e,334)],rayon:.1},eyes:{centres:e=>[Xo(e,159),Xo(e,386)],rayon:.1},nose:{centres:e=>[Xo(e,4)],rayon:.13},cheeks:{centres:e=>[Xo(e,205),Xo(e,425)],rayon:.14},mouth:{centres:e=>[Xo(e,13)],rayon:.12},chin:{centres:e=>[Xo(e,175)],rayon:.1},jaw:{centres:e=>[Xo(e,172),Xo(e,397)],rayon:.1},ears:{centres:e=>[Xo(e,234),Xo(e,454)],rayon:.09},neck:{centres:e=>[Qo(e,152,.2)],rayon:.18}};function es(e,t,n,r=1){if(e.length<478)return null;let i=Zo(e),a=null,o=1/0;for(let[s,c]of Object.entries($o))for(let l of c.centres(e,i)){let e=Math.hypot((t-l.x)*r,n-l.y)/i;e<=c.rayon&&e/c.rayon<o&&(o=e/c.rayon,a=s)}return a}function ts(e,t,n){let r=document.createElement(`div`);r.className=`pc`,r.innerHTML=`<div class="pc-cadre"><img class="pc-img" alt="" decoding="async"/><canvas class="pc-maille" aria-hidden="true"></canvas></div><p class="pc-mention">${n.mention}</p>`,e.appendChild(r),e.dataset.photo=`1`;let i=r.querySelector(`.pc-cadre`),a=r.querySelector(`.pc-img`),o=r.querySelector(`.pc-maille`),s=o.getContext(`2d`),c=0,l=null,u=performance.now(),d=0;function f(){let e=i.clientWidth,t=i.clientHeight,n=a.naturalWidth||1,r=a.naturalHeight||1;return{W:e,H:t,s:e/n,iw:n,ih:r,ox:0,oy:0}}function p(){let e=f(),r=Math.min(2,devicePixelRatio||1),i=t[c].points;if((o.width!==Math.round(e.W*r)||o.height!==Math.round(e.H*r))&&(o.width=Math.round(e.W*r),o.height=Math.round(e.H*r)),s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,e.W,e.H),i.length<478||!a.naturalWidth)return;let d=t=>e.ox+t.x*e.iw*e.s,p=t=>e.oy+t.y*e.ih*e.s,m=Zo(i)*e.ih*e.s,h=l?$o[l]:null,g=h?h.centres(i,Zo(i)):[],_=h?h.rayon*m:0,v=n.reduit?1:.85+.15*Math.sin((performance.now()-u)/420);for(let e of g){let t=s.createRadialGradient(d(e),p(e),0,d(e),p(e),_*1.25);t.addColorStop(0,`rgba(255,255,255,${.34*v})`),t.addColorStop(1,`rgba(255,255,255,0)`),s.fillStyle=t,s.beginPath(),s.arc(d(e),p(e),_*1.25,0,7),s.fill()}for(let e of i){let t=g.some(t=>Math.hypot(d(e)-d(t),p(e)-p(t))<=_);s.fillStyle=t?`rgba(255,255,255,${.95*v})`:l?`rgba(255,255,255,.16)`:`rgba(255,255,255,.34)`,s.beginPath(),s.arc(d(e),p(e),t?1.5:.9,0,7),s.fill()}}let m=()=>{p(),d=l&&!n.reduit?requestAnimationFrame(m):0};function h(e){c=Math.max(0,Math.min(t.length-1,e)),a.src=t[c].src,a.alt=`Personne fictive, ${t[c].nom.toLowerCase()}`,r.dataset.vue=String(c)}function g(e){l=e&&$o[e]?e:null,r.dataset.zone=l??``,cancelAnimationFrame(d),m()}a.addEventListener(`load`,()=>{i.style.setProperty(`--ar`,`${a.naturalWidth} / ${a.naturalHeight}`),p()}),new ResizeObserver(p).observe(i),r.addEventListener(`click`,e=>{let r=f(),a=i.getBoundingClientRect(),o=(e.clientX-a.left-r.ox)/(r.iw*r.s),s=(e.clientY-a.top-r.oy)/(r.ih*r.s),l=es(t[c].points,o,s,r.iw/r.ih);l&&n.surZone(l)});for(let e of[`pointerdown`,`pointerup`,`wheel`,`touchstart`])r.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return h(0),{montrerVue:h,montrerZone:g,vue:()=>c,element:r}}var ns={face:{taille:[767,852],points:[[.4726,.6679],[.4617,.5973],[.4671,.6179],[.4434,.5222],[.4604,.5746],[.4607,.544],[.464,.4691],[.314,.4594],[.4639,.4111],[.4633,.3802],[.4619,.2589],[.4731,.676],[.4742,.6836],[.4747,.6896],[.4755,.6901],[.4753,.7011],[.4759,.7144],[.4763,.7279],[.4781,.746],[.4634,.6087],[.4452,.6087],[.2406,.3676],[.3767,.4788],[.3538,.4812],[.3322,.4808],[.3061,.468],[.3962,.4741],[.3361,.4121],[.3652,.4149],[.3117,.4172],[.2977,.4269],[.2899,.482],[.4028,.7764],[.307,.4528],[.2406,.4655],[.2664,.4649],[.3626,.5742],[.4473,.6638],[.4515,.6835],[.4241,.6712],[.4082,.679],[.4329,.6848],[.4178,.6871],[.382,.7084],[.4439,.5974],[.4397,.5749],[.2663,.4078],[.4054,.5169],[.4046,.5903],[.404,.578],[.299,.5711],[.4412,.5466],[.3121,.388],[.2831,.3931],[.2533,.328],[.4138,.412],[.3906,.4262],[.3654,.6887],[.288,.6677],[.4211,.603],[.4364,.6091],[.3885,.6921],[.394,.6914],[.2721,.3771],[.4064,.5999],[.3547,.3938],[.3491,.3729],[.3307,.2751],[.2629,.3519],[.3419,.3213],[.2562,.3963],[.2478,.3829],[.4487,.6744],[.4287,.6785],[.4129,.6827],[.4267,.6069],[.3914,.6917],[.4011,.6957],[.3973,.6914],[.4249,.5962],[.4219,.6899],[.4368,.6887],[.4545,.6889],[.4501,.7452],[.4502,.726],[.4504,.7123],[.4521,.6998],[.4548,.6891],[.4219,.6895],[.4171,.6945],[.4126,.7012],[.4092,.7087],[.386,.6537],[.2576,.5588],[.4652,.6144],[.4107,.6904],[.4059,.6933],[.4418,.6173],[.4154,.6119],[.4391,.6136],[.383,.5305],[.3464,.5455],[.4018,.5879],[.2813,.2967],[.2923,.3306],[.3034,.3677],[.4003,.7222],[.404,.3822],[.3972,.3191],[.3893,.2634],[.3158,.4767],[.2702,.4972],[.4089,.4689],[.28,.437],[.419,.5024],[.4117,.5824],[.2532,.511],[.2816,.5145],[.3067,.5238],[.3485,.5201],[.3804,.5106],[.4033,.5006],[.4432,.4748],[.2604,.5584],[.2651,.434],[.4528,.6081],[.4095,.5406],[.2407,.461],[.4199,.4889],[.4016,.5883],[.2953,.454],[.4129,.5672],[.2713,.6112],[.4103,.4608],[.4251,.5541],[.3216,.7247],[.3298,.7453],[.2533,.5589],[.2982,.6946],[.2431,.4211],[.4014,.7961],[.4569,.614],[.3906,.5574],[.2534,.4672],[.3333,.4676],[.3521,.4686],[.3974,.7002],[.2711,.6023],[.4411,.8233],[.3831,.7932],[.3587,.7738],[.4621,.3174],[.4837,.8273],[.3717,.4663],[.3906,.4633],[.4041,.4624],[.2536,.4283],[.3872,.4423],[.3663,.4343],[.3455,.4328],[.3268,.4368],[.3163,.4428],[.2377,.4102],[.3215,.464],[.4692,.6354],[.4061,.6425],[.4197,.5993],[.4417,.6361],[.4647,.4394],[.3481,.753],[.374,.7742],[.4367,.811],[.3077,.7125],[.403,.4535],[.4305,.5106],[.4813,.8154],[.4093,.8104],[.2661,.6069],[.4371,.6892],[.4326,.6967],[.4292,.7069],[.427,.7193],[.4226,.7358],[.4057,.6891],[.4008,.6877],[.3967,.6858],[.3718,.6697],[.2921,.6167],[.4311,.4869],[.4219,.4443],[.4111,.446],[.4105,.6907],[.2985,.6669],[.4372,.4453],[.4116,.7559],[.4619,.5186],[.4431,.4996],[.4626,.495],[.4192,.5467],[.4794,.7959],[.4789,.7701],[.4437,.7674],[.3639,.7166],[.3828,.6047],[.3864,.7393],[.3301,.6001],[.3622,.6258],[.3171,.6346],[.4374,.7923],[.4108,.5595],[.349,.7314],[.3765,.7554],[.3446,.6913],[.2813,.6392],[.3224,.692],[.2795,.6526],[.3477,.6535],[.4207,.5251],[.4181,.5924],[.4107,.5976],[.424,.5775],[.4019,.4231],[.361,.4074],[.3259,.4039],[.2994,.4088],[.2838,.4196],[.2826,.4589],[.2438,.5121],[.3007,.4922],[.3219,.4993],[.3511,.499],[.3795,.4935],[.4013,.4862],[.4157,.4795],[.2483,.5093],[.4135,.6034],[.4296,.5321],[.4302,.5938],[.4423,.6044],[.4317,.5972],[.4205,.6098],[.4458,.6067],[.4499,.6117],[.417,.4621],[.4264,.4674],[.4313,.472],[.3109,.4479],[.2914,.4386],[.482,.5212],[.6429,.4503],[.486,.6076],[.7426,.352],[.5767,.4726],[.6006,.4743],[.6245,.4729],[.6543,.4588],[.5546,.4691],[.6126,.4015],[.5819,.4068],[.6401,.4054],[.6577,.415],[.6767,.4724],[.5647,.7768],[.6512,.4429],[.7492,.4532],[.7062,.4542],[.5892,.57],[.4994,.6618],[.4984,.6819],[.527,.6681],[.5475,.6753],[.5202,.6828],[.5388,.6839],[.5818,.7066],[.4801,.5964],[.4825,.5743],[.692,.3944],[.5397,.5137],[.5334,.5871],[.5352,.575],[.6657,.5641],[.4815,.5452],[.6306,.3743],[.6669,.379],[.7162,.3121],[.5185,.4076],[.5563,.4202],[.5984,.6852],[.7263,.6646],[.516,.6003],[.4998,.6068],[.5723,.6876],[.5668,.6874],[.6802,.3623],[.5347,.5966],[.5822,.3838],[.5857,.3621],[.6084,.264],[.6966,.3371],[.5933,.311],[.7062,.3827],[.7242,.3687],[.4994,.6729],[.5235,.6759],[.5433,.6797],[.5116,.6041],[.5702,.6874],[.5593,.693],[.5639,.6876],[.507,.5937],[.5353,.6868],[.5178,.6867],[.4973,.688],[.5073,.7443],[.5045,.7254],[.5027,.712],[.5008,.6988],[.4979,.6893],[.5363,.6878],[.5409,.6924],[.5458,.6993],[.5503,.7066],[.5663,.6503],[.7534,.5504],[.5499,.6877],[.5538,.6904],[.4945,.6154],[.5275,.6093],[.497,.6118],[.5664,.5259],[.6081,.5401],[.5403,.5847],[.6731,.2819],[.6549,.3165],[.6391,.3535],[.5614,.7214],[.5252,.3763],[.5314,.3137],[.54,.2572],[.6436,.4676],[.7033,.4878],[.5402,.4652],[.6814,.4259],[.5218,.4998],[.5205,.5798],[.7281,.501],[.6867,.5055],[.6547,.516],[.6071,.514],[.5711,.5059],[.5441,.4967],[.4872,.4733],[.7219,.5507],[.7004,.4222],[.4742,.6072],[.5343,.5377],[.7611,.448],[.5241,.4858],[.5437,.5852],[.6655,.4438],[.5216,.5646],[.7426,.6056],[.5392,.4572],[.5027,.5523],[.6694,.7246],[.6715,.7465],[.7445,.5507],[.6996,.6928],[.7383,.4078],[.5709,.797],[.4737,.6131],[.5574,.5537],[.7264,.4561],[.6206,.4586],[.6014,.4603],[.564,.6964],[.7163,.596],[.5299,.8242],[.6014,.7957],[.6335,.776],[.5803,.4593],[.5607,.4579],[.5466,.4579],[.7187,.4158],[.5633,.4373],[.5846,.4275],[.6062,.4246],[.6259,.4273],[.6388,.4332],[.7557,.3952],[.6338,.455],[.5407,.6396],[.5159,.5967],[.4982,.6344],[.6361,.7533],[.6049,.7758],[.5289,.812],[.7019,.7122],[.5469,.4494],[.5024,.509],[.5675,.8123],[.7353,.6016],[.5189,.688],[.5228,.6959],[.527,.7062],[.53,.7178],[.5373,.7351],[.5537,.686],[.5578,.6837],[.562,.682],[.5866,.6667],[.6837,.6112],[.5043,.4848],[.5208,.441],[.5357,.4421],[.5487,.6874],[.687,.6636],[.4968,.4433],[.5527,.7557],[.4847,.4986],[.5176,.544],[.5164,.7679],[.6058,.7152],[.5673,.601],[.5814,.7383],[.6293,.5953],[.5935,.6218],[.6502,.6298],[.525,.7927],[.531,.5566],[.6269,.7306],[.5967,.7554],[.6239,.6878],[.7094,.6342],[.6559,.6899],[.7235,.6491],[.6135,.6498],[.518,.5225],[.5128,.5897],[.5258,.5949],[.5026,.5754],[.5403,.4183],[.582,.3984],[.6197,.3924],[.6505,.3963],[.6714,.4068],[.6831,.4489],[.7502,.5019],[.663,.4837],[.6373,.4915],[.6043,.4925],[.5729,.4882],[.5485,.4821],[.5306,.4764],[.7595,.4982],[.5256,.6003],[.5007,.53],[.4966,.5919],[.4868,.603],[.4973,.5956],[.5203,.6071],[.4818,.6054],[.481,.6112],[.5304,.4586],[.5175,.4647],[.5091,.4697],[.6458,.4382],[.6679,.4275],[.3586,.449],[.3833,.4485],[.3583,.4289],[.3337,.4496],[.3591,.4701],[.6067,.4412],[.6318,.4402],[.6058,.4206],[.5811,.4418],[.6066,.4621]]},vue0:{taille:[725,805],points:[[.2565,.6675],[.2213,.5875],[.2541,.6128],[.2268,.5116],[.2185,.5642],[.2277,.5341],[.2607,.4585],[.1834,.449],[.2675,.3978],[.2647,.3672],[.2757,.2559],[.258,.676],[.2622,.6836],[.267,.6893],[.2678,.6907],[.2649,.7012],[.2643,.7138],[.2674,.7265],[.2813,.748],[.2299,.6011],[.2273,.602],[.185,.3678],[.2281,.4683],[.212,.4712],[.1979,.4711],[.1852,.4564],[.2402,.4626],[.1928,.4015],[.2135,.4046],[.1775,.4056],[.1712,.4147],[.1823,.4716],[.2431,.7725],[.1807,.4409],[.1891,.4613],[.18,.4538],[.1991,.5648],[.2399,.6631],[.2501,.6832],[.2304,.6684],[.2282,.6766],[.2435,.6839],[.2403,.6861],[.2264,.7057],[.2088,.5874],[.2049,.5642],[.1594,.3973],[.2313,.507],[.2057,.5808],[.2092,.5675],[.1691,.5607],[.215,.5362],[.1704,.3756],[.1588,.382],[.1769,.3282],[.2311,.395],[.2327,.4149],[.2153,.6853],[.2519,.663],[.2192,.5952],[.2303,.6025],[.2368,.6923],[.2403,.6912],[.1578,.3677],[.2137,.5907],[.1926,.3788],[.1877,.3595],[.197,.2752],[.1658,.3486],[.1919,.3161],[.1609,.3877],[.1699,.3805],[.2434,.6742],[.2364,.6771],[.2337,.6812],[.2252,.5996],[.2386,.6918],[.2383,.6952],[.242,.6909],[.21,.5891],[.2464,.6887],[.25,.6879],[.2565,.6885],[.2617,.7454],[.2516,.7234],[.2494,.7108],[.2519,.6996],[.2573,.6897],[.2471,.6901],[.2422,.6945],[.2389,.7001],[.237,.7065],[.2104,.6478],[.2396,.5552],[.2423,.6081],[.2451,.6907],[.2412,.6933],[.2358,.6111],[.2247,.604],[.2329,.6074],[.2189,.5205],[.1949,.536],[.2129,.5776],[.1802,.2967],[.1726,.3264],[.1667,.3575],[.2346,.7198],[.2209,.3665],[.2227,.3135],[.2267,.2629],[.1894,.4666],[.178,.487],[.2472,.4562],[.1709,.4253],[.2377,.4925],[.2009,.5727],[.1706,.5037],[.1737,.5049],[.18,.5143],[.2034,.5103],[.2235,.4999],[.2358,.4896],[.2471,.4639],[.1667,.5495],[.1698,.4235],[.2226,.6004],[.2265,.5306],[.2194,.4594],[.2444,.478],[.2196,.5785],[.1789,.4411],[.2082,.5566],[.2463,.6067],[.2494,.4482],[.2092,.5436],[.2229,.7183],[.2493,.7409],[.1946,.5538],[.2178,.6883],[.1803,.4183],[.2464,.7938],[.2358,.6075],[.2176,.5475],[.1833,.4576],[.1952,.4587],[.2088,.4592],[.2368,.6993],[.1781,.5938],[.2741,.8278],[.2552,.7913],[.2525,.7701],[.2672,.3109],[.3035,.8369],[.2236,.4564],[.2371,.4524],[.2459,.4502],[.173,.4199],[.234,.4321],[.2184,.4244],[.2012,.4212],[.1874,.4235],[.1814,.4293],[.1995,.4095],[.1875,.4548],[.2579,.631],[.2188,.636],[.2142,.5916],[.2366,.631],[.2708,.4283],[.2314,.7471],[.24,.7696],[.261,.8122],[.2517,.7079],[.2443,.4417],[.2313,.5005],[.2908,.8211],[.2601,.8111],[.2046,.6013],[.2507,.6899],[.2451,.6964],[.242,.7052],[.2412,.7167],[.246,.7344],[.2397,.6884],[.2348,.687],[.2308,.6846],[.2086,.6649],[.176,.6071],[.2429,.4769],[.2519,.4313],[.2481,.4332],[.2447,.6897],[.1967,.6595],[.2542,.4318],[.2463,.7525],[.2393,.5085],[.236,.4889],[.2494,.4848],[.2213,.5362],[.2849,.7984],[.2838,.7716],[.2614,.7661],[.2194,.7118],[.21,.5959],[.2334,.7348],[.1817,.5905],[.1987,.6178],[.1829,.6259],[.2572,.7912],[.2218,.549],[.2187,.7253],[.2336,.7501],[.2054,.6857],[.1913,.6315],[.202,.6854],[.2133,.6466],[.1966,.6468],[.2299,.5151],[.2038,.584],[.2085,.589],[.2004,.5673],[.2343,.4089],[.2046,.3952],[.1818,.3924],[.1671,.3969],[.1637,.4077],[.1798,.4474],[.1901,.5076],[.1834,.4822],[.1923,.4898],[.2091,.4889],[.2276,.4827],[.2405,.4747],[.2484,.4678],[.2333,.5068],[.2158,.595],[.2219,.5217],[.2031,.5848],[.2186,.5972],[.2104,.5903],[.224,.6021],[.2189,.5992],[.2308,.605],[.2523,.4492],[.2548,.4554],[.2516,.4605],[.1798,.435],[.1724,.426],[.2578,.5116],[.4476,.4443],[.2614,.6029],[.6221,.3409],[.3851,.4655],[.4061,.4673],[.4307,.4662],[.4673,.4528],[.3667,.4609],[.4097,.3921],[.3826,.3958],[.4382,.3967],[.46,.4069],[.4976,.468],[.3742,.7867],[.4586,.4373],[.6314,.4504],[.5383,.4506],[.3873,.567],[.2807,.663],[.2855,.6829],[.3141,.6707],[.3411,.6778],[.3125,.6843],[.3371,.6855],[.3947,.7115],[.2382,.5879],[.2389,.565],[.4977,.3877],[.3438,.5065],[.3175,.5834],[.3245,.5702],[.474,.5638],[.2474,.5359],[.416,.3616],[.4597,.3695],[.5647,.3],[.3109,.3903],[.3632,.4078],[.4115,.6896],[.6548,.6853],[.3035,.5978],[.2865,.604],[.3797,.6894],[.3743,.6888],[.4785,.3536],[.3267,.5939],[.3669,.3682],[.3674,.347],[.4138,.254],[.5176,.3272],[.385,.3002],[.5222,.3776],[.5701,.3613],[.2824,.6741],[.3121,.6778],[.3385,.6818],[.3009,.602],[.3771,.6891],[.3623,.6936],[.372,.6889],[.2792,.5892],[.337,.6877],[.3138,.6875],[.2895,.6885],[.3099,.7472],[.2942,.7241],[.2904,.7117],[.2898,.6992],[.2898,.6902],[.3377,.6886],[.34,.6925],[.3432,.6988],[.3475,.7055],[.3646,.6513],[.6914,.5582],[.3567,.6889],[.3582,.6914],[.2813,.6126],[.3248,.6078],[.2835,.6092],[.3701,.5198],[.4078,.5358],[.3348,.5809],[.496,.2698],[.4574,.3059],[.4258,.3416],[.3701,.7265],[.3114,.3597],[.3248,.3047],[.3434,.2505],[.4532,.4615],[.5328,.4853],[.3542,.4557],[.4948,.42],[.3239,.4917],[.2925,.574],[.575,.5009],[.5049,.5024],[.462,.5114],[.4112,.5074],[.3778,.4978],[.3527,.4873],[.2821,.4631],[.5682,.5539],[.5217,.4171],[.2395,.6003],[.3353,.5312],[.6851,.4445],[.3322,.4754],[.3452,.5821],[.4798,.4378],[.3011,.558],[.682,.6201],[.3556,.448],[.2726,.5444],[.5221,.7432],[.5501,.7709],[.6374,.5576],[.5724,.7116],[.6053,.4019],[.3863,.8115],[.2499,.6073],[.3591,.5489],[.5729,.4539],[.4214,.4521],[.4031,.454],[.3671,.6969],[.5699,.6034],[.3492,.8386],[.4422,.8172],[.4892,.7993],[.3859,.4531],[.3718,.4509],[.3613,.4494],[.5534,.4115],[.3707,.4259],[.3871,.4165],[.4056,.4154],[.4251,.4195],[.4397,.4261],[.6603,.3865],[.4357,.4488],[.3354,.639],[.2986,.5937],[.284,.6318],[.4747,.7714],[.4326,.793],[.3366,.8219],[.6069,.7361],[.3602,.4394],[.291,.5002],[.3947,.8308],[.633,.614],[.3143,.6887],[.3158,.6959],[.3186,.7055],[.3221,.716],[.342,.7391],[.3585,.6875],[.3608,.6854],[.3642,.6838],[.3913,.6689],[.5104,.6164],[.3024,.4757],[.3308,.4288],[.3487,.4302],[.3563,.6885],[.5325,.6757],[.3008,.43],[.3605,.7625],[.2694,.4887],[.306,.5368],[.3196,.7717],[.4228,.7237],[.369,.5997],[.395,.7467],[.4287,.5954],[.3933,.6223],[.4611,.634],[.3278,.7987],[.3279,.5505],[.4522,.7438],[.4146,.7676],[.4405,.6948],[.569,.6457],[.485,.7013],[.6165,.666],[.4195,.6527],[.3133,.515],[.2836,.5848],[.3083,.5918],[.2645,.568],[.3427,.4043],[.3761,.386],[.4107,.3815],[.4444,.3864],[.4733,.3988],[.5056,.4442],[.6373,.5038],[.4776,.4786],[.4465,.4855],[.4112,.4854],[.3819,.4803],[.3605,.473],[.3435,.4666],[.6922,.5001],[.3145,.598],[.2805,.5216],[.2581,.5855],[.2552,.5978],[.2644,.5907],[.3132,.6054],[.2478,.5993],[.2563,.6063],[.3459,.4485],[.3299,.4538],[.3162,.4582],[.4496,.4317],[.4768,.4209],[.1978,.4389],[.2139,.4386],[.1981,.421],[.1839,.4393],[.1987,.458],[.3963,.4323],[.4172,.4319],[.3968,.4128],[.3778,.4325],[.3962,.4525]]}},X=(e,t=document)=>t.querySelector(e),rs=matchMedia(`(prefers-reduced-motion: reduce)`).matches,is={obs:`Observé`,doute:`À confirmer`,manque:`Non visible`},as={o:`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>`,c:`<path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v15H7.5A1.5 1.5 0 0 1 6 18.5z"/><path d="M9.5 8h5.5M9.5 11.5h5.5"/>`,k:`<path d="M12 3.5l2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>`,d:`<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>`,v:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,f:`<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 15.5h5"/>`},os=(e,t)=>`<span class="kp s ${t}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${as[e]}</svg></span>`,Z=window.__avirsoPerso??null,ss=p.parcours??At(null,u,[...p.atouts,...p.attention],l.resume);window.__avirsoParcours=ss;var cs=Z?Z.guide??null:So,ls=cs&&Array.isArray(cs.chapitres)?Ka(cs.profil??{},cs.chapitres):[],us=ls.length>0&&Array.isArray(cs?.ouverture?.phrases),ds={hair:`cheveux`,cheeks:`peau`,nose:`peau`,forehead:`peau`,temples:`peau`,mouth:`peau`,chin:`peau`,jaw:`peau`,eyes:`regard`,brows:`regard`,ears:`lunettes`,neck:`couleurs`},fs=p.visagiste??(Z?null:Eo);function ps(t){let n=e=>e.autres.length?`Autres pistes : ${e.autres.map(e=>e.nom).join(`, `)}.`:``,r=(t,n)=>n.id===`aucune`?``:`<button class="pc-essayer" data-essayer="${t}" data-id="${e(n.id)}">${Z?`Essayer sur ma photo`:`Essayer sur votre photo`}</button>`,i=t=>`<ul class="vi-pastilles">${t.map(t=>`<li><i class="vi-pastille" style="background:${/^#[0-9A-Fa-f]{6}$/.test(t.hex)?t.hex:`#ccc`}"></i>${e(t.nom)}</li>`).join(``)}</ul>`,a=[];t.coupe&&a.push({picto:`coupe`,titre:`Coupe : ${t.coupe.nom}`,constat:t.coupe.pourquoi,consequence:n(t.coupe),action:``,html:r(`coupe`,t.coupe)}),t.couleur&&a.push({picto:`couleur`,titre:`Couleur : ${t.couleur.nom}`,constat:t.couleur.pourquoi,consequence:n(t.couleur),action:``,html:r(`couleur`,t.couleur)}),t.barbe&&a.push({picto:`barbe`,titre:`Barbe : ${t.barbe.nom}`,constat:t.barbe.pourquoi,consequence:n(t.barbe),action:``,html:r(`barbe`,t.barbe)}),t.lunettes&&a.push({picto:`lunettes`,titre:`Lunettes : monture ${t.lunettes.nom.toLowerCase()}`,constat:t.lunettes.pourquoi,consequence:n(t.lunettes),action:`Chez l’opticien, la monture ne dépasse pas la largeur du visage aux tempes et son bord haut ne monte pas au-dessus des sourcils.`}),t.vetements&&a.push({picto:`vetements`,titre:`Vêtements : vos couleurs`,constat:t.vetements.pourquoi,consequence:``,action:``,html:i(t.vetements.couleurs)+(t.vetements.eviter.length?`<p class="vi-st">Moins flatteuses</p>${i(t.vetements.eviter)}`:``)}),t.outils?.length&&a.push({picto:`outils`,titre:`Outils : ${t.outils.length} pour vos cheveux${t.outils.some(e=>/barbe|tondeuse/.test(e.id))?` et votre barbe`:``}`,constat:`Choisis selon la texture de vos cheveux et votre barbe.`,consequence:``,action:``,html:`<ul class="vi-outils-l">${t.outils.map(t=>`<li><b>${e(t.nom)}</b> ${e(t.pourquoi)}${hs(t.id)}</li>`).join(``)}</ul>${t.outils.some(e=>hs(e.id))?ms:``}`});let o=[t.coupe&&`Coupe : ${t.coupe.nom}`,t.couleur&&`Couleur : ${t.couleur.nom}`,t.barbe&&`Barbe : ${t.barbe.nom}`,t.lunettes&&`Monture ${t.lunettes.nom.toLowerCase()}`].filter(Boolean),s=`<h3 class="pc-fin-t">Ce qu’il vous faut</h3>
    ${o.length?`<ul class="pc-fin-actions">${o.map(t=>`<li><span>${e(t)}</span></li>`).join(``)}</ul>`:``}
    ${t.outils?.length?`<p class="pc-fin-st">Les outils</p><ul class="vi-outils">${t.outils.map(t=>`<li><b>${e(t.nom)}</b></li>`).join(``)}</ul>`:``}
    <p class="pc-bientot">Sélection partenaire bientôt disponible</p>`;return`<p class="vi-mention">${Z?`Recommandations rédigées par un modèle d’IA à partir de vos photos, choisies dans des listes sourcées : un avis, pas une promesse.`:`Exemple de recommandations d’un modèle d’IA, choisies dans des listes sourcées.`}</p>${wo({sujets:a,fin:s})}`}var ms=`<p class="pc-sans">Exemples du marché, cités sans partenariat ni prix : vérifiez la liste d’ingrédients avant d’acheter.</p>`;function hs(t){let n=qa[t]??[];return n.length?`<ul class="pc-exemples">${n.map(t=>`<li><span><b>${e(t.marque)}</b> ${e(t.produit)}${t.coreenne?` <em>· marque coréenne</em>`:``}</span><small>${e(t.critere)} · <a href="${e(t.url)}" target="_blank" rel="noopener">${e(t.source)}</a></small></li>`).join(``)}</ul>`:``}function gs(t){let n=jt(t);return`${t.length?`<p class="pc-fin-st">Les produits qu’il vous faut</p><ul class="pc-fin-produits">${t.map(t=>`<li><b>${e(f[t].type)}</b><span>${e(f[t].texture)}</span>${f[t].choisir?`<span class="pc-choisir"><i>Choisir</i> ${e(f[t].choisir)}</span>`:``}${hs(t)}</li>`).join(``)}</ul>${t.some(e=>hs(e))?ms:``}`:``}
    ${n.length?`<ul class="pc-offres">${n.map(t=>`<li><a href="${e(t.url)}" target="_blank" rel="sponsored noopener">${e(t.nom)}<span>${e(t.partenaire)} · ${e(t.prix)} (relevé ${e(t.releve)})</span></a><small>Lien partenaire : AVIRSO peut toucher une commission</small></li>`).join(``)}</ul>`:t.length?`<p class="pc-bientot">Sélection partenaire bientôt disponible</p>`:``}`}var _s=e=>[...new Set(e)].sort((e,t)=>Number(f[t].famille===`Soin`)-Number(f[e].famille===`Soin`));function vs(){let t=_s(ss.sujets.map(e=>e.produit).filter(e=>!!e));return`<h3 class="pc-fin-t">Ce qu’il vous faut</h3>
    <ul class="pc-fin-actions">${ss.sujets.filter(e=>e.action).map(t=>`<li><span class="ap-sym petit" data-sym="${t.picto}"></span><span>${e(t.action)}</span></li>`).join(``)}</ul>
    ${gs(t)||`<p class="pc-bientot">Sélection partenaire bientôt disponible</p>`}`}var ys=Z?.essai?Z.essai.synth:Z?`/ma-synthese.html`:`./synthese-exemple.html`,bs=Z&&us?{scene:Z.essai?`Ton visage en 3D (aperçu).`:`Ton visage en 3D (estimation).`,sur:Z.essai?`Ton visage · aperçu 3D`:`Ton visage · estimation 3D`,bilan:`Ton rendez-vous visagiste`,atouts:`À retenir`,attention:`À surveiller`,titre:`Ton visage, chapitre par chapitre.`,promesse:`Ce que je vois, ce que ça veut dire, ce que je te conseille.`,mention:Z.essai?.mention??`Estimation 3D : crâne, oreilles et nuque ne sont pas les tiens ; cheveux non reconstitués.`,releve:`Dans cette zone`,mesure:`Relevé sur tes photos`,pourquoi:`Pourquoi`,synth:`Voir ma synthèse`,synthZone:`dans ma synthèse`,storage:`avirso.moi.`}:Z?{scene:`Votre visage en 3D (estimation).`,sur:Z.essai?`Votre visage · aperçu 3D`:`Votre visage · estimation 3D`,bilan:Z.ia?`Votre analyse`:`Votre visage`,atouts:Z.ia?`À retenir`:`Vos proportions`,attention:`À surveiller`,titre:`Votre visage, zone par zone.`,promesse:Z.ia?`Votre analyse, puis les conseils choisis pour vous, zone par zone.`:`Vos proportions relevées et les conseils valables pour chaque zone.`,mention:Z.essai?.mention??`Estimation 3D : crâne, oreilles et nuque ne sont pas les vôtres ; cheveux non reconstitués.`,releve:`Dans cette zone`,mesure:`Relevé sur vos photos`,pourquoi:`Pourquoi`,synth:`Voir ma synthèse`,synthZone:`dans ma synthèse`,storage:`avirso.moi.`}:{scene:`Visage fictif en 3D.`,sur:`Exemple · visage fictif`,bilan:`Ton rendez-vous visagiste`,atouts:`Tes atouts`,attention:`À surveiller`,titre:`Découvre ce qui rend ton visage singulier.`,promesse:`Explore ses caractéristiques et les conseils qui peuvent en découler.`,mention:`Exemple sur un visage fictif · le tien : environ trois minutes`,releve:`Ce qu’on a relevé`,mesure:`Mesure sur le modèle`,pourquoi:`Pourquoi pour toi`,synth:`Voir la synthèse complète`,synthZone:`dans la synthèse de l’exemple`,storage:`avirso.`},xs=Object.keys(u);document.body.classList.add(`av-body`,`ac-body`);try{sessionStorage.setItem(`avirso.origine`,location.pathname+location.search)}catch{}var Ss=(()=>{if(rs||Z)return!1;try{return!sessionStorage.getItem(`avirso.intro`)}catch{return!0}})();X(`#app`).innerHTML=`
<main class="ac qv${Ss?` intro i-contour`:` i-fin`}${us?` gd-page`:``}">
  <div class="ac-fond" aria-hidden="true"><i class="f1"></i><i class="f2"></i><i class="f3"></i><i class="f4"></i><i class="f5"></i><i class="halo"></i><i class="sol"></i></div>
  <div class="ac-stage" id="stage" role="img" aria-label="${bs.scene} ${us?`Fais glisser ou utilise les boutons Gauche, Face, Droite pour le tourner ; touche une zone pour ouvrir son chapitre.`:`Faites glisser ou utilisez les boutons Gauche, Face, Droite pour le tourner ; touchez une zone, ou utilisez « Choisir une zone ».`}"></div>
  <div class="ap-projecteur" id="projecteur" aria-hidden="true"></div>
  <div class="ap-attente" id="attente" role="status" aria-live="polite"><span class="ap-modele-pt" aria-hidden="true"></span><span>Chargement du visage…</span></div>
  <div class="ac-reperes" id="reperes" aria-hidden="true"></div>
  <svg class="ac-trait" aria-hidden="true"><path id="trait-p" pathLength="1"/><circle id="trait-c" r="2.6" cx="-20" cy="-20"/></svg><span class="ac-point" id="point" hidden><i></i></span>
  <header class="ac-head">
    <div class="ac-marque"><span class="kl-boule" aria-hidden="true"></span><span><b>AVIRSO</b><small>Visagiste 3D</small></span></div>
    <h1 class="ac-titre">${bs.titre}</h1>
  </header>
  ${us?`<button class="ap-b-plan ap-plan-flottant" id="plan-ouvrir">Ma fiche</button>`:`<button class="ap-b-plan ap-plan-flottant" id="plan-ouvrir" aria-label="Ouvrir mon plan">Plan <span id="plan-n">0</span></button>`}
  <button class="ap-passer" id="passer">Passer l’introduction</button>
  ${us?fo(ls):``}
  <section class="ap-ens" id="ens" aria-labelledby="ens-t">
    <button class="ap-ens-tete" id="ens-plier" aria-expanded="true" aria-controls="ens-corps"><span><small>${bs.sur}</small><b id="ens-t">${bs.bilan}</b></span><i aria-hidden="true"></i></button>
    <div class="ap-ens-corps" id="ens-corps">
      ${us?bo({ouverture:cs.ouverture,chapitres:ls,demo:!Z,vignette:(e,t)=>!Z&&Go.has(`${e}-${t}`)?`./essais-demo/${e}-${t}_face.webp`:void 0}):`${fs?`<div class="vi-onglets" role="tablist" aria-label="Votre analyse"><button role="tab" data-ens-onglet="bilan" aria-selected="true">Bilan</button><button role="tab" data-ens-onglet="visagiste" aria-selected="false">Visagiste</button></div>`:``}
      <div data-ens-panneau="bilan" role="tabpanel">${wo({accroche:ss.accroche,sujets:ss.sujets,fin:vs()})}</div>
      ${fs?`<div data-ens-panneau="visagiste" role="tabpanel" hidden>${ps(fs)}</div>`:``}`}
      ${Z&&Z.limites.length?`<details class="ap-pourquoi ap-limites"><summary>Ce que ces chiffres ne disent pas</summary>${[...Z.avertissements,...Z.limites].map(t=>`<p>${e(t)}</p>`).join(``)}</details>`:``}
      ${us?``:`<a class="ap-synth" id="synth-ens" href="${ys}">${bs.synth}<span aria-hidden="true">→</span></a>`}
    </div></section>
  <div class="ac-invite-bloc" id="invite"><div class="ap-modele" id="modele" role="status" aria-live="polite"></div><p class="ac-invite"><i></i>${us?`Touche le visage pour ouvrir son chapitre`:`Touchez le visage pour explorer une zone`}</p>
    <div class="ap-commandes">${us?``:`<button class="ac-choisir" id="choisir" aria-expanded="false" aria-controls="liste-zones">Choisir une zone</button>`}
      <div class="ap-vues" role="group" aria-label="Tourner le visage"><button data-vue="-1" aria-label="Tourner le visage vers la gauche">Gauche</button><button data-vue="0" aria-label="Visage de face">Face</button><button data-vue="1" aria-label="Tourner le visage vers la droite">Droite</button></div></div>
    <div class="ap-coupes" id="coupes" role="group" aria-label="Essayer une coupe" hidden></div>
    <div class="ac-liste kl-lg" id="liste-zones" hidden>${xs.map(t=>`<button data-z="${t}"><span class="ap-sym petit" data-sym="${t}"></span>${e(u[t].titre)}</button>`).join(``)}</div></div>
  <section class="ac-carte" id="carte" hidden aria-live="polite" aria-labelledby="carte-t">
    <button class="ac-x petit" id="carte-x" aria-label="Fermer la carte">✕</button>
    <span class="ap-sym carte" id="carte-sym" data-sym="all"></span><p class="ac-carte-t" id="carte-t"></p><p class="ac-carte-a" id="carte-a"></p><p class="ac-carte-n" id="carte-n"></p>
    <button class="ac-ouvrir" id="carte-ouvrir">Explorer cette zone<i></i></button></section>
  <section class="ac-feuille" id="feuille" role="dialog" aria-modal="false" aria-labelledby="f-titre" hidden></section>
  <footer class="ac-bas" id="bas"><p class="ac-mention">${bs.mention}</p>
    ${Z?`<nav class="ap-moi" aria-label="Mon espace"><a class="ap-moi-b" href="${ys}">Ma synthèse</a>${Z.essai?`<a class="ap-moi-b" href="${Z.essai.photos}">Refaire mes photos</a>`:`<a class="ap-moi-b" href="/capture.html">Ma capture et mon compte</a>`}</nav>`:`<button class="av-cta ac-cta" id="cta"><span>Fais-le sur ton visage</span><svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`}</footer>
  <svg class="ap-guide-svg" aria-hidden="true"><path id="guide-tr"/></svg><span class="ap-guide-pt" id="guide-pt" hidden></span>
  <section class="ap-guide" id="guide" hidden aria-live="polite" aria-label="Geste guidé"></section>
  <div class="ac-voile" id="voile" hidden></div>
  <section class="ac-modale kl-lg" id="modale" role="dialog" aria-modal="true" aria-labelledby="m-titre" hidden></section>
</main>`;{let e=document.querySelector(`.ac-head`),t=document.querySelector(`.ac`),n=()=>{t.style.setProperty(`--bas-tete`,Math.round(e.getBoundingClientRect().bottom)+`px`),requestAnimationFrame(()=>{let e=document.querySelector(`#invite`),n=document.querySelector(`#ens`);if(!e||!n)return;let r=n.getBoundingClientRect().bottom,i=e.getBoundingClientRect().bottom+12;t.style.setProperty(`--ens-max`,Math.max(120,Math.min(innerHeight*.4,r-i))+`px`)})};n(),new ResizeObserver(n).observe(e),addEventListener(`resize`,n),document.fonts?.ready.then(n)}if(us){let e=document.querySelector(`.ac`),t=()=>{let t=document.querySelector(`.gd-onglets`),n=document.querySelector(`#ens`),r=document.querySelector(`#bas`);t&&e.style.setProperty(`--bas-onglets`,Math.round(t.getBoundingClientRect().bottom)+`px`),r&&e.style.setProperty(`--haut-bas`,Math.round(innerHeight-r.getBoundingClientRect().top)+`px`),n&&e.style.setProperty(`--sous-visage`,Math.round(innerHeight-n.getBoundingClientRect().top)+`px`)};t(),addEventListener(`resize`,t),document.fonts?.ready.then(t);let n=document.querySelector(`#bas`);n&&new ResizeObserver(t).observe(n)}var Cs=X(`#stage`),Q,ws=null;Cs.addEventListener(`pointerup`,e=>{ws=[e.clientX,e.clientY]},{capture:!0}),Cs.addEventListener(`pointerdown`,()=>document.querySelectorAll(`[data-vue]`).forEach(e=>e.setAttribute(`aria-pressed`,`false`)));function Ts(){if(!ws)return;let e=Q,t=Cs.querySelector(`canvas`).getBoundingClientRect(),n=new le;n.setFromCamera(new H((ws[0]-t.left)/t.width*2-1,-((ws[1]-t.top)/t.height)*2+1),e.camera);let r=[];e.root.traverse(e=>{e instanceof U&&r.push(e)});let i=n.intersectObjects(r,!1)[0];i&&(/oeil|high-poly/i.test(i.object.name)||/oeil/i.test(i.object.parent?.name??``))?bc(`eyes`):i&&/cheveux/i.test(i.object.name)?bc(`hair`):i&&/eyebrow/i.test(i.object.name)?bc(`brows`):i&&/eyelash/i.test(i.object.name)&&bc(`eyes`)}try{Q=new xa(Cs,{onRegion:e=>bc(e),onNotice:e=>{/carte anatomique/.test(e)&&Ts()}})}catch{Cs.innerHTML=`<p class="ap-repli">Le visage 3D ne peut pas s’afficher sur cet appareil. Vous pouvez explorer l’exemple avec « Choisir une zone ».</p>`,Q={select:()=>void 0,regionAnchor:()=>null,resetFrame:()=>void 0}}var Es=Promise.resolve(),Ds=!Z&&us&&new URLSearchParams(location.search).get(`vue`)!==`3d`,Os=Ds?(()=>{let e=ns,t=t=>e[t].points.map(([e,t])=>({x:e,y:t}));return ts(Cs,[{src:`./essais-demo/avant_face.webp`,nom:`De face`,points:t(`face`)},{src:`./essais-demo/avant_vue0.webp`,nom:`De trois-quarts`,points:t(`vue0`)}],{reduit:rs,mention:`Images générées par un modèle · visage fictif`,surZone:e=>{(e in u||e===`hair`)&&Al(e)}})})():null;if(Os){let e=document.querySelector(`[data-vue="-1"]`),t=document.querySelector(`[data-vue="1"]`);e&&(e.hidden=!0),t&&(t.textContent=`Trois-quarts`,t.setAttribute(`aria-label`,`Visage de trois-quarts`))}var ks=!1,As=null,js=new URLSearchParams(location.search).get(`visage`),Ms=new URLSearchParams(location.search).get(`tete`)===`mh`,Ns=js!==`demo`,Ps=js===`atlas`?{glb:`/ATLAS_VISAGE_FINAL.glb`,zones:`/apercu-regions.json`,reperes:``}:{glb:`./AVIRSO_MH_FICTIF.glb`,zones:`./AVIRSO_MH_FICTIF.regions.json`,reperes:`./AVIRSO_MH_FICTIF.visage.json`};function Fs(e){let t=document.querySelector(`#modele`);t&&(t.dataset.etat=e,t.innerHTML=e===`chargement`?`<span class="ap-modele-pt" aria-hidden="true"></span>Chargement du modèle détaillé…`:e===`pret`?`<button class="ap-modele-b" id="modele-afficher">Afficher le modèle détaillé</button>`:e===`echec`?(us?`Modèle détaillé indisponible. Tu peux continuer avec le modèle simplifié.`:`Modèle détaillé indisponible. Vous pouvez continuer avec le modèle simplifié.`)+` <button class="ap-modele-b" id="modele-reessayer">Réessayer</button>`:``,t.querySelector(`#modele-afficher`)?.addEventListener(`click`,()=>void Us()),t.querySelector(`#modele-reessayer`)?.addEventListener(`click`,()=>void Ks()),dispatchEvent(new Event(`resize`)))}async function Is(){if(Z?.essai&&Ms&&!Z.essai.tournee){let[e,t]=await Promise.all([fetch(Ps.glb),fetch(Ps.zones)]);if(!e.ok||!t.ok)throw Error(`modèle indisponible`);return[new File([await e.blob()],`AVIRSO_MH_FICTIF.glb`,{type:`model/gltf-binary`}),new File([await t.blob()],`AVIRSO_MH_FICTIF.regions.json`,{type:`application/json`})]}if(Z?.essai)return[new File([],`photos`),new File([],`zones`)];if(Z&&!Z.essai){let e=await fetch(`/avirso_zones_flame.json`);if(!e.ok)throw Error(`carte des zones indisponible`);return[new File([Z.glb],`mon-visage.glb`,{type:`model/gltf-binary`}),new File([await e.blob()],`zones.json`,{type:`application/json`})]}let[e,t]=await Promise.all([fetch(Ps.glb),fetch(Ps.zones)]);if(!e.ok||!t.ok)throw Error(`modèle détaillé indisponible`);return[new File([await e.blob()],`AVIRSO_MH_FICTIF.glb`,{type:`model/gltf-binary`}),new File([await t.blob()],Ps.zones.slice(1),{type:`application/json`})]}var Ls=0;function Rs(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#05070a`,t.fillRect(0,0,512,256);let n=(e,n,r,i,a)=>{let o=t.createLinearGradient(e,n,e,n+i);o.addColorStop(0,`rgba(255,255,255,${a})`),o.addColorStop(1,`rgba(215,228,245,${a*.7})`),t.fillStyle=o,t.filter=`blur(3px)`,t.fillRect(e,n,r,i)};n(296,52,46,62,1),n(196,70,22,34,.45);let r=new lt(e);return r.mapping=303,r.colorSpace=Ve,r}function zs(){cancelAnimationFrame(Ls);let e=Q,t=[],n=[],r=null;if(e.custom?.traverse(e=>{if(/^MH_Oeil_[GD]$/.test(e.name)&&t.push(e),e instanceof U&&e.morphTargetDictionary&&`clignement`in e.morphTargetDictionary&&n.push([e,e.morphTargetDictionary.clignement]),e instanceof U)for(let t of[].concat(e.material))t.name===`MH_Cornee`&&(r??=Rs(),t.color.set(`#000`),t.roughness=.05,t.metalness=0,t.envMap=r,t.envMapIntensity=1.5,t.transparent=!0,t.blending=2,t.depthWrite=!1,t.needsUpdate=!0,e.renderOrder=2),t.name===`MH_Oeil`&&(t.roughness=.38,t.needsUpdate=!0)}),!t.length||rs)return;let i=performance.now(),a=()=>{i=performance.now()};for(let e of[`pointerdown`,`keydown`,`wheel`])addEventListener(e,a,{passive:!0});let o=new L,s=new L,c=0,l=0,u=0,d=0,f=performance.now()+900,p=performance.now()+1800,m=!1,h=()=>{if(!t[0].parent)return;let r=performance.now();r>f&&(u=(Math.random()-.5)*.07,d=(Math.random()-.5)*.04,f=r+700+Math.random()*2600);let a=r-i>1e4;a&&r<p&&p-r<400&&(p=r+400),a&&(u=d=0,f=r+1e3);let g=r-p,_=g<0?0:g<70?g/70:g<200?1-(g-70)/130:0;$===`eyes`&&(_=0),g>=200&&(p=m?r+120:r+2400+Math.random()*3800,m=!m&&Math.random()<.18),_=_*_*(3-2*_);for(let[e,t]of n)e.morphTargetInfluences&&(e.morphTargetInfluences[t]=_);e.camera.getWorldPosition(o);for(let e of t){s.copy(o),e.parent.worldToLocal(s).sub(e.position);let t=z.clamp(Math.atan2(s.x,s.z)*.55,-.22,.22)+u,n=z.clamp(-Math.atan2(s.y,Math.hypot(s.x,s.z))*.55,-.12,.12)+d;c+=(t-c)*.22,l+=(n-l)*.22,e.rotation.set(l,c,0,`YXZ`)}Ls=requestAnimationFrame(h)};Ls=requestAnimationFrame(h)}var Bs=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],Vs=[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398];function Hs(){let e=Q,t=e.meshes[0];if(!t?.geometry.index)return;let n=t.geometry,r=n.getAttribute(`position`),i=Array.from(n.index.array),a=i.length/3;if(r.count>=478)for(let[e,t]of[[Bs,468],[Vs,473]])for(let n=0;n<e.length;n++)i.push(t,e[n],e[(n+1)%e.length]);if(n.setIndex(i),n.computeVertexNormals(),r.count>=468){e.map.set(t,Dt(r,i,a));return}let o=new we().setFromBufferAttribute(r),s=(o.min.x+o.max.x)/2,c=(o.min.y+o.max.y)/2,l=(o.max.y-o.min.y)/2||1,u=new Map;for(let e=0;e<i.length/3;e++){let t=0,n=0;for(let a=0;a<3;a++)t+=r.getX(i[e*3+a]),n+=r.getY(i[e*3+a]);let o=e>=a?`eyes`:va((t/3-s)/l*.9,(n/3-c)/l,1);o===`scalp`&&(o=`forehead`),o!==`all`&&(u.get(o)??u.set(o,[]).get(o)).push(e)}e.map.set(t,u)}async function Us(){if(As){X(`#guide`).hidden||xl();{let e=$;$=null,Rc.hidden||Bc(!1),$=e}$&&kc(),ks&&Fs(`chargement`);try{if(Z?.essai?.tournee&&Z.essai.reperer){let{installerTournee:e}=await Et(async()=>{let{installerTournee:e}=await import(`./tournee3d-BFLvomYU.js`);return{installerTournee:e}},__vite__mapDeps([4,3,5,6]),import.meta.url);window.__avirsoTournee=await e(Q,Z.essai.tournee,Z.essai.reperer,Z.essai.categoriser??null),Hs(),window.__avirsoTournee.zones().then(()=>pc())}else if(Z?.essai&&Ms){await Q.loadGLB(As[0],As[1]);let e=await(await fetch(Ps.reperes)).json(),t=Q.custom,{personnaliserMH:n}=await Et(async()=>{let{personnaliserMH:e}=await import(`./teteMH-DHZfJhwV.js`);return{personnaliserMH:e}},__vite__mapDeps([7,8,3]),import.meta.url),r=await n(Q,t,Z.essai.tete.vues,e,Z.essai.categoriser??null);window.__avirsoTete=r,Z.essai.styles||zl(t,r.coiffure)}else if(Z?.essai){let{installerRelief:e}=await Et(async()=>{let{installerRelief:e}=await import(`./relief-CGdRbcdy.js`);return{installerRelief:e}},__vite__mapDeps([9,5,3]),import.meta.url);window.__avirsoRelief=await e(Q,Z.essai.tete.vues,Z.essai.decouper),Hs()}else await Q.loadGLB(As[0],As[1])}catch{document.documentElement.dataset.visage=`demo`,Gs(!1),Fs(`echec`);return}if(Z?.essai?.styles?.photos.length){let{brancherEssaiStyles:e}=await Et(async()=>{let{brancherEssaiStyles:e}=await import(`./essaiStyles-CXtyDXoS.js`);return{brancherEssaiStyles:e}},__vite__mapDeps([10,11,12,13]),import.meta.url);e(Z.essai.styles.photos,Z.essai.styles.accord)}Q.custom?.traverse(e=>{if(e instanceof U)for(let t of[].concat(e.material))t.alphaTest>0&&(t.alphaToCoverage=!0,t.alphaTest=.25,t.needsUpdate=!0)}),zs(),qs(),document.documentElement.dataset.visage=`atlas`,mc(!0),Fs(``),Gs(!1)}}var Ws=0;function Gs(e){let t=document.querySelector(`.ac`),n=document.querySelector(`#attente`);clearTimeout(Ws),t.classList.toggle(`attente`,e),document.querySelector(`#choisir`)?.toggleAttribute(`disabled`,e),n.innerHTML=`<span class="ap-modele-pt" aria-hidden="true"></span><span>Chargement du visage…</span>`,e&&(Ws=window.setTimeout(()=>{n.innerHTML=`<span>Le chargement est plus long que prévu.</span><button class="ap-modele-b" id="attente-simplifie">Continuer avec le modèle simplifié</button>`,n.querySelector(`#attente-simplifie`).addEventListener(`click`,()=>{ks=!0,Gs(!1),Fs(`chargement`)})},12e3))}function Ks(){return document.documentElement.dataset.visage=`chargement`,ks?Fs(`chargement`):(Fs(``),Gs(!0)),Es=Is().then(async e=>{As=e,ks?(document.documentElement.dataset.visage=`pret`,Fs(`pret`)):await Us()}).catch(()=>{document.documentElement.dataset.visage=`demo`,Gs(!1),Fs(`echec`)}),Es}!Ds&&Ns&&typeof Q.loadGLB==`function`&&queueMicrotask(()=>void Ks());function qs(){let e=Q,t=e.custom??e.personal;if(!t)return;t.updateMatrixWorld(!0);let n=new we,r=new L;for(let[t,i]of e.map){let e=t.geometry.getAttribute(`position`),a=t.geometry.index;for(let o of[`forehead`,`chin`,`cheeks`,`jaw`,`nose`])for(let s of i.get(o)??[])for(let i=0;i<3;i++){let o=a?a.getX(s*3+i):s*3+i;r.fromBufferAttribute(e,o),t.localToWorld(r),n.expandByPoint(r)}}if(n.isEmpty())return;let i=n.getSize(new L).y,a=n.getCenter(new L),o=innerWidth>=700,s=(o?1.25:us?2.05:1.6)*(Z?.essai?.tournee?.66:Z?.essai?.68:1)/Math.max(i,.001);t.scale.multiplyScalar(s),t.position.sub(a).multiplyScalar(s).add(new L(0,o?.12:us?.04:Z?.essai?.tournee?.16:.32,0)),t.updateMatrixWorld(!0),e.resetFrame()}var $=null,Js=``,Ys=`explorer`,Xs=0,Zs=null,Qs=new Set,$s=[`cheeks`,`eyes`,`brows`,`temples`,`ears`,`jaw`],ec=null,tc=null,nc=0,rc=null;function ic(){cancelAnimationFrame(nc),tc&&=(tc.traverse(e=>{(e instanceof U||e instanceof He||e instanceof W)&&(e.geometry.dispose(),e.material.dispose())}),tc.removeFromParent(),null),rc&&(rc.value=-1)}function ac(){let e=null;return Q.custom?.traverse(t=>{!e&&t instanceof U&&/cheveux/i.test(t.name)&&(e=t)}),e}function oc(){let e=ac();if(!e)return null;let t=e.material;if(!t.userData.avirsoT){let e={value:-1};t.userData.avirsoT=e,t.onBeforeCompile=t=>{t.uniforms.uLum=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vUvL;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vUvL = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uLum; varying vec2 vUvL;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (uLum >= 0.0) { float b = exp(-pow(((1.0 - vUvL.y) - fract(uLum)) * 16.0, 2.0)); totalEmissiveRadiance += vec3(0.62, 0.66, 0.72) * b * 0.22; }`)},t.needsUpdate=!0}return t.userData.avirsoT}function sc(e){let t=ac();if(!t)return;let n=t.material,r=e?.22:1;n.opacity!==r&&(n.transparent=e,n.opacity=r,n.depthWrite=!e,n.needsUpdate=!0)}var cc=[`hair`,`beard`,`neck`],lc=()=>window.__avirsoTournee??null,uc=new WeakMap,dc=null;function fc(){if(lc())return dc;let e=Q,t=e.meshes?.[0];if(!Z?.essai||!t?.geometry.index)return null;let n=t.geometry.getAttribute(`position`).count;if(n<468||n>600)return null;let r=uc.get(t);return r||(r=ja([{mesh:t,carte:e.map.get(t)??new Map,limite:468}]),t.add(r.groupe),uc.set(t,r)),r}async function pc(){let e=lc(),t=Q,n=t.meshes[0];if(!e?.panneau||!n?.geometry.index||dc)return;let r=await e.lisiere().catch(()=>null),i=e.pointsCourants();if(!i)return;let a=Ba(n.geometry.index.array,t.map.get(n)??new Map,e.cote,r);a.installer(i),e.panneau.add(a.groupe),e.suivreImages(()=>{let t=e.pointsCourants();t&&a.maj(t)}),e.brancherZones((e,t)=>a.zoneAu(e,t)),dc=a,$&&(a.allumer($),a.montrer(1,rs))}function mc(e=!1){let t=Q.overlay;ec&&=(ec.geometry.dispose(),ec.material.dispose(),ec.removeFromParent(),null),ic();let n=Q,r=!1,i=fc();i?.allumer($),i?.montrer(+!!$,rs);let a=lc();if(a?.surligner($&&cc.includes($)?$:null),a&&$&&cc.includes($))r=!0;else if(i&&$)r=!0;else if($===`hair`)rc=oc(),r=!!rc;else if($)for(let[e,t]of n.map??[]){let n=t.get($);if(n?.length){tc=Lo(e,n,$===`brows`?.0026:45e-5),e.add(tc),r=!0;break}}if(t&&(t.visible=!r),sc($===`scalp`),t?.traverse(e=>{if(e instanceof W){let t=e.material;t.color.set(`#FFFFFF`),t.transparent=!0,t.opacity=.55,t.depthWrite=!1}}),!r)return;let o=performance.now(),s=1.4,c=()=>{let t=Math.min((performance.now()-o)/1e3,s),n=rs||t>=s;if(tc){let r=tc.userData.uniforms;r.uT.value=n?s:t,r.uApparition.value=rs||e?1.2:Math.min(1.2,t/.9),r.uBalayage.value=n?2:-.12+t/s*1.24}rc&&(rc.value=n?1.35:1.35*t/s),n||(nc=requestAnimationFrame(c))};nc=requestAnimationFrame(c)}var hc=document.querySelector(`.ac`),gc=!1;function _c(){if(!gc){gc=!0,hc.classList.remove(`intro`,`i-contour`,`i-lumiere`,`i-maillage`),hc.classList.add(`i-fin`),$||Q.select(null,!1),X(`#passer`).hidden=!0;try{sessionStorage.setItem(`avirso.intro`,`1`)}catch{}vc()}}async function vc(){let e=Array.from(document.querySelectorAll(`#ens .ap-t`));e.forEach(e=>e.closest(`.ap-l`)?.classList.add(`attend`));for(let[t,n]of e.entries())n.closest(`.ap-l`)?.classList.remove(`attend`),await Ic(n,`ens-`+t)}function yc(){Ss?(setTimeout(()=>{gc||hc.classList.add(`i-lumiere`)},500),setTimeout(_c,1700)):_c()}X(`#passer`).addEventListener(`click`,_c),queueMicrotask(()=>{Promise.race([Es,new Promise(e=>setTimeout(e,12e3))]).then(yc)});function bc(e){if(ks=!0,us){Al(e);return}if(matchMedia(`(max-width: 899px)`).matches&&(X(`#ens-plier`).setAttribute(`aria-expanded`,`false`),X(`#ens`).classList.add(`pliee`)),!u[e]){Q.select($,!1),$&&mc();return}$=e,Js=u[e].obs[0].id,vl=0,_c(),Q.select(e,!1),mc(),e===`hair`?Mc(null):Mc(e,cc.includes(e)?.85:.5),hc.classList.add(`zone-active`),Ys!==`explorer`&&Sl(`explorer`,!1),Bc(!1);let t=u[e],n=t.obs.length;X(`#carte-sym`).dataset.sym=e,X(`#carte-t`).textContent=t.titre,X(`#carte-a`).dataset.texte=t.accroche,Ic(X(`#carte-a`),`carte-`+e),X(`#carte-n`).textContent=(Z?`${n} point${n>1?`s`:``} à explorer`:`${n} observation${n>1?`s`:``} dans cet exemple`)+(Cc(e,0)?``:` · zone non tracée sur ce modèle 3D`);{let e=document.querySelector(`.ac-trait`);e.classList.remove(`trace`),e.getBoundingClientRect(),e.classList.add(`trace`)}X(`#carte`).hidden=!1,X(`#invite`).classList.add(`discret`),X(`#liste-zones`).hidden=!0,document.querySelector(`#choisir`)?.setAttribute(`aria-expanded`,`false`),Dc()}var xc=new L;function Sc(e){let t=Q;return e.project(t.camera),{x:(e.x+1)/2*Cs.clientWidth,y:(1-e.y)/2*Cs.clientHeight}}function Cc(e,t=0){let n=lc();if(n&&cc.includes(e))return n.ancre(e);if(n&&dc){let t=dc.centre(e),r=n.panneau;if(t)return r.updateWorldMatrix(!0,!1),{...Sc(r.localToWorld(t)),front:!0}}if(e!==`hair`)return Q.regionAnchor(e,t);let r=ac();if(!r)return Q.regionAnchor(e,t);r.updateWorldMatrix(!0,!1);let i=new we().setFromObject(r);return{...Sc(new L(i.min.x+(i.max.x-i.min.x)*.72,i.max.y-(i.max.y-i.min.y)*.18,i.max.z-(i.max.z-i.min.z)*.25)),front:!0}}var wc=null,Tc=null;function Ec(){let e=Q,t=e.map?.keys().next().value??null;if(t!==Tc&&(wc=null,Tc=t),!wc){let t=[];for(let[n,r]of e.map??[]){let e=n.geometry.getAttribute(`position`),i=n.geometry.getIndex(),a=[];for(let[t,n]of r){if(t===`neck`)continue;let r=Math.max(1,Math.floor(n.length/60));for(let t=0;t<n.length;t+=r)a.push(new L().fromBufferAttribute(e,i?i.getX(n[t]*3):n[t]*3))}a.length&&t.push({mesh:n,p:a})}let n=ac();if(n){let e=n.geometry.getAttribute(`position`),r=[],i=Math.max(1,Math.floor(e.count/400));for(let t=0;t<e.count;t+=i)r.push(new L().fromBufferAttribute(e,t));t.push({mesh:n,p:r})}if(!t.length)return null;wc=t}let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let{mesh:e,p:t}of wc){e.updateWorldMatrix(!0,!1);for(let o of t){let t=Sc(xc.copy(o).applyMatrix4(e.matrixWorld));t.x<n&&(n=t.x),t.x>r&&(r=t.x),t.y<i&&(i=t.y),t.y>a&&(a=t.y)}}let o=Cs.getBoundingClientRect();return{g:n+o.left,d:r+o.left,h:i+o.top,b:a+o.top}}function Dc(){cancelAnimationFrame(Xs);let e=X(`#carte`),t=X(`#point`),n=X(`#trait-p`),r=()=>{let i=$&&!e.hidden?Cc($,$s.includes($)?-1:0):null;if(!i)t.hidden=!0,n.setAttribute(`d`,``);else{let r=Cs.getBoundingClientRect(),a=r.left+i.x,o=r.top+i.y,s=i.x<r.width/2,c=e.getBoundingClientRect(),l=c.width||220,u=c.height||130,d=innerWidth<700,f=Ec(),p,m;if(d){p=Math.max(12,Math.min(innerWidth-l-12,(f?(f.g+f.d)/2:a)-l/2));let e=Math.max(o+64,f?Math.min(f.b+14,o+220):o+64),t=o-64-u;m=o<innerHeight*.5?e+u<=innerHeight-96?e:innerHeight-u-96:t>=64?t:64}else{let e=f?f.g-28-l:a-60-l,t=f?f.d+28:a+60,n=e>=12,r=t+l<=innerWidth-12;p=(s?n||!r:!r&&n)?e:t,p=Math.max(12,Math.min(innerWidth-l-12,p)),m=Math.max(110,Math.min(innerHeight-u-120,o-u/2))}e.style.left=p+`px`,e.style.top=m+`px`;let h=d?Math.max(p+24,Math.min(p+l-24,a)):p>a?p:p+l,g=d?m>o?m:m+u:m+u/2;t.hidden=!1,t.style.cssText=`left:${a}px;top:${o}px;opacity:${i.front?1:.35}`;let _=document.getElementById(`projecteur`);_&&(_.style.setProperty(`--x`,a+`px`),_.style.setProperty(`--y`,o+`px`),_.style.setProperty(`--r`,($&&cc.includes($)?30:$===`cheeks`||$===`forehead`?19:14)+`vmin`),_.classList.add(`on`));let v=h>=a?1:-1,y=d?{x:a+v*Math.min(26,Math.abs(h-a)),y:o+(g>o?26:-26)}:{x:a+v*26,y:o+(g<o?-Math.min(26,o-g):Math.min(26,g-o))},b=d?h:y.x,x=d?y.y:g;n.setAttribute(`d`,`M${a} ${o} L${y.x} ${y.y} L${b} ${x} L${h} ${g}`);let S=document.getElementById(`trait-c`);S.setAttribute(`cx`,String(y.x)),S.setAttribute(`cy`,String(y.y))}Xs=requestAnimationFrame(r)};Xs=requestAnimationFrame(r)}function Oc(){document.getElementById(`projecteur`)?.classList.remove(`on`),X(`#carte`).hidden=!0,cancelAnimationFrame(Xs),X(`#point`).hidden=!0,X(`#trait-p`).setAttribute(`d`,``),document.getElementById(`trait-c`).setAttribute(`cx`,`-20`)}function kc(){Mc(null),ic(),sc(!1),lc()?.surligner(null),fc()?.montrer(0,rs),$=null,hc.classList.remove(`zone-active`),Q.select(null,!1),Oc(),X(`#invite`).classList.remove(`discret`)}X(`#carte-x`).addEventListener(`click`,kc),X(`#carte-ouvrir`).addEventListener(`click`,()=>{Zs=X(`#carte-ouvrir`),Jc()}),document.querySelector(`#choisir`)?.addEventListener(`click`,()=>{ks=!0;let e=X(`#liste-zones`);e.hidden=!e.hidden,!e.hidden&&matchMedia(`(max-width: 899px)`).matches&&(X(`#ens-plier`).setAttribute(`aria-expanded`,`false`),X(`#ens`).classList.add(`pliee`)),document.querySelector(`#choisir`)?.setAttribute(`aria-expanded`,String(!e.hidden)),e.hidden||X(`button`,e).focus()});var Ac=null,jc=0;function Mc(e,t=.5){let n=Q;if(!n.camera||!n.controls)return;let r=n.camera,i=n.controls,a,o;if(cancelAnimationFrame(jc),e){let n=Cc(e);if(!n)return;Ac??={pos:r.position.clone(),cib:i.target.clone(),min:i.minDistance};let s=i.target.clone().project(r).z;o=new L(n.x/Cs.clientWidth*2-1,1-n.y/Cs.clientHeight*2,s).unproject(r);let c=r.position.clone().sub(i.target).normalize(),l=Ac.pos.distanceTo(Ac.cib)*t;a=o.clone().add(c.multiplyScalar(l)),i.minDistance=Math.min(i.minDistance,l*.9)}else{if(!Ac)return;a=Ac.pos.clone(),o=Ac.cib.clone()}let s=r.position.clone(),c=i.target.clone(),l=performance.now(),u=!e,d=()=>{let e=rs?1:Math.min(1,(performance.now()-l)/700),t=e*e*(3-2*e);r.position.lerpVectors(s,a,t),i.target.lerpVectors(c,o,t),i.update(),e<1?jc=requestAnimationFrame(d):u&&Ac&&(i.minDistance=Ac.min,Ac=null)};d()}var Nc=0;function Pc(e){let t=Q;if(!t.camera||!t.controls)return;ks=!0;let n=t.camera,r=t.controls.target,i=n.position.clone().sub(r),a=Math.hypot(i.x,i.z),o=Math.atan2(i.x,i.z),s=e*z.degToRad(50),c=performance.now();cancelAnimationFrame(Nc);let l=()=>{let e=rs?1:Math.min(1,(performance.now()-c)/450),i=e*e*(3-2*e),u=o+(s-o)*i;n.position.set(r.x+Math.sin(u)*a,n.position.y,r.z+Math.cos(u)*a),t.controls.update(),e<1&&(Nc=requestAnimationFrame(l))};l(),document.querySelectorAll(`[data-vue]`).forEach(t=>t.setAttribute(`aria-pressed`,String(+t.dataset.vue===e)))}document.querySelectorAll(`[data-vue]`).forEach(e=>e.addEventListener(`click`,()=>{Os?(wl?.fermer(),Os.montrerVue(+e.dataset.vue==0?0:1),document.querySelectorAll(`[data-vue]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)))):Pc(+e.dataset.vue)})),document.querySelector(`[data-vue="0"]`)?.setAttribute(`aria-pressed`,`true`),document.querySelectorAll(`[data-z]`).forEach(e=>e.addEventListener(`click`,()=>{bc(e.dataset.z),X(`#carte-ouvrir`).focus()}));var Fc=0;async function Ic(t,n){let r=t.dataset.texte??t.textContent??``;t.dataset.texte=r,t.innerHTML=`<span class="av-sr">${e(r)}</span><span class="ac-ecrit" aria-hidden="true"></span>`;let i=X(`.ac-ecrit`,t);if(rs||Qs.has(n)){i.textContent=r;return}Qs.add(n);let a=Fc;t.classList.add(`ecrit`);for(let e=0;e<r.length;e++){if(a!==Fc||!i.isConnected){i.textContent=r,t.classList.remove(`ecrit`);return}i.textContent=r.slice(0,e+1);let n=r[e];await new Promise(e=>setTimeout(e,n===`.`||n===`:`?220:n===`,`?120:n===` `?22+Math.random()*18:14+Math.random()*16))}t.classList.remove(`ecrit`)}var Lc=()=>{Fc++,document.querySelectorAll(`.ac-ecrit`).forEach(e=>{let t=e.parentElement;e.textContent=t.dataset.texte??``,t.classList.remove(`ecrit`)})};document.addEventListener(`pointerdown`,e=>{e.target?.closest?.(`.ecrit`)&&Lc()});var Rc=X(`#feuille`);function zc(e,t=!0){Rc.innerHTML=e,Rc.hidden=!1,document.querySelector(`.ac`).classList.add(`ouverte`),requestAnimationFrame(()=>Rc.classList.add(`vue`)),X(`#f-fermer`,Rc)?.addEventListener(`click`,()=>Bc(!0)),t&&X(`#f-titre`,Rc)?.focus()}function Bc(e){Rc.hidden||(Kc(0),Rc.classList.remove(`vue`),Rc.hidden=!0,document.querySelector(`.ac`).classList.remove(`ouverte`),Fc++,Ys!==`explorer`&&Sl(`explorer`,!1),$&&bc($),e&&(Zs&&document.body.contains(Zs)&&!Zs.closest(`[hidden]`)?Zs:document.querySelector(`#choisir`)??X(`#stage`)).focus())}var Vc=(t,n)=>`<div class="ac-poignee"></div><div class="ac-tete">${$?`<span class="ap-sym tete" data-sym="${$}"></span>`:``}<div><p class="ac-ex">${t}</p><h2 id="f-titre" tabindex="-1">${e(n)}</h2></div>
  <div class="ac-tete-b"><button class="ac-x" id="f-fermer" aria-label="Fermer le panneau">✕</button></div></div>`,Hc=0,Uc=0,Wc=document.createElement(`i`),Gc=document.createElement(`i`);Wc.hidden=Gc.hidden=!0;function Kc(e){Hc=e,Wc.hidden=e<1,Gc.hidden=e<2}function qc(){Hc>0&&(Kc(Hc-1),gl(),X(`#f-titre`,Rc)?.focus())}function Jc(){if(!$)return;Oc(),matchMedia(`(max-width: 899px)`).matches&&Mc($,.3);let t=u[$];zc(`${Vc(bs.sur,t.titre)}<div class="ac-defile"><div class="ac-corps" id="f-corps" aria-live="polite"></div>
    <a class="ap-synth" id="synth-zone" href="${ys}#zone-${$}">Retrouver ${e(t.titre.toLowerCase())} ${bs.synthZone}<span aria-hidden="true">→</span></a></div>`),Kc(0),Uc=0,gl()}var Yc=e=>`<span class="av-pill ${e.sens===`obs`?`obs`:e.sens===`doute`?`doute`:`warn`}">${is[e.sens]}</span>`,Xc=e=>e.sens===`obs`?e.conseils??[]:[],Zc=()=>Z?localStorage:sessionStorage,Qc=e=>e.replace(/^avirso\./,bs.storage),$c=(e,t)=>{try{let n=Zc().getItem(Qc(e));return n?JSON.parse(n):t}catch{return t}},el=(e,t)=>{try{Zc().setItem(Qc(e),JSON.stringify(t))}catch{}},tl=$c(`avirso.reponses`,{}),nl=$c(`avirso.plan`,[]),rl=e=>{for(let[t,n]of Object.entries(u))for(let r of n.obs){let n=(r.conseils??[]).indexOf(e);if(n>=0)return`${t}|${r.id}|${n}`}return``},il=e=>nl.includes(rl(e));function al(e){let t=rl(e);nl=nl.includes(t)?nl.filter(e=>e!==t):[...nl,t],el(`avirso.plan`,nl),ol()}function ol(){let e=document.getElementById(`plan-n`);e&&(e.textContent=String(nl.length))}var sl=e=>{let[t,n,r]=e.split(`|`),i=u[t]?.obs.find(e=>e.id===n);return i?.conseils?.[+r]?{z:t,o:i,k:i.conseils[+r]}:null};function cl(e){let n=t(e);if(n.includes(`ceramides`)&&tl.peau)return`Vous m’avez dit : « `+(r[1].choix.find(e=>e[0]===tl.peau)?.[1]??``)+` ». `+i[tl.peau];let a=n.filter(e=>tl.deja?.includes(e));return a.length?`Vous utilisez déjà ${a.map(e=>f[e].type.toLowerCase()).join(`, `)} : je ne vous en fais pas racheter, gardez le vôtre.`:e.geste&&tl.temps===`court`?`Vous avez 5 minutes par jour : faites ce geste deux fois par semaine, le soir, plutôt que chaque jour.`:n.length&&tl.budget===`serre`&&!n.some(e=>d.includes(e))?`Avec un budget serré, ce produit passe après l’essentiel (nettoyant, crème, protection solaire, baume) : à ajouter plus tard.`:n.includes(`spf50`)?`Si vous ne deviez garder qu’un produit, ce serait celui-ci : c’est le geste dont l’effet anti-âge est le mieux prouvé.`:``}function ll(t,n=0){let i=r[n],a=`multiple`in i&&i.multiple,o=tl[i.id];Pl(`<div class="ac-tete"><div><p class="ac-ex">Personnaliser · question ${n+1} sur ${r.length}</p><h2 id="m-titre" tabindex="-1">${e(i.titre)}</h2></div><button class="ac-x" id="m-fermer" aria-label="Fermer">✕</button></div>
    <div class="ac-defile"><div class="ap-choix" role="${a?`group`:`radiogroup`}">${i.choix.map(([t,n])=>`<button data-v="${t}" aria-pressed="${a?Array.isArray(o)&&o.includes(t):o===t}">${e(n)}</button>`).join(``)}</div>
    <div class="ap-q-nav">${n?`<button class="ac-lien" id="q-prec">← Précédente</button>`:`<span></span>`}<button class="ap-b-q" id="q-suiv">${n===r.length-1?`Voir mon plan`:`Suivante →`}</button></div></div>`,t),jl.querySelectorAll(`[data-v]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.v;if(a){let n=new Set(tl.deja??[]);n.has(t)?n.delete(t):n.add(t),tl.deja=[...n],e.setAttribute(`aria-pressed`,String(n.has(t)))}else tl[i.id]=t,jl.querySelectorAll(`[data-v]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)));el(`avirso.reponses`,tl)})),X(`#q-prec`,jl)?.addEventListener(`click`,()=>ll(t,n-1)),X(`#q-suiv`,jl).addEventListener(`click`,()=>{n<r.length-1?ll(t,n+1):(Fl(),ul(t))})}function ul(n){let i=nl.map(sl).filter(Boolean),a=tl.objectif,o=i.length?[]:[[`cheeks`,`peau`,`spf50`],[`hair`,`tension`,``],[`eyes`,`contour`,``]].flatMap(([e,t,n])=>{let r=u[e]?.obs.find(e=>e.id===t),i=r&&(r.conseils??[]).find(e=>!n||e.produit===n);return r&&i?[{z:e,o:r,k:i}]:[]}),l=i.length?i:o,p=tl.temps===`court`,m=tl.budget===`serre`,g=new Set(tl.deja??[]),_=s.filter(e=>!(p&&e.geste&&e.quand!==`Chaque semaine`)),v=[...new Set([..._.flatMap(e=>e.produit?[e.produit]:[]),...l.flatMap(e=>t(e.k))])].filter(e=>!g.has(e)&&(!m||d.includes(e)||l.some(n=>t(n.k).includes(e)))),y=[...new Set(l.flatMap(e=>e.k.fiche&&c(e.k.fiche).pro?[e.k.fiche]:[]))],b=[a?`Votre priorité : ${r[0].choix.find(e=>e[0]===a)?.[1].toLowerCase()}.`:``,p?`Vous avez 5 minutes par jour : j’ai gardé les gestes pour la semaine.`:``,m?`Budget serré : la liste commence par l’essentiel.`:``,g.size?`Vous avez déjà ${g.size} produit${g.size>1?`s`:``} : je ne les fais pas racheter.`:``].filter(Boolean).join(` `);zc(`${Vc(`Votre accompagnement`,`Mon plan`)}<div class="ac-defile">
    <p class="ap-iris"><i>IRIS</i>${e(b||`Voici votre plan. Ajoutez des conseils depuis chaque zone, ou répondez aux 5 questions pour que je l’adapte.`)}</p>
    ${Object.keys(tl).length?``:`<button class="ap-b-q" id="plan-q">Personnaliser en 5 questions</button>`}
    <p class="ap-niv-t">${i.length?`Vos priorités`:`Par où commencer`}</p>
    <ol class="ap-plan-l">${l.map(t=>`<li><button data-aller-plan="${t.z}"><small>${e(u[t.z].titre)} · ${e(t.k.famille??``)}</small><b>${e(t.k.proposition)}</b><span>${e(t.k.application)}</span></button></li>`).join(``)}</ol>
    <p class="ap-niv-t">Votre routine</p>
    <div class="ap-routine">${[`Matin`,`Dehors`,`Soir`,`Chaque semaine`].map(t=>`<div><b>${t}</b><ol>${_.filter(e=>e.quand===t).map(t=>`<li>${e(t.action)}${t.produit&&g.has(t.produit)?` <em>(le vôtre)</em>`:``}</li>`).join(``)}</ol></div>`).join(``)}</div>
    <p class="ap-niv-t">Votre liste de produits <small>${v.length} produit${v.length>1?`s`:``}, sans doublon</small></p>
    <ul class="ap-achats">${v.map(t=>`<li><b>${e(f[t].type)}</b><span>${e(f[t].texture)}</span><small>Sert : ${[...new Set(h(t).map(e=>u[e.zone]?.titre))].filter(Boolean).map(t=>e(t)).join(`, `)||`la routine`}</small></li>`).join(``)}</ul>
    ${y.length?`<p class="ap-niv-t">À montrer aux pros</p><div class="ap-autres">${y.map(t=>`<button data-fiche="${t}">Fiche pour votre ${e(c(t).pro.toLowerCase())}</button>`).join(``)}</div>`:``}
    <a class="ap-synth" href="${ys}#routine">Version complète à imprimer<span aria-hidden="true">→</span></a></div>`),Rc.querySelectorAll(`[data-fiche]`).forEach(e=>e.addEventListener(`click`,()=>Il(e.dataset.fiche,e))),Rc.querySelectorAll(`[data-aller-plan]`).forEach(e=>e.addEventListener(`click`,()=>{Bc(!1),bc(e.dataset.allerPlan)})),X(`#plan-q`,Rc)?.addEventListener(`click`,e=>ll(e.currentTarget))}var dl={flacon:`<path d="M9.5 3.5h5v3h-5z"/><path d="M8 6.5h8a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V8A1.5 1.5 0 0 1 8 6.5z"/><path d="M9.5 12h5"/>`,tube:`<path d="M8 3.5h8l-1 13H9z"/><path d="M9 16.5h6v4H9z"/><path d="M10 8h4"/>`,goutte:`<path d="M12 3.5c3 4 5.5 7 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 10.5 9 7.5 12 3.5z"/>`,pierre:`<path d="M5 15c0-5 3.5-10 8.5-10 3.4 0 5.5 2.6 5.5 5.6 0 5-4.6 8.9-9.2 8.9C6.9 19.5 5 17.6 5 15z"/><path d="M15.5 8.5c.8.6 1.2 1.6 1 2.6"/>`,stick:`<path d="M9 9.5h6v11H9z"/><path d="M10 9.5V6l2-2.5L14 6v3.5"/><path d="M9 14h6"/>`,pot:`<ellipse cx="12" cy="9" rx="7" ry="2.5"/><path d="M5 9v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V9"/>`,brosse:`<path d="M12 3.5v9"/><path d="M9.5 12.5h5l-.6 8h-3.8z"/><path d="M10.5 5.5h3M10.5 8h3"/>`,peigne:`<path d="M4.5 8.5h15v3h-15z"/><path d="M6 11.5v6M8.5 11.5v6M11 11.5v6M13.5 11.5v6M16 11.5v6M18.5 11.5v6"/>`,anneau:`<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="3.5"/>`,oreiller:`<path d="M4.5 8c0-1.7 1.3-3 3-3h9c1.7 0 3 1.3 3 3v8c0 1.7-1.3 3-3 3h-9c-1.7 0-3-1.3-3-3z"/><path d="M8 9.5c2.5 1.2 5.5 1.2 8 0"/>`},fl={nettoyant:`flacon`,ceramides:`tube`,spf50:`tube`,"baume-spf":`stick`,"baume-nuit":`pot`,huile:`goutte`,pierre:`pierre`,"bb-creme":`tube`,correcteur:`stick`,"blush-creme":`pot`,enlumineur:`pot`,"gel-sourcils":`brosse`,"crayon-sourcils":`stick`,"fard-noisette":`pot`,"liner-feutre":`stick`,mascara:`brosse`,"rouge-levres":`stick`,demaquillant:`flacon`,shampoing:`flacon`,"apres-shampoing":`flacon`,"creme-coiffante":`pot`,elastiques:`anneau`,"taie-satin":`oreiller`},pl=e=>`<span class="ap-icone-p" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${dl[fl[e]??`flacon`]}</svg></span>`;function ml(t,n){let r=f[t],i=[...new Set(h(t).map(e=>e.zone))].filter(e=>e!==n),o=a({produit:t});return`<div class="ap-produit">${pl(t)}<span><small>Produit adapté · ${e(r.famille.toLowerCase())}${tl.deja?.includes(t)?` · vous l’avez déjà`:``}</small><b>${e(r.type)}</b><em>${e(r.texture)}</em>
    ${r.choisir?`<span class="ap-p-l"><i>Choisir</i>${e(r.choisir)}</span>`:``}${r.eviter?`<span class="ap-p-l"><i>Éviter</i>${e(r.eviter)}</span>`:``}
    ${i.length?`<span class="ap-p-lien">Le même produit sert aussi : ${i.map(t=>`<button data-aller="${t}">${e(u[t]?.titre??t)}</button>`).join(``)}</span>`:``}
    ${o.length?`<span class="ap-p-lien">Dans la routine : ${o.map(e).join(`, `).toLowerCase()}</span>`:``}</span></div>`}function hl(e,t){let n=`${e.label} ${t?.proposition??``} ${t?.objectif??``}`.toLowerCase();if(/solaire|spf|soleil|uv/.test(n))return`soleil`;if(/sommeil|nuit/.test(n))return`sommeil`;let r={Soin:`peau`,Beauté:`couleur`,Coiffure:`coupe`,"Hygiène de vie":`alimentation`,"Chez le pro":`produits`};if(t?.famille&&r[t.famille])return r[t.famille];for(let[e,t]of[[/peau|rougeur|teint|pore/,`peau`],[/cheveu|volume|frange|coupe/,`coupe`],[/lèvre|bouche/,`levres`],[/sourcil/,`sourcils`],[/œil|yeux|cil|regard/,`yeux`],[/barbe|rasage/,`barbe`],[/nez/,`nez`]])if(e.test(n))return t;return kt($)}function gl(){let n=u[$],r=n.obs.find(e=>e.id===Js)??n.obs[0],i=X(`#f-corps`),s=t=>`<nav class="ap-ariane" aria-label="Niveau de lecture"><button data-niv="0">${e(n.titre)}</button>${t>=1?`<span aria-hidden="true">›</span>${t===1?`<b>${e(r.label)}</b>`:`<button data-niv="1">${e(r.label)}</button>`}`:``}${t===2?`<span aria-hidden="true">›</span><b>Solution</b>`:``}</nav>`;if(Hc===0){let r=n.obs.map(e=>({x:e,k:Mt(Xc(e))})),a=r.map(({x:e,k:t})=>({picto:hl(e,t),titre:e.label,constat:e.texte,detail:e.id,consequence:t?`${t.objectif} : ${t.proposition.charAt(0).toLowerCase()}${t.proposition.slice(1)}.`:e.sens===`obs`?``:`À confirmer avant de conseiller (lumière, angle de la capture).`,action:t?t.application:``})),o=r.map(e=>e.k).filter(e=>!!e),s=[...new Set([...o.flatMap(t),..._s(n.obs.flatMap(e=>Xc(e).filter(e=>!e.geste).flatMap(t))),...n.obs.flatMap(e=>Xc(e).flatMap(t))])],c=`<h3 class="pc-fin-t">Ce qu’il vous faut</h3>
      <ul class="pc-fin-actions">${r.filter(e=>e.k).map(({x:t,k:n})=>`<li><span class="ap-sym petit" data-sym="${hl(t,n)}"></span><span><b>${e(n.proposition)}</b> · ${e(n.application)}</span></li>`).join(``)}</ul>
      ${gs(s)}
      ${o.length?`<button class="pc-plan-tout">${o.every(il)?`✓ Dans mon plan`:`Ajouter ces conseils à mon plan`}</button>`:``}`;i.innerHTML=`<p class="ac-resume" id="f-resume">${e(n.resume)}</p>${wo({sujets:a,fin:c,petit:!0})}`,To(i,Uc),i.querySelector(`.pc-plan-tout`)?.addEventListener(`click`,e=>{o.filter(e=>!il(e)).forEach(al),e.currentTarget.textContent=`✓ Dans mon plan`}),i.querySelectorAll(`.pc-suivant,.pc-premier`).forEach(e=>e.addEventListener(`click`,()=>{let e=i.querySelector(`.pc-points`).textContent;Uc=i.querySelector(`.pc-fin`).hidden?parseInt(e)-1:a.length})),Ic(X(`#f-resume`),`z-`+$)}else if(Hc===1){let t=Xc(r),n=tl.objectif,a=o.map(e=>[e,t.map((e,t)=>[e,t]).filter(([t])=>t.famille===e)]).filter(([,e])=>e.length);i.innerHTML=`${s(1)}<ol class="ap-fil">
      <li><span class="n">1</span><div><small>${e(Z?r.label:g(r.label))}</small><p class="ap-t">${e(r.texte)}</p>${r.mesure?`<details class="ap-pourquoi ap-chiffres"><summary>Voir les chiffres</summary><p class="ap-mesure"><i>${bs.mesure}</i>${e(r.mesure)}</p></details>`:``}${Z?``:Yc(r)}</div></li>
      ${Z&&!r.vaBien?``:`<li><span class="n">2</span><div><small>Ce qui vous va</small>${r.vaBien?`<p>${e(r.vaBien)}</p>`:r.sens===`obs`?``:`<p class="ac-vide">Rien n’est conclu tant que ce point reste à confirmer (lumière, angle de la capture).</p>`}
        ${r.comprendre?`<details class="ap-pourquoi"><summary>Pourquoi</summary><p>${e(r.comprendre)}</p></details>`:``}${r.lie?.length?`<p class="ap-p-lien">À relier à : ${r.lie.filter(e=>u[e]).map(t=>`<button data-aller="${t}">${e(u[t].titre)}</button>`).join(``)}</p>`:``}</div></li>`}
      <li><span class="n">${Z&&!r.vaBien?2:3}</span><div><small>Prendre soin de vous</small>${a.length?a.map(([t,r])=>`<p class="ap-famille">${e(t)}</p><ul class="ap-pistes">${r.map(([t,r])=>`<li><button data-k="${r}"><span><em>${e(t.objectif)}${n&&n!==`tout`&&t.pour?.includes(n)?` · <b class="ap-pour">pour votre objectif</b>`:``}${il(t)?` · <b class="ap-pour">dans votre plan</b>`:``}</em><b>${e(t.proposition)}</b></span><i aria-hidden="true">›</i></button></li>`).join(``)}</ul>`).join(``):`<p class="ac-vide">${r.sens===`obs`?Z?`Ces proportions sont descriptives : rien à faire de particulier. Les conseils sont dans les autres points de la zone.`:`Ce point est purement descriptif : rien à faire de particulier.`:`Aucun conseil tant que ce point reste à confirmer.`}</p>`}</div></li></ol>`;let c=i.querySelector(`.ap-t`);c&&Ic(c,`${$}-${r.id}-voir`)}else{let n=Xc(r);vl>=n.length&&(vl=0);let o=n[vl];i.innerHTML=`${s(2)}${o?`<div class="ac-conseil ap-solution"><small>${e(o.famille??`Conseil`)} · ${e(o.objectif)}</small><b>${e(o.proposition)}</b>
        ${o.preuve?`<p class="ap-preuve p-${o.preuve===`forte`?`f`:o.preuve===`modérée`?`m`:`b`}${o.nature?` n-${o.nature.cle===`tendance`?`t`:o.nature.cle===`hypothèse`?`h`:`x`}`:``}"><i${o.nature?` title="${e(o.nature.explication)}"`:``}>${o.nature?e(o.nature.etiquette):`Preuve ${e(o.preuve)}`}</i>${o.source?`<a href="${e(o.source.url)}" target="_blank" rel="noopener">${e(o.source.titre)}</a>`:``}${o.nature?`<small class="ap-nature">${e(o.nature.explication)}</small>`:``}</p>`:``}
        <p><span class="et">${bs.pourquoi}</span>${e(o.lien)}</p><p><span class="et">Comment faire</span><span class="ap-t">${e(o.application)}</span></p>
        ${cl(o)?`<p class="ap-iris"><i>IRIS</i>${e(cl(o))}</p>`:``}
        ${t(o).map(e=>ml(e,$)).join(``)}
        ${o.exemples?.length?`<details class="ap-exemples"><summary>Exemples de produits <small>${o.exemples.length} · ce que disent les marques</small></summary><ul>${o.exemples.map(t=>`<li><b>${e(t.marque)} — ${e(t.produit)}</b><em>${e(t.categorie)} · ${e(t.pour)}</em><span>${e(t.affirmation)}</span>${t.remarque?`<span class="ap-ex-r">${e(t.remarque)}</span>`:``}<a href="${e(t.url)}" target="_blank" rel="noopener">Page lue</a></li>`).join(``)}</ul><p class="ap-ex-n">Promesses des marques, relevées le 24/11/2026 : ce ne sont pas des preuves. AVIRSO ne touche rien sur ces produits.</p></details>`:``}
        ${o.geste?`<button class="ap-geste-b" data-geste="${o.geste}" data-etape="${o.etape??0}"><span class="ap-pt" aria-hidden="true"></span>Voir le geste sur le visage · ${e(m[o.geste].titre)}, étape ${(o.etape??0)+1}</button>${a({geste:o.geste}).length?`<p class="ap-routine-m">Dans la routine : ${a({geste:o.geste}).map(e).join(`, `).toLowerCase()}</p>`:``}`:``}
        ${o.fiche?`<button class="ac-lien" data-fiche="${o.fiche}">${os(`f`,`kp-g`)}${c(o.fiche).pro?`Fiche pour votre `+e(c(o.fiche).pro.toLowerCase()):`Fiche : `+e(c(o.fiche).titre)}</button>`:``}
        <button class="ap-ajout${il(o)?` on`:``}" id="ajout-plan" aria-pressed="${il(o)}">${il(o)?`✓ Dans mon plan`:`+ Ajouter à mon plan`}</button></div>`:``}
      ${n.length>1?`<p class="ap-niv-t">Autres conseils pour « ${e(r.label)} »</p><div class="ap-autres">${n.map((t,n)=>n===vl?``:`<button data-k="${n}">${e(t.objectif)}</button>`).join(``)}</div>`:``}`;let l=i.querySelector(`.ap-t`);l&&Ic(l,`${$}-${r.id}-sol-${vl}`),i.querySelector(`#ajout-plan`)?.addEventListener(`click`,()=>{al(o),gl()})}i.querySelectorAll(`[data-obs]`).forEach(e=>e.addEventListener(`click`,()=>{Js=e.dataset.obs,vl=0,Kc(1),gl(),_l()})),i.querySelectorAll(`[data-k]`).forEach(e=>e.addEventListener(`click`,()=>{vl=+e.dataset.k,Kc(2),gl(),_l()})),i.querySelectorAll(`[data-niv]`).forEach(e=>e.addEventListener(`click`,()=>{let t=+e.dataset.niv;for(;Hc>t;)Kc(Hc-1);gl(),_l()})),i.querySelectorAll(`[data-fiche]`).forEach(e=>e.addEventListener(`click`,()=>Il(e.dataset.fiche,e))),i.querySelectorAll(`[data-geste]`).forEach(e=>e.addEventListener(`click`,()=>bl(e.dataset.geste,e,+(e.dataset.etape??0)))),i.querySelectorAll(`[data-aller]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.aller;Bc(!1),bc(t)})),i.classList.remove(`ap-entre`),i.offsetWidth,i.classList.add(`ap-entre`)}function _l(){let e=X(`#f-corps`);(e.querySelector(`.ap-ariane b, .ap-niv-t`)??e).setAttribute(`tabindex`,`-1`),(e.querySelector(`.ap-ariane b, .ap-niv-t`)??e).focus({preventScroll:!0}),Rc.querySelector(`.ac-defile`)?.scrollTo({top:0})}var vl=0,yl=0;function bl(t,n,r=0){let i=m[t];Zs=n,Rc.hidden=!0,document.querySelector(`.ac`).classList.remove(`ouverte`),document.querySelector(`.ac`).classList.add(`guide`);let a=X(`#guide`);a.innerHTML=`<div class="ap-guide-t"><small>${e(i.outil)} · ${e(i.frequence)}</small><b>${e(i.titre)}</b></div>
    <p class="ap-guide-prep">${e(i.preparation)}</p>
    <ol class="ap-etapes">${i.etapes.map((t,n)=>`<li data-e="${n}" tabindex="0"><span class="n">${n+1}</span><span><b>${e(t.titre)}</b><em>${e(t.action)}</em><small>${e(t.direction)} · ${e(t.pression)}${t.angle?` · `+e(t.angle):``} · ${e(t.duree)}</small></span></li>`).join(``)}</ol>
    <p class="ac-attention">${e(i.attention)}</p>
    <div class="ap-guide-nav"><button class="ac-lien" id="guide-prec">← Étape précédente</button><button class="ac-lien" id="guide-suiv">Étape suivante →</button></div>
    <button class="ac-lien" id="guide-retour">Revenir à la solution</button>`,a.hidden=!1,a.scrollTop=0,X(`#guide-retour`).addEventListener(`click`,xl),X(`#guide-prec`).focus({preventScroll:!0}),tc&&(tc.visible=!1);let o=X(`#guide-pt`),s=X(`#guide-tr`),c=Math.min(r,i.etapes.length-1),l=performance.now(),u=e=>{c=(e+i.etapes.length)%i.etapes.length,l=performance.now(),a.querySelector(`[data-e="${c}"]`)?.scrollIntoView({block:`nearest`})};a.querySelectorAll(`[data-e]`).forEach(e=>{let t=()=>u(+e.dataset.e);e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())})}),X(`#guide-prec`).addEventListener(`click`,()=>u(c-1)),X(`#guide-suiv`).addEventListener(`click`,()=>u(c+1));let d=()=>{let e=i.etapes[c],t=Cs.getBoundingClientRect();a.querySelectorAll(`[data-e]`).forEach(e=>e.classList.toggle(`on`,e.getAttribute(`data-e`)===String(c)));let n=Cc(e.de,$s.includes(e.de)?-1:0),r=Cc(e.vers,$s.includes(e.vers)?-1:0);if(!n||!r){o.hidden=!0,s.setAttribute(`d`,``),yl=requestAnimationFrame(d);return}let u=e.prolonge??1,f=t.left+n.x,p=t.top+n.y,m=t.left+n.x+(r.x-n.x)*u,h=t.top+n.y+(r.y-n.y)*u+(e.de===e.vers?40:0),g=(f+m)/2,_=Math.min(p,h)+(h-p)*.2-18;s.setAttribute(`d`,`M${f} ${p} Q${g} ${_} ${m} ${h}`);let v=rs?1:(performance.now()-l)%1600/1600,y=1-v;o.hidden=!1,o.style.left=y*y*f+2*y*v*g+v*v*m+`px`,o.style.top=y*y*p+2*y*v*_+v*v*h+`px`,yl=requestAnimationFrame(d)};cancelAnimationFrame(yl),u(c),yl=requestAnimationFrame(d)}function xl(){tc&&(tc.visible=!0),cancelAnimationFrame(yl),X(`#guide`).hidden=!0,X(`#guide-pt`).hidden=!0,X(`#guide-tr`).setAttribute(`d`,``),document.querySelector(`.ac`).classList.remove(`guide`),Rc.hidden=!1,document.querySelector(`.ac`).classList.add(`ouverte`),(Zs??X(`#f-titre`)).focus()}function Sl(t,r=!0){if(Ys=t,r){if(t===`explorer`)Bc(!1);else{if(Oc(),Zs=X(`#v-`+t),t===`ensemble`)zc(`${Vc(bs.sur,`Vue d’ensemble`)}<div class="ac-defile"><p class="ac-resume" id="f-resume">${e(l.resume)}</p>
    <dl class="ac-traits">${l.traits.map(([t,n])=>`<div><dt>${e(t)}</dt><dd>${e(n)}</dd></div>`).join(``)}</dl>
    <h3 class="ac-h3">Ce qui relie les observations</h3>${l.relations.map(t=>`<div class="ac-detail ac-rel"><b>${e(t.titre)}</b><span>${e(t.texte)}</span>
      <span class="ac-zones">${t.zones.map(t=>`<button class="ac-mini" data-aller="${t}">${e(u[t]?.titre??ha[t])}</button>`).join(``)}</span></div>`).join(``)}
    <h3 class="ac-h3">Conseils transversaux</h3>${l.transversaux.map(t=>`<div class="ac-detail"><b>${e(t.titre)}</b><span>${e(t.texte)}</span><button class="ac-lien" data-fiche="${t.fiche}">${os(`f`,`kp-g`)}Voir la fiche exemple</button></div>`).join(``)}
    <p class="ac-note">Relations rédigées pour l’exemple à partir des observations ci-dessus ; aucune conclusion n’est calculée automatiquement.</p></div>`);else{let t=xs.reduce((e,t)=>e+u[t].obs.length,0),r=xs.slice(0,5).map(e=>u[e]).map(t=>`<li><b>${e(t.titre)}</b> · ${e(t.resume)}</li>`).join(``),i=n.filter(e=>!Ro.has(e.id)),a=[...new Set(i.map(e=>e.usage))];zc(`${Vc(`Exemple · ce que vous pourriez conserver`,`Dossier exemple`)}<div class="ac-defile">
      <div class="ac-detail"><small>${os(`d`,`kp-o`)} Synthèse exemple</small><b>Profil en bref</b><span>${e(l.resume)}</span>
        <ul class="ac-puces">${r}</ul><span class="ac-note">${t} observations rédigées dans cet exemple, sur ${xs.length} zones.</span>
        <a class="ac-lien" href="./synthese-exemple.html">${os(`v`,`kp-e`)}Voir la synthèse exemple</a></div>
      <h3 class="ac-h3">Fiches pratiques</h3>
      ${a.map(t=>`<div class="ac-usage"><p class="ac-usage-t">${e(t)}</p>${i.filter(e=>e.usage===t).map(t=>`<button class="ac-fiche-b" data-fiche="${t.id}">${os(`f`,`kp-g`)}<span><b>${e(t.titre)}</b><small>${Wo(t.id)?``:e(t.duree)+` · `}${t.zones.map(t=>e(u[t]?.titre??ha[t])).join(`, `)}</small></span></button>`).join(``)}</div>`).join(``)}
      <p class="ac-note">Exemples éditoriaux sur un visage fictif. Le dossier personnel dépend de l’offre réellement disponible.</p></div>`)}Rc.querySelectorAll(`[data-fiche]`).forEach(e=>e.addEventListener(`click`,()=>Il(e.dataset.fiche,e))),Rc.querySelectorAll(`[data-aller]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.aller;Bc(!1),bc(t),X(`#carte-ouvrir`).focus()})),t===`ensemble`&&Ic(X(`#f-resume`),`ensemble`)}}}X(`#ens-plier`).addEventListener(`click`,()=>{let e=X(`#ens-plier`),t=e.getAttribute(`aria-expanded`)===`true`;e.setAttribute(`aria-expanded`,String(!t)),X(`#ens`).classList.toggle(`pliee`,t)});function Cl(e,t){let n=document.getElementById(`styles-ouvrir`);if(!n){document.querySelector(`.ac-cta, #cta`)?.click();return}n.click(),document.querySelector(`[data-onglet="${{coupe:`coupes`,couleur:`couleurs`,barbe:`barbes`}[e]}"]`)?.click();let r=document.querySelector(`[data-style-${e}="${CSS.escape(t)}"]`);r?.click(),r?.scrollIntoView({block:`center`})}var wl=null;function Tl(e){wl??=Yo(Cs,Z?{photos:Z.essai?.styles?.photos??[],accord:Z.essai?.styles?.accord??!1,glabre:cs?.profil?.barbe===!1}:{demo:!0,versVisage:()=>document.querySelector(`.ac-cta, #cta`)?.click()}),kl(),wl.essayer(e)}function El(){X(`#ens-plier`).setAttribute(`aria-expanded`,`true`),X(`#ens`).classList.remove(`pliee`)}var Dl=null;function Ol(e){$=e,X(`#stage`).dataset.zone=e,Os?.montrerZone(e),Q.select(e,!1),mc(),e===`hair`?Mc(null):Mc(e,cc.includes(e)?.85:.5)}function kl(){$&&($=null,delete X(`#stage`).dataset.zone,Os?.montrerZone(null),Q.select(null,!1),mc(),Mc(null))}function Al(e){_c(),Ol(e);let t=ds[e];t&&ls.some(e=>e.id===t)&&(El(),Dl?.allerChapitre(t))}us?(Dl=xo(X(`#ens .gd`),{chapitres:ls,reduit:rs,vignette:(e,t)=>!Z&&Go.has(`${e}-${t}`)?`./essais-demo/${e}-${t}_face.webp`:void 0,onglets:document.querySelector(`.gd-onglets`),surOnglet:()=>{_c(),El()},surTeinte:e=>{let t=X(`#stage`);e?(t.style.setProperty(`--teinte`,e),t.dataset.teinte=`1`,$&&kl()):(delete t.dataset.teinte,t.style.removeProperty(`--teinte`))},surZone:(e,t)=>{if(!t&&$&&e.includes($))return;t&&wl?.fermer();let n=e.find(e=>e in u);n&&Ol(n)},surEcran:e=>{wl?.fermer(),$&&e!==ds[$]&&kl()},surEssai:e=>{e?Tl(e):wl?.fermer()}}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&wl?.ouvert()?wl.fermer():e.key===`Escape`&&$&&kl()})):To(X(`#ens [data-ens-panneau="bilan"]`)),fs&&!us&&(To(X(`#ens [data-ens-panneau="visagiste"]`)),X(`#ens`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-ens-onglet]`);if(t){document.querySelectorAll(`#ens [data-ens-onglet]`).forEach(e=>e.setAttribute(`aria-selected`,String(e===t))),document.querySelectorAll(`#ens [data-ens-panneau]`).forEach(e=>{e.hidden=e.dataset.ensPanneau!==t.dataset.ensOnglet});return}let n=e.target.closest(`.pc-essayer`);n&&Cl(n.dataset.essayer??``,n.dataset.id??``)})),document.querySelectorAll(`[data-aller-bilan]`).forEach(e=>e.addEventListener(`click`,()=>bc(e.dataset.allerBilan))),X(`#plan-ouvrir`).addEventListener(`click`,e=>{Zs=e.currentTarget,us?(El(),Dl?.allerChapitre(`fiche`)):ul(e.currentTarget)}),ol(),matchMedia(`(max-width: 899px)`).matches&&!Z?.ia&&!us&&(X(`#ens-plier`).setAttribute(`aria-expanded`,`false`),X(`#ens`).classList.add(`pliee`));var jl=X(`#modale`),Ml=X(`#voile`),Nl=null;function Pl(e,t){Nl=t,jl.innerHTML=e,jl.hidden=Ml.hidden=!1,X(`#m-fermer`,jl).addEventListener(`click`,Fl),X(`#m-titre`,jl).focus()}function Fl(){jl.hidden=Ml.hidden=!0,jl.innerHTML=``,Nl?.focus()}Ml.addEventListener(`click`,Fl),jl.addEventListener(`keydown`,e=>{if(e.key!==`Tab`)return;let t=Array.from(jl.querySelectorAll(`button,a[href],[tabindex="0"],#m-titre`)).filter(e=>!e.hidden);if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())});function Il(t,n){let r=c(t);Pl(`<div class="ac-tete"><div><p class="ac-ex">${r.pro?`À donner à votre `+e(r.pro.toLowerCase()):`Fiche · `+e(r.usage)} · ${e(r.duree)}</p><h2 id="m-titre" tabindex="-1">${e(r.titre)}</h2></div><button class="ac-x" id="m-fermer" aria-label="Fermer la fiche">✕</button></div>
    <div class="ac-defile"><div class="ac-detail"><small>${r.pro?`Ce qui a été relevé`:`Pourquoi cette fiche`}</small><span>${e(r.pourquoi)}</span><span class="ac-zones">${r.zones.map(t=>`<span class="ac-mini">${e(u[t]?.titre??ha[t])}</span>`).join(``)}</span></div>
    ${Wo(r.id)?`<p class="ac-vide">${Wo(r.id)}</p>`:`<ol class="ac-etapes">${Ho(r.id,r.etapes).map((t,n)=>`<li><span class="n">${n+1}</span><span>${e(t)}</span></li>`).join(``)}</ol>`}
    ${Uo(r.id,r.attention)?`<p class="ac-attention"><span class="av-pill doute">Attention</span> ${e(r.attention)}</p>`:``}
    ${r.pro?`<a class="ap-synth" href="${ys}#fiche-${r.id}">Version imprimable dans la synthèse<span aria-hidden="true">→</span></a>`:``}</div>`,n)}var Ll=`./essai.html`;document.querySelector(`#cta`)?.addEventListener(`click`,async()=>{let e=X(`#cta`);Pl(`<div class="ac-tete"><div><p class="ac-ex">Sur ton visage</p><h2 id="m-titre" tabindex="-1">Fais-le avec ton visage.</h2></div><button class="ac-x" id="m-fermer" aria-label="Fermer">✕</button></div><div class="ac-defile"><ol class="ac-etapes">
      <li><b>Tes photos</b><span>Face et profils, guidées par la caméra. Environ une minute.</span></li>
      <li><b>L’analyse</b><span>Une à deux minutes d’attente.</span></li>
      <li><b>Ton rendez-vous</b><span>Les mêmes étapes que l’exemple, sur ton visage.</span></li></ol>
      <p class="ac-note">Tes photos sont vérifiées sur ton téléphone. Rien n’est envoyé sans ton accord.</p>
      <p class="ac-note ac-prix"><b>14,90 €</b> à l’ouverture, en une fois. Prix de test, pas définitif. Aujourd’hui : gratuit, aucun paiement n’est demandé.</p>
      <a class="av-cta ac-cta" id="m-commencer" href="${Ll}"><span>Commencer</span></a></div>`,e)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&(X(`#guide`).hidden?jl.hidden?Rc.hidden?X(`#carte`).hidden||kc():Hc>0?qc():Bc(!0):Fl():xl())}),window.avirsoAccueil={clignement:()=>{let e=0;return Q.custom?.traverse(t=>{t instanceof U&&t.morphTargetDictionary&&`clignement`in t.morphTargetDictionary&&(e=Math.max(e,t.morphTargetInfluences[t.morphTargetDictionary.clignement]))}),e},selectionner:bc,ouvrirPanneau:Jc,changerVue:Sl,toutAfficher:Lc,finIntro:_c,scene:()=>Q,obs:e=>e};{document.body.append(Wc,Gc);let e=[[jl,()=>Fl()],[Gc,()=>qc()],[Wc,()=>qc()],[Rc,()=>Bc(!0)],[X(`#carte`),()=>kc()]],t=0,n=0,r=new MutationObserver(()=>{let r=e.filter(e=>!e[0].hidden).length;if(r>t)for(let e=t;e<r;e++)history.pushState({avirso:e+1},``);else r<t&&(n++,history.go(r-t));t=r});for(let[t]of e)r.observe(t,{attributes:!0,attributeFilter:[`hidden`]});addEventListener(`popstate`,()=>{n>0?n--:t>0&&(t--,e.find(e=>!e[0].hidden)?.[1]())})}Ot(),ko(Q,`#ens, #carte, #liste-zones, .ap-guide, .ap-moi-b:not(:first-child), .ac-invite`);var Rl=[[`peinte`,`Ta coupe`],[`court_boucle`,`Court bouclé`],[`court_lisse`,`Court lisse`],[`afro`,`Afro`],[`tresses`,`Tresses`],[`locks`,`Locks`],[`mi_long`,`Mi-long`],[`long_lisse`,`Long lisse`],[`long_boucle`,`Long bouclé`],[`plaques`,`Plaqués`]];function zl(e,t){let n=document.getElementById(`coupes`),r=e.userData.changerCoiffure;if(!n||!r)return;let i=t===`aucune`?`peinte`:t;n.innerHTML=`<span class="ap-coupes-t">Essayer une coupe</span><div class="ap-coupes-l">${Rl.map(([e,t])=>`<button data-coupe="${e}" aria-pressed="${e===i}">${t}</button>`).join(``)}</div>`,n.hidden=!1;let a=document.getElementById(`carte`),o=document.getElementById(`feuille`),s=()=>{n.hidden=!!(a&&!a.hidden||o&&!o.hidden)},c=new MutationObserver(s);[a,o].forEach(e=>e&&c.observe(e,{attributes:!0,attributeFilter:[`hidden`]})),s(),n.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-coupe]`);if(t&&t.getAttribute(`aria-pressed`)!==`true`&&!n.dataset.occupe){n.dataset.occupe=`1`,n.querySelectorAll(`[data-coupe]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),t.classList.add(`charge`);try{await r(t.dataset.coupe)}catch{t.classList.remove(`charge`),t.setAttribute(`aria-pressed`,`false`)}t.classList.remove(`charge`),delete n.dataset.occupe}})}