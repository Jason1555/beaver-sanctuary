import{$ as p,$n as u,A as e,An as j,B as i,Bn as a,C as o,Cn as s,Ct as c,D as l,Dt as t,En as d,Et as f,F as n,G as m,Gn as h,H as g,Hn as _,I as v,In as y,J as b,Jn as x,K as S,Kn as C,L as w,Ln as T,M as E,Mn as D,N as O,Nt as k,O as A,On as r,P as M,Pn as ee,Pt as te,Q as N,Qn as ne,R as P,Rn as F,S as re,St as I,T as L,Tn as ie,Tt as ae,U as oe,Un as se,V as ce,Vn as R,W as le,Wn as ue,X as de,Xn as fe,Y as pe,Yn as me,Zn as he,_ as ge,_n as _e,_t as et,a as tt,at as nt,bt as rt,c as it,ct as at,d as ot,dn as st,dt as z,er as ct,et as lt,f as ut,fn as dt,ft,g as B,gn as pt,gt as mt,h as ht,hn as gt,ht as _t,i as en,it as tn,j as nn,jn as rn,k as an,kn as on,kt as V,l as sn,lt as cn,m as ln,mt as H,n as un,nr as dn,nt as U,o as W,ot as fn,p as pn,pn as mn,pt as hn,q as gn,qn as _n,r as G,rr as er,s as tr,st as nr,t as rr,tr as ir,tt as ar,u as or,un as sr,ut as cr,v as lr,vn as ur,vt as dr,w as fr,wn as pr,wt as mr,x as hr,xt as gr,y as K,yt as _r,z as ei,zn as ti}from"./index-DdVo13Rn.js";function ni(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ri(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},ii=class extends ue{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new O(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new o(5,5,5),i=new d({name:`CubemapFromEquirect`,uniforms:C(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hn(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=nt),new nn(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ai=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nn(1,10,null),this._boxMesh=new hn(new o(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=li(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ci(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=li(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ci(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oi(e,t,n){return new ii(e,{minFilter:fn,generateMipmaps:t,type:p,colorSpace:at,depthBuffer:n})}function si(e,t,n){return new d({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ci(e){return si(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function li(e){return si(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ui=256,di=256,fi=512,pi=class{constructor(e){this._cubeMapGenerator=new ai(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fe(6/i),16),ui),o=Math.min(2*a,di),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oi(a,!1,!1),n.texture.minFilter=nt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=si(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fe(n),di),fi);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oi(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new A(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new a(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new A(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new A(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new A(0xffffff)},opacity:{value:1},center:{value:new a(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},mi={basic:{uniforms:ct([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:ct([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new A(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:ct([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new A(0)},specular:{value:new A(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:ct([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new A(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:ct([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new A(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:ct([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:ct([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:ct([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:ct([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:ct([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:ct([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:ct([J.common,J.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:ct([J.lights,J.fog,{color:{value:new A(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};mi.physical={uniforms:ct([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new a(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new A(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new a},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new A(0)},specularColor:{value:new A(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new a},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var hi={r:0,b:0,g:0},gi=new ft,_i=new z;_i.set(-1,0,0,0,1,0,0,0,1);function ea(e,t,n,r,i,a){let s=new A(0),c=i===!0?0:1,l,u,p=null,m=0,h=null,g=new WeakMap,_=null;function v(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=g.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},g.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;_===null&&(_=new pi(e)),r.renderTarget=_.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function y(t,r){t.getRGB(hi,ne(e)),n.buffers.color.setClear(hi.r,hi.g,hi.b,r,a)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,y(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,y(s,c)},render:function(t){let r=!1,i=v(t);i===null?y(s,c):i&&i.isColor&&(y(i,1),r=!0);let o=e.xr.getEnvironmentBlendMode();o===`additive`?n.buffers.color.setClear(0,0,0,1,a):o===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=v(n);i&&i.isCubeTexture?(u===void 0&&(u=new hn(new o(1,1,1),new d({name:`BackgroundCubeMaterial`,uniforms:C(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gi.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(_i),u.material.toneMapped=an.getTransfer(i.colorSpace)!==pr,(p!==i||m!==i.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,p=i,m=i.version,h=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new hn(new f(2,2),new d({name:`BackgroundMaterial`,uniforms:C(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=an.getTransfer(i.colorSpace)!==pr,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(p!==i||m!==i.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,p=i,m=i.version,h=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}}}function ta(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function na(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ra(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(dn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&dn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&dn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ia(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ae,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var aa=256,oa=3,sa=20,ca=256,la=16,ua=3,da=new R,fa=new A,pa=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ai(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=da}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fa));let h=new nn(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(aa,fe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?aa:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oi(e,!1,!1),n=Math.log2(e)-oa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oi(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=si(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ca}u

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
	`),this._integrationMaterial=si(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:la}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/la);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ua)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ca*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=si(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sa}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ma(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pa(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new pa(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ii(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ha(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&er(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ga(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?j:on)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _a(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function eo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:me(`WebGLInfo: Unknown draw mode:`,r)}}}}function to(e,t,n){let r=new WeakMap,i=new _;return{update:function(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new v(g,m,h,d);_.type=gn,_.needsUpdate=!0;let y=p*4;for(let t=0;t<d;t++){let r=c[t],a=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*y;e===!0&&(i.fromBufferAttribute(r,t),g[d+c+0]=i.x,g[d+c+1]=i.y,g[d+c+2]=i.z,g[d+c+3]=0),n===!0&&(i.fromBufferAttribute(a,t),g[d+c+4]=i.x,g[d+c+5]=i.y,g[d+c+6]=i.z,g[d+c+7]=0),o===!0&&(i.fromBufferAttribute(s,t),g[d+c+8]=i.x,g[d+c+9]=i.y,g[d+c+10]=i.z,g[d+c+11]=s.itemSize===4?i.w:1)}}function b(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,b)}f={count:d,texture:_,size:new a(m,h)},r.set(s,f),s.addEventListener(`dispose`,b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function no(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ro={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function io(e,t,n,r,a,o){let s=new ue(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new L;f.setAttribute(`position`,new S([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new S([0,2,0,0,2,0],2));let m=new dt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new hn(f,m),g=new c(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,C=[],w=!1,T=performance.now();this.setSize=function(e,t){s.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=s.width,n=s.height;C.length>0&&l===null&&(l=new ue(t,n,{type:p,depthBuffer:!1,stencilBuffer:!1}),u=new ue(t,n,{type:p,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&d===null&&(d=new i(t,n),o===!0&&(d.format=ei,d.type=ee)),s.dispose(),s.depthTexture=r?d:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(y||e.toneMapping===0&&C.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(s),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-T)/1e3;T=t;let r=s,i=l;for(let t=0;t<C.length;t++){let a=C[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?u:l))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,m.defines={},an.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=ro[v];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(h,g),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),m.dispose()}}var ao=new r,oo=new i(1,1),so=new E(1),co=new v,lo=new n,uo=new O,fo=[],po=[],mo=new Float32Array(16),ho=new Float32Array(9),go=new Float32Array(4);function _o(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fo[i];if(a===void 0&&(a=new Float32Array(i),fo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function es(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ts(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ns(e,t){let n=po[t];n===void 0&&(n=new Int32Array(t),po[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(es(n,t))return;e.uniform2fv(this.addr,t),ts(n,t)}}function as(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(es(n,t))return;e.uniform3fv(this.addr,t),ts(n,t)}}function os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(es(n,t))return;e.uniform4fv(this.addr,t),ts(n,t)}}function ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(es(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ts(n,t)}else{if(es(n,r))return;go.set(r),e.uniformMatrix2fv(this.addr,!1,go),ts(n,r)}}function cs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(es(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ts(n,t)}else{if(es(n,r))return;ho.set(r),e.uniformMatrix3fv(this.addr,!1,ho),ts(n,r)}}function ls(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(es(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ts(n,t)}else{if(es(n,r))return;mo.set(r),e.uniformMatrix4fv(this.addr,!1,mo),ts(n,r)}}function us(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(es(n,t))return;e.uniform2iv(this.addr,t),ts(n,t)}}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(es(n,t))return;e.uniform3iv(this.addr,t),ts(n,t)}}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(es(n,t))return;e.uniform4iv(this.addr,t),ts(n,t)}}function ms(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(es(n,t))return;e.uniform2uiv(this.addr,t),ts(n,t)}}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(es(n,t))return;e.uniform3uiv(this.addr,t),ts(n,t)}}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(es(n,t))return;e.uniform4uiv(this.addr,t),ts(n,t)}}function ec(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ec(oo):ao,n.setTexture2D(t||a,i)}function nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lo,i)}function rc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ec(so):uo,n.setTextureCube(t||a,i)}function ic(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||co,i)}function ac(e,t){e.uniform1fv(this.addr,t)}function oc(e,t){let n=_o(t,this.size,2);e.uniform2fv(this.addr,n)}function sc(e,t){let n=_o(t,this.size,3);e.uniform3fv(this.addr,n)}function cc(e,t){let n=_o(t,this.size,4);e.uniform4fv(this.addr,n)}function lc(e,t){let n=_o(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uc(e,t){let n=_o(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dc(e,t){let n=_o(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fc(e,t){e.uniform1iv(this.addr,t)}function pc(e,t){e.uniform2iv(this.addr,t)}function mc(e,t){e.uniform3iv(this.addr,t)}function hc(e,t){e.uniform4iv(this.addr,t)}function gc(e,t){e.uniform1uiv(this.addr,t)}function _c(e,t){e.uniform2uiv(this.addr,t)}function el(e,t){e.uniform3uiv(this.addr,t)}function tl(e,t){e.uniform4uiv(this.addr,t)}function nl(e,t,n){let r=this.cache,i=t.length,a=ns(n,i),o;es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ec(oo):ao;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rl(e,t,n){let r=this.cache,i=t.length,a=ns(n,i);es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lo,a[e])}function il(e,t,n){let r=this.cache,i=t.length,a=ns(n,i),o;es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ec(so):uo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function al(e,t,n){let r=this.cache,i=t.length,a=ns(n,i);es(r,a)||(e.uniform1iv(this.addr,a),ts(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||co,a[e])}var ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rs;case 35664:return is;case 35665:return as;case 35666:return os;case 35674:return ss;case 35675:return cs;case 35676:return ls;case 5124:case 35670:return us;case 35667:case 35671:return ds;case 35668:case 35672:return fs;case 35669:case 35673:return ps;case 5125:return ms;case 36294:return hs;case 36295:return gs;case 36296:return _s;case 35678:case 36198:case 36298:case 36306:case 35682:return tc;case 35679:case 36299:case 36307:return nc;case 35680:case 36300:case 36308:case 36293:return rc;case 36289:case 36303:case 36311:case 36292:return ic}}(t.type)}},sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ac;case 35664:return oc;case 35665:return sc;case 35666:return cc;case 35674:return lc;case 35675:return uc;case 35676:return dc;case 5124:case 35670:return fc;case 35667:case 35671:return pc;case 35668:case 35672:return mc;case 35669:case 35673:return hc;case 5125:return gc;case 36294:return _c;case 36295:return el;case 36296:return tl;case 35678:case 36198:case 36298:case 36306:case 35682:return nl;case 35679:case 36299:case 36307:return rl;case 35680:case 36300:case 36308:case 36293:return il;case 36289:case 36303:case 36311:case 36292:return al}}(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ll=/(\w+)(\])?(\[|\.)?/g;function ul(e,t){e.seq.push(t),e.map[t.id]=t}function dl(e,t,n){let r=e.name,i=r.length;for(ll.lastIndex=0;;){let a=ll.exec(r),o=ll.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ul(n,l===void 0?new ol(s,e,t):new sl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cl(s),ul(n,e)),n=e}}}var fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ml=37297,hl=0,gl=new z;function _l(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var eu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},tu=new R;function nu(e){return e!==``}function ru(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var au=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(e){return e.replace(au,su)}function su(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ou(n)}var cu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(e){return e.replace(cu,uu)}function uu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function du(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var fu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pu={302:`ENVMAP_MODE_REFRACTION`},mu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:pu[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:mu[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(nu).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nu).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nu).join(`
`)).length>0&&(g+=`
`)):(h=[du(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(nu).join(`
`),g=[du(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=eu[t];return n===void 0?(dn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){an._getMatrix(gl,an.workingColorSpace,e);let t=`mat3( ${gl.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(e)){case cn:return[t,`LinearTransferOETF`];case pr:return[t,`sRGBTransferOETF`];default:return dn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(an.getLuminanceCoefficients(tu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tu.x.toFixed(4)}, ${tu.y.toFixed(4)}, ${tu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(nu).join(`
`)),o=ou(o),o=ru(o,n),o=iu(o,n),s=ou(s),s=ru(s,n),s=iu(s,n),o=lu(o),s=lu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pl(i,i.VERTEX_SHADER,v),x=pl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_l(i,b,`vertex`),n=_l(i,x,`fragment`);me(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):dn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new fl(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ml)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gu=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ed(e),t.set(e,n)),n}},ed=class{constructor(e){this.id=gu++,this.code=e,this.usedTimes=0}};function td(e,t,n,r,i,a){let o=new tn,s=new _u,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&dn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=mi[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,R=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=R&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,et=le&&!!i.clearcoatNormalMap,tt=le&&!!i.clearcoatRoughnessMap,nt=ue&&!!i.diffuseRoughnessMap,rt=pe&&!!i.iridescenceMap,it=pe&&!!i.iridescenceThicknessMap,at=me&&!!i.sheenColorMap,ot=me&&!!i.sheenRoughnessMap,st=!!i.specularMap,z=!!i.specularColorMap,ct=!!i.specularIntensityMap,lt=he&&!!i.transmissionMap,ut=he&&!!i.thicknessMap,dt=!!i.gradientMap,ft=!!i.alphaMap,B=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ht=e.toneMapping);let gt=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,_t={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?gt.length-1:null,envMapSize:F?gt[0].width:null,aoMap:re,lightMap:I,bumpMap:L,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:R,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:et,clearcoatRoughnessMap:tt,diffuseRoughness:ue,diffuseRoughnessMap:nt,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:rt,iridescenceThicknessMap:it,sheen:me,sheenColorMap:at,sheenRoughnessMap:ot,specularMap:st,specularColorMap:z,specularIntensityMap:ct,transmission:he,transmissionMap:lt,thicknessMap:ut,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ft,alphaTest:B,alphaHash:pt,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:et&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(i.sheenRoughnessMap.channel),specularMapUv:st&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:ct&&p(i.specularIntensityMap.channel),transmissionMapUv:lt&&p(i.transmissionMap.channel),thicknessMapUv:ut&&p(i.thicknessMap.channel),alphaMapUv:ft&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||R),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ft),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&an.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&an.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mi[t];n=rn.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function nd(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function id(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ad(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rd),r.length>1&&r.sort(t||id),i.length>1&&i.sort(t||id)}}}function od(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ad,e.set(t,[i])):n>=r.length?(i=new ad,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new A};break;case`SpotLight`:n={position:new R,direction:new R,color:new A,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new A,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new A,groundColor:new A};break;case`RectAreaLight`:n={color:new A,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var cd=0;function ld(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ud(e){let t=new sd,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,o=new ft,s=new ft;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ld);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=cd++)},setupView:function(e,t){let n=0,a=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[a];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),a++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),s.identity(),o.copy(p.matrixWorld),o.premultiply(f),s.extractRotation(o),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function dd(e){let t=new ud(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function fd(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dd(e),t.set(n,[a])):r>=i.length?(a=new dd(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var pd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,md=`uniform sampler2D shadow_pass;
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
}`,hd=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],gd=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],_d=new ft,ef=new R,tf=new R;function nf(e,t,n){let r=new pe,o=new a,s=new a,c=new _,l=new _t,u=new mt,f={},m=n.maxTextureSize,h={0:1,1:0,2:2},g=new d({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new a},radius:{value:4}},vertexShader:pd,fragmentShader:md}),v=g.clone();v.defines.HORIZONTAL_PASS=1;let b=new L;b.setAttribute(`position`,new fr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new hn(b,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(t,n,a){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||t.length===0)return;this.type===2&&(dn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let h=C!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){dn(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let g=d.getFrameExtents();o.multiply(g),s.copy(d.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(s.x=Math.floor(m/g.x),o.x=s.x*g.x,d.mapSize.x=s.x),o.y>m&&(s.y=Math.floor(m/g.y),o.y=s.y*g.y,d.mapSize.y=s.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||h===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){dn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ue(o.x,o.y,{format:sr,type:p,minFilter:nt,magFilter:nt,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new i(o.x,o.y,gn),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=P,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_r,d.map.depthTexture.magFilter=_r}else u.isPointLight?(d.map=new ii(o.x),d.map.depthTexture=new E(o.x,y)):(d.map=new ue(o.x,o.y),d.map.depthTexture=new i(o.x,o.y,y)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=P,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=nt,d.map.depthTexture.magFilter=nt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_r,d.map.depthTexture.magFilter=_r);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,a);let b=d.camera.layers.mask&0xfffffffe?d.camera.layers:a.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ef.setFromMatrixPosition(u.matrixWorld),e.position.copy(ef),tf.copy(e.position),tf.add(hd[t]),e.up.copy(gd[t]),e.lookAt(tf),e.updateMatrixWorld(),n.makeTranslation(-ef.x,-ef.y,-ef.z),_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),f.viewport(c)}r=d.getFrustum(t),D(n,a,i,u,b,this.type)}d.isPointLightShadow!==!0&&this.type===3&&w(d,a),d.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(l,u,d)};function w(n,r){let i=t.update(x);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ue(o.x,o.y,{format:sr,type:p}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),g.uniforms.shadow_pass.value=n.map.depthTexture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,g,x,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,x,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],i,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rf(e,t){let n=new function(){let t=!1,n=new _,r=null,i=new _(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,v=null,y=null,b=null,x=null,S=new A(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=ee>=1);let N=null,ne={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),re=new _().fromArray(P),I=new _().fromArray(F);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),R(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function R(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:me(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:me(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:me(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:me(`WebGLState: Invalid blending: `,t)}g=null,v=null,b=null,x=null,S.set(0,0,0),C=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==y)&&(e.blendEquationSeparate(se[n],se[a]),h=n,y=a),(r!==g||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),m=t,w=!1}function le(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function ue(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:R,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?R(0):R(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==D&&(M&&e.lineWidth(t),D=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ne={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,v=null,y=null,b=null,x=null,S=new A(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,re.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function af(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new a,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):x(`canvas`)}function b(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),dn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&dn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];dn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||dn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?cn:an.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,dn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function A(e){M(e.target)}function j(e){ee(e.target)}function M(e){e.removeEventListener(`dispose`,A),k(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function ee(t){t.removeEventListener(`dispose`,j),k(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}let N=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)dn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)dn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,a){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,a,s){if(a.image.length!==6)return;let c=ie(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=an.getPrimaries(an.workingColorSpace),r=a.colorSpace===``?null:an.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(a.image[e],!0,i.maxCubemapSize):m[e]=p?a.image[e].image:a.image[e],m[e]=pe(a,m[e]);let h=m[0],g=o.convert(a.format,a.colorSpace),_=o.convert(a.type),v=T(a.internalFormat,g,_,a.normalized,a.colorSpace),y=a.isVideoTexture!==!0,x=u.__version===void 0||c===!0,w=l.dataReady,O=D(a,h),k;if(L(e.TEXTURE_CUBE_MAP,a),a.isDepthTexture){if(v=E(a.format===ei,a.type),x){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];a.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?dn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=a.mipmaps,y&&x){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(a)&&a.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}(s,t,a):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+a)}let F={[pt]:e.REPEAT,[l]:e.CLAMP_TO_EDGE,[dr]:e.MIRRORED_REPEAT},re={[_r]:e.NEAREST,[gr]:e.NEAREST_MIPMAP_NEAREST,[rt]:e.NEAREST_MIPMAP_LINEAR,[nt]:e.LINEAR,[nr]:e.LINEAR_MIPMAP_NEAREST,[fn]:e.LINEAR_MIPMAP_LINEAR},I={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&er(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_r,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gr:_r),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,I[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,a,s){let c=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,a),u=a.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=an.getPrimaries(an.workingColorSpace),r=a.colorSpace===``?null:an.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let r=b(a.image,!1,i.maxTextureSize);r=pe(a,r);let f=o.convert(a.format,a.colorSpace),m=o.convert(a.type),h=T(a.internalFormat,f,m,a.normalized,a.colorSpace,a.isVideoTexture);L(c,a);let g,_=a.mipmaps,v=a.isVideoTexture!==!0,y=d.__version===void 0||l===!0,x=u.dataReady,w=D(a,r);if(a.isDepthTexture)h=E(a.format===ei,a.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,m,null));else if(a.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,m,g.data);a.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height),x&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(a,r,f,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,m,r.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],a.format!==1023){if(f!==null){if(v){if(x){if(a.layerUpdates.size>0){let r=he(g.width,g.height,a.format,a.type);for(let i of a.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else dn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,f,m,g.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],a.format===1023?v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,m,g.data):f===null?dn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(a.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,r.width,r.height,r.depth),x){if(a.layerUpdates.size>0){let t=he(r.width,r.height,a.format,a.type);for(let i of a.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,m,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,f,m,r.data)}else if(a.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,f,m,r.data);else if(a.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,f,m,null),t>>=1,i>>=1}}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,o;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),p.add(a),i.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{o=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,m,g):n.texImage2D(e.TEXTURE_2D,t,h,f,m,g);a.generateMipmaps=!1}else if(v){if(y){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,f,m,r);S(a)&&a.mipmapsAutoUpdate===!0&&C(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function se(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=T(a.internalFormat,s,l,a.normalized,a.colorSpace);fe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function R(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ne(i.depthTexture,0);let u=s.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)R(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?R(i.__webglFramebuffer[0],t,0):R(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(an.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&dn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):me(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&dn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&fe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),L(c,o),se(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),S(o)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=se,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):M(t))}g.clear(),p.clear()}}function of(e,t){return{convert:function(n,r=``){let i,a=an.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var sf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cf=`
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

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new m(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new d({vertexShader:sf,fragmentShader:cf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hn(new f(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends le{constructor(e,t){super();let n=this,r=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,g=null,v=null,b=typeof XRWebGLBinding<`u`,x=new lf,S={},C=t.getContextAttributes(),w=null,T=null,E=[],O=[],A=new a,j=null,M=null,te=new mr;te.viewport=new _;let N=new mr;N.viewport=new _;let ne=[te,N],F=new hr,re=null,I=null;function L(e){let t=O.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<E.length;e++){let t=O[e];t!==null&&(O[e]=null,E[e].disconnect(t))}re=null,I=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),g=null,p=null,f=null,r=null,T=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(j),e.setSize(A.width,A.height,!1),M!==null){let e=M.camera;e.fov=M.fov,e.zoom=M.zoom,e.updateProjectionMatrix(),M=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=O.indexOf(n);r>=0&&(O[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=O.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=O.length){O.push(n),r=e;break}else if(O[e]===null){O[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new h,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new h,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new h,E[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&dn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&dn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?g:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(a){if((r=a)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),C.xrCompatible!==!0&&await t.makeXRCompatible(),j=e.getPixelRatio(),e.getSize(A),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;C.depth&&(s=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?ei:P,a=C.stencil?ee:y);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new ue(p.textureWidth,p.textureHeight,{format:k,type:D,depthTexture:new i(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new ue(g.framebufferWidth,g.framebufferHeight,{format:k,type:D,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await r.requestReferenceSpace(c),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),F.near=N.near=te.near=t,F.far=N.far=te.far=n,(re!==F.near||I!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),re=F.near,I=F.far),F.layers.mask=e.layers.mask|6,te.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let i=e.parent,a=F.cameras;oe(F,i);for(let e=0;e<a.length;e++)oe(a[e],i);F.projectionMatrix.copy(te.projectionMatrix),F.projectionMatrixInverse.copy(te.projectionMatrixInverse),M===null&&e.isPerspectiveCamera&&(M={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=V*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,F,i)},this.getCamera=function(){return F},this.getFoveation=function(){if(p!==null||g!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(e){return S[e]};let se=null,ce=new ni;ce.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||s),v=i,d!==null){let t=d.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==F.cameras.length&&(F.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(g!==null)a=g.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=ne[n];o===void 0&&(o=new mr,o.layers.enable(n),o.viewport=new _,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(F.matrix.copy(o.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),i===!0&&F.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new m,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=O[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||s)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},df=new ft,ff=new z;ff.set(-1,0,0,0,1,0,0,0,1);function pf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(df.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ff),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ne(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function mf(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?dn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):dn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var hf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gf=null,_f=class{constructor(e={}){let{canvas:t=_n(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:g=D}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let b=g,x=new Set([te,st,gt]),S=new Set([D,y,ti,ee,T,F]),C=new Uint32Array(4),E=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,M=[],N=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,re=!1,I=null,L=null,ie=null,ae=null;this._outputColorSpace=s;let oe=0,ce=0,le=null,fe=-1,he=null,ge=new _,_e=new _,et=null,tt=new A(0),rt=0,it=t.width,at=t.height,ot=1,z=null,ct=null,lt=new _(0,0,it,at),ut=new _(0,0,it,at),dt=!1,B=new pe,pt=new de,mt=!1,ht=!1,_t=new ft,en=new R,tn=new _,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function on(){return le===null?ot:1}let V=n;function sn(e,n){return t.getContext(e,n)}let cn,ln,H,un,U,W,pn,mn,hn,gn,G,er,tr,nr,rr,ar,or,cr,lr,ur,dr,fr,pr;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gr,!1),t.addEventListener(`webglcontextrestored`,K,!1),t.addEventListener(`webglcontextcreationerror`,_r,!1),V===null){let t=`webgl2`;if((V=sn(t,e))===null)throw sn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mr()}catch(e){throw t.removeEventListener(`webglcontextlost`,gr,!1),t.removeEventListener(`webglcontextrestored`,K,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),me(`WebGLRenderer: `+e.message),e}function mr(){cn=new ha(V),cn.init(),dr=new of(V,cn),ln=new ra(V,cn,e,dr),H=new rf(V,cn),ln.reversedDepthBuffer&&h&&H.buffers.depth.setReversed(!0),L=V.createFramebuffer(),ie=V.createFramebuffer(),ae=V.createFramebuffer(),un=new eo(V),U=new nd,W=new af(V,cn,H,U,ln,dr,un),pn=new ma(P),mn=new ri(V),fr=new ta(V,mn),hn=new ga(V,mn,un,fr),gn=new no(V,hn,mn,fr,un),cr=new to(V,ln,W),rr=new ia(U),G=new td(P,pn,cn,ln,fr,rr),er=new pf(P,U),tr=new od,nr=new fd(cn),or=new ea(P,pn,H,gn,v,c),ar=new nf(P,gn,ln),pr=new mf(V,un,ln,H),lr=new na(V,cn,un),ur=new _a(V,cn,un),un.programs=G.programs,P.capabilities=ln,P.extensions=cn,P.properties=U,P.renderLists=tr,P.shadowMap=ar,P.state=H,P.info=un}b!==1009&&(ne=new io(b,t.width,t.height,o,r,i));let hr=new uf(P,V);function gr(e){e.preventDefault(),u(`WebGLRenderer: Context Lost.`),re=!0}function K(){u(`WebGLRenderer: Context Restored.`),re=!1;let e=un.autoReset,t=ar.enabled,n=ar.autoUpdate,r=ar.needsUpdate,i=ar.type;mr(),un.autoReset=e,ar.enabled=t,ar.autoUpdate=n,ar.needsUpdate=r,ar.type=i}function _r(e){me(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ei(e){let t=e.target;t.removeEventListener(`dispose`,ei),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){G.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&G.releaseShaderCache(e)})(e),U.remove(e)}(t)}function q(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),mt===!0&&rr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,J(e,t,r),e.side=0,e.needsUpdate=!0,J(e,t,r),e.side=2):J(e,t,r)}this.xr=hr,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(e){e!==void 0&&e!==ot&&(ot=e,this.setSize(it,at,!1))},this.getSize=function(e){return e.set(it,at)},this.setSize=function(e,n,r=!0){hr.isPresenting?dn(`WebGLRenderer: Can't change size while VR device is presenting.`):(it=e,at=n,t.width=Math.floor(e*ot),t.height=Math.floor(n*ot),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(it*ot,at*ot).floor()},this.setDrawingBufferSize=function(e,n,r){it=e,at=n,ot=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)me(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){dn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(lt)},this.setViewport=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),H.viewport(ge.copy(lt).multiplyScalar(on()).round())},this.getScissor=function(e){return e.copy(ut)},this.setScissor=function(e,t,n,r){e.isVector4?ut.set(e.x,e.y,e.z,e.w):ut.set(e,t,n,r),H.scissor(_e.copy(ut).multiplyScalar(on()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(e){H.setScissorTest(dt=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){ct=e},this.getClearColor=function(e){return e.copy(or.getClearColor())},this.setClearColor=function(){or.setClearColor(...arguments)},this.getClearAlpha=function(){return or.getClearAlpha()},this.setClearAlpha=function(){or.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=x.has(t)}if(e){let e=le.texture.type,t=S.has(e),n=or.getClearColor(),r=or.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,V.clearBufferuiv(V.COLOR,0,C)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,V.clearBufferiv(V.COLOR,0,E))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gr,!1),t.removeEventListener(`webglcontextrestored`,K,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),ne!==null&&ne.dispose(),or.dispose(),tr.dispose(),nr.dispose(),W.dispose(),U.dispose(),pn.dispose(),gn.dispose(),hn.dispose(),fr.dispose(),pr.dispose(),G.dispose(),hr.dispose(),hr.removeEventListener(`sessionstart`,ai),hr.removeEventListener(`sessionend`,oi),si.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=nn),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?P.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:an.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=pn.get(r.envMap||o,c),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=U.get(r),x=j.state.lights;if(mt===!0&&(ht===!0||e!==he)){let t=e===he&&r.id===fe;rr.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==rr.numPlanes||b.numIntersection!==rr.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===pi(j.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let T=b.currentProgram;(S===!0||C===!0)&&(T=C===!0?function(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=J(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):J(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,T,b));let E=!1,D=!1,k=!1,A=T.getUniforms(),M=b.uniforms;if(H.useProgram(T.program)&&(k=D=E=!0),r.id!==fe&&(fe=r.id,D=!0),E||he!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,en.setFromMatrixPosition(e.matrixWorld)),ln.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,k=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,x.state.sunShadowMap,W),x.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,x.state.directionalShadowMap,W),x.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,x.state.spotShadowMap,W),x.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,x.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,W),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,W));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&cr.update(i,n,T),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(gf===null&&(gf=new w(hf,16,16,sr,p),gf.name=`DFG_LUT`,gf.minFilter=nt,gf.magFilter=nt,gf.wrapS=l,gf.wrapT=l,gf.generateMipmaps=!1,gf.needsUpdate=!0),gf)),D){if(A.setValue(V,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&er.refreshFogUniforms(M,a),er.refreshMaterialUniforms(M,r,ot,at,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}fl.upload(V,mi(b),M,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fl.upload(V,mi(b),M,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pr.update(n,T),pr.bind(n,T)}}return T}(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,u=1;if(r.wireframe===!0){if((c=hn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,m=d.start*u,h=(d.start+d.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),c===null?f!=null&&(m=Math.max(m,0),h=Math.min(h,f.count)):(m=Math.max(m,0),h=Math.min(h,c.count));let g=h-m;if(g<0||g===1/0)return;fr.setup(i,r,s,n,c);let _,v=lr;if(c!==null&&(_=mn.get(c),(v=ur).setIndex(_)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*on()),v.setMode(V.LINES)):v.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*on()),i.isLineSegments?v.setMode(V.LINES):i.isLineLoop?v.setMode(V.LINE_LOOP):v.setMode(V.LINE_STRIP)}else i.isPoints?v.setMode(V.POINTS):i.isSprite&&v.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(cn.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mn.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=nr.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),ht=this.localClippingEnabled,(mt=rr.init(this.clippingPlanes,ht))===!0&&rr.setGlobalState(this.clippingPlanes,t),I!==null&&ar.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];q(o,n,t,e),r.add(o)}else q(i,n,t,e),r.add(i)}}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}cn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ii=null;function ai(){si.stop()}function oi(){si.start()}let si=new ni;function ci(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pt:B;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_t);let i=gn.update(e),a=e.material;a.visible&&k.push(e,i,a,n,tn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pt:B;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere.center)),tn.applyMatrix4(e.matrixWorld).applyMatrix4(_t)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,tn.z,s,t)}}else a.visible&&k.push(e,i,a,n,tn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ci(i[e],t,n,r)}function li(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),mt===!0&&rr.setGlobalState(P.clippingPlanes,n),r&&H.viewport(ge.copy(r)),i.length>0&&di(i,t,n),a.length>0&&di(a,t,n),o.length>0&&di(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function ui(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=cn.has(`EXT_color_buffer_half_float`)||cn.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ue(1,1,{generateMipmaps:!0,type:e?p:D,minFilter:fn,samples:Math.max(4,ln.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(tt),(rt=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),rn&&or.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),mt===!0&&rr.setGlobalState(P.clippingPlanes,r),di(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),cn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,fi(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(tt,rt),d!==void 0&&(r.viewport=d),P.toneMapping=u}function di(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&fi(o,t,n,s,l,c)}}function fi(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function pi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function J(e,t,n){t.isScene!==!0&&(t=nn);let r=U.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=G.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=G.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ei),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return hi(e,s),d}else s.uniforms=G.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=G.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rr.uniform),hi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=pi(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function mi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function hi(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gi(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ln.textureFormatReadable(e.format),t.__typeReadable=ln.textureTypeReadable(e.type)),t}si.setAnimationLoop(function(e){ii&&ii(e)}),typeof self<`u`&&si.setContext(self),this.setAnimationLoop=function(e){ii=e,hr.setAnimationLoop(e),e===null?si.stop():si.start()},hr.addEventListener(`sessionstart`,ai),hr.addEventListener(`sessionend`,oi),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){me(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;I!==null&&I.renderStart(e,t);let n=hr.enabled===!0&&hr.isPresenting===!0,r=ne!==null&&(le===null||n)&&ne.begin(P,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hr.enabled===!0&&hr.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(hr.cameraAutoUpdate===!0&&hr.updateCamera(t),t=hr.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,le),j=nr.get(e,N.length),j.init(t),j.state.textureUnits=W.getTextureUnits(),N.push(j),_t.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pt.setFromArrayCamera(t):B.setFromProjectionMatrix(_t,se,t.reversedDepth),ht=this.localClippingEnabled,mt=rr.init(this.clippingPlanes,ht),k=tr.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,hr.enabled===!0&&hr.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&ci(e,t,-1/0,P.sortObjects)}ci(e,t,0,P.sortObjects),k.finish(),I!==null&&I.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(z,ct),(rn=hr.enabled===!1||hr.isPresenting===!1||hr.hasDepthSensing()===!1)&&or.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),mt===!0&&rr.beginShadows();let i=j.state.shadowsArray;if(ar.render(i,e,t),mt===!0&&rr.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ui(n,r,e,i[t]);rn&&or.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];li(k,e,n,n.viewport)}}else r.length>0&&ui(n,r,e,t),rn&&or.render(e),li(k,e,t)}le!==null&&ce===0&&(W.updateMultisampleRenderTarget(le),W.updateRenderTargetMipmap(le)),r&&ne.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),fr.resetDefaultState(),fe=-1,he=null,N.pop(),N.length>0?(j=N[N.length-1],W.setTextureUnits(j.state.textureUnits),mt===!0&&rr.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,oe=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),et=e.scissorTest,H.viewport(ge),H.scissor(_e),H.setScissorTest(et),fe=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),et=e.scissorTest}else ge.copy(lt).multiplyScalar(ot).round(),_e.copy(ut).multiplyScalar(ot).round(),et=dt;if(n!==0&&(r=L),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ge),H.scissor(_e),H.setScissorTest(et),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=U.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=gi(o);if(u.__formatReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,dr.convert(c),dr.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=gi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,dr.convert(u),dr.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ir(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dr.convert(t.format),_=dr.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,ie),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){oe=0,ce=0,le=null,H.reset(),fr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return se}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}},ep=new URL(new URL(`music-BAQ7DIbi.mp3`,import.meta.url).href,``+import.meta.url).href,tp={start:26.9,end:50.9,crossfade:.3,volume:.35,fadeIn:3};function np(e,t){let n=t.sampleRate,r=Math.round(tp.start*n),i=Math.round(tp.end*n)-r,a=Math.round(tp.crossfade*n),o=e.createBuffer(t.numberOfChannels,i,n);for(let e=0;e<t.numberOfChannels;e++){let n=t.getChannelData(e),s=o.getChannelData(e);s.set(n.subarray(r,r+i));for(let e=0;e<a;e++){let t=e/a*(Math.PI/2);s[e]=s[e]*Math.sin(t)+n[r+i+e]*Math.cos(t)}}return o}var rp=e=>Math.min(1,Math.max(0,e)),ip=e=>-e*22,Y={halfWidth:2.5,waterY:-.62,pondTopY:-.12},ap={halfWidth:60,thickness:1.4},op=[{x:-5,z:1.6},{x:-7.9,z:-1},{x:-5.6,z:-4.2},{x:-8.6,z:3.9},{x:-9.3,z:-5}],sp={z:-1.2,halfWidth:2.9,dropZ:.1},cp={minZ:-15.5},lp={x:-3.7,z:4.9},up={x:.1,z:2.9},dp={wallZ:-7.2,wallFromX:-8.6,wallToX:-3.1,trailX:-4.4,farZ:-20},fp={x:-2.1,y:1.1,z:-1},{upgrades:pp,shop:mp}=K,hp=1e300;function gp(e,t){let{linear:n,power:r}=pp[e];return(1+n*t)*r**t}var _p=(e,[t,n])=>t+(n-t)*e.random(),em=(e,[t,n])=>Math.floor(_p(e,[t,n+1]));function tm(e){let t=1+e.shop.charm*mp.charm.bonus;return t*=1+e.shop.goldenBeaver*K.beaver.goldenWoodBonus,e.boosts.wood>0&&(t*=mp.woodBoost.multiplier),e.boosts.sunny>0&&(t*=K.rewards.sunnyMultiplier),t}function nm(e){let{speciesWood:t,oakGradeWood:n}=K.tree,r=t.length-1;return e<=r?t[e]:t[r]*n**(e-r)}function rm(e,t){return tm(e)*nm(t.upgrades.species)*gp(`decor`,t.upgrades.decor)*K.dam.tierWoodBonus**t.upgrades.tiers}function im(e,t){return K.click.baseWood*gp(`axe`,e.upgrades.axe)*rm(e,t)}function am(e){let{maxVisibleCrew:t,strengthPerExtraCrew:n}=K.beaver;return 1+n*Math.max(0,e.upgrades.crew-t)}var om=e=>e<1e9?Math.round(e*1e6)/1e6:Math.min(hp,e);function sm(e,t,n=!1){let{state:r}=e;r.wood=om(r.wood+t),r.totals.wood=Math.min(hp,r.totals.wood+t),n&&(e.autoWood+=t)}function cm(e,t,n){t<=0||(e.state.acorns+=t,e.emit(`acorns`,t,n))}function lm(e,t,n){let r=Math.min(t,Math.floor(e.state.acornBucket));return e.state.acornBucket-=r,cm(e,r,n),r}var{dam:um}=K,dm=()=>({level:0,progress:0}),fm=e=>Math.min(1e300,um.baseCost*um.growth**e),pm=e=>Math.floor(e.level/um.milestoneInterval);function mm(e,t){let n=e.boosts.sunny>0?K.rewards.sunnyMultiplier:1;return gp(`reinforcement`,t.upgrades.reinforcement)*n}var hm=(e,t)=>um.pointsPerLog*mm(e,t)*am(t),gm=(e,t)=>t.upgrades.foreman===0?0:um.foremanPointsPerSecond*mm(e,t)*am(t),_m=(e,t)=>um.clickPoints*mm(e,t)*gp(`repairs`,t.upgrades.repairs);function eh(e,t,n){let{dam:r}=t;r.progress+=n;let i=fm(r.level);for(;r.progress>=i;)r.progress-=i,r.level+=1,i=fm(r.level),e.emit(`damLevel`,t,r.level),r.level%um.milestoneInterval===0&&e.emit(`milestoneReady`,t,r.level)}var{tree:th}=K,nh=()=>op.map(()=>({hp:th.hp,growth:1,golden:!1})),rh=e=>e.growth>=1;function ih(e,t){return th.wood*gp(`fertilizer`,t.upgrades.fertilizer)*rm(e,t)}function ah(e,t,n,r){n.growth=1,n.hp=th.hp,n.golden=e.random()<th.goldenChance*K.theme[ot(t.plot)].acornChance,e.emit(`treeGrown`,t,r)}function oh(e,t,n,r,i,a=0){let o=t.trees[n];if(!rh(o)||(o.hp-=r,e.emit(`treeHit`,t,n,i,a),o.hp>0))return;let s=ih(e.state,t)*(i?1:am(t));sm(e,s,!i),e.state.totals.trees+=1,o.golden&&lm(e,em(e,th.goldenAcorns),`golden tree`),t.logs[n]+=th.logs,o.growth=0,o.hp=0,e.emit(`treeFall`,t,n,s,i)}var{beaver:sh}=K;function ch(e,t){return{role:e,job:`auto`,slot:t,phase:`idle`,elapsed:0,duration:0,tree:-1,load:0,boost:0,fromX:up.x,fromZ:up.z,toX:up.x,toZ:up.z}}function lh(e,t){let n=0;for(let r=0;r<e.expeditions.length;r++){let i=e.expeditions[r];!i.byScout&&i.home===t.plot&&(n+=1)}return Math.max(0,t.upgrades.crew-n)}var uh=(e,t)=>e.reduce((e,n)=>e+ +(n.role===t),0);function dh(e,t){let{units:n,jobs:r}=t,i=Math.min(sh.maxVisibleCrew,lh(e.state,t));for(let[r,a]of[[`crew`,i],[`lumberjack`,t.upgrades.lumberjack]]){for(let i=uh(n,r);i<a;i++)n.push(ch(r,n.length)),e.emit(`beaverArrived`,t,n.length-1);for(let e=uh(n,r);e>a;e--)n.splice(n.findLastIndex(e=>e.role===r),1)}let a=0;n.forEach((e,t)=>{e.slot=t,e.role===`crew`&&(e.job=a<r.chop?`chop`:a<r.chop+r.carry?`carry`:`auto`,a+=1)})}function fh(e,t){let n=sh.walkSpeed*gp(`swim`,e.upgrades.swim);return t?n*sh.foremanCarrySpeed*K.theme[ot(e.plot)].carrySpeed:n}function ph(e,t,n,r,i){t.fromX=t.toX,t.fromZ=t.toZ,t.toX=r,t.toZ=i,t.phase=n,t.elapsed=0;let a=Math.hypot(t.toX-t.fromX,t.toZ-t.fromZ);t.duration=Math.max(.05,a/fh(e,n===`toDam`))}function mh(e,t,n){e.phase=t,e.elapsed=0,e.duration=n}var hh=e=>e.phase===`toTree`||e.phase===`chop`,gh=e=>e.phase===`toLogs`||e.phase===`load`;function _h(e,t,n){let r=0;for(let i=0;i<e.length;i++)e[i].tree===t&&n(e[i])&&(r+=1);return r}var eg=e=>1+e.upgrades.capacity;function tg(e,t,n,r){let i=.5+t.slot*2.4,a=r===`toTree`?.85:1.25;t.tree=n,ph(e,t,r,op[n].x+Math.cos(i)*a,op[n].z+Math.sin(i)*a)}function ng(e,t){if(t.role===`crew`&&t.job!==`chop`){let n=function(e){let t=-1,n=0;for(let r=0;r<e.logs.length;r++){let i=e.logs[r]-_h(e.units,r,gh)*eg(e);i>n&&(n=i,t=r)}return t}(e);if(n>=0)return tg(e,t,n,`toLogs`),!0}if(t.role===`lumberjack`||t.job!==`carry`){let n=function(e){let t=-1,n=1/0;for(let r=0;r<e.trees.length;r++){if(!rh(e.trees[r]))continue;let i=_h(e.units,r,hh);i<n&&(n=i,t=r)}return t}(e);if(n>=0)return tg(e,t,n,`toTree`),!0}return!1}var rg=e=>sh.chopSeconds/(e.role===`lumberjack`?sh.lumberjackSpeed:1);function ig(e,t,n){switch(n.phase){case`toTree`:mh(n,`chop`,rg(n));break;case`chop`:oh(e,t,n.tree,1,!1),rh(t.trees[n.tree])?mh(n,`chop`,rg(n)):n.phase=`idle`;break;case`toLogs`:mh(n,`load`,sh.handleSeconds);break;case`load`:n.load=Math.min(eg(t),t.logs[n.tree]),t.logs[n.tree]-=n.load,n.load>0?ph(t,n,`toDam`,-2+n.slot%5*.55,sp.dropZ):n.phase=`idle`;break;case`toDam`:mh(n,`drop`,sh.handleSeconds);break;case`drop`:{let r=n.load*sh.logWood*gp(`fertilizer`,t.upgrades.fertilizer)*rm(e.state,t)*am(t),i=n.load*hm(e.state,t);n.load=0,n.phase=`idle`,sm(e,r,!0),e.emit(`delivered`,t,r,i,n),eh(e,t,i)}}}var{raid:ag}=K,og=()=>({phase:`calm`,timer:ag.firstDelaySeconds,target:0,kind:`fox`,count:0,hp:0,maxHp:0,bite:0,wall:0,maxWall:0,hunger:0,lost:0,maxLost:0,faced:0}),sg=e=>e.status===`ready`&&e.dam.level>=ag.unlockDamLevel,cg=(e,t)=>sg(t)&&t.upgrades.foreman>0&&lh(e,t)>ag.safeCrew,lg=e=>e.raid.phase===`calm`?void 0:e.settlements[e.raid.target],ug=(e,t)=>e.raid.phase===`fight`&&e.settlements[e.raid.target]===t,dg=e=>e.maxHp>0?Math.ceil(e.hp/e.maxHp*e.count-1e-9):0;function fg(e,t){let n=Math.max(0,Math.min(t.dam.level-ag.unlockDamLevel,e.raid.faced*ag.levelsPerRaid)),r=ag.kinds.findLast(e=>n>=e.fromLevel);return{kind:r.id,count:Math.min(r.maxCount,r.minCount+Math.floor((n-r.fromLevel)/r.levelsPerExtra)),hp:ag.baseHp+ag.hpPerLevel*n,bite:ag.baseBite+ag.bitePerLevel*n}}var pg=e=>e.upgrades.palisade*ag.wallPerLevel,mg=(e,t)=>t.upgrades.warrior*ag.warriorPower+Math.min(K.beaver.maxVisibleCrew,lh(e,t))*ag.crewPower;function hg(e,t,n){let r=pg(t);return{hp:n.hp,maxHp:n.hp,bite:n.bite,wall:r,maxWall:r,hunger:0,lost:0,maxLost:function(e,t){let n=lh(e,t);return Math.max(0,Math.min(Math.ceil(n*ag.maxLostShare),n-ag.safeCrew))}(e,t),timer:ag.fightSeconds}}function gg(e,t,n){if(e.timer=Math.max(0,e.timer-n),e.hp=Math.max(0,e.hp-t*n),e.hp===0)return 0;let r=n;if(e.wall>0){let t=e.wall/e.bite;e.wall=Math.max(0,e.wall-e.bite*n),r=Math.max(0,n-t)}if(e.hunger+=r,e.hunger<ag.secondsPerStrike)return 0;e.hunger-=ag.secondsPerStrike;let i=Math.min(Math.ceil(e.maxLost/ag.strikesToMax),e.maxLost-e.lost);return e.lost+=i,i}var _g=e=>e.hp===0||e.timer===0||e.maxLost>0&&e.lost>=e.maxLost;function e_(e,t){let n=hg(e,t,fg(e,t)),r=mg(e,t);for(;!_g(n);)gg(n,r,.25);return n.lost}var X={box:new o(1,1,1),cone:new e(1,1,7),disc:new M(1,1,1,9),trunk:new M(.72,1,1,7),log:new M(1,1,1,6),blob:new ar(1,1),rock:new ar(1,0),ring:new ur(.82,1,20).rotateX(-Math.PI/2)},t_={solid:new et({vertexColors:!0,flatShading:!0}),glow:new H({vertexColors:!0}),instanced:new et({flatShading:!0}),instancedGlow:new H,mist:new H({vertexColors:!0,transparent:!0,opacity:.32,depthWrite:!1})},n_=new Map,r_=new ft,i_=new R,a_=new t,o_=new oe,s_=new R,c_=[new R,new R,new R],l_=new R,u_=new R,d_=new A,f_=class{positions=[];normals=[];colors=[];add(e,t,[n,r,i],a,[o,s,c]=[0,0,0]){var l;let[u,d,f]=typeof a==`number`?[a,a,a]:a;r_.compose(i_.set(n,r,i),a_.setFromEuler(o_.set(o,s,c)),s_.set(u,d,f)),d_.setHex(t);let p=((l=n_.get(e))||(l=(e.index?e.toNonIndexed():e).getAttribute(`position`).array,n_.set(e,l)),l);for(let e=0;e<p.length;e+=9){for(let t=0;t<3;t++)c_[t].fromArray(p,e+t*3).applyMatrix4(r_);l_.subVectors(c_[1],c_[0]),u_.subVectors(c_[2],c_[0]),l_.cross(u_).normalize();for(let e=0;e<3;e++)this.positions.push(c_[e].x,c_[e].y,c_[e].z),this.normals.push(l_.x,l_.y,l_.z),this.colors.push(d_.r,d_.g,d_.b)}return this}get isEmpty(){return this.positions.length===0}build(){let e=new L;return e.setAttribute(`position`,new fr(new Float32Array(this.positions),3)),e.setAttribute(`normal`,new fr(new Float32Array(this.normals),3)),e.setAttribute(`color`,new fr(new Float32Array(this.colors),3)),e.computeBoundingSphere(),e}};function p_(e,{cast:t=!0,receive:n=!0}={}){let r=new hn(e,t_.solid);return r.castShadow=t,r.receiveShadow=n,r}var m_=new Map;function h_(e){let t=m_.get(e);return t||(t=new A(e),m_.set(e,t)),t}var g_=(e,t,n)=>e+(t-e)*n,__=(e,t)=>1-Math.exp(-e*t),e1=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function t1(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296};return{next:n,range:(e,t)=>e+(t-e)*n()}}var n1=11,r1=(e,t)=>e>-11.4&&e<9&&t>-9.4&&t<8.6,i1=(e,t,n)=>op.some(r=>Math.hypot(r.x-e,r.z-t)<n),a1={pine(e,t,n,r,i,a){e.add(X.trunk,t.bark,[n,.35*i,r],[.18*i,.7*i,.18*i]).add(X.cone,t.pine,[n,1.4*i,r],[1.05*i,1.8*i,1.05*i],[0,a,0]).add(X.cone,t.pine,[n,2.35*i,r],[.75*i,1.6*i,.75*i],[0,a,0])},round(e,t,n,r,i,a){let o=a>1.6?t.leafGold:t.leafCoral;e.add(X.trunk,t.bark,[n,.6*i,r],[.16*i,1.2*i,.16*i]).add(X.blob,o,[n,1.75*i,r],[.95*i,.85*i,.95*i],[0,a,0]).add(X.rock,o,[n+.6*i,1.4*i,r+.3*i],[.5*i,.45*i,.5*i],[0,a,0])},bare(e,t,n,r,i,a){e.add(X.trunk,t.stone,[n,.9*i,r],[.17*i,1.8*i,.17*i],[.08,a,.06]).add(X.trunk,t.stone,[n+.25*i,1.5*i,r],[.07*i,.8*i,.07*i],[0,a,-.8]).add(X.trunk,t.stone,[n-.2*i,1.3*i,r],[.06*i,.6*i,.06*i],[0,a,.9])}},o1={forest:[`pine`,`pine`,`pine`,`round`],swamp:[`round`,`bare`,`pine`,`bare`],river:[`round`,`pine`,`round`,`pine`]},s1={forest(e,t,n){for(let r=0;r<16;r++){let r=-n.range(4.2,13),i=n.range(-n1,n1);if(i1(r,i,.9))continue;let a=n.range(.7,1.3);e.add(X.trunk,t.cream,[r,.11*a,i],[.06*a,.22*a,.06*a]).add(X.cone,t.leafCoral,[r,.27*a,i],[.17*a,.16*a,.17*a])}},swamp(e,t,n){for(let r=0;r<13;r++){let i=n.range(-2,2),a=n.range(1.6,n1),o=n.range(.2,.38);e.add(X.disc,t.pine,[i,Y.waterY+.02,a],[o,.03,o],[0,r,0]),r%3==0&&e.add(X.rock,t.cream,[i,Y.waterY+.1,a],[.13,.1,.13])}for(let r=0;r<34;r++){let i=r%2?1:-1,a=i*n.range(2.15,2.6),o=n.range(-n1,n1);if(o>-3&&o<1.5)continue;let s=n.range(.7,1.2);e.add(X.box,t.grassDeep,[a,s/2-.45,o],[.05,s,.05],[.06,0,i*.08]).add(X.log,t.bark,[a,s-.4,o],[.06,.24,.06])}},river(e,t,n){for(let n=-5;n<=5;n++){let r=n*.58;e.add(X.box,n%2?t.sand:t.bark,[r,.62-r*r*.055,8.4],[.5,.1,1.15],[0,0,-r*.11])}for(let n of[-.55,.55]){for(let r of[-2.6,-.9,.9,2.6])e.add(X.box,t.bark,[r,.9-r*r*.055,8.4+n],[.1,.6,.1]);for(let r of[-1.75,0,1.75])e.add(X.box,t.bark,[r,1.14-r*r*.055,8.4+n],[1.8,.07,.07],[0,0,-r*.11])}for(let[n,r]of[[3.6,1],[-10,1.25]])e.add(X.rock,t.stone,[3.7,.35*r,n-.8],[1.1*r,.9*r,.8],[0,.4,0]).add(X.rock,t.stone,[3.8,.35*r,n+.85],[+r,.75*r,.7],[0,1.4,0]).add(X.box,t.water,[3.6,.42*r,n],[1.7,.12,.9]).add(X.box,t.cream,[2.62,.42*r-.5,n],[.28,1.05,.8],[0,0,-.12]).add(X.blob,t.cream,[2.3,Y.waterY,n],[.42,.13,.6]);for(let r=0;r<9;r++){let i=n.range(.2,.45),a=n.range(2,n1);e.add(X.rock,t.stone,[n.range(-2.3,2.3),Y.waterY+i*.2,a],[i*1.2,i,i],[0,r,0])}}},c1=[function(e,t,n,r,i){e.add(X.blob,t.leafCoral,[n,.22*i,r],[.32*i,.24*i,.32*i]).add(X.box,t.pine,[n,.5*i,r],[.07,.16,.07])},function(e,t,n,r,i){e.add(X.blob,t.stone,[n,.14*i,r],[.36*i,.17*i,.32*i]).add(X.blob,t.stone,[n,.4*i,r],[.26*i,.14*i,.24*i]).add(X.blob,t.cream,[n,.6*i,r],[.17*i,.1*i,.15*i])},function(e,t,n,r,i){for(let[a,o]of[[0,0],[.24,.12],[-.2,.16],[.06,.32]])e.add(X.box,t.pine,[n+a,.16*i,r+o],[.04,.32*i,.04]).add(X.cone,t.leafCoral,[n+a,.38*i,r+o],[.1,.18,.1],[Math.PI,0,0])}];function l1(e){let t=e>=0?ot(e):`forest`,n=en(Math.max(0,e)),r=t1(1e3+e*97),i=new N;i.position.z=ip(e);let a=new f_;{let t=en(Math.max(0,e+1));for(let e of[-1,1]){let i=ap.halfWidth-Y.halfWidth;a.add(X.box,n.grass,[e*(Y.halfWidth+i/2),-ap.thickness/2,0],[i,ap.thickness,22]);for(let t=-n1+.6;t<n1;t+=r.range(1.3,2)){let i=r.range(1.1,1.7),o=e*(Y.halfWidth+i-r.range(.2,.6)),s=[0,r.range(0,3),0],c=i+r.range(.2,.36);a.add(X.disc,n.grass,[o,-.5,t],[i,1,i],s),a.add(X.disc,n.sand,[o,-.78,t],[c,1,c],s)}for(let n=Y.halfWidth+2.4;n<34;n+=r.range(2.2,3.6)){let i=r.range(1.6,3);a.add(X.disc,t.grass,[e*n,-.49,-n1],[i,1,i],[0,r.range(0,3),0])}}a.add(X.box,n.water,[0,Y.waterY-.5,0],[Y.halfWidth*2+5,1,22])}let o=new f_;(function(e,t,n,r){let i=o1[n];for(let n=0;n<58;n++){let a=(n%5<3?-1:1)*r.range(4.6,31),o=r.range(-n1,n1);if(r1(a,o)||Math.abs(a)<9&&r.next()<.6)continue;let s=r.range(.75,1.3)*(Math.abs(a)<9?.75:1);a1[i[Math.floor(r.next()*i.length)]](e,t,a,o,s,r.range(0,3))}})(o,n,t,r),function(e,t,n){for(let r=0;r<90;r++){let i=(n.next()<.6?-1:1)*n.range(Y.halfWidth+1.4,16),a=n.range(-n1,n1),o=[0,n.range(0,3),0],s=n.next();if(!(i1(i,a,1.7)||Math.hypot(i-lp.x,a-lp.z)<1.5)){if(s<.17){if(r1(i,a)&&i1(i,a,2.6))continue;let r=n.range(.28,.55);e.add(X.blob,t.grassDeep,[i,r*.5,a],[r*1.2,r,r*1.2],o)}else if(s<.33){let r=n.range(.1,.26);e.add(X.rock,t.stone,[i,r*.4,a],[r*1.3,r,r],o)}else{let s=n.range(.16,.3);e.add(X.box,t.grassDeep,[i,s/2,a],[.03,s,.03]).add(X.rock,r%3?t.cream:t.leafCoral,[i,s,a],[.085,.06,.085],o)}}}}(o,n,r),s1[t](o,n,r);let s=or(Math.max(0,e));if(s>0){let e=c1[(s-1)%c1.length];for(let t=0;t<12;t++){let i=(t%3?-1:1)*r.range(4.4,12),a=r.range(-n1,n1);i1(i,a,1.4)||e(o,n,i,a,r.range(.8,1.5))}}let c=p_(a.build(),{cast:!1}),l=p_(o.build());i.add(c,l);let u=null;if(t===`swamp`){let e=new f_;for(let t=0;t<9;t++)e.add(X.blob,n.cream,[r.range(-13,9),r.range(.3,.8),r.range(-n1,n1)],[r.range(1.6,3),r.range(.22,.4),r.range(.7,1.2)]);u=new hn(e.build(),t_.mist),i.add(u)}return{group:i,update(e){u&&(u.position.x=Math.sin(e*.12)*1.6)},dispose(){i.removeFromParent(),c.geometry.dispose(),l.geometry.dispose(),u?.geometry.dispose()}}}var u1=un.map(e=>({...e,tint:new A(e.tint),sun:new A(e.sun),fill:new A(e.fill)}));function d1(e,t,n){e.add(X.blob,t,[0,.36,-.05],[.31,.33,.38]).add(X.blob,n,[0,.33,.13],[.22,.25,.24]).add(X.blob,t,[0,.66,.2],[.25,.23,.25]).add(X.rock,t,[-.18,.85,.12],.075).add(X.rock,t,[.18,.85,.12],.075).add(X.blob,n,[0,.6,.38],[.14,.1,.1]).add(X.rock,G.ink,[0,.67,.46],.05).add(X.box,G.cream,[0,.51,.45],[.09,.09,.03]).add(X.rock,G.ink,[-.12,.73,.38],.038).add(X.rock,G.ink,[.12,.73,.38],.038).add(X.blob,G.ink,[0,.16,-.56],[.2,.05,.3],[.25,0,0]).add(X.blob,G.ink,[-.16,.05,.12],[.1,.05,.15]).add(X.blob,G.ink,[.16,.05,.12],[.1,.05,.15])}var f1={lumberjack:e=>e.add(X.disc,G.leafCoral,[0,.88,.16],[.21,.1,.21]).add(X.blob,G.leafCoral,[0,.95,.15],[.19,.12,.19]).add(X.rock,G.cream,[0,1.08,.15],.06),foreman:e=>e.add(X.disc,G.leafGold,[0,.86,.2],[.3,.03,.32]).add(X.blob,G.leafGold,[0,.89,.17],[.23,.17,.23]).add(X.box,G.cream,[0,1.02,.17],[.06,.08,.36]),warrior:e=>e.add(X.blob,G.stone,[0,.85,.15],[.25,.2,.26]).add(X.disc,G.ink,[0,.82,.16],[.27,.04,.28]).add(X.box,G.leafCoral,[0,1.08,.1],[.06,.18,.36]),scout:e=>e.add(X.disc,G.pine,[0,.87,.17],[.33,.03,.33]).add(X.cone,G.pine,[0,.98,.16],[.2,.24,.2]).add(X.box,G.leafCoral,[0,.45,-.38],[.34,.34,.18]).add(X.log,G.cream,[0,.66,-.38],[.08,.36,.08],[0,0,Math.PI/2]),partyHats:e=>e.add(X.cone,G.water,[0,1.02,.16],[.14,.36,.14]).add(X.rock,G.leafGold,[0,1.22,.16],.06),flowerCrowns(e){e.add(X.disc,G.pine,[0,.87,.17],[.2,.035,.2]);let t=[G.leafCoral,G.cream,G.water,G.leafGold];for(let n=0;n<8;n++){let r=n/8*Math.PI*2;e.add(X.rock,t[n%t.length],[Math.cos(r)*.19,.9,.17+Math.sin(r)*.19],.065)}},topHats:e=>e.add(X.disc,G.ink,[0,.88,.17],[.25,.035,.25]).add(X.disc,G.ink,[0,1.04,.17],[.16,.3,.16]).add(X.disc,G.leafCoral,[0,.93,.17],[.168,.06,.168])},p1=e=>e.add(X.disc,G.leafCoral,[0,.5,.1],[.315,.085,.31]).add(X.box,G.leafCoral,[.13,.39,.39],[.1,.22,.05],[-.1,0,.15]).add(X.box,G.cream,[.146,.3,.405],[.105,.04,.055],[-.1,0,.15]),m1={crew:()=>{},baby:()=>{},lumberjack(e){f1.lumberjack(e),e.add(X.log,G.sand,[.34,.5,.2],[.028,.6,.028],[.5,0,0]).add(X.box,G.stone,[.34,.74,.38],[.05,.14,.2],[.5,0,0])},foreman(e){f1.foreman(e),e.add(X.box,G.water,[-.36,.42,.16],[.03,.26,.4],[.2,0,.15]).add(X.box,G.cream,[-.38,.44,.16],[.02,.03,.3],[.2,0,.15]).add(X.box,G.cream,[-.38,.36,.13],[.02,.03,.22],[.2,0,.15])},warrior(e){f1.warrior(e),e.add(X.disc,G.leafCoral,[-.34,.42,.24],[.27,.06,.27],[Math.PI/2,0,.5]).add(X.rock,G.leafGold,[-.35,.42,.3],.08)},scout(e){f1.scout(e)}},h1=new Map;function g1(e,{golden:t=!1,hat:n=``,scarves:r=!1,sunglasses:i=!1}={}){let a=e===`crew`||e===`baby`?n:``,o=`${e}/${t}/${a}/${r}/${i}`;if(!h1.has(o)){let n=new f_;t?d1(n,G.leafGold,G.cream):e===`baby`?d1(n,G.sand,G.cream):d1(n,G.bark,G.sand),m1[e](n),a&&f1[a]?.(n),r&&p1(n),i&&function(e){for(let t of[-.11,.11])e.add(X.disc,G.ink,[t,.73,.43],[.09,.03,.075],[Math.PI/2,0,0]).add(X.rock,G.cream,[t-.03,.75,.45],.018);e.add(X.box,G.ink,[0,.75,.44],[.08,.02,.02])}(n),h1.set(o,n.build())}return h1.get(o)}var _1=new f_().add(X.log,G.sand,[0,0,0],[.032,1.35,.032]).add(X.cone,G.stone,[0,.745,0],[.075,.24,.075]).build();function e0(e,[t,n,r],i,a,[o,s,c],l=G.bark,u=G.sand){e.add(X.log,l,[t,n,r],[a,i,a],[o,s,c]),e.add(X.log,u,[t,n,r],[a*.72,i+.03,a*.72],[o,s,c])}var t0=[0,0,Math.PI/2],n0=[1,2,3].map(e=>{let t=new f_,n=[[0,0],[0,.22],[.18,.11]];for(let r=0;r<e;r++)e0(t,[0,.78+n[r][0],-.2-n[r][1]],.85,.11,t0);return t.build()}),r0=(()=>{let e=new f_;return e0(e,[0,0,0],1.7,.34,t0,G.leafGold,G.cream),e.add(X.log,G.cream,[-.4,0,0],[.355,.12,.355],t0),e.add(X.log,G.cream,[.4,0,0],[.355,.12,.355],t0),e.build()})(),i0=Math.PI*2,a0={x:.36,y:.72,z:.24,tilt:.35},o0=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function s0(e,t=1){let n=new N,r=p_(g1(e)),i=p_(n0[0]);i.visible=!1,r.add(i);let a=e===`warrior`?p_(_1):null;a&&r.add(a),n.add(r),n.scale.setScalar(t);let o=e,s=!1,c=``,l=!1,u=!1,d=0,f=!1,p=0;return{group:n,x:0,y:0,z:0,setLook(e,t,n=!1){let{hat:i}=t,a=t.scarves>0,d=t.sunglasses>0;(e!==o||n!==s||i!==c||a!==l||d!==u)&&(o=e,s=n,c=i,l=a,u=d,r.geometry=g1(e,{golden:n,hat:i,scarves:a,sunglasses:d}))},setLoad(e){i.visible=e>0,e>0&&(i.geometry=n0[Math.min(e,3)-1])},jump(){p=1},place(e,t,r,i,a,o){if(Math.hypot(a-t,o-i)>.02){let n=(Math.atan2(a-t,o-i)-d)%i0;n>Math.PI&&(n-=i0),n<-Math.PI&&(n+=i0),d+=n*(f?__(9,e):1)}this.x=t,this.y=f?g_(this.y,r,__(10,e)):r,this.z=i,f=!0,p=Math.max(0,p-e*2.2),n.position.set(t,this.y+Math.sin(p*Math.PI)*.55,i),n.rotation.y=d},pose(e,t){let n=0,i=0,o=0,s=0,c=0,l=0,u=0;if(e===`walk`)o=Math.abs(Math.sin(t*9))*.09,i=Math.sin(t*9)*.09;else if(e===`swim`)n=.12+Math.sin(t*5)*.05,i=Math.sin(t*3)*.06;else if(e===`chop`||e===`hammer`){let r=t*(e===`hammer`?1.6:1.2)%1;n=r<.7?r/.7*-.22:.34*Math.sin((r-.7)/.3*Math.PI)}else if(e===`handle`)n=.4;else if(e===`guard`)o=Math.max(0,Math.sin(t*1.8))*.02,i=Math.sin(t*.9)*.03;else if(e===`thrust`){let e=o0(0,.4,t)-o0(.45,.56,t),r=o0(.45,.56,t)-o0(.72,1,t);c=r*.18-e*.14,n=r*.24-e*.14,s=-e*.3,o=Math.sin(o0(.45,.62,t)*Math.PI)*.08,l=o0(.1,.4,t)-o0(.75,1,t),c+=r*.04}else if(e===`block`){let e=o0(.25,.48,t)-o0(.78,1,t),r=Math.sin(o0(.54,.74,t)*Math.PI);s=e*.5,n=e*.1-r*.32,c=-r*.16,i=r*.08}else e===`cheer`?(o=Math.abs(Math.sin(t*i0))*.3,u=o0(0,.15,t)-o0(.85,1,t),n=-.16*u):n=-.5+Math.sin(t*1.4)*.04;r.rotation.set(n,s,i),r.position.set(0,o,c),a&&(a.position.set(a0.x,a0.y-l*.2+u*.38,a0.z+l*.22),a.rotation.x=g_(a0.tilt,1.5,l)*(1-u*.7))}}}var{goldenLog:c0,babies:l0}=K.events,u0=new ft,d0=new R,f0=new t,p0=new oe,m0=new R;function h0(e,t,n,r){let i=new U(t,n,e);i.instanceMatrix.setUsage(g),i.frustumCulled=!1,i.castShadow=r,u0.makeScale(0,0,0);for(let t=0;t<e;t++)i.setMatrixAt(t,u0),i.setColorAt(t,h_(0));let a=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),c=new Float32Array(e),l=new Float32Array(e),u=new Float32Array(e),d=new Float32Array(e),f=new Float32Array(e),p=new Float32Array(e),m=new Float32Array(e),h=new Float32Array(e),_=0;return{mesh:i,spawn(t,n,r,g,v,y,b,x,S,C){let w=_;_=(_+1)%e,a[w]=t,o[w]=n,s[w]=r,c[w]=g,l[w]=v,u[w]=y,d[w]=f[w]=S,p[w]=x,m[w]=(Math.random()-.5)*16,h[w]=C,i.setColorAt(w,h_(b)),i.instanceColor.needsUpdate=!0},update(t,n){let r=!1;for(let g=0;g<e;g++){if(d[g]<=0)continue;r=!0,d[g]-=t,l[g]-=h[g]*t,a[g]+=c[g]*t,o[g]+=l[g]*t,s[g]+=u[g]*t;let e=Math.max(0,d[g]/f[g]),_=d[g]<=0?0:p[g]*Math.min(1,e*2.5);f0.setFromEuler(p0.set(n*m[g],n*m[g]*.7,0)),u0.compose(d0.set(a[g],o[g],s[g]),f0,m0.set(_,_,_)),i.setMatrixAt(g,u0)}r&&(i.instanceMatrix.needsUpdate=!0)}}}var g0=e=>(Math.random()-.5)*2*e;function _0(e,{fur:t,belly:n,bulk:r=1,snout:i=.3,legs:a=.4}){let o=a+.24*r;e.add(X.blob,t,[0,o,-.1],[.27*r,.28*r,.55]).add(X.blob,n,[0,o-.05,.22],[.23*r,.25*r,.26]).add(X.blob,t,[0,o+.3,.52],[.24*r,.22*r,.24]).add(X.box,n,[0,o+.22,.68+i/2],[.17*r,.13,i]).add(X.rock,G.ink,[0,o+.27,.69+i],.055).add(X.box,G.cream,[0,o+.14,.64+i],[.12,.06,.05]);for(let n of[-1,1]){e.add(X.rock,G.leafGold,[n*.12*r,o+.38,.7],.042).add(X.box,G.ink,[n*.12*r,o+.45,.7],[.12,.03,.05],[0,0,n*.45]);for(let i of[-.42,.26])e.add(X.trunk,t,[n*.16*r,a/2,i],[.075*r,a+.1,.075*r])}}function ev(e,t,n){for(let r of[-1,1])e.add(X.cone,t,[r*.14,n,.46],[.08,.24,.06],[0,0,-r*.15])}var tv={fox(e){_0(e,{fur:G.leafCoral,belly:G.cream,bulk:.85,snout:.26,legs:.32}),ev(e,G.leafCoral,1.02),e.add(X.blob,G.leafCoral,[0,.6,-.85],[.14,.14,.36],[.35,0,0]).add(X.blob,G.cream,[0,.72,-1.16],[.1,.1,.15],[.35,0,0])},wolf(e){_0(e,{fur:G.ink,belly:G.stone,bulk:1.05,snout:.34,legs:.48}),ev(e,G.ink,1.27),e.add(X.blob,G.stone,[0,.92,.15],[.26,.2,.3]).add(X.blob,G.ink,[0,.6,-.8],[.09,.09,.34],[-.45,0,0])},bear(e){_0(e,{fur:G.ink,belly:G.bark,bulk:1.65,snout:.26,legs:.42});for(let t of[-1,1])e.add(X.rock,G.bark,[t*.27,1.42,.46],.11);e.add(X.rock,G.ink,[0,.9,-.66],.11)}},nv={fox:1.15,wolf:1.25,bear:1.45},rv=e=>nv[e]??1,iv=new Map;function av(e){let t=tv[e]?e:`wolf`;if(!iv.has(t)){let e=new f_;tv[t](e),iv.set(t,e.build())}return iv.get(t)}var ov=Math.max(...K.raid.kinds.map(e=>e.maxCount)),sv=-.72,cv=new ft,lv=new Map,uv={birch(e,t,n){e.add(X.trunk,n.cream,[0,1.35,0],[.3,2.7,.3]);for(let[t,r]of[[.5,.4],[.95,2.3],[1.3,1.1],[1.7,.2],[1.95,1.7]]){let i=.27-t*.03;e.add(X.box,n.ink,[Math.sin(r)*i,t,Math.cos(r)*i],[.2,.05,.05],[0,r,0])}return t.add(X.blob,n.leafGold,[0,.75,0],[1.25,1.1,1.25],[0,.3,0]).add(X.blob,n.leafCoral,[-.85,.3,.3],[.78,.7,.78],[0,1.1,0]).add(X.blob,n.leafGold,[.85,.25,.35],[.72,.66,.72],[0,2,0]).add(X.blob,n.leafCoral,[.25,1.65,-.1],[.75,.72,.75],[0,.7,0]),2.4},pine(e,t,n){return e.add(X.trunk,n.bark,[0,.7,0],[.32,1.4,.32]),t.add(X.cone,n.pine,[0,.8,0],[1.45,1.9,1.45]).add(X.cone,n.pine,[0,1.9,0],[1.15,1.7,1.15],[0,.4,0]).add(X.cone,n.pine,[0,2.9,0],[.8,1.5,.8],[0,.8,0]).add(X.rock,n.leafCoral,[.7,.5,.85],.12).add(X.rock,n.leafCoral,[-.6,1.4,.65],.12).add(X.rock,n.leafGold,[.35,2.3,.6],.11),1.2},sequoia(e,t,n){return e.add(X.trunk,n.leafCoral,[0,2,0],[.55,4,.55]).add(X.trunk,n.bark,[0,.25,0],[.75,.5,.75],[0,.5,0]).add(X.box,n.bark,[.2,1.7,.42],[.08,1.6,.06],[.05,.4,0]).add(X.box,n.bark,[-.25,2.1,.38],[.07,1.2,.06],[.05,-.5,0]),t.add(X.blob,n.pine,[0,.7,0],[1.1,1.3,1.1]).add(X.blob,n.grassDeep,[-.75,-.2,.3],[.7,.5,.7],[0,1,0]).add(X.blob,n.pine,[.8,0,.2],[.65,.5,.65],[0,2,0]).add(X.blob,n.grassDeep,[.1,1.7,0],[.7,.8,.7],[0,.5,0]),3.7},oak(e,t,n){return e.add(X.trunk,n.bark,[0,1.1,0],[.5,2.2,.5]).add(X.trunk,n.bark,[-.5,2,.1],[.2,1.2,.2],[0,0,.75]).add(X.trunk,n.bark,[.5,2,.1],[.2,1.2,.2],[0,0,-.75]),t.add(X.blob,G.leafGold,[0,.9,0],[1.4,1.05,1.4]).add(X.blob,G.leafGold,[-1.15,.45,.2],[.95,.75,.95],[0,1,0]).add(X.blob,G.leafGold,[1.15,.5,.15],[.95,.78,.95],[0,2,0]).add(X.blob,n.cream,[.2,1.65,.1],[.75,.6,.75],[0,.4,0]),2.3}},dv=Object.keys(uv),fv={stiffness:260,damping:13},pv={stiffness:95,damping:5.5},mv=new Map,hv=[[-1,1.8],[-1,3.2],[-1,4.6]],gv=[1,4,10,25,50],_v=[0,0,Math.PI/2],ey=e=>Math.min(oy.length,Math.ceil(e/2)),ty=new I,ny=new ft().makeScale(0,0,0),ry=(()=>{let e=new f_;return e0(e,[0,0,0],.95,.12,_v),e.build()})();function iy(e,t,n,r,i){e.add(X.box,n.bark,[r,.7,i],[.1,1.4,.1]).add(X.cone,n.leafCoral,[r,1.72,i],[.22,.18,.22]),t.add(X.rock,n.leafGold,[r,1.5,i],[.16,.19,.16])}function ay(e,t,n,r){e.add(X.disc,t.bark,[n,.05,r],[.75,.12,.55]);for(let i=0;i<9;i++){let a=i*2.4,o=.12+i%3*.2;e.add(X.box,t.pine,[n+Math.cos(a)*o,.22,r+Math.sin(a)*o*.75],[.04,.3,.04]).add(X.rock,[t.leafCoral,t.cream,t.leafGold][i%3],[n+Math.cos(a)*o,.4,r+Math.sin(a)*o*.75],[.11,.09,.11])}}var oy=[(e,t,n)=>iy(e,t,n,-4,3.2),(e,t,n)=>ay(e,n,4.4,3.4),(e,t,n)=>{for(let[t,r,i]of[[-1.4,2.4,.3],[1.7,3.1,.24],[.9,6.3,.3],[-1.6,6.8,.22]])e.add(X.disc,n.pine,[t,Y.waterY+.03,r],[i,.03,i]).add(X.rock,n.leafCoral,[t,Y.waterY+.11,r],[.11,.09,.11])},(e,t,n)=>iy(e,t,n,3.6,2.3),(e,t,n)=>{e.add(X.box,n.sand,[6.4,.42,3.3],[1.3,.08,.42]).add(X.box,n.sand,[6.4,.72,3.05],[1.3,.3,.07]);for(let t of[5.9,6.9])e.add(X.box,n.bark,[t,.2,3.3],[.1,.4,.36])},(e,t,n)=>{for(let t=-4;t<=4;t++)e.add(X.box,t%2?n.sand:n.bark,[t*.7,.55-t*t*.028,7.3],[.6,.1,.95],[0,0,-t*.055]);for(let t of[-2.6,2.6])for(let r of[6.85,7.75])e.add(X.box,n.bark,[t,.55,r],[.1,.8,.1])},(e,t,n)=>ay(e,n,-6.9,4.9),(e,t,n)=>iy(e,t,n,-3.9,-2.9),(e,t,n)=>{e.add(X.box,n.bark,[7.6,1.2,1.4],[.12,2.4,.12]);for(let t=0;t<3;t++)e.add(X.box,[n.leafCoral,n.leafGold,n.water][t],[7.15,1.4+t*.4,1.42],[.8,.26,.06],[0,0,(t-1)*.12])},(e,t,n)=>{iy(e,t,n,4.2,5.6),iy(e,t,n,-4.1,6.5)}];function sy(e,t){let n=new f_,{wallFromX:r,wallToX:i}=dp,a=9+t*3,o=.75+t*.2,s=.1+t*.015;for(let t=0;t<=a;t++){let c=g_(r,i,t/a),l=o*(.92+t*7%5*.04);n.add(X.log,t%3?e.bark:e.sand,[c,l/2,0],[s,l,s],[0,0,(t*3%5-2)*.02]).add(X.cone,e.sand,[c,l+.11,0],[s,.24,s])}if(n.add(X.box,e.bark,[(r+i)/2,o*.55,.13],[i-r,.1,.07]),t>=3&&n.add(X.box,e.bark,[(r+i)/2,o*.85,.13],[i-r,.1,.07]),t>=4)for(let t=r+.3;t<i;t+=.75)n.add(X.cone,e.sand,[t,.45,-.45],[.075,.95,.075],[-.95,0,0]);if(t>=5)for(let t of[r,i])n.add(X.box,e.bark,[t,o*.7,0],[.34,o*1.4,.34]).add(X.cone,e.leafCoral,[t,o*1.4+.2,0],[.34,.4,.34]);return n.build()}var cy=e=>new f_().add(X.log,e.bark,[0,.35,0],[.06,.7,.06]).add(X.blob,e.sand,[0,.55,0],[.22,.3,.2]).add(X.blob,e.sand,[0,.95,0],[.15,.15,.15]).add(X.box,e.bark,[0,.66,0],[.08,.08,.66]).add(X.disc,e.leafCoral,[0,.55,0],[.23,.07,.21]).build(),ly=e=>new f_().add(X.box,e.bark,[-3.9,.6,1.8],[.12,1.2,.12]).add(X.box,e.sand,[-3.9,1.05,1.88],[1.05,.5,.08]).add(X.cone,e.leafCoral,[-3.9,1.05,1.94],[.14,.24,.04]).build();function uy(e,t){let{plot:n}=e,r=en(n),i=ip(n),a=new N;a.position.z=i;let o=t1(300+n),s=op.map(e=>function(e,t,n){let r=new N;r.position.set(e.x,0,e.z);let i=new N,a=p_((mv.has(t.key)||mv.set(t.key,new f_().add(X.trunk,t.bark,[0,.13,0],[.38,.26,.38]).add(X.disc,t.sand,[0,.265,0],[.27,.02,.27]).build()),mv.get(t.key))),o=null,s=null,c=-1,l=!1,u=0,d=0,f=0,p=0,m=-1;return r.add(i,a),{group:r,x:e.x,z:e.z,size:1,hit(e){d-=3.2*e,p+=(Math.random()<.5?-1:1)*1.5*e},startFall(){m=0},popIn(){d+=3},update(e,r,h,g){let _=m>=0;_||function(e,n){let r=Math.min(e,dv.length-1);if(r===c&&n===l)return;c=r,l=n;let a=function(e,t,n){let r=`${e}/${t.key}/${n}`,i=lv.get(r);if(!i){let a=n?{...t,leafGold:G.leafGold,leafCoral:G.cream,pine:G.leafGold,grassDeep:G.cream}:t,o=new f_,s=new f_,c=uv[e](o,s,a);i={trunk:o.build(),crown:s.build(),crownY:c},lv.set(r,i)}return i}(dv[r],t,n);o||(o=p_(a.trunk),s=p_(a.crown),i.add(o,s)),o.geometry=a.trunk,s.geometry=a.crown,s.position.y=a.crownY}(g.upgrades.species,h.golden&&h.growth>=1);let{fertilizer:v}=g.upgrades,y=1+.28*(1-1/(1+v*.06));d+=(-fv.stiffness*u-fv.damping*d)*e,u+=d*e,p+=(-pv.stiffness*f-pv.damping*p)*e,f+=p*e;let b=y,x=f*.6;if(_){m+=e;let t=Math.min(1,m/.85);x=t*t*1.5,m>.85&&(b*=Math.max(0,1-(m-.85)/.35)),m>1.2&&(m=-1)}else h.growth<1&&(b*=g_(.08,1,h.growth));this.size=b;let S=Math.max(-.35,Math.min(.35,u));i.scale.set(b*(1-S*.6),b*(1+S),b*(1-S*.6)),i.rotation.z=x,s.rotation.z=Math.sin(r*.9+n)*.018+f*.5,s.rotation.x=Math.sin(r*.7+n*2)*.014,a.visible=_||h.growth<.75}}}(e,r,o.range(0,6)));for(let e of s)a.add(e.group);let c=function(e,t){let n=new N;n.position.z=sp.z;let r=[t.bark,t.leafCoral,t.sand,t.leafGold,t.stone,t.pine],i=p_(new f_().add(X.box,t.bark,[0,-3,0],.01).build()),a=new hn(i.geometry,t_.glow),o=p_(new f_().add(X.box,t.water,[0,-.5,0],[Y.halfWidth*2+1.1,1,sp.z-cp.minZ]).build(),{cast:!1});o.position.z=(cp.minZ-sp.z)/2;let s=p_(new f_().add(X.disc,t.sand,[0,0,0],[1.13,.02,1.13]).add(X.disc,t.water,[0,.012,0],[1,.02,1]).build(),{cast:!1});s.position.set(5,.012,-6);let c=p_(new f_().add(X.box,t.water,[0,.5,0],[1,1,.12]).build(),{cast:!1});c.position.set(1.15,Y.waterY,.66);let l=new U(X.blob,t_.instanced,11);l.instanceMatrix.setUsage(g),l.frustumCulled=!1;for(let e=0;e<l.count;e++)l.setColorAt(e,h_(t.cream));n.add(i,a,o,s,c,l);let u=-1,d=-1,f=-1,p=!1,m=!1,h=0,_=0,v=0,y=Y.waterY,b=.001;return{group:n,crestY:0,pondY:()=>y,punch(e){v+=e},update(n,g,x,S,C,w){let{level:T}=x.dam,{tiers:E}=x.upgrades;if((h-=n)<=0){let n=Math.round(S*12);(T!==u||n!==d||E!==f||C!==p||w!==m)&&(u=T,d=n,f=E,p=C,m=w,h=.25,this.crestY=function(n,o,s,c,l){let u=t1(500+e),d=o+n,f=Math.min(d,54),p=new f_,m=new f_;for(let e=0;e<f;e++){let n=Math.floor(e/6),i=e%6,a=i>=3,o=.42*(1-n/12),s=Math.floor((d-1-e)/54);e0(p,[(i%3-1)*1.95+(n%2?.35:-.25)+u.range(-.12,.12),sv+n*.21+u.range(-.02,.02),(a?-1:1)*o+u.range(-.04,.04)],u.range(2.1,2.5),u.range(.13,.17),[0,u.range(-.09,.09),Math.PI/2+u.range(-.05,.05)],r[s%r.length],s%2?t.cream:t.sand)}let h=Math.ceil(f/6),g=sv+Math.max(0,h-1)*.21+.15;for(let e=0;e<Math.min(9,2+h);e++)p.add(X.log,t.bark,[-2.5+e*.62,(sv+g)/2,.55],[.05,g-sv+.5,.05],[-.28,0,u.range(-.4,.4)]);let _=g+.45;if(s>=1||c)for(let e of[-2.75,2.75])p.add(X.box,t.bark,[e,_,0],[.12,1.3,.12]),m.add(X.rock,t.leafGold,[e,_+.78,0],[.17,.2,.17]),p.add(X.cone,t.leafCoral,[e,_+1.02,0],[.22,.18,.22]);if(s>=3){for(let e of[-1.8,-.6,.6,1.8])p.add(X.box,t.cream,[e,g+.22,-.32],[.08,.5,.08]);p.add(X.box,t.cream,[0,g+.42,-.32],[4.6,.07,.07])}s>=4&&(p.add(X.box,t.sand,[3.35,.7,-.3],[1.1,1.5,1.1]).add(X.cone,t.leafCoral,[3.35,1.9,-.3],[1.05,.95,1.05],[0,.45,0]).add(X.box,t.bark,[3.35,.4,.27],[.36,.7,.04]),m.add(X.box,t.leafGold,[3.05,1.1,.27],[.22,.22,.04]));let v=Math.min(12,s-1);for(let e=0;e<v;e++){let n=-2.3+e*4.6/11;p.add(X.box,t.bark,[n,g+.45,.12],[.04,.85,.04]).add(X.cone,r[(e+Math.floor(s/12)+1)%r.length],[n+.17,g+.76,.12],[.13,.34,.05],[0,0,-Math.PI/2])}if(c)for(let e=1;e<12;e++){let n=e/12,r=Math.sin(n*Math.PI)*.5;m.add(X.rock,e%2?t.leafGold:t.leafCoral,[-2.75+n*5.5,_+.62-r,.05],.085)}if(l){let e=[t.leafCoral,t.water,t.leafGold];for(let n of[-1,1])for(let r=0;r<3;r++){let i=n*(2.25+r*.27),a=1.35+r%2*.35;p.add(X.box,t.ink,[i,g+a/2,-.15],[.015,a,.015]),p.add(X.blob,e[(r+ +(n>0))%3],[i,g+a+.2,-.15],[.17,.22,.17])}}return m.isEmpty&&m.add(X.box,t.leafGold,[0,-3,0],.01),i.geometry.dispose(),a.geometry!==i.geometry&&a.geometry.dispose(),i.geometry=p.build(),a.geometry=m.build(),g}(T,n,E,C,w))}v+=(-220*_-12*v)*n,_+=v*n,i.scale.y=1+Math.max(-.25,Math.min(.25,_));let D=1-Math.exp(-T/9);y=g_(y,g_(Y.waterY,Y.pondTopY,D),__(1.2,n)),o.position.y=y+Math.sin(g*.8)*.012+.002,o.visible=y-Y.waterY>.015;let O=T<3?.001:3.6*(1-Math.exp(-(T-2)/28))+.6;b=g_(b,O,__(.8,n)),s.scale.set(b,1,b),s.visible=b>.05;let k=y-Y.waterY+.1,A=T===0?0:.5+1.5*(1-Math.exp(-T/40))+Math.min(.4,E*.1);if(c.visible=l.visible=A>0,A!==0){c.scale.set(A,k,1);for(let e=0;e<7;e++){let t=(g*.9+e*.37)%1,n=c.position.x+((e+.5)/7-.5)*A;cv.makeScale(.035,k*.18,.03),cv.setPosition(n,Y.waterY+k*(1-t*.85),.73),l.setMatrixAt(e,cv)}for(let e=0;e<4;e++){let t=.3+Math.sin(g*3+e*1.7)*.06;cv.makeScale(A*.2,.07,t*.8),cv.setPosition(c.position.x+(e/3-.5)*A,Y.waterY+.03,.85),l.setMatrixAt(7+e,cv)}l.instanceMatrix.needsUpdate=!0}},dispose(){for(let e of[i,a,o,s,c])e.geometry.dispose();l.dispose()}}}(n,r);a.add(c.group);let l=new N;l.position.set(lp.x,0,lp.z);let u=new f_;for(let[e,t,n]of[[0,.17,-.3],[.05,.17,.05],[-.04,.17,.4],[.02,.45,-.12],[-.03,.45,.22],[0,.72,.05]])e0(u,[e,t,n],1.25,.17,_v,r.bark,r.sand);l.add(p_(u.build())),a.add(l);let d=0,f=0,p=new U(ry,t_.solid,op.length*5);p.instanceMatrix.setUsage(g),p.castShadow=!0,p.receiveShadow=!0,p.frustumCulled=!1,a.add(p);let m=-1,h=-1,_=p_(ly(r)),v=new hn(new f_().add(X.box,r.leafGold,[0,-3,0],.01).build(),t_.glow);a.add(_,v);let y=s0(`foreman`,1.08);a.add(y.group);let b=0,x=[],S=[],C=[],w=0,T=p_(cy(r));T.visible=!1,a.add(T);let E=0,D=p_(sy(r,1));D.position.z=dp.wallZ,D.visible=!1,a.add(D);let O=1,k=0,A=0,j=e=>Math.abs(e)<2.45?Y.waterY-.2:0;function M(e,t,n,r,i,a,o){if(!t.hurrying)return t.place(e,n,r,i,a,o),!0;let s=n-t.x,c=i-t.z,l=Math.hypot(s,c),u=6*e;if(l<=u)return t.hurrying=!1,t.place(e,n,r,i,a,o),!0;let d=t.x+s/l*u;return t.place(e,d,j(d),t.z+c/l*u,n,i),!1}function ee(t,n,r,i,a,o,s){let c=e.status===`building`,l=0;for(let t=0;t<e.index;t++)l+=a.settlements[t].units.length;let u=l+i.slot<a.shop.goldenBeaver;if(r.setLook(i.role===`lumberjack`?`lumberjack`:`crew`,a.shop,u),r.setLoad(i.load),s){{let e=up.x+(i.slot%3-1)*.95,a=up.z-Math.floor(i.slot/3)*1.05;r.sheltered||(r.sheltered=!0,r.hurrying=!0);let o=M(t,r,e,j(e)+Math.sin(n*2.2+i.slot)*.04,a,e-2,a-5);r.pose(o?`guard`:j(r.x)<0?`swim`:`walk`,n*(o?3:1.4)+i.slot)}return}if(r.sheltered&&(r.sheltered=!1,r.hurrying=!0),c){let e=-1.4+i.slot*1.5;r.place(t,e,Y.waterY-.05,sp.z+1.15,e,sp.z),r.pose(`hammer`,n+i.slot*.4);return}let d=i.duration>0?Math.min(1,i.elapsed/i.duration):1;if(i.phase===`toTree`||i.phase===`toLogs`||i.phase===`toDam`){let e=g_(i.fromX,i.toX,d),a=g_(i.fromZ,i.toZ,d),s=j(e);M(t,r,e,s,a,i.toX,i.toZ),r.pose(o?s<0?`swim`:`walk`:`rest`,n+i.slot);return}if(i.phase===`idle`){let e=i.toX>-2?1:.35,a=i.toX+(i.slot%3-1)*e,o=i.toZ-Math.floor(i.slot/3)*e;M(t,r,a,j(a)+Math.sin(n*1.3+i.slot)*.03,o,a+.4,o+1),r.pose(`rest`,n+i.slot);return}let f=i.phase===`drop`,p=f?i.toX:op[i.tree].x,m=f?sp.z:op[i.tree].z;M(t,r,i.toX,j(i.toX),i.toZ,p,m)?r.pose(o?i.phase===`chop`?`chop`:`handle`:`rest`,n+i.slot*.3):r.pose(`walk`,n+i.slot)}return{group:a,settlement:e,originZ:i,palette:r,trees:s,dam:c,beavers:x,joltPalisade(){A=1},punchPile(){f-=4},update(o,u,g,j,M){let{status:te,upgrades:N}=e,ne=te===`building`||te===`ready`&&N.foreman>0,P=te!==`travel`;c.group.visible=l.visible=p.visible=P;for(let n=0;n<s.length;n++)s[n].update(o,u,e.trees[n],e),e.trees[n].golden&&e.trees[n].growth>=1&&Math.random()<o*5&&t.sparkle(s[n].x+(Math.random()-.5)*2,2+Math.random()*2,i+s[n].z+.8,1,r.leafGold,{speed:.2,up:.5,gravity:0});let F=te===`ready`,re=F?ey(N.decor):-1;if(re!==h&&(h=re,function(e){let t=new f_,n=new f_;e>=0&&function(e,t,n){e.add(X.blob,n.bark,[5.5,.15,.9],[1.35,1.25,1.25]);for(let t=0;t<11;t++){let r=t*.571;e.add(X.log,t%2?n.sand:n.bark,[5.5+Math.cos(r)*.95,.72,.9+Math.sin(r)*.9],[.065,1.5,.065],[-Math.sin(r)*.75,0,Math.cos(r)*.75])}e.add(X.disc,n.ink,[5.05,.28,2.02],[.34,.12,.38],[Math.PI/2,0,.1]),t.add(X.box,n.leafGold,[5.75,.72,2],[.24,.24,.12],[-.3,.1,0])}(t,n,r);for(let i=0;i<e;i++)oy[i](t,n,r);n.isEmpty&&n.add(X.box,r.leafGold,[0,-3,0],.01),t.isEmpty&&t.add(X.box,r.bark,[0,-3,0],.01),_.geometry.dispose(),v.geometry.dispose(),_.geometry=t.build(),v.geometry=n.build()}(re)),!P){y.group.visible=D.visible=T.visible=!1;return}c.update(o,u,e,F?1:e.build/K.settlement.starterDamWork,F&&g.shop.garlands>0,F&&g.shop.balloons>0),function(e){let t=0;for(let n=0;n<e.length;n++)t=t*6+Math.min(5,e[n]);if(t!==m){m=t;for(let t=0;t<op.length;t++)for(let n=0;n<5;n++){let r=t*5+n;if(n>=e[t]){p.setMatrixAt(r,ny);continue}let i=+(n>=3);ty.position.set(op[t].x-1.15+i*.05,.12+i*.22,op[t].z+.45+n%3*.27+i*.13),ty.rotation.set(0,n*.7%.3,0),ty.updateMatrix(),p.setMatrixAt(r,ty.matrix)}p.instanceMatrix.needsUpdate=!0}}(e.logs),f+=(-240*d-12*f)*o,d+=f*o;let I=Math.max(-.3,Math.min(.3,d));for(l.scale.set(1-I*.5,1+I,1-I*.5);x.length<e.units.length;){let e=s0(`crew`);x.push(e),a.add(e.group)}for(;x.length>e.units.length;)x.pop().group.removeFromParent();let L=ug(g,e);for(let t=0;t<x.length;t++)ee(o,u,x[t],e.units[t],g,ne,L);(function(t,n,i,a){let o=e.upgrades.palisade,s=gv.filter(e=>o>=e).length;if(D.visible=s>0,s===0)return;s!==O&&(O=s,D.geometry.dispose(),D.geometry=sy(r,s));let c=a?i.wall>0?.6+.4*(i.wall/i.maxWall):.22:1;k+=(c-k)*__(a?9:2,t),A=Math.max(0,A-t*3),D.scale.y=k,D.rotation.x=(a&&i.wall>0?Math.sin(n*22)*.025:0)+A*.15})(o,u,g.raid,L),function(o,s,c){let l=Math.min(6,e.upgrades.warrior);for(;S.length<l;){let e=s0(`warrior`,1.12);S.push(e),a.add(e.group)}for(;S.length>l;)S.pop().group.removeFromParent();w=Math.max(0,Math.min(1,w+(c?o:-o)*1.6));let u=s/1.6+n*.43;for(let e=0;e<S.length;e++){let n=Math.floor(e/2),a=e%2?-1:1,[l,d]=hv[n],f=dp.wallToX+l+a*.85,p=dp.wallZ+d,m=Math.floor(e/3),h=dp.wallToX-.55-e%3*.95-m*.4,g=dp.wallZ+1+m*1.05,_=g_(f,h,w),v=g_(p,g,w),y=S[e];if(w>0&&w<1){y.place(o,_,0,v,c?h:f,c?g:p),y.pose(`walk`,s*1.4+e);continue}if(w===1){y.place(o,_,0,v,_,v-2),y.pose(`hammer`,s+e*.37);continue}y.place(o,_,0,v,_-a,v);let b=u-n*.22,x=Math.floor(b),T=b-x;if(x%8==7){y.pose(`cheer`,T);continue}let D=e===S.length-1&&e%2==0,O=D||x%2==e%2;if(y.pose(O?`thrust`:`block`,T),O&&T>=.56&&C[e]!==x){C[e]=x;let n=_-a*1.2999999999999998;t.sparkle(n,.6,i+v+.15,3,r.cream,{size:.05,life:.3,speed:.9}),D&&(E=1)}}if(T.visible=l%2==1,T.visible){let[e,t]=hv[(l-1)/2];T.position.set(dp.wallToX+e-.85,0,dp.wallZ+t),E=Math.max(0,E-o*1.8),T.rotation.z=Math.sin(E*14)*E*.28}}(o,u,L);for(let e of S)e.setLook(`warrior`,g.shop);y.setLook(`foreman`,g.shop),function(a,o,s,l){if(y.group.visible=e.upgrades.foreman>0,!y.group.visible)return;let u=(o*.22+n*.37)%8,d=Math.floor(u),f=u-d,p=e=>-1.9+(e<5?e:8-e)/4*3.8,m=f>.55,h=g_(p(d),p((d+1)%8),m?(f-.55)/.45:0);y.place(a,h,c.crestY+.02,sp.z+.08,m?p((d+1)%8):h,m?sp.z+.08:sp.z+2),y.pose(m?`walk`:`hammer`,o);let g=Math.floor(o*1.6);!m&&g!==b&&(b=g,t.sparkle(h,c.crestY+.15,i+sp.z+.55,s?3:1,r.leafGold,{size:.05,life:.45}),t.burst(h,c.crestY+.1,i+sp.z+.5,2,r.sand,{size:.07,life:.5,speed:1.1,up:1.8}),s&&l())}(o,u,j,M)},dispose(){a.removeFromParent(),c.dispose(),l.children[0].geometry.dispose(),D.geometry.dispose(),T.geometry.dispose(),p.dispose(),_.geometry.dispose(),v.geometry.dispose()}}}var dy=e=>Math.round(-e/22);function fy(e,t,{onForemanTap:n,onFirework:r}){let{performance:i}=K,o=Math.min(window.innerWidth,window.innerHeight)<i.smallScreenPx?`small`:`large`,s=new _f({canvas:e,antialias:!0,powerPreference:`high-performance`});s.shadowMap.enabled=!0,s.shadowMap.type=1;let c=new ie,l=function(){let e=K.camera,t=new mr(e.fovDegrees,1,.5,160),n=new R(fp.x,fp.y,fp.z),r=Math.tan(cr.degToRad(e.fovDegrees/2)),i=cr.degToRad(e.yawDegrees),a=cr.degToRad(e.pitchDegrees),o=new R(Math.sin(i)*Math.cos(a),Math.sin(a),Math.cos(i)*Math.cos(a)),s=1,c=1,l=n.z,u=n.z,d=1,f=0,p=0;return{camera:t,focus:n,distance:20,get isMoving(){return d<1},resize(i,a){s=i,c=a,t.aspect=s/c,n.x=g_(-2.95,fp.x,cr.smoothstep(t.aspect,.55,1.2)),this.distance=Math.max(e.fitHalfHeight/r,e.fitHalfWidth/(r*t.aspect)),t.setViewOffset(s,c,0,f,s,c)},setBottomInset(e){p=e},moveTo(e,t){u=ip(e)+fp.z,l=n.z,(d=t||l===u?1:0)==1&&(n.z=u)},update(r,i){d<1&&(d=Math.min(1,d+r/e.moveSeconds),n.z=g_(l,u,e1(d))),Math.abs(p-f)>.5&&(f=g_(f,p,__(9,r)),t.setViewOffset(s,c,0,f,s,c));let a=e.swayAmplitude;t.position.copy(o).multiplyScalar(this.distance).add(n),t.position.x+=Math.sin(i*e.swaySpeed)*a,t.position.y+=Math.sin(i*e.swaySpeed*1.3+2)*a*.6,t.lookAt(n),t.updateMatrixWorld()}}}(),u=function(e){let t=new N,n=new lt(G.cream,G.sand,1.9),r=new ce(G.cream,1.95);r.position.set(-10,17,9),r.castShadow=!0,r.shadow.mapSize.set(e,e);let i=r.shadow.camera;i.left=-16,i.right=16,i.top=17,i.bottom=-13,i.near=1,i.far=52,r.shadow.normalBias=.05,r.target.position.set(-1,0,-2),t.add(n,r,r.target);let a=new A(G.sky),o=new A(G.sky),s=new A(G.sky);return{group:t,sky:a,night:0,setThemeSky(e){s.setHex(e)},update(e,i,c){t.position.z=c;let l=(i/K.dayNight.cycleSeconds+.12)%1,u=0;for(;u<u1.length-2&&l>=u1[u+1].at;)u+=1;let d=u1[u],f=u1[u+1],p=(l-d.at)/(f.at-d.at);o.lerp(s,__(2.5,e)),a.lerpColors(d.tint,f.tint,p);let m=g_(d.tintAmount,f.tintAmount,p);a.lerpColors(o,a,m),r.color.lerpColors(d.sun,f.sun,p),r.intensity=g_(d.sunPower,f.sunPower,p),n.color.lerpColors(d.fill,f.fill,p),n.intensity=g_(d.fillPower,f.fillPower,p),this.night=Math.max(0,Math.min(1,(m-.6)/.25))}}}(i.shadowMapSize[o]),d=function(e,t){let n=h0(e,X.box,t_.instanced,!1),r=h0(t,X.rock,t_.instancedGlow,!1);return{meshes:[n.mesh,r.mesh],burst(e,t,r,i,a,{speed:o=2,up:s=2.6,size:c=.12,life:l=.75}={}){for(let u=0;u<i;u++)n.spawn(e+g0(.15),t+g0(.15),r+g0(.15),g0(o),s*(.5+Math.random()*.8),g0(o),a,c*(.6+Math.random()*.8),l*(.7+Math.random()*.6),9)},sparkle(e,t,n,i,a,{speed:o=1.1,up:s=1.3,size:c=.07,life:l=.8,gravity:u=1.5}={}){for(let d=0;d<i;d++)r.spawn(e+g0(.25),t+g0(.25),n+g0(.25),g0(o),s*(.3+Math.random()),g0(o),a,c*(.6+Math.random()*.8),l*(.7+Math.random()*.6),u)},firework(e,t,n,i){for(let a=0;a<26;a++){let a=Math.random()*Math.PI*2,o=Math.random()*2-1,s=Math.sqrt(1-o*o)*3.4;r.spawn(e,t,n,Math.cos(a)*s,o*3.4,Math.sin(a)*s,i,.11,1.2+Math.random()*.4,2.2)}},firefly(e,t,n,i){r.spawn(e,t,n,g0(.4),.15+Math.random()*.3,g0(.4),i,.05,3+Math.random()*2,0)},update(e,t){n.update(e,t),r.update(e,t)}}}(i.chips[o],i.glows[o]),f=function(){let e=new N,t=[],n=0;function r(r,i,a,o,s,c,l,u){let d=function(r,i){if(n===t.length){let n=s0(`scout`);t.push(n),e.add(n.group)}let a=t[n];return n+=1,a.group.visible=!0,a.setLook(r,i),a}(o,a),f=-3.35+Math.sin(s*.55)*.22+l;d.setLoad(u),d.place(r,f,0,s,-3.35+Math.sin((s+c)*.55)*.22+l,s+c),d.pose(`walk`,i+l*3)}return{group:e,update(e,i,a){n=0;for(let t=0;t<a.expeditions.length;t++){let n=a.expeditions[t],o=ip(n.home)+2.6,s=ip(n.plot)+3.4,c=n.elapsed*2.4,l=(n.duration-n.elapsed)*2.4,u=Math.sign(s-o)||-1,d=Math.min(c,l,Math.abs(s-o)),f=l<c;r(e,i,a.shop,n.byScout?`scout`:`crew`,o+u*d,f?-u:u,0,+!!f)}for(let t=0;t<a.settlements.length;t++){let n=a.settlements[t];if(n.status!==`travel`)continue;let o=ip(n.homePlot)+2.6,s=ip(n.plot)+3.4,c=Math.sign(s-o)||-1,l=o+(s-o)*Math.min(1,n.timer/n.duration);r(e,i,a.shop,`crew`,l,c,0,2),r(e,i,a.shop,`crew`,l-c*1.2,c,.35,1)}for(let e=n;e<t.length;e++)t[e].group.visible=!1}}}(),p=function(e){let t=new N,n=p_(r0);n.visible=!1,t.add(n);let r=Array.from({length:l0.count},()=>s0(`baby`,.62));for(let e of r)e.group.visible=!1,t.add(e.group);return{group:t,log:n,babies:r,update(i,a,o,s,c,l){let{events:u}=o;if(t.position.z=ip(s),n.visible=u.goldenLog.left>0,n.visible){let r=g_(-12,9,1-u.goldenLog.left/c0.seconds),o=r-sp.z,s=Math.max(0,1-Math.abs(o)/2.2),l=o>0?Y.waterY:c;n.position.set(-.4+Math.sin(a*.9)*.5,l+.22+s*1.7+Math.sin(a*3)*.05,r),n.rotation.set(a*1.4,Math.sin(a)*.3,0),Math.random()<i*14&&e.sparkle(n.position.x,n.position.y+.3,t.position.z+r,1,G.leafGold,{up:1.6})}let d=u.babies.left>0;for(let e=0;e<r.length;e++){let t=r[e];if(t.group.visible=d,!d)continue;t.setLook(`baby`,o.shop);let n=l0.seconds-u.babies.left,s=Math.min(1,n/3,u.babies.left/3),c=a*(.7+e%3*.12)+e*1.05,l=Math.cos(c)*(.9+e%2*.7),f=g_(14,3.4,s)+Math.sin(c)*1.9;t.place(i,l,Y.waterY-.08,f,l-Math.sin(c),f+Math.cos(c)),t.pose(`swim`,a*1.5+e)}let f=u.festival.left>0;if(Math.random()<i*((l>.5?3:0)+(f?8:0))&&e.firefly((Math.random()-.65)*16,.4+Math.random()*2.5,t.position.z+(Math.random()-.4)*12,G.leafGold),f&&Math.random()<i*.9){let n=[G.leafGold,G.leafCoral,G.cream,G.water];return e.firework((Math.random()-.6)*9,4.5+Math.random()*2,t.position.z-5-Math.random()*4,n[Math.floor(Math.random()*4)]),!0}return!1}}}(d),m=function(){let e=new N,t=Array.from({length:ov},()=>{let t=new N,n=p_(av(`wolf`));return t.add(n),t.visible=!1,e.add(t),{group:t,mesh:n,x:0,z:0,heading:0,flinch:0,fighting:!1}}),n=!1;return{group:e,pack:t,flinch(e){t[e].flinch=1},update(r,i,a){let{raid:o}=a,s=lg(a);s&&!n&&function(e){t.forEach((t,n)=>{t.x=dp.trailX+n%2*1.1,t.z=dp.farZ-n*.8,t.heading=0,t.mesh.geometry=av(e.kind),t.group.scale.setScalar(rv(e.kind))})}(o),n=!!s,s&&(e.position.z=ip(s.plot));let c=dg(o),l=o.kind===`bear`?1.7:1.1;for(let e=0;e<t.length;e++){let a=t[e],u=n&&e<o.count&&(o.phase!==`approach`||o.timer<8);if(a.group.visible=u,a.fighting=u&&o.phase===`fight`&&e<c,!u)continue;let d=o.phase===`leave`||e>=c,f=o.phase===`fight`&&o.wall===0,p=f&&s.upgrades.warrior===0,m=o.kind===`bear`?2:3,h=e%m,g=Math.floor(e/m),_=d?dp.trailX+e%2*1.1:dp.wallToX-.6-h*l*(p?.6:1)-g*.5,v=d?dp.farZ-4:p?dp.wallZ+3+e%3*.9:dp.wallZ-(f?.3:1.35)-g*1.5,y=_-a.x,b=v-a.z,x=Math.hypot(y,b),S=Math.min(x,(d?7:4.5)*r),C=x>.05;C&&(a.x+=y/x*S,a.z+=b/x*S);let w=C?Math.atan2(y,b):0,T=Math.atan2(Math.sin(w-a.heading),Math.cos(w-a.heading));a.heading+=T*__(10,r),d&&a.z<dp.farZ&&(a.group.visible=!1),a.flinch=Math.max(0,a.flinch-r*4);let E=i*(C?11:5.5)+e*1.9,D=C?0:Math.max(0,Math.sin(E))*.4;a.mesh.rotation.x=C?Math.sin(E)*.13:g_(.08,-.3,D/.4),a.mesh.position.set(0,C?Math.abs(Math.sin(E))*.16:D*.35,D-a.flinch*.5),a.group.position.set(a.x,0,a.z),a.group.rotation.y=a.heading}}}}();c.background=u.sky,c.fog=new b(G.sky,1,2),c.fog.color=u.sky,c.add(u.group,f.group,p.group,m.group,...d.meshes);let h=i.riverStreaks[o],_=new U(X.box,t_.instanced,h);_.instanceMatrix.setUsage(g),_.frustumCulled=!1,_.receiveShadow=!0;for(let e=0;e<h;e++)_.setColorAt(e,h_(G.cream));c.add(_);let v=new ft,y=0,x=1,S=new Map,C=new Map,w=[],T=[],E=0,D=1;function O(e,t){return e>=t-1&&e<=t+2}function k(e){for(let t=e-1;t<=e+2;t++){if(S.has(t))continue;let e=l1(t);S.set(t,e),c.add(e.group)}for(let n of t.settlements){if(!O(n.plot,e)||C.has(n.plot))continue;let t=uy(n,d);C.set(n.plot,t),c.add(t.group)}j()}function j(){w=[...S.values()],T=[...C.values()]}function M(e){for(let t of[S,C])for(let[n,r]of t)O(n,e)||(r.dispose(),t.delete(n));j()}function ee(e){let t=dy(e),n=C.get(t);if(!n||n.settlement.status===`travel`)return Y.waterY;let r=e-ip(t);return r<sp.z&&r>cp.minZ?n.dam.pondY():Y.waterY}let te=new mn,ne=new a,P=new R,F=new R,I=new R,L=new re,ae={type:``,index:0};function oe(e,t,n,r){return te.ray.distanceSqToPoint(P.set(e,t,n))<r*r}function se(e,t){return ae.type=e,ae.index=t,ae}return k(0),{camera:l.camera,renderer:s,particles:d,views:C,eventsView:p,raidView:m,pick:function(e,n){let r=C.get(E);if(!r||l.isMoving||r.settlement.status===`travel`)return null;te.setFromCamera(ne.set(e,n),l.camera);let{ray:i}=te,{originZ:a}=r,{log:o,babies:s}=p;if(o.visible&&oe(o.position.x,o.position.y,a+o.position.z,1.05))return se(`goldenLog`,0);for(let e=0;e<s.length;e++){let t=s[e];if(t.group.visible&&oe(t.x,t.y+.3,a+t.z,.55))return se(`baby`,e)}if(ug(t,r.settlement))for(let e=0;e<m.pack.length;e++){let t=m.pack[e];if(t.fighting&&oe(t.x,.8,a+t.z,1.1))return se(`predator`,e)}if(r.settlement.status===`ready`&&r.settlement.upgrades.foreman>0)for(let e=0;e<r.beavers.length;e++){let t=r.beavers[e];if(!(r.settlement.units[e]?.boost>0)&&oe(t.x,t.y+.45,a+t.z,.46))return se(`beaver`,e)}let c=1/0,u=null;for(let e=0;e<r.trees.length;e++){if(r.settlement.trees[e].growth<1)continue;let t=r.trees[e];if(P.set(t.x,.5,a+t.z),F.set(t.x,3.9*t.size,a+t.z),i.distanceSqToSegment(P,F,I)>(1.25*t.size)**2)continue;let n=I.distanceToSquared(i.origin);n<c&&(c=n,u=se(`tree`,e))}return u||(oe(lp.x,.45,a+lp.z,1)?se(`pile`,0):(L.min.set(-sp.halfWidth-.2,Y.waterY-.2,a+sp.z-.8),L.max.set(sp.halfWidth+.2,Math.max(.7,r.dam.crestY+.9),a+sp.z+1.1),i.intersectsBox(L)?se(`dam`,0):null))},get activeView(){return C.get(E)},get isMoving(){return l.isMoving},setBottomInset:e=>l.setBottomInset(e),goTo(e,t=!1){E=e,k(e),l.moveTo(e,t),u.setThemeSky(en(e).sky),t&&M(e)},resize(e,t){s.setPixelRatio(Math.min(window.devicePixelRatio,i.maxPixelRatio)),s.setSize(e,t,!1),l.resize(e,t)},refresh(){k(E)},update(e,i){!l.isMoving&&S.size>4&&M(E),l.update(e,i),u.update(e,t.playSeconds,l.focus.z),D=g_(D,ot(E)===`swamp`?.72:1,__(1.5,e)),c.fog.near=l.distance+9*D,c.fog.far=l.distance+52*D;for(let e=0;e<w.length;e++)w[e].update(i);for(let r=0;r<T.length;r++){let a=T[r];a.update(e,i,t,a.settlement.plot===E,n)}f.update(e,i,t),m.update(e,i,t);let a=C.get(E)?.dam.pondY()??Y.waterY;p.update(e,i,t,E,a,u.night)&&r(),function(e){let t=ot(E)===`river`?2.1:ot(E)===`swamp`?.55:1;x=g_(x,t,__(1.5,e)),y+=e*.95*x;let n=l.focus.z+13;for(let e=0;e<h;e++){let t=.7+e*.37%.6,r=y*t+e*7.13-n,i=n-60+(r%60+60)%60,a=-1.85+e*1.618%1*3.7,o=i-ip(dy(i)),s=o>sp.z-1&&o<sp.z+1.4;v.makeScale(s?0:.055,.02,.5+e*.31%.8),v.setPosition(a,ee(i)+.022,i),_.setMatrixAt(e,v)}_.instanceMatrix.needsUpdate=!0}(e),d.update(e,i)},render(){s.render(c,l.camera)}}}var{combo:py}=K,my=e=>e.state.combo.fever>0,hy=e=>py.feverSeconds+py.feverSecondsPerLevel*(e-1);function gy(e){let{combo:t,upgrades:n,totals:r}=e.state;r.clicks+=1,t.pause=0,t.count+=1,t.count%py.clicksPerAcorn===0&&lm(e,1,`combo`),n.rhythm===0||t.fever>0||(t.heat+=py.heatPerClick+py.heatPerClickPerLevel*(n.rhythm-1),t.heat<1||(t.heat=1,t.fever=hy(n.rhythm),e.emit(`feverStart`)))}var{events:_y}=K,e2=[`goldenLog`,`babies`,`festival`];function t2(e,t){let n=e.state.events[t];n.next=_p(e,_y[t].every),n.left=_y[t].seconds,e.emit(`eventStart`,t)}var{expedition:n2}=K,r2=e=>n2.freeSlots+e.upgrades.scoutTrails,i2=e=>e.upgrades.scout-e.expeditions.reduce((e,t)=>e+ +!!t.byScout,0);function a2(e,t){let n=Math.min(n2.maxSeconds,n2.baseSeconds+n2.secondsPerPlot*(e-1));return t?Math.max(n2.baseSeconds,n/n2.scoutSpeed):n}var o2=(e,t)=>e.scoutedPlots.includes(t)?0:Math.floor(n2.baseCost*n2.costGrowth**(t-1)),s2=(e,t)=>e.expeditions.find(e=>e.plot===t);function c2(e,t){let{state:n}=e;return t>W(n)?ln(`blocked.raiseDam`):sn(n,t)?ln(`blocked.settled`):s2(n,t)?ln(`blocked.scouting`):n.expeditions.length>=r2(n)?ln(`blocked.trailsBusy`):i2(n)===0&&lh(n,Z(e))===0?ln(`blocked.needsBeaver`):n.wood<o2(n,t)?ln(`blocked.notEnoughWood`):null}function l2(e,t){let{state:n}=e,r=!n.scoutedPlots.includes(t.plot);r?n.scoutedPlots.push(t.plot):n.plotTrips[t.plot]=(n.plotTrips[t.plot]||0)+1;let i=!r&&e.random()<n2.emptyChance,a=1+n2.farBonusPerPlot*(t.plot-1),o=n2.baseWood*n2.woodGrowth**(t.plot-1)*tm(n)+n.woodRate*t.duration*n2.incomeShare*a;i&&(o*=n2.emptyShare),sm(e,o);let s=i?0:em(e,n2.acorns),c=!i&&tt(t.plot)?em(e,n2.seeds):0;cm(e,s,`expedition`),n.seeds+=c;let l=sn(n,t.home);l&&dh(e,l),e.emit(`expeditionEnd`,t,{wood:o,acorns:s,seeds:c,empty:i,discovery:r})}var{settlement:u2}=K;function d2(e,t,n){return{index:e,plot:t,status:n,timer:0,duration:0,homePlot:0,build:0,upgrades:{foreman:0,crew:0,lumberjack:0,warrior:0,swim:0,capacity:0,fertilizer:0,species:0,decor:0,reinforcement:0,repairs:0,palisade:0,tiers:0},jobs:{chop:0,carry:0},dam:dm(),trees:nh(),logs:op.map(()=>0),units:[]}}var f2=e=>1+u2.freeSlots+e.upgrades.settlementTrails,p2=(e,t)=>Math.min(u2.maxDiscount,u2.discountPerTrip*(e.plotTrips[t]||0)),m2=(e,t)=>Math.floor(u2.baseCost*u2.growth**(e.settlements.length-1)*(1-p2(e,t))),h2=e=>1+u2.upgradeCostPerIndex*e.index;function g2(e){let t;for(let n of e.settlements){let r=lh(e,n);r>=u2.founders&&(!t||r>lh(e,t))&&(t=n)}return t}var _2=(e,t)=>({slot:e.settlements.length<f2(e),founders:!!g2(e),wood:e.wood>=m2(e,t)});function e4(e,t){if(sn(e,t))return ln(`blocked.settled`);if(!e.scoutedPlots.includes(t))return ln(`blocked.scoutFirst`);let n=_2(e,t);return n.slot?n.founders?n.wood?null:ln(`blocked.notEnoughWood`):ln(`blocked.needsFounders`,{n:u2.founders}):ln(`blocked.needsTrails`)}function t4(e,t,n){t.build+=n,t.build<u2.starterDamWork||(t.build=u2.starterDamWork,t.status=`ready`,e.emit(`settled`,t))}function n4(e,t,n,r){if(t.status===`travel`){if(t.timer+=n,t.timer<t.duration)return;t.status=`building`,t.upgrades.crew=u2.founders,dh(e,t),e.emit(`arrived`,t);return}if(function(e,t,n){let r=n*function(e,t){let{regrowPerLevel:n}=K.upgrades.fertilizer,r=Math.min(th.maxRegrowSpeed,1+n*t.upgrades.fertilizer)*K.theme[ot(t.plot)].regrow;return e.boosts.growth>0?r*K.rewards.growthSpeed:r}(e.state,t)/th.regrowSeconds;for(let n=0;n<t.trees.length;n++){let i=t.trees[n];rh(i)||(i.growth=Math.min(1,i.growth+r),rh(i)&&ah(e,t,i,n))}}(e,t,r),t.status===`building`){t4(e,t,r);return}if(t.upgrades.foreman===0)return;let i=e.state.events.babies.left>0&&!e.quiet;(e.quiet||!ug(e.state,t))&&function(e,t,n){let{units:r}=t;for(let i=0;i<r.length;i++){let a=r[i],o=n;for(a.boost>0&&(a.boost=Math.max(0,a.boost-n),o*=K.click.beaverBoostSpeed);o>0&&(a.phase!==`idle`||ng(t,a));){let n=a.duration-a.elapsed;if(o<n){a.elapsed+=o;break}o-=Math.max(n,0),a.elapsed=a.duration,ig(e,t,a)}}}(e,t,i?r*K.events.babies.workSpeed:r),eh(e,t,gm(e.state,t)*r)}var{upgrades:r4,dam:i4}=K,a4=[`birch`,`pine`,`sequoia`,`goldenOak`],o4={axe:{branch:`click`,scope:`player`,name:B(`upgrade.axe.name`),kind:`number`,text:B(`upgrade.axe.text`),value:im},rhythm:{branch:`click`,scope:`player`,name:B(`upgrade.rhythm.name`),kind:`text`,text:B(`upgrade.rhythm.text`),value:e=>e.upgrades.rhythm===0?B(`common.off`):`${hy(e.upgrades.rhythm)}s`},radius:{branch:`click`,scope:`player`,name:B(`upgrade.radius.name`),kind:`number`,text:B(`upgrade.radius.text`),value:e=>e.upgrades.radius},foreman:{branch:`pack`,scope:`settlement`,name:B(`upgrade.foreman.name`),kind:`text`,text:B(`upgrade.foreman.text`),value:(e,t)=>t.upgrades.foreman?B(`value.onDuty`):B(`common.none`)},crew:{branch:`pack`,scope:`settlement`,name:B(`upgrade.crew.name`),kind:`number`,text:B(`upgrade.crew.text`),value:(e,t)=>t.upgrades.crew},lumberjack:{branch:`pack`,scope:`settlement`,name:B(`upgrade.lumberjack.name`),kind:`number`,text:B(`upgrade.lumberjack.text`),value:(e,t)=>t.upgrades.lumberjack},warrior:{branch:`pack`,scope:`settlement`,name:B(`upgrade.warrior.name`),kind:`number`,text:B(`upgrade.warrior.text`),value:(e,t)=>t.upgrades.warrior},swim:{branch:`pack`,scope:`settlement`,name:B(`upgrade.swim.name`),kind:`multiplier`,text:B(`upgrade.swim.text`),value:(e,t)=>fh(t,!1)/K.beaver.walkSpeed},capacity:{branch:`pack`,scope:`settlement`,name:B(`upgrade.capacity.name`),kind:`number`,text:B(`upgrade.capacity.text`),value:(e,t)=>eg(t)},scout:{branch:`pack`,scope:`player`,name:B(`upgrade.scout.name`),kind:`number`,text:B(`upgrade.scout.text`),value:e=>e.upgrades.scout},scoutTrails:{branch:`pack`,scope:`player`,name:B(`upgrade.scoutTrails.name`),kind:`number`,text:B(`upgrade.scoutTrails.text`),value:r2},settlementTrails:{branch:`pack`,scope:`player`,name:B(`upgrade.settlementTrails.name`),kind:`number`,text:B(`upgrade.settlementTrails.text`),value:f2},fertilizer:{branch:`nursery`,scope:`settlement`,name:B(`upgrade.fertilizer.name`),kind:`number`,text:B(`upgrade.fertilizer.text`),value:ih},species:{branch:`nursery`,scope:`settlement`,name:B(`upgrade.species.name`),kind:`text`,text:B(`upgrade.species.text`),value:(e,t)=>function(e){let t=a4.length-1,n=e>t?` ${e-t+1}`:``;return`${B(`species.${a4[Math.min(e,t)]}`)}${n} x${Math.floor(nm(e)*10)/10}`}(t.upgrades.species)},decor:{branch:`nursery`,scope:`settlement`,name:B(`upgrade.decor.name`),kind:`multiplier`,text:B(`upgrade.decor.text`),value:(e,t)=>gp(`decor`,t.upgrades.decor)},reinforcement:{branch:`dam`,scope:`settlement`,name:B(`upgrade.reinforcement.name`),kind:`number`,text:B(`upgrade.reinforcement.text`),value:hm},repairs:{branch:`dam`,scope:`settlement`,name:B(`upgrade.repairs.name`),kind:`number`,text:B(`upgrade.repairs.text`),value:_m},palisade:{branch:`dam`,scope:`settlement`,name:B(`upgrade.palisade.name`),kind:`number`,text:B(`upgrade.palisade.text`),value:(e,t)=>pg(t)},tiers:{branch:`dam`,scope:`settlement`,name:B(`upgrade.tiers.name`),kind:`multiplier`,text:B(`upgrade.tiers.text`),value:(e,t)=>i4.tierWoodBonus**t.upgrades.tiers}},s4=(e,t,n)=>o4[n].scope===`player`?e.upgrades:t.upgrades,c4=(e,t,n)=>s4(e,t,n)[n];function l4(e,t,n){let{base:r,growth:i,settlementGrowth:a}=r4[t],o=o4[t].scope===`player`?1:a?a**e.index:h2(e);return Math.min(1e300,Math.floor(r*i**n*o))}var u4=(e,t,n)=>l4(t,n,c4(e,t,n));function d4(e,t,n){let{seeds:r,seedGrowth:i}=r4[n];if(!r)return 0;let a=c4(e,t,n),o=r.length-1;return a<=o?r[a]:Math.floor(r[o]*i**(a-o))}var f4=(e,t)=>lh(e,t)-1;function p4(e,t,n){let r=c4(e,t,n);return r>=(r4[n].max??1/0)?ln(`lock.max`):o4[n].scope===`settlement`&&t.status!==`ready`?ln(`lock.finishDam`):(n===`warrior`||n===`palisade`)&&!sg(t)?ln(`lock.damLevel`,{level:K.raid.unlockDamLevel}):n===`warrior`&&f4(e,t)<1?ln(`blocked.needsBeaver`):n===`tiers`&&pm(t.dam)<=r?ln(`lock.damLevel`,{level:(r+1)*i4.milestoneInterval}):null}var m4=(e,t,n)=>p4(e,t,n)===null&&e.wood>=u4(e,t,n)&&e.seeds>=d4(e,t,n);function h4(e,t,n,r){let i=c4(e,t,n),a=Math.min(r,(r4[n].max??1/0)-i);(n===`species`||n===`tiers`)&&(a=Math.min(a,1)),n===`warrior`&&(a=Math.min(a,f4(e,t)));let o=1,s=l4(t,n,i);for(;o<a;){let a=s+l4(t,n,i+o);if(r===1/0&&a>e.wood)break;s=a,o+=1}return{count:o,cost:s,seeds:d4(e,t,n)}}function g4(e,t,n,r=1){let{state:i}=e;if(!m4(i,t,n))return!1;let a=h4(i,t,n,r);if(i.wood<a.cost)return!1;if(i.wood-=a.cost,i.seeds-=a.seeds,s4(i,t,n)[n]+=a.count,n===`warrior`&&(t.upgrades.crew-=a.count,dh(e,t)),(n===`crew`||n===`lumberjack`)&&dh(e,t),n===`tiers`){let n=t.upgrades.tiers,r=Math.min(i4.maxMilestoneAcorns,i4.milestoneAcorns+n-1);cm(e,r,`milestone`),e.emit(`milestone`,t,n,r)}return e.emit(`purchase`,n,t),!0}var _4=[`welcome`,`chop`,`foreman`,`beaver`,`dam`,`upgrades`,`map`,`finish`],e3=_4.slice(1,-1),t3=e=>({element:e}),n3=e=>({element:e,noArrow:!0}),r3=e=>e.index>0&&e.status===`ready`&&e.upgrades.foreman===0,i3={goldenLog:{title:`tip.goldenLog.title`,text:`tip.goldenLog.text`,when:e=>e.events.goldenLog.left>0,target:{world:`goldenLog`},panel:null},idle:{title:`tip.idle.title`,text:`tip.idle.text`,urgent:!0,when:e=>e.settlements.some(r3),titleVars:(e,t)=>({plot:tr((r3(t)?t:e.settlements.find(r3)).plot)}),variant(e,t,n){if(r3(t))return{key:n===`pack`?`pack`:`here`,text:`tip.idle.here`,target:t3(n===`pack`?`[data-upgrade="foreman"]`:`[data-branch="pack"]`)};let{plot:r}=e.settlements.find(r3);return{key:n===`map`?`map`:`away`,target:n===`map`?n3(`[data-visit="${r}"]`):t3(`#open-map`)}}},raid:{title:`tip.raid.title`,text:`tip.raid.text`,when:e=>(e=>e.settlements.some(t=>cg(e,t)))(e),target:t3(`[data-branch="pack"]`),panel:`pack`},ready:{title:`tip.ready.title`,text:`tip.ready.text`,when:e=>e.scoutedPlots.some(t=>e4(e,t)===null),done:e=>e.settlements.length>1,target:t3(`#open-map`),inMap:{text:`tip.ready.map`,vars:{n:K.settlement.founders},target:n3(`.map-plot.next [data-settle]`)}},settle:{title:`tip.settle.title`,text:`tip.settle.text`,when:e=>e.settlements.length===1&&e.scoutedPlots.some(t=>!sn(e,t)),target:t3(`#open-map`),panel:`map`},scout:{title:`tip.scout.title`,text:`tip.scout.text`,when:(e,t,n)=>c2(n,1)===null,done:e=>e.scoutedPlots.length>0||e.expeditions.length>0,target:t3(`#open-map`),inMap:{text:`tip.scout.map`,target:n3(`.map-plot.next [data-scout]`)}},tier:{title:`tip.tier.title`,text:`tip.tier.text`,when:(e,t)=>pm(t.dam)>t.upgrades.tiers,target:t3(`[data-branch="dam"]`),panel:`dam`},acorns:{title:`tip.acorns.title`,text:`tip.acorns.text`,when:e=>e.acorns>0,target:n3(`#acorn-pill`),panel:`shop`},seeds:{title:`tip.seeds.title`,text:`tip.seeds.text`,when:e=>e.seeds>0,target:t3(`[data-branch="nursery"]`),panel:`nursery`}},a3=e=>Object.fromEntries(Object.keys(i3).map(t=>[t,e])),o3=()=>({step:_4[0],seen:a3(!1)}),s3=()=>({step:`done`,seen:a3(!0)});function c3(e=Math.random){return{playSeconds:0,wood:0,acorns:0,seeds:0,totals:{wood:0,clicks:0,trees:0},upgrades:{axe:0,rhythm:0,radius:0,scout:0,settlementTrails:0,scoutTrails:0},shop:{charm:0,goldenBeaver:0,garlands:0,balloons:0,partyHats:0,flowerCrowns:0,topHats:0,scarves:0,sunglasses:0,hat:``},boosts:{wood:0,sunny:0,growth:0},combo:{count:0,pause:0,heat:0,fever:0},acornBucket:K.acornCap.bucket,woodRate:0,active:0,settlements:[d2(0,0,`ready`)],scoutedPlots:[],plotTrips:[],expeditions:[],events:function(e){let t={goldenReward:0,doubleOffer:0};for(let n of e2){let[r,i]=_y[n].every;t[n]={next:r+(i-r)*e(),left:0}}return t}(e),raid:og(),settings:{muted:!1,volume:1,musicVolume:1},tutorial:o3()}}var Z=e=>e.state.settlements[e.state.active];function l3(e,t){let{state:n}=e;n.playSeconds+=t,function(e,t){let{boosts:n}=e.state;n.wood=Math.max(0,n.wood-t),n.sunny=Math.max(0,n.sunny-t),n.growth=Math.max(0,n.growth-t);let{bucket:r,perSecond:i}=K.acornCap;e.state.acornBucket=Math.min(r,e.state.acornBucket+i*t)}(e,t);let r=my(e)?t*K.combo.feverSpeed:t;{let{combo:n,upgrades:r}=e.state;n.pause+=t,n.pause>py.maxPauseSeconds&&(n.count=0),n.fever>0?(n.fever=Math.max(0,n.fever-t),n.heat=n.fever/hy(Math.max(1,r.rhythm)),n.fever===0&&e.emit(`feverEnd`)):n.heat=Math.max(0,n.heat-py.heatDecayPerSecond*t)}for(let i=0;i<n.settlements.length;i++)n4(e,n.settlements[i],t,r);(function(e,t){let{expeditions:n}=e.state;for(let r=n.length-1;r>=0;r--){let i=n[r];i.elapsed+=t,i.elapsed<i.duration||(n.splice(r,1),l2(e,i))}})(e,t),e.quiet||(function(e,t){let{events:n}=e.state;n.doubleOffer=Math.max(0,n.doubleOffer-t);for(let r=0;r<e2.length;r++){let i=e2[r],a=n[i];a.left>0?(a.left=Math.max(0,a.left-t),a.left===0&&e.emit(`eventEnd`,i)):(a.next-=t,a.next<=0&&t2(e,i))}}(e,t),function(e,t){let{state:n}=e,{raid:r}=n;if(r.phase===`calm`){let i=n.settlements.filter(e=>cg(n,e));if(i.length===0)return;r.timer-=t,r.timer<=0&&function(e,t){let{state:n}=e,{kind:r,count:i,hp:a}=fg(n,t);Object.assign(n.raid,{phase:`approach`,timer:ag.approachSeconds,target:n.settlements.indexOf(t),kind:r,count:i,hp:a,maxHp:a,lost:0,wall:0,maxWall:0}),e.emit(`raidWarning`,t)}(e,i[Math.min(i.length-1,Math.floor(e.random()*i.length))]);return}let i=n.settlements[r.target];if(r.phase===`approach`&&i){if(r.timer-=t,r.timer>0)return;let{hp:a,maxHp:o}=r;Object.assign(r,hg(n,i,fg(n,i)),{hp:a,maxHp:o,phase:`fight`}),e.emit(`raidStart`,i)}else if(r.phase===`fight`&&i){let a=r.wall>0,o=gg(r,mg(n,i),t);if(a&&r.wall===0&&e.emit(`wallBroken`,i),o>0){let t=Math.max(0,Math.min(o,lh(n,i)-ag.safeCrew));r.lost-=o-t,t<o&&(r.maxLost=r.lost),t>0&&(i.upgrades.crew-=t,dh(e,i),e.emit(`beaverLost`,i,t))}_g(r)&&function(e,t){let{state:n}=e,{raid:r}=n,i=r.hp===0||r.lost===0,a=i?n.woodRate*ag.rewardIncomeSeconds:0,o=i?em(e,ag.rewardAcorns):0;sm(e,a),cm(e,o,`raid`),r.phase=`leave`,r.timer=ag.leaveSeconds,r.faced+=1,e.emit(`raidEnd`,t,{won:i,lost:r.lost,wood:a,acorns:o})}(e,i)}else{if(r.timer-=t,r.phase===`leave`&&r.timer>0)return;r.phase=`calm`,r.timer=_p(e,ag.every)}}(e,t)),function(e,t){if(e.rateTimer+=t,e.rateTimer<1)return;let n=e.autoWood/e.rateTimer;e.state.woodRate+=(n-e.state.woodRate)*Math.min(1,e.rateTimer/20),e.autoWood=0,e.rateTimer=0}(e,t)}var u3=e=>my(e)?K.combo.feverSpeed:1,d3=(e,t)=>Math.hypot(op[e].x-op[t].x,op[e].z-op[t].z),f3=1,p3=`beaver-sanctuary-save`,m3=`beaver-sanctuary-save-moved`,h3={1:e=>{if(!(e.state?.totals?.clicks>0))return{...e,saveVersion:2};let t=s3();return t.seen.scout=!1,{...e,saveVersion:2,state:{...e.state,tutorial:t}}},2:e=>{let t=e.state?.shop;return t?.partyHats>0?{...e,saveVersion:3,state:{...e.state,shop:{...t,hat:`partyHats`}}}:{...e,saveVersion:3}}};function g3(e,t=Date.now()){return JSON.stringify({saveVersion:3,savedAt:t,state:e},(e,t)=>e===`units`?void 0:t)}var _3=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function e6(e,t){for(let n of Object.keys(e)){let r=t?.[n],i=e[n];_3(i)?e6(i,r):Array.isArray(i)?Array.isArray(r)&&(e[n]=r):typeof r==typeof i&&(typeof r!=`number`||Number.isFinite(r)&&r>=0)&&(e[n]=r)}return e}function t6(e,t){let n=d2(t,0,`ready`),{trees:r,logs:i}=n;return e6(n,e),n.index=t,n.trees=r.map((t,n)=>e6(t,e?.trees?.[n])),n.logs=i.map((t,n)=>Number.isFinite(e?.logs?.[n])?e.logs[n]:0),n.units=[],n}function n6(e,t=Math.random){let n=JSON.parse(e);if(!_3(n)||!Number.isInteger(n.saveVersion))throw Error(`Not a save file`);if(n.saveVersion>3)throw Error(`Save is from a newer version`);for(;n.saveVersion<3;)n=h3[n.saveVersion](n);if(!Array.isArray(n.state?.settlements)||n.state.settlements.length===0)throw Error(`Save has no settlements`);let r=e6(c3(t),n.state);return r.settlements=n.state.settlements.map(t6),r.active=Math.min(r.active,r.settlements.length-1),{state:r,savedAt:Number.isFinite(n.savedAt)?n.savedAt:Date.now()}}function r6(e=i6(),t=void 0){let n=!0;function r(){let n=e?.getItem(p3)??null;if(!t)return n;let r=null;try{n===null&&t.getItem(m3)===null&&(r=t.getItem(p3))}catch{}try{r!==null&&e.setItem(p3,r),t.setItem(m3,`1`)}catch{}return n??r}return{load(t){let n=null;try{return(n=r())===null?null:n6(n,t)}catch(t){console.warn(`Save could not be read, starting fresh.`,t);try{n!==null&&e.setItem(`beaver-sanctuary-save-unreadable`,n)}catch{}return null}},save(t){if(!n)return!1;try{return e?.setItem(p3,g3(t)),!0}catch{return!1}},reset(){n=!1;for(let n of[e,t])try{n?.removeItem(p3)}catch{}}}}function i6(){try{return globalThis.localStorage}catch{}}var a6=(e,t=Date.now())=>Math.min(K.save.offlineCapSeconds,Math.max(0,(t-e)/1e3));function Q(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e===`class`?r.className=n:e===`html`?r.innerHTML=n:e.startsWith(`on`)?r.addEventListener(e.slice(2),n):n===!0?r.setAttribute(e,``):n!==!1&&n!=null&&r.setAttribute(e,n);return r.append(...n.filter(e=>e!=null)),r}function $(e,t){e.textContent!==t&&(e.textContent=t)}var o6=e=>document.getElementById(e),s6=[``,`K`,`M`,`B`,`T`,`Qa`,`Qi`,`Sx`,`Sp`,`Oc`,`No`,`Dc`];function c6(e){let t=Math.floor(e);if(t<1e4)return String(t);let n=Math.floor(Math.log10(t)/3);if(t>=1e3**(n+1)&&(n+=1),n>=s6.length)return t.toExponential(2).replace(`+`,``);let r=t/1e3**n,i=r<10?2:+(r<100),a=10**i;return(Math.floor(r*a+1e-9)/a).toFixed(i)+s6[n]}function l6(e){return e>=100?c6(e):String(Number(e.toFixed(e>=10?1:2)))}function u6(e){let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n>0?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${r}:${i}`}var d6=e=>`<svg viewBox="0 0 32 32" aria-hidden="true">${e}</svg>`,f6={wood:d6(`<rect class="f-bark" x="9" y="7" width="21" height="18" rx="5"/><ellipse class="f-sand" cx="10" cy="16" rx="7" ry="9"/><ellipse class="s-bark" cx="10" cy="16" rx="3.6" ry="5"/>`),acorn:d6(`<path class="f-leafGold" d="M7 14h18c0 8-5 14-9 15-4-1-9-7-9-15z"/><path class="f-bark" d="M5 14c0-6 5-9 11-9s11 3 11 9c0 1.500-1 2-2 2H7c-1 0-2-.5-2-2z"/><rect class="f-bark" x="14.500" y="1.500" width="3" height="6" rx="1.500"/>`),seed:d6(`<path class="f-pine" d="M17 15c0-7 5-11 12-11 0 8-5 12-12 11z"/><path class="f-grassDeep" d="M15 18C15 12 10 8 3 8c0 7 5 11 12 10z"/><rect class="f-pine" x="14.500" y="13" width="3" height="11" rx="1.500"/><ellipse class="f-bark" cx="16" cy="26" rx="9" ry="3.500"/>`),click:d6(`<rect class="f-bark" x="13" y="8" width="4.500" height="22" rx="2" transform="rotate(32 15 19)"/><path class="f-stone" d="M12 5c5-4 13-2 15 5l-7 5c-1-4-4-6-8-6z"/><path class="f-cream" d="M27 10l2 2-7 5-2-2z"/>`),pack:d6(`<circle class="f-bark" cx="9" cy="9" r="4"/><circle class="f-bark" cx="23" cy="9" r="4"/><circle class="f-bark" cx="16" cy="16" r="11.500"/><ellipse class="f-sand" cx="16" cy="20" rx="7" ry="5.500"/><circle class="f-ink" cx="11.500" cy="14" r="1.700"/><circle class="f-ink" cx="20.500" cy="14" r="1.700"/><ellipse class="f-ink" cx="16" cy="17.500" rx="2.400" ry="1.700"/><rect class="f-cream" x="13.800" y="20.500" width="4.400" height="4" rx="1"/>`),nursery:d6(`<path class="f-leafCoral" d="M8 20h16l-2 10H10z"/><rect class="f-pine" x="14.700" y="9" width="2.600" height="12" rx="1.300"/><path class="f-pine" d="M16 13C16 6 20 2 27 2c0 7-4 11-11 11z"/><path class="f-grassDeep" d="M16 17c0-6-4-9-11-9 0 6 4 10 11 9z"/><rect class="f-bark" x="6.500" y="18" width="19" height="4" rx="2"/>`),dam:d6(`<path class="f-water" d="M2 20h28v9H2z"/><rect class="f-bark" x="4" y="19" width="24" height="5.500" rx="2.700"/><rect class="f-sand" x="6" y="13" width="20" height="5.500" rx="2.700"/><rect class="f-bark" x="8" y="7" width="16" height="5.500" rx="2.700"/>`),map:d6(`<path class="f-grass" d="M3 7l8-3 10 4 8-3v20l-8 3-10-4-8 3z"/><path class="f-water" d="M13 5l4 1.500c-2 5 4 8 1 13l1 8-4-1.500c0-6-4-8-2-12z"/><circle class="f-leafCoral" cx="24" cy="12" r="2.500"/><circle class="f-pine" cx="8" cy="17" r="2.500"/>`),gear:d6(`<path class="f-ink" d="M14 3h4l1 4 3 1.300 3.600-2 2.800 2.800-2 3.600L27.700 16l3.300.500v3l-4 1-1.300 3 2 3.600-2.800 2.800-3.600-2L18 29h-4l-1-3.100-3-1.300-3.600 2-2.800-2.800 2-3.600L4.300 17 1 16v-4l4-1 1.300-3-2-3.600 2.800-2.800 3.600 2L13 7z" transform="translate(0 -.2)"/><circle class="f-cream" cx="16" cy="16" r="5"/>`),sun:d6(`<circle class="f-leafGold" cx="16" cy="16" r="7"/><g class="f-leafCoral"><rect x="14.500" y="1" width="3" height="5" rx="1.500"/><rect x="14.500" y="26" width="3" height="5" rx="1.500"/><rect x="1" y="14.500" width="5" height="3" rx="1.500"/><rect x="26" y="14.500" width="5" height="3" rx="1.500"/><rect x="14.500" y="1" width="3" height="5" rx="1.500" transform="rotate(45 16 16)"/><rect x="14.500" y="1" width="3" height="5" rx="1.500" transform="rotate(135 16 16)"/><rect x="14.500" y="1" width="3" height="5" rx="1.500" transform="rotate(225 16 16)"/><rect x="14.500" y="1" width="3" height="5" rx="1.500" transform="rotate(315 16 16)"/></g>`),grow:d6(`<rect class="f-bark" x="14" y="20" width="4" height="10" rx="1"/><path class="f-pine" d="M16 2l9 12h-5l6 8H6l6-8H7z"/>`),goldenLog:d6(`<rect class="f-leafGold" x="9" y="7" width="21" height="18" rx="5"/><ellipse class="f-cream" cx="10" cy="16" rx="7" ry="9"/><ellipse class="s-gold" cx="10" cy="16" rx="3.600" ry="5"/>`),scout:d6(`<circle class="f-cream" cx="16" cy="16" r="13"/><circle class="s-ink" cx="16" cy="16" r="12"/><path class="f-leafCoral" d="M16 5l3.500 11h-7z"/><path class="f-stone" d="M16 27l3.500-11h-7z"/>`),build:d6(`<rect class="f-bark" x="14" y="11" width="4.500" height="19" rx="2"/><path class="f-stone" d="M6 4h15c4 0 6 3 6 7h-5l-2-1v3H6z"/>`),baby:d6(`<circle class="f-sand" cx="16" cy="17" r="10"/><circle class="f-sand" cx="9" cy="10" r="3"/><circle class="f-sand" cx="23" cy="10" r="3"/><circle class="f-ink" cx="12.500" cy="15.500" r="1.500"/><circle class="f-ink" cx="19.500" cy="15.500" r="1.500"/><ellipse class="f-ink" cx="16" cy="18.500" rx="2" ry="1.400"/>`),festival:d6(`<path class="f-leafCoral" d="M10 9h12l3 8-3 8H10l-3-8z"/><rect class="f-bark" x="9" y="6" width="14" height="4" rx="1.500"/><rect class="f-bark" x="9" y="24" width="14" height="4" rx="1.500"/><path class="f-leafGold" d="M14 12h4v10h-4z"/>`),fever:d6(`<path class="f-leafCoral" d="M17 1c1 7 9 9 9 18a10 10 0 0 1-20 0c0-5 3-7 4-11 2 1 3 3 3 5 3-3 4-7 4-12z"/><path class="f-leafGold" d="M16 15c1 4 5 5 5 9a5 5 0 0 1-10 0c0-4 4-5 5-9z"/>`),paw:d6(`<ellipse class="f-ink" cx="16" cy="21" rx="8" ry="7"/><ellipse class="f-ink" cx="5.500" cy="14.500" rx="3" ry="4"/><ellipse class="f-ink" cx="12" cy="8" rx="3" ry="4.500"/><ellipse class="f-ink" cx="20" cy="8" rx="3" ry="4.500"/><ellipse class="f-ink" cx="26.500" cy="14.500" rx="3" ry="4"/>`),shield:d6(`<path class="f-bark" d="M16 2l12 4c1 12-3 20-12 24C7 26 3 18 4 6z"/><path class="f-leafCoral" d="M16 5l9 3c.5 9-2.500 15-9 18.500C9.500 23 6.500 17 7 8z"/><circle class="f-leafGold" cx="16" cy="15" r="4"/>`),close:d6(`<path class="s-close" d="M8 8l16 16M24 8L8 24"/>`)},p6={forest:f6.grow,swamp:f6.seed,river:f6.dam},m6=e=>document.getElementById(e),{rewards:h6}=K,g6=e=>e.settlements.find(e=>e.status===`building`),_6={sunny:{label:B(`reward.sunny.label`),hint:B(`reward.sunny.hint`),isAvailable:e=>e.boosts.sunny===0,grant(e){e.state.boosts.sunny=h6.sunnySeconds}},growth:{label:B(`reward.growth.label`),hint:B(`reward.growth.hint`),isAvailable:e=>e.boosts.growth===0,grant(e){e.state.boosts.growth=h6.growthSeconds,function(e){for(let t of e.state.settlements)t.trees.forEach((n,r)=>{rh(n)||ah(e,t,n,r)})}(e)}},doubleLog:{label:B(`reward.doubleLog.label`),hint:B(`reward.doubleLog.hint`),isAvailable:e=>e.events.doubleOffer>0,grant(e){e.state.events.doubleOffer=0,sm(e,e.state.events.goldenReward)}},expedition:{label:B(`reward.expedition.label`),hint:B(`reward.expedition.hint`),isAvailable:e=>e.expeditions.length>0,grant(e){let t=e.state.expeditions.reduce((e,t)=>!e||t.duration-t.elapsed>e.duration-e.elapsed?t:e,void 0);t&&(t.elapsed=t.duration-(t.duration-t.elapsed)*h6.expeditionKeep)}},build:{label:B(`reward.build.label`),hint:B(`reward.build.hint`),isAvailable:e=>g6(e)!==void 0,grant(e){let t=g6(e.state);t&&t4(e,t,K.settlement.starterDamWork*h6.buildShare)}}},{rewards:eb}=K,tb={sunny:f6.sun,growth:f6.grow,doubleLog:f6.goldenLog,expedition:f6.scout,build:f6.build},nb=[`map.step.scout`,`map.step.settle`,`map.step.foreman`];function rb(e,t,{onVisit:n,onDeny:r}){let{state:i}=e,a=Q(`span`,{class:`map-node`}),o=nb.map(e=>Q(`li`,{},B(e))),s=Q(`ol`,{class:`map-steps`,"aria-label":B(`map.stepsAria`)},...o),c=Q(`div`,{class:`row-title`}),l=Q(`div`,{class:`row-desc`}),u=Q(`div`,{class:`fill`}),d=Q(`div`,{class:`bar`},u),f=Q(`ul`,{class:`map-needs`}),p=Q(`span`,{class:`buy-count`}),m=Q(`span`),h=Q(`span`,{class:`icon`,html:f6.wood}),g=Q(`button`,{class:`buy`,type:`button`,"data-scout":t,onclick:()=>{(function(e,t){if(c2(e,t))return!1;let{state:n}=e,r=Z(e),i=i2(n)>0;n.wood-=o2(n,t);let a={plot:t,home:r.plot,byScout:i,elapsed:0,duration:a2(t,i)};return n.expeditions.push(a),dh(e,r),e.emit(`expeditionStart`,a),!0})(e,t)||r(c2(e,t))}},p,Q(`span`,{class:`price`},h,m)),_=Q(`span`),v=Q(`button`,{class:`buy`,type:`button`,"data-settle":t,onclick:()=>{(function(e,t){let{state:n}=e;if(e4(n,t))return null;let r=g2(n);n.wood-=m2(n,t),r.upgrades.crew-=u2.founders,dh(e,r);let i=d2(n.settlements.length,t,`travel`);return i.homePlot=r.plot,i.duration=u2.travelBaseSeconds+u2.travelSecondsPerPlot*Math.abs(t-r.plot),n.settlements.push(i),e.emit(`founded`,i),i})(e,t)||r(e4(i,t))}},Q(`span`,{class:`buy-count`},B(`common.settle`)),Q(`span`,{class:`price`},Q(`span`,{class:`icon`,html:f6.wood}),_)),y=Q(`button`,{class:`buy ready`,type:`button`,"data-visit":t,onclick:()=>n(i.settlements.indexOf(sn(i,t)))},B(`common.visit`)),b=Q(`div`,{class:`map-plot`},a,Q(`div`,{class:`row`},s,Q(`div`,{class:`row-text`},c,l,d,f),Q(`div`,{class:`map-actions`},g,v,y))),x=``,S=``;function C(e,t){e.classList.toggle(`ready`,t===null),e.setAttribute(`aria-disabled`,String(t!==null))}return{element:b,update(n){let r=it(i,t),w=t<=W(i),T=s2(i,t),E=sn(i,t),D=ot(t),O=n?.plot===t;b.className=`map-plot ${w?r:`locked`} ${E&&E===Z(e)?`here`:``} ${O?`next`:``}`;let k=r===`unknown`?`?`:D;k!==x&&(x=k,a.innerHTML=r===`unknown`?`?`:p6[D]),$(c,w?r===`unknown`?B(`map.unexplored`):tr(t):B(`map.farUpstream`)),$(l,function(e,n,r,a,o){if(!n){let e=(t-K.expedition.initialPlots)*K.expedition.damLevelsPerPlot;return B(`map.raiseTo`,{level:e})}return r?B(r.byScout?`map.exploringScout`:`map.exploringBeaver`,{time:u6(r.duration-r.elapsed)}):e===`unknown`?B(tt(t)?`map.scoutItRare`:`map.scoutIt`):a?a.status===`travel`?B(`map.settlersArrive`,{time:u6(a.duration-a.timer)}):a.status===`building`?B(`map.building`,{percent:Math.floor(a.build/K.settlement.starterDamWork*100)}):ug(i,a)?B(`map.raid`):a.upgrades.foreman?B(`map.themeLevel`,{theme:B(`theme.${o}`),level:a.dam.level}):B(`map.nobodyWorking`):`${B(`map.themeSettle`,{theme:B(`theme.${o}`),perk:B(`perk.${o}`)})}. ${function(e,t){let{discountPerTrip:n,maxDiscount:r}=K.settlement,i=e=>Math.round(e*100),a=p2(e,t);return a===0?B(`map.discountHint`,{percent:i(n)}):B(a<r?`map.discount`:`map.discountMax`,{percent:i(a)})}(i,t)}`}(r,w,T,E,D)),s.hidden=!O,O&&o.forEach((e,t)=>{e.className=t+1<n.stage?`done`:t+1===n.stage?`current`:``}),d.hidden=!T,T&&(u.style.transform=`scaleX(${T.elapsed/T.duration})`);let A=w&&!T&&!E?function(e,t,n){let{state:r}=e;if(n===`unknown`){let n=c2(e,t);return n?.key===`blocked.notEnoughWood`?[[B(`map.req.woodShort`,{have:c6(Math.floor(r.wood)),cost:c6(o2(r,t))}),!1]]:n?.key===`blocked.needsBeaver`?[[B(`map.req.needsBeaver`),!1]]:n?.key===`blocked.trailsBusy`?[[B(`map.req.waitExplorer`),!1]]:[]}let i=_2(r,t),a=c6(m2(r,t)),o=K.settlement.founders,s=[i.wood?[B(`map.req.woodMet`,{cost:a}),!0]:[B(`map.req.woodShort`,{have:c6(Math.floor(r.wood)),cost:a}),!1],i.founders?[B(`map.req.beaversMet`,{n:o}),!0]:[B(`map.req.beaversHire`,{n:o}),!1]];return i.slot||s.push([B(`map.req.trailsBuy`),!1]),s}(e,t,r):[],j=JSON.stringify(A);if(j!==S&&(S=j,f.replaceChildren(...A.map(([e,t])=>Q(`li`,{class:t?`met`:``},`${t?`✓`:`✗`} ${e}`)))),f.hidden=A.length===0,g.hidden=!w||!!E||!!T,v.hidden=r!==`scouted`,y.hidden=!E,E){let t=E===Z(e);$(y,B(t?`common.here`:`common.visit`)),y.classList.toggle(`ready`,!t)}if(!g.hidden){let n=o2(i,t),a=u6(a2(t,i2(i)>0));$(p,`${B(r===`unknown`?`action.scout`:`action.scoutAgain`)} · ${a}`),$(m,n>0?c6(n):B(`common.free`)),h.hidden=n===0,C(g,c2(e,t))}v.hidden||($(_,c6(m2(i,t))),C(v,e4(i,t)))}}}function ib(e,{onMute:t,onVolume:n,onMusicVolume:r,onReset:i,onReplayTutorial:a,onLanguage:o}){let{state:s}=e,c=Q(`button`,{class:`buy`,type:`button`,role:`switch`,"aria-label":B(`settings.sound`),onclick:()=>{s.settings.muted=!s.settings.muted,t(s.settings.muted),h()}}),l=(e,t,n)=>Q(`input`,{class:`volume-slider`,type:`range`,min:`0`,max:`100`,step:`5`,"aria-label":t,oninput:t=>{s.settings[e]=t.target.value/100,n(s.settings[e])}}),u=l(`volume`,B(`settings.volume`),n),d=l(`musicVolume`,B(`settings.music`),r),f=Q(`div`,{class:`panel-note`}),p=document.getElementById(`confirm-reset`);p.querySelector(`[data-action="cancel"]`).onclick=()=>p.close(),p.querySelector(`[data-action="confirm"]`).onclick=i;let m=Q(`select`,{class:`language-select`,"aria-label":B(`settings.language`),onchange:e=>o(e.target.value)},...Object.entries(ut).map(([e,{name:t}])=>Q(`option`,{value:e,lang:e},t)));m.value=pn();function h(){u.value=String(Math.round(s.settings.volume*100)),d.value=String(Math.round(s.settings.musicVolume*100)),$(c,s.settings.muted?B(`common.off`):B(`common.on`)),c.setAttribute(`aria-checked`,String(!s.settings.muted)),c.classList.toggle(`ready`,!s.settings.muted),$(f,B(`settings.stats`,{time:u6(s.playSeconds),clicks:c6(s.totals.clicks),trees:c6(s.totals.trees)}))}return{body:Q(`div`,{class:`panel-body settings`},Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},B(`settings.sound`))),c),Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},B(`settings.volume`))),u),Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},B(`settings.music`))),d),Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},B(`settings.language`))),m),Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},B(`settings.tutorial`)),Q(`div`,{class:`row-desc`},B(`settings.tutorialDesc`))),Q(`button`,{class:`buy ready`,type:`button`,onclick:a},B(`settings.replay`))),Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},B(`settings.startOver`)),Q(`div`,{class:`row-desc`},B(`settings.startOverDesc`))),Q(`button`,{class:`buy danger`,type:`button`,onclick:()=>p.showModal()},B(`settings.reset`))),f),update:h}}var{shop:ab}=K,ob=Object.fromEntries([`woodBoost`,`woodTrade`,`charm`,`goldenBeaver`,`garlands`,`balloons`,`partyHats`,`flowerCrowns`,`topHats`,`scarves`,`sunglasses`].map(e=>[e,{name:B(`shop.${e}.name`),text:B(`shop.${e}.text`,{wood:ab[e].wood})}])),sb=[`partyHats`,`flowerCrowns`,`topHats`];function cb(e,t){let{cost:n,growth:r=1}=ab[t];return Math.floor(n*r**(e.shop[t]??0))}var lb=(e,t)=>(e.shop[t]??0)>=(ab[t].max??1/0),ub=[1,10,1/0],db=1,fb=(e,t)=>e===`text`?String(t):e===`multiplier`?`x${l6(t)}`:l6(t);function pb(e,t,n){let r=o4[t],i=Q(`span`,{class:`row-level`}),a=Q(`div`,{class:`row-effect`}),o=Q(`span`),s=Q(`span`),c=Q(`span`,{class:`price`},Q(`span`,{class:`icon`,html:f6.seed}),s),l=Q(`span`,{class:`price`},Q(`span`,{class:`icon`,html:f6.wood}),o),u=Q(`span`,{class:`buy-count`}),d=Q(`span`,{class:`buy-lock`}),f=Q(`button`,{class:`buy`,type:`button`,"data-upgrade":t,onclick:()=>{g4(e,Z(e),t,db)||n()}},u,l,c,d);return{element:Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},r.name,i),Q(`div`,{class:`row-desc`},r.text),a),f),update(){let{state:n}=e,p=Z(e),m=c4(n,p,t),h=p4(n,p,t);$(i,K.upgrades[t].max===1?``:B(`row.level`,{n:m}));let g=fb(r.kind,r.value(n,p)),_=m4(n,p,t);if(f.classList.toggle(`ready`,_),f.setAttribute(`aria-disabled`,String(!_)),d.hidden=h===null,l.hidden=h!==null,h!==null)$(d,t===`foreman`&&h.key===`lock.max`?B(`upgrade.hired`):ge(h)),$(u,``),c.hidden=!0,$(a,g);else{let e=h4(n,p,t,db),i=_&&e.cost<=n.wood;f.classList.toggle(`ready`,i),f.setAttribute(`aria-disabled`,String(!i)),$(u,e.count>1?`+${c6(e.count)}`:``),$(o,c6(e.cost)),c.hidden=e.seeds===0,$(s,c6(e.seeds)),$(a,`${g} → ${fb(r.kind,function(e,t,n,r){let i=o4[n];if(i.scope===`player`){let a={...e.upgrades,[n]:e.upgrades[n]+r};return i.value({...e,upgrades:a},t)}let a={...t.upgrades,[n]:t.upgrades[n]+r};return i.value(e,{...t,upgrades:a})}(n,p,t,e.count))}`)}f.setAttribute(`aria-label`,B(`upgrade.rowAria`,{name:r.name,detail:h?ge(h):`${o.textContent} ${B(`common.wood`)}`}))}}}function mb(e){let t=Q(`span`,{class:`job-free`}),n=[[`chop`,`job.chop`],[`carry`,`job.carry`]].map(([t,n])=>{let r=Q(`b`),i=n=>()=>function(e,t,n,r){let i=n===`chop`?`carry`:`chop`,a=Math.min(K.beaver.maxVisibleCrew,t.upgrades.crew)-t.jobs[i];t.jobs[n]=Math.max(0,Math.min(a,t.jobs[n]+r)),dh(e,t)}(e,Z(e),t,n),a=B(n);return{job:t,value:r,element:Q(`div`,{class:`job`},a,Q(`button`,{type:`button`,"aria-label":B(`job.fewerAria`,{job:a}),onclick:i(-1)},`−`),r,Q(`button`,{type:`button`,"aria-label":B(`job.moreAria`,{job:a}),onclick:i(1)},`+`))}}),r=Q(`div`,{class:`jobs`},...n.map(e=>e.element),t);return{element:r,update(){let{units:i,jobs:a}=Z(e),o=i.filter(e=>e.role===`crew`).length;r.hidden=o===0;for(let{job:e,value:t}of n)$(t,String(a[e]));$(t,B(`job.doBoth`,{n:Math.max(0,o-a.chop-a.carry)}))}}}function hb(e){let t=Q(`span`),n=Q(`b`),r=Q(`div`,{class:`defence`},Q(`span`,{class:`icon`,html:f6.paw}),t,n);return{element:r,update(){let{state:i}=e,a=Z(e);if(r.hidden=!sg(a),r.hidden)return;let{kind:o,count:s}=fg(i,a),c=e_(i,a);$(t,B(`defence.next`,{predators:B(`predator.${o}`),count:s})),$(n,c>0?B(`defence.risk`,{n:c}):B(`defence.safe`)),n.className=c>0?`risk`:``}}}function gb(e,t,n){let r=[],i=Q(`div`,{class:`panel-note`}),a=Q(`div`,{class:`amounts`,role:`group`,"aria-label":B(`upgrade.amountsAria`)},...ub.map(e=>Q(`button`,{type:`button`,onclick:()=>{db=e,s()}},e===1/0?B(`common.max`):`x${e}`))),o=Q(`div`,{class:`panel-body`},Q(`div`,{class:`panel-tools`},i,a));for(let i of Object.keys(o4)){if(o4[i].branch!==t)continue;let a=pb(e,i,n);if(r.push(a),o.append(a.element),i===`crew`){let t=mb(e);r.push(t),o.append(t.element)}if(i===`warrior`||i===`palisade`){let t=hb(e);r.push(t),o.append(t.element)}}function s(){[...a.children].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(ub[t]===db)));let n=h2(Z(e));$(i,t!==`click`&&n>1?B(`upgrade.costMultiplier`,{multiplier:n}):``);for(let e of r)e.update()}return{body:o,update:s}}function _b(e,t){let n=Z(e);for(let r in o4)if(o4[r].branch===t&&m4(e.state,n,r))return!0;return!1}var e8=[`click`,`pack`,`nursery`,`dam`],t8={side:8,gap:10,bottom:120,nav:80};lr(),document.getElementById(`loading`).hidden=!0,document.getElementById(`hud`).hidden=!1;for(let e of document.querySelectorAll(`[data-icon]`))e.innerHTML=f6[e.dataset.icon];var n8=document.getElementById(`scene`),r8=rr.dataStorage(),i8=r8?r6(r8,i6()):r6(),a8=i8.load(),o8=function({state:e,random:t=Math.random}={}){let n=new Map;return{state:e??c3(t),random:t,quiet:!1,autoWood:0,rateTimer:0,on(e,t){n.has(e)||n.set(e,[]),n.get(e).push(t)},emit(e,t,r,i,a){if(this.quiet)return;let o=n.get(e);if(o!==void 0)for(let e=0;e<o.length;e++)o[e](t,r,i,a)}}}({state:a8?.state}),{state:s8}=o8;for(let e of o8.state.settlements)dh(o8,e);var c8=function(){let e=null,t=null,n=null,r=null,i=1,a=1,o=new Map,s=new Set;function c(){e&&(s.size>0?e.suspend():e.resume())}async function l(){try{let t=await fetch(ep);if(!t.ok)throw Error(`HTTP ${t.status}`);let n=await e.decodeAudioData(await t.arrayBuffer()),i=e.createBufferSource();i.buffer=np(e,n),i.loop=!0;let a=e.createGain();a.gain.setValueAtTime(0,e.currentTime),a.gain.linearRampToValueAtTime(tp.volume,e.currentTime+tp.fadeIn),i.connect(a).connect(r),i.start()}catch(e){console.warn(`Music unavailable:`,e)}}function u(n,r,i){let a=e.createGain();return a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(n,i+.008),a.gain.exponentialRampToValueAtTime(1e-4,i+r),a.connect(t),a}function d(t,{type:n=`sine`,to:r=t,volume:i=.2,duration:a=.15,delay:o=0}={}){let s=e.currentTime+o,c=e.createOscillator();c.type=n,c.frequency.setValueAtTime(t,s),c.frequency.exponentialRampToValueAtTime(r,s+a),c.connect(u(i,a,s)),c.start(s),c.stop(s+a+.02)}function f(t,{to:r=t,q:i=1,volume:a=.2,duration:o=.1,delay:s=0,type:c=`bandpass`}={}){let l=e.currentTime+s,d=e.createBufferSource();d.buffer=n;let f=e.createBiquadFilter();f.type=c,f.Q.value=i,f.frequency.setValueAtTime(t,l),f.frequency.exponentialRampToValueAtTime(r,l+o),d.connect(f).connect(u(a,o,l)),d.start(l,Math.random()),d.stop(l+o+.02)}let p=(e,t,n)=>e.forEach((e,r)=>d(e,{...n,delay:r*t})),m={chop:[.03,()=>{let e=.92+Math.random()*.16;f(1500*e,{volume:.32,duration:.06,q:1.4}),d(210*e,{to:110,type:`triangle`,volume:.3,duration:.09})}],farChop:[.12,()=>f(1100,{volume:.05,duration:.05})],treeFall:[.1,()=>{f(700,{to:160,volume:.3,duration:.5,q:.7}),d(120,{to:45,type:`triangle`,volume:.45,duration:.35,delay:.42})}],pile:[.03,()=>{d(330,{to:190,type:`triangle`,volume:.28,duration:.08}),d(420,{to:240,type:`triangle`,volume:.16,duration:.07,delay:.04})}],hammer:[.05,()=>{d(620,{to:380,type:`triangle`,volume:.2,duration:.05}),f(2400,{volume:.12,duration:.03})}],farHammer:[.2,()=>d(560,{to:400,type:`triangle`,volume:.035,duration:.05})],deliver:[.1,()=>d(180,{to:90,type:`triangle`,volume:.12,duration:.12})],splash:[.15,()=>f(900,{to:2600,volume:.22,duration:.3,q:.6})],squeak:[.08,()=>{d(780,{to:1150,volume:.13,duration:.09}),d(980,{to:700,volume:.1,duration:.09,delay:.09})}],buy:[.05,()=>p([392,587.33],.06,{type:`triangle`,volume:.2,duration:.14})],deny:[.15,()=>d(180,{to:140,type:`triangle`,volume:.16,duration:.14})],acorn:[.1,()=>p([1046.5,1318.5],.07,{volume:.14,duration:.25})],level:[.25,()=>p([392,493.88,587.33],.08,{type:`triangle`,volume:.17,duration:.25})],fanfare:[.5,()=>p([392,523.25,659.25,783.99,1046.5],.1,{type:`triangle`,volume:.22,duration:.4})],fever:[.5,()=>{d(300,{to:1200,type:`sawtooth`,volume:.09,duration:.45}),p([523.25,659.25,783.99],.09,{type:`triangle`,volume:.2,duration:.2})}],golden:[.3,()=>p([783.99,987.77,1174.66,1567.98],.07,{volume:.18,duration:.4})],notice:[.3,()=>p([523.25,659.25],.12,{volume:.12,duration:.3})],growl:[.5,()=>{d(130,{to:70,type:`sawtooth`,volume:.12,duration:.7}),f(260,{to:140,volume:.22,duration:.7,q:.8})}],lost:[.3,()=>p([392,311.13,233.08],.14,{type:`triangle`,volume:.18,duration:.35})],firework:[.1,()=>{d(500,{to:1500,volume:.05,duration:.35}),f(1800,{to:500,volume:.13,duration:.45,delay:.35,q:.5})}]};return{unlock:function(){if(e){e.state===`suspended`&&s.size===0&&e.resume();return}let o=window.AudioContext??window.webkitAudioContext;if(!o)return;e=new o,t=e.createGain(),t.gain.value=.5*a;let u=e.createDynamicsCompressor();t.connect(u).connect(e.destination),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let d=n.getChannelData(0);for(let e=0;e<d.length;e++)d[e]=Math.random()*2-1;r=e.createGain(),r.gain.value=i,r.connect(t),function(){let r=e.createBufferSource();r.buffer=n,r.loop=!0;let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=420;let a=e.createGain();a.gain.value=.05;let o=e.createOscillator();o.frequency.value=.13;let s=e.createGain();s.gain.value=130,o.connect(s).connect(i.frequency),r.connect(i).connect(a).connect(t),r.start(),o.start()}(),l(),c()},play(t){if(!e||s.size>0||e.state!==`running`)return;let[n,r]=m[t],i=e.currentTime;i-(o.get(t)??-1)<n||(o.set(t,i),r())},setVolume(e){a=rp(e),t&&(t.gain.value=.5*a)},setMusicVolume(e){i=rp(e),r&&(r.gain.value=i)},setMuted(e,t){t?s.add(e):s.delete(e),c()}}}(),l8=function(){try{return fy(n8,s8,{onForemanTap:()=>c8.play(`farHammer`),onFirework:()=>c8.play(`firework`)})}catch(e){throw document.getElementById(`fatal`).hidden=!1,document.getElementById(`hud`).hidden=!0,e}}();l8.goTo(Z(o8).plot,!0);var u8=function(e){let{state:t}=e,n=m6(`wood-value`),r=m6(`wood-rate`),i=m6(`acorn-value`),a=m6(`seed-value`),o=m6(`acorn-pill`),s=m6(`seed-pill`),c=m6(`dam-name`),l=m6(`dam-level`),u=m6(`dam-fill`),d=[m6(`previous-settlement`),m6(`next-settlement`)],f=m6(`fever`),p=m6(`fever-fill`),m=m6(`boosts`),h=m6(`raid-alert`),g=m6(`raid-title`),_=m6(`raid-hint`),v=m6(`raid-bar`),y=m6(`raid-fill`),b=-1,x=0,S=-1,C=-1;return{update(o){t.wood!==b&&(b=t.wood,$(n,c6(b)));let{status:w,dam:T,timer:E,duration:D,build:O}=Z(e),k=w===`ready`?T.progress/fm(T.level):w===`building`?O/K.settlement.starterDamWork:E/D,A=Math.round(k*200);A!==S&&(S=A,u.style.transform=`scaleX(${A/200})`);let j=Math.round(t.combo.heat*100);j!==C&&(C=j,p.style.transform=`scaleX(${j/100})`),(x-=o)<=0&&(x=.2,function(){(function(){let{raid:n}=t,r=lg(t);if(h.hidden=!r||n.phase===`leave`,h.hidden)return;let i=n.phase===`fight`,a={predators:B(`predator.${n.kind}`),plot:tr(r.plot),time:u6(n.timer)};if($(g,B(i?`raid.fight`:`raid.approach`,a)),v.hidden=!i,i){$(_,B(r===Z(e)?`raid.tap`:`raid.visit`)),y.style.transform=`scaleX(${n.hp/n.maxHp})`;return}let o=e_(t,r);$(_,o>0?B(`defence.risk`,{n:o}):B(`defence.safe`))})(),$(r,t.woodRate>=.05?B(`hud.perSecond`,{amount:t.woodRate<10?t.woodRate.toFixed(1):c6(t.woodRate)}):``),$(i,c6(t.acorns)),$(a,c6(t.seeds)),s.hidden=t.seeds===0&&t.settlements[0].upgrades.species===0;let n=Z(e);$(c,tr(n.plot)),$(l,{travel:B(`hud.arriving`,{time:u6(n.duration-n.timer)}),building:B(`hud.building`),ready:B(`hud.level`,{level:n.dam.level})}[n.status]);let o=t.settlements.length<2;d[0].hidden=d[1].hidden=o,f.hidden=t.upgrades.rhythm===0,f.classList.toggle(`active`,t.combo.fever>0);let u=[];t.boosts.sunny>0&&u.push(B(`boost.sunny`,{time:u6(t.boosts.sunny)})),t.boosts.wood>0&&u.push(B(`boost.honey`,{time:u6(t.boosts.wood)})),t.boosts.growth>0&&u.push(B(`boost.growth`,{time:u6(t.boosts.growth)})),$(m,u.join(`  ·  `)),m.hidden=u.length===0}())},refresh(){x=0},highlightAcorns(){o.classList.remove(`pop`),o.offsetWidth,o.classList.add(`pop`)}}}(o8),d8=function(){let e=document.getElementById(`toasts`);return{show(t,{icon:n,seconds:r=3.5}={}){for(;e.children.length>=3;)e.firstChild.remove();let i=Q(`div`,{class:`toast`},n?Q(`span`,{class:`icon`,html:n}):null,Q(`span`,{},t));e.append(i),setTimeout(()=>i.classList.add(`leaving`),r*1e3),setTimeout(()=>i.remove(),r*1e3+300)}}}(),f8=function(e,t){let n=document.getElementById(`floats`),r=Array.from({length:26},()=>n.appendChild(Q(`span`,{class:`float`}))),i=new R,a=window.matchMedia(`(prefers-reduced-motion: reduce)`),o=0;return{show(n,s,c,l,u=``){if(i.set(s,c,l).project(t),Math.abs(i.x)>1.05||Math.abs(i.y)>1.05)return;let d=(i.x*.5+.5)*e.clientWidth+(Math.random()-.5)*34,f=(-i.y*.5+.5)*e.clientHeight+(Math.random()-.5)*14,p=r[o];o=(o+1)%26,p.className=`float ${u}`,p.textContent=n;let m=a.matches?0:62,h=(e,t)=>`translate(${d}px, ${f-e}px) translate(-50%, -50%) scale(${t})`;p.animate([{transform:h(0,.6),opacity:0},{transform:h(m*.3,1.12),opacity:1,offset:.18},{transform:h(m,1),opacity:0}],{duration:950,easing:`ease-out`})}}}(n8,l8.camera),p8=function(e,t,n){let{state:r}=e,i=document.getElementById(`labels`),a=new R,o=[],s=document.getElementById(`top`),c=document.getElementById(`sheet`),l=0,u=0,d=[];function f(e,r,s,f,p,m){if(l===o.length){let e=i.appendChild(Q(`div`,{class:`label`},Q(`span`)));o.push({element:e,text:e.firstChild,style:``,halfWidth:0,halfHeight:0,x:NaN,y:NaN,visible:!0})}let h=o[l];a.set(r,s,f).project(n);let g=a.z>1,_=Math.round((a.x*.5+.5)*t.clientWidth),v=Math.round((-a.y*.5+.5)*t.clientHeight);if(m)g&&(v=t.clientHeight);else if(g)return;l+=1,h.visible||(h.visible=!0,h.element.hidden=!1),(h.text.textContent!==e||h.style!==p)&&(h.style=p,h.element.className=`label ${p}`,h.text.textContent=e,h.halfWidth=h.text.offsetWidth/2,h.halfHeight=h.text.offsetHeight/2),m&&(v=Math.max(u+Math.ceil(h.halfHeight),Math.min(t.clientHeight-t8.bottom,v)));let y=h.halfWidth+t8.side;_=Math.max(y,Math.min(t.clientWidth-y,_)),{left:_,top:v}=function(e,n,r,i){for(let a=0;a<8;a++){let a=d.find(t=>e-r<t.right+4&&e+r>t.left-4&&n-i<t.bottom+4&&n+i>t.top-4);if(!a)break;let o=a.bottom+4+i;o+i<=t.clientHeight-t8.nav?n=Math.ceil(o):e=Math.floor(a.left-4-r)}return{left:e,top:n}}(_,v,h.halfWidth,h.halfHeight),!c.hidden&&c.offsetLeft>2*y&&v+h.halfHeight>c.offsetTop&&(_=Math.min(_,Math.floor(c.offsetLeft-y))),d.push({left:_-h.halfWidth,right:_+h.halfWidth,top:v-h.halfHeight,bottom:v+h.halfHeight}),(_!==h.x||v!==h.y)&&(h.x=_,h.y=v,h.element.style.transform=`translate(${_}px, ${v}px)`)}return{update(){l=0,d=[],u=s.getBoundingClientRect().bottom+t8.gap;let t=Z(e),n=ip(t.plot);if(t.status===`building`){let e=Math.floor(t.build/K.settlement.starterDamWork*100);f(B(`label.building`,{percent:e}),0,1.4,n+sp.z,``,!1)}else t.status===`ready`&&t.upgrades.foreman===0&&(t.upgrades.crew>0||t.index>0)&&f(B(`label.sleeping`),0,1.6,n+sp.z,`warning`,!1);for(let e=0;e<r.expeditions.length;e++){let t=r.expeditions[e];f(`${r.scoutedPlots.includes(t.plot)?tr(t.plot):B(`label.exploring`)} ${u6(t.duration-t.elapsed)}`,-3,2.2,ip(t.plot),`timer`,!0)}for(let e=0;e<r.settlements.length;e++){let t=r.settlements[e];t.status===`travel`&&f(B(`label.settlersIn`,{plot:tr(t.plot),time:u6(t.duration-t.timer)}),-3,1.4,ip(t.plot),`timer`,!0)}for(let e=l;e<o.length;e++)o[e].visible&&(o[e].visible=!1,o[e].element.hidden=!0)}}}(o8,n8,l8.camera);(function(e,{world:t,floats:n,toasts:r,synth:i,hud:a,sdk:o}){let{particles:s}=t,c=t=>t===Z(e),l=e=>t.views.get(e.plot),u=e=>`+${l6(e)}`;e.on(`treeHit`,(e,t,r,a)=>{let o=l(e);if(!o)return;let d=o.originZ+op[t].z;o.trees[t].hit(r?1:.35),s.burst(op[t].x+.2,1,d+.4,r?5:2,r?o.palette.sand:o.palette.bark),r?(s.burst(op[t].x,3.2,d+.4,2,o.palette.leafGold,{speed:1.4,up:.8,size:.14,life:1}),n.show(u(a),op[t].x,3,d+.6),i.play(`chop`)):c(e)&&i.play(`farChop`)}),e.on(`treeFall`,(e,t,r)=>{let a=l(e);if(!a)return;let o=a.originZ+op[t].z;a.trees[t].startFall(),s.burst(op[t].x-1,1.6,o,14,a.palette.leafGold,{speed:3,size:.17,life:1.1}),s.burst(op[t].x,.4,o+.3,6,a.palette.sand),c(e)&&(n.show(u(r),op[t].x,2.2,o+.5,`big`),i.play(`treeFall`))}),e.on(`treeGrown`,(e,t)=>l(e)?.trees[t].popIn()),e.on(`pileClick`,(e,t)=>{l(e)?.punchPile();let r=ip(e.plot)+lp.z;s.burst(lp.x,.9,r,4,G.sand),n.show(u(t),lp.x,1.2,r),i.play(`pile`)}),e.on(`damClick`,(e,t)=>{l(e)?.dam.punch(-1.6);let r=(Math.random()-.5)*3.4,a=ip(e.plot)+sp.z+.7;s.burst(r,.3,a,4,G.bark),t>0&&n.show(B(`feedback.damPoints`,{amount:l6(t)}),r,.8,a,`dam`),i.play(`hammer`)}),e.on(`beaverClick`,(e,t)=>{let r=l(e),a=r?.beavers[t];a&&(a.jump(),s.sparkle(a.x,a.y+.8,r.originZ+a.z,9,G.leafGold),n.show(B(`feedback.speed`),a.x,a.y+1.2,r.originZ+a.z),i.play(`squeak`))}),e.on(`delivered`,(e,t,r,a)=>{let o=l(e);if(!o)return;let d=o.originZ+sp.z+.8;o.dam.punch(-.7),s.burst(a.toX,Y.waterY+.2,d,4,o.palette.water,{up:2,speed:1}),c(e)&&(n.show(u(t),a.toX,.7,d,`small`),i.play(`deliver`))}),e.on(`damLevel`,e=>{let t=l(e);t&&(t.dam.punch(2.2),s.burst(0,.2,t.originZ+sp.z+.6,12,t.palette.water,{up:3.6,speed:2.6,size:.14}),c(e)&&(n.show(B(`feedback.levelUp`),0,1.6,t.originZ+sp.z,`dam big`),i.play(`level`)))}),e.on(`milestoneReady`,(e,t)=>{r.show(B(`feedback.milestoneReady`,{plot:tr(e.plot),level:t}),{icon:f6.dam})}),e.on(`milestone`,(e,t)=>{let n=ip(e.plot)+sp.z;for(let[e,t]of[[-2.4,G.leafCoral],[0,G.leafGold],[2.4,G.cream]])s.firework(e,3.4,n,t);r.show(B(`feedback.tier`,{tier:t}),{icon:f6.festival}),i.play(`fanfare`),o.happytime()}),e.on(`acorns`,(e,t)=>{if(a.highlightAcorns(),i.play(`acorn`),t!==`expedition`&&t!==`raid`){let n={combo:`source.combo`,"golden tree":`source.goldenTree`,milestone:`source.milestone`}[t];r.show(B(`feedback.acorns`,{n:e,source:B(n)}),{icon:f6.acorn})}}),e.on(`feverStart`,()=>{r.show(B(`feedback.fever`),{icon:f6.fever}),document.body.classList.add(`fever`),i.play(`fever`)}),e.on(`feverEnd`,()=>document.body.classList.remove(`fever`)),e.on(`purchase`,e=>i.play(e===`tiers`?`fanfare`:`buy`)),e.on(`shopPurchase`,()=>i.play(`golden`)),e.on(`beaverArrived`,e=>{if(e.status!==`ready`||!c(e))return;let t=ip(e.plot)+up.z;s.burst(up.x,Y.waterY+.1,t,14,G.water,{up:4,speed:1.8,size:.14}),i.play(`splash`)}),e.on(`founded`,e=>{t.refresh(),r.show(B(`feedback.founded`,{plot:tr(e.plot)}),{icon:f6.pack}),i.play(`fanfare`)}),e.on(`arrived`,e=>{r.show(B(`feedback.arrived`,{plot:tr(e.plot)}),{icon:f6.build}),i.play(`notice`)}),e.on(`settled`,e=>{r.show(B(`feedback.settled`,{plot:tr(e.plot)}),{icon:f6.festival,seconds:5}),i.play(`fanfare`),o.happytime()}),e.on(`expeditionStart`,e=>{r.show(B(`feedback.expeditionStart`,{time:u6(e.duration)}),{icon:f6.scout}),i.play(`squeak`)}),e.on(`expeditionEnd`,(e,t)=>{let a=[B(`feedback.woodGain`,{amount:c6(t.wood)})];t.acorns>0&&a.push(B(`feedback.acornGain`,{n:t.acorns})),t.seeds>0&&a.push(B(`feedback.seedGain`,{n:t.seeds}));let o=t.discovery?B(`feedback.discovered`,{plot:tr(e.plot)}):B(t.empty?`feedback.quiet`:`feedback.back`);r.show(`${o} ${a.join(`, `)}`,{icon:f6.scout,seconds:5}),i.play(t.discovery?`fanfare`:`notice`);let s=ip(e.home)+2.6;a.forEach((e,t)=>n.show(e,-3.3,1.2+t*.7,s,`big`))});let d=e=>ip(e.plot)+dp.wallZ;e.on(`raidWarning`,()=>i.play(`growl`)),e.on(`raidStart`,()=>i.play(`growl`)),e.on(`predatorClick`,e=>{let{pack:n,group:r}=t.raidView,a=n[e];a&&(t.raidView.flinch(e),s.burst(a.x,.9,r.position.z+a.z,6,G.cream,{up:2.8}),i.play(`hammer`))}),e.on(`wallBroken`,e=>{let t=l(e);if(t){t.joltPalisade();for(let n=dp.wallFromX;n<=dp.wallToX;n+=1.1)s.burst(n,.7,d(e),5,t.palette.bark,{speed:2.6,size:.16});c(e)&&(n.show(B(`raid.broken`),dp.trailX,1.9,d(e),`big`),i.play(`treeFall`))}}),e.on(`beaverLost`,(e,t)=>{s.burst(dp.trailX,.6,d(e)+1.5,12,G.bark,{speed:2.4}),c(e)&&(n.show(B(`raid.lost`,{n:t}),dp.trailX,1.6,d(e)+1.5,`big`),i.play(`lost`))}),e.on(`raidEnd`,(e,{won:t,lost:n,wood:a,acorns:o})=>{let s=[B(t?`raid.won`:`raid.over`,{plot:tr(e.plot)})];n>0&&s.push(B(`raid.lost`,{n})),a>=1&&s.push(B(`feedback.woodGain`,{amount:c6(a)})),o>0&&s.push(B(`feedback.acornGain`,{n:o})),r.show(s.join(` · `),{icon:t?f6.shield:f6.paw,seconds:6}),i.play(t?`fanfare`:`lost`)});let f={goldenLog:[`event.goldenLog`,f6.goldenLog],babies:[`event.babies`,f6.baby],festival:[`event.festival`,f6.festival]};e.on(`eventStart`,e=>{let[t,n]=f[e];r.show(B(t),{icon:n}),i.play(`notice`)}),e.on(`goldenCaught`,e=>{let{log:r,group:a}=t.eventsView,o=a.position.z+r.position.z;s.sparkle(r.position.x,r.position.y+.3,o,34,G.leafGold,{speed:3,up:3.5,size:.12,life:1.1,gravity:4}),n.show(`+${c6(e)}`,r.position.x,r.position.y+.8,o,`gold big`),i.play(`golden`)}),e.on(`babyClick`,(e,r)=>{let{babies:a,group:o}=t.eventsView,c=a[e];c.jump(),s.sparkle(c.x,c.y+.6,o.position.z+c.z,6,G.cream),n.show(u(r),c.x,c.y+.9,o.position.z+c.z),i.play(`squeak`)})})(o8,{world:l8,floats:f8,toasts:d8,synth:c8,hud:u8,sdk:rr});var m8=function(e){let t=()=>e.state.tutorial,n=0,r=e.state.totals.trees,i=e.state.totals.clicks,a=null,o=0;e.on(`damClick`,()=>{t().step===`dam`&&(n+=1)});function s(a){t().step=a,n=0,r=e.state.totals.trees,i=e.state.totals.clicks}let c=()=>s(_4[_4.indexOf(t().step)+1]??`done`);function l(t,n,r){let{state:i}=e,a=Z(e);if(a.upgrades[t]>0)return{...r.owned,button:B(`common.next`)};let o=u4(i,a,t);return i.wood<o?{key:`earn`,title:B(r.earn),text:`${B(r.why)} ${B(`tutorial.earnWood`,{cost:o})}`,count:`${Math.floor(i.wood)}/${o}`,target:{world:`wood`}}:n===`pack`?{key:`buy`,title:B(r.buy),text:B(`tutorial.buy.text`),target:t3(`[data-upgrade="${t}"]`)}:{key:`open`,title:B(`tutorial.openPack.title`),text:B(`tutorial.openPack.text`,{why:B(r.why)}),target:t3(`[data-branch="pack"]`)}}let u={welcome:()=>({title:B(`tutorial.welcome.title`),text:B(`tutorial.welcome.text`),button:B(`coach.showMe`)}),chop:()=>{let t=Z(e).trees.filter(e=>e.growth>=1),n=Math.max(0,...t.map(e=>K.tree.hp-e.hp));return{title:B(`tutorial.chop.title`),text:B(`tutorial.chop.text`),count:`${Math.floor(n)}/${K.tree.hp}`,target:{world:`wood`}}},foreman:e=>l(`foreman`,e,{earn:`tutorial.foreman.earn`,buy:`tutorial.foreman.buy`,why:`tutorial.foreman.why`,owned:{title:B(`tutorial.foreman.ownedTitle`),text:B(`tutorial.foreman.ownedText`)}}),beaver:e=>l(`crew`,e,{earn:`tutorial.beaver.earn`,buy:`tutorial.beaver.buy`,why:`tutorial.beaver.why`,owned:{title:B(`tutorial.beaver.ownedTitle`),text:B(`tutorial.beaver.ownedText`)}}),dam:()=>({title:B(`tutorial.dam.title`),text:B(`tutorial.dam.text`),count:`${Math.min(n,K.tutorial.damTaps)}/${K.tutorial.damTaps}`,target:{world:`dam`,also:`#dam-info`}}),upgrades:()=>({title:B(`tutorial.upgrades.title`),text:B(`tutorial.upgrades.text`),target:t3(`#nav`),button:B(`common.next`)}),map:e=>({key:e===`map`?`open`:`closed`,title:B(`tutorial.map.title`),text:B(e===`map`?`tutorial.map.open`:`tutorial.map.closed`),target:t3(e===`map`?`.map-plot.next .row`:`#open-map`),button:B(`common.next`)}),finish:()=>({title:B(`tutorial.finish.title`),text:B(`tutorial.finish.text`,{n:K.dam.milestoneInterval}),button:B(`common.play`)})};return e.on(`purchase`,e=>{let{step:n}=t();(n===`foreman`&&e===`foreman`||n===`beaver`&&e===`crew`)&&c()}),{get active(){return t().step!==`done`},view(l){{let{totals:a}=e.state,{step:o}=t();o===`welcome`&&a.clicks>i?s(`chop`):(o===`chop`&&a.trees>r||o===`dam`&&n>=K.tutorial.damTaps)&&c()}let{step:d}=t();if(!u[d])return d!==`done`&&s(`done`),function(n){let{state:r}=e,{seen:i}=t(),s=Z(e);for(let[t,c]of Object.entries(i3)){if(i[t])continue;let l=c.when(r,s,e),u=!c.urgent&&r.playSeconds-o>=K.tutorial.tipSeconds;if(c.done?c.done(r):a===t&&(!l||u||c.panel&&n===c.panel)){i[t]=!0,a===t&&(a=null);continue}if(!l)continue;a!==t&&(a=t,o=r.playSeconds);let d=n===`map`?c.inMap:void 0,f=c.variant?.(r,s,n),{text:p,vars:m,target:h}={...c,...d,...f},g=f?f.key:d?`map`:``;return{key:g?`${t}:${g}`:t,title:B(c.title,c.titleVars?.(r,s)),text:B(p,m),target:h,button:B(`common.gotIt`)}}return null}(l);let f=u[d](l);return{...f,key:`${d}:${f.key??``}`,step:d,number:e3.indexOf(d)+1,total:e3.length,skippable:d!==`finish`}},confirm(){t().step===`done`?a&&=(t().seen[a]=!0,null):c()},skip(){Object.assign(t(),s3()),a=null},restart(){t().seen=a3(!1),a=null,s(_4[0])}}}(o8),h8=function(e,t,{enabled:n,isTutorialActive:r,toasts:i,pause:a,resume:o,setAdMuted:s}){let c=document.getElementById(`ad-wait`),l={},u=0,d=eb.unlockSeconds,f=!1,p=Object.entries(_6).map(([n,r])=>{let a=Q(`button`,{type:`button`,class:`buy ready`,"aria-label":B(`ad.watchAria`,{hint:r.hint}),onclick:()=>function(n,r){if(f||!t.rewardedAvailable())return;let a=!1;h(),t.requestRewarded({onStart(){h(),s(!0)},onGiveUp(){a=!0,g(),i.show(B(`ad.none`)),_()},onEnd(t){s(!1),g(),t?(r.grant(e),l[n]=u+eb.cooldownSeconds,i.show(r.hint,{icon:tb[n]})):(d=u+eb.failureHideSeconds,a||i.show(B(`ad.none`))),_()}}),_()}(n,r)},B(`ad.tag`));return{id:n,offer:r,element:Q(`div`,{class:`row offer`,hidden:!0},Q(`span`,{class:`icon`,html:tb[n]}),Q(`div`,{class:`row-text`},Q(`div`,{class:`row-desc`},r.hint)),a)}}),m=Q(`div`,{class:`panel-body`,hidden:!0},Q(`h3`,{class:`panel-heading`},B(`offers.title`)),...p.map(e=>e.element));function h(){f||(f=!0,c.hidden=!1,a(`ad`),t.gameplayStop())}function g(){f&&(f=!1,c.hidden=!0,o(`ad`),t.gameplayStart())}function _(){let i=n&&!r()&&u>=d&&t.rewardedAvailable(),a=0;for(let{id:t,offer:n,element:r}of p)r.hidden=!i||u<(l[t]??0)||!n.isAvailable(e.state),r.hidden||(a+=1);m.hidden=a===0}return{body:m,update:_,tick(e){u+=e}}}(o8,rr,{enabled:!1,isTutorialActive:()=>m8.active,toasts:d8,pause:fx,resume:px,setAdMuted:e=>c8.setMuted(`ad`,e)});function g8(){fx(`reload`),setTimeout(()=>location.reload(),r8?K.sdk.saveFlushSeconds*1e3:0)}function _8(e){e<0||e>=s8.settlements.length||e===s8.active||(s8.active=e,l8.goTo(Z(o8).plot),u8.refresh(),tx.refresh())}var ex=window.matchMedia(`(min-width: 900px), (max-height: 480px), (min-width: 640px) and (max-height: 600px)`),tx=function(e,t){let n=document.getElementById(`sheet`),r=document.getElementById(`sheet-title`),i=document.getElementById(`sheet-content`),a=document.getElementById(`nav`),o={shop:{title:()=>B(`shop.title`),...function(e,t,n){let{state:r}=e,i=Object.entries(ob).map(([n,i])=>{let a=Q(`span`,{class:`row-level`}),o=Q(`span`),s=Q(`span`,{class:`price`},Q(`span`,{class:`icon`,html:f6.acorn}),o),c=Q(`span`,{class:`buy-lock`},B(`common.owned`)),l=Q(`button`,{class:`buy`,type:`button`,onclick:()=>{(sb.includes(n)&&lb(r,n)?function(e,t){let{shop:n}=e.state;return!sb.includes(t)||!(n[t]>0)?!1:(n.hat=n.hat===t?``:t,!0)}(e,n):function(e,t){let{state:n}=e,r=cb(n,t);return lb(n,t)||n.acorns<r?!1:(n.acorns-=r,t===`woodBoost`?n.boosts.wood+=ab.woodBoost.seconds:t===`woodTrade`?sm(e,ab.woodTrade.wood):n.shop[t]+=1,sb.includes(t)&&(n.shop.hat=t),e.emit(`shopPurchase`,t),!0)}(e,n))||t()}},s,c);return{element:Q(`div`,{class:`row`},Q(`div`,{class:`row-text`},Q(`div`,{class:`row-title`},i.name,a),Q(`div`,{class:`row-desc`},i.text)),l),update(){let e=lb(r,n),t=cb(r,n),u=e&&sb.includes(n),d=u&&r.shop.hat===n,f=u?!d:!e&&r.acorns>=t,p=(n===`charm`||n===`goldenBeaver`)&&r.shop[n]>0;$(a,p?B(`row.level`,{n:r.shop[n]}):``),$(c,B(u?d?`shop.wearing`:`shop.wear`:`common.owned`)),$(o,c6(t)),s.hidden=e,c.hidden=!e,l.classList.toggle(`ready`,f),l.setAttribute(`aria-disabled`,String(!f&&!d)),l.setAttribute(`aria-label`,u?`${i.name}: ${c.textContent}`:e?B(`shop.ownedAria`,{name:i.name}):B(`shop.priceAria`,{name:i.name,cost:o.textContent}))}}});return{body:Q(`div`,{class:`panel-body`},n.body,Q(`div`,{class:`panel-note`},B(`shop.note`)),...i.map(e=>e.element)),update(){n.update(),i.forEach(e=>e.update())}}}(e,t.onDeny,t.offers)},map:{title:()=>B(`map.title`),...function(e,t){let{state:n}=e,r=Q(`div`,{class:`panel-note`}),i=Q(`div`,{class:`map-list`}),a=[];return{body:Q(`div`,{class:`panel-body`},r,i),update(){let o=W(n)+2;for(;a.length<o;){let n=rb(e,a.length,t);a.push(n),i.prepend(n.element)}$(r,B(`map.summary`,{settled:n.settlements.length,limit:f2(n),exploring:n.expeditions.length,slots:r2(n)}));let s=function(e){let t=e.settlements.find(e=>e.index>0&&e.upgrades.foreman===0);if(t)return{stage:3,plot:t.plot};let n=e.scoutedPlots.filter(t=>!sn(e,t));if(n.length>0)return{stage:2,plot:Math.min(...n)};let r=e.expeditions.find(t=>!e.scoutedPlots.includes(t.plot));if(r)return{stage:1,plot:r.plot};for(let t=1;t<=W(e);t++)if(!sn(e,t))return{stage:1,plot:t};return null}(n);for(let e of a)e.update(s)},onOpen(){let e=i.querySelector(`.next`)??i.querySelector(`.here`),t=i.closest(`#sheet-content`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();t.scrollTop+=n.top-r.top-Math.max(0,(r.height-n.height)/2)}}}(e,t)},settings:{title:()=>B(`settings.title`),...ib(e,t)}},s={};for(let n of e8){let r=B(`branch.${n}`);o[n]={title:()=>n===`click`?r:`${r} · ${tr(Z(e).plot)}`,...gb(e,n,t.onDeny)},s[n]=Q(`button`,{type:`button`,class:`nav-button`,"data-branch":n,"aria-expanded":`false`,onclick:()=>m(n)},Q(`span`,{class:`icon`,html:f6[n]}),Q(`span`,{class:`nav-label`},r),Q(`span`,{class:`dot`,hidden:!0})),a.append(s[n])}let c=document.querySelector(`#open-map .dot`),l=null,u=0;function d(){u=.2;for(let t in s)s[t].querySelector(`.dot`).hidden=l===t||!_b(e,t);c.hidden=l===`map`||!function(e){let{state:t}=e;for(let n=1;n<=W(t);n++)if(!sn(t,n)&&(t.scoutedPlots.includes(n)?e4(t,n):c2(e,n))===null)return!0;return t.settlements.some(t=>t.status===`ready`&&t.upgrades.foreman===0&&t!==Z(e))}(e),l&&($(r,o[l].title()),o[l].update())}function f(e){l=e;for(let t in s)s[t].setAttribute(`aria-expanded`,String(t===e));n.hidden=e===null,e!==null&&(i.replaceChildren(o[e].body),i.scrollTop=0),d(),e!==null&&o[e].onOpen?.(),t.onLayout(e===null?0:n.offsetHeight)}let p=()=>f(null),m=e=>{t.onToggle(),f(l===e?null:e)};return document.getElementById(`sheet-close`).onclick=p,document.addEventListener(`keydown`,e=>{e.key===`Escape`&&l&&!document.querySelector(`dialog[open]`)&&p()}),{get current(){return l},toggle:m,close:p,refresh:d,relayout:()=>t.onLayout(l===null?0:n.offsetHeight),update(e){(u-=e)<=0&&d()}}}(o8,{onDeny(e){e&&d8.show(ge(e)),c8.play(`deny`)},onToggle:()=>c8.unlock(),onVisit:_8,offers:h8,onLayout:e=>l8.setBottomInset(ex.matches?0:e*.5),onMute:e=>c8.setMuted(`player`,e),onVolume:e=>c8.setVolume(e),onMusicVolume:e=>c8.setMusicVolume(e),onReplayTutorial(){_8(0),tx.close(),m8.restart()},onReset(){i8.reset(),g8()},onLanguage(e){ht(e),i8.save(s8),g8()}});for(let e of[`purchase`,`shopPurchase`,`founded`,`expeditionStart`,`raidWarning`,`raidStart`,`raidEnd`,`beaverLost`])o8.on(e,()=>{u8.refresh(),tx.refresh()});document.getElementById(`acorn-pill`).onclick=()=>tx.toggle(`shop`),document.getElementById(`open-map`).onclick=()=>tx.toggle(`map`),document.getElementById(`open-settings`).onclick=()=>tx.toggle(`settings`);var nx=e=>()=>_8((s8.active+e+s8.settlements.length)%s8.settlements.length);document.getElementById(`previous-settlement`).onclick=nx(-1),document.getElementById(`next-settlement`).onclick=nx(1),document.getElementById(`raid-alert`).onclick=()=>_8(s8.raid.target);var rx=function(e,t,{canvas:n,world:r,sheet:i,sideSheet:a}){let o=o6(`coach`),s=o6(`coach-title`),c=o6(`coach-count`),l=o6(`coach-text`),u=o6(`coach-number`),d=o6(`coach-skip`),f=o6(`coach-confirm`),p=o6(`coach-pointer`),m=o6(`toasts`),h=o6(`sheet`),g=new R,_=null,v=null,y=null,b=``;f.onclick=()=>{t.confirm(),t.active||i.close()},d.onclick=()=>t.skip();function x(e,t,i){g.set(e,t,i).project(r.camera);let a=(g.x*.5+.5)*n.clientWidth,s=(-g.y*.5+.5)*n.clientHeight,c=[h,o].some(e=>!e.hidden&&a>e.offsetLeft-24&&a<e.offsetLeft+e.offsetWidth+24&&s>e.offsetTop&&s<e.offsetTop+e.offsetHeight),l=o6(`top`).getBoundingClientRect().bottom;return{left:a,top:s,visible:g.z<1&&a>28&&a<n.clientWidth-28&&s>l+12&&s<n.clientHeight-90&&!c}}function S(e){e!==y&&(y?.classList.remove(`coach-target`),e?.classList.add(`coach-target`),y=e)}function C(e,t,n){let r=t<70;p.hidden=!1,p.classList.toggle(`below`,r),p.style.transform=`translate(${Math.round(e)}px, ${Math.round(r?n:t)}px)`}function w(e){e!==b&&(b=e,e?h.style.setProperty(`--sheet-room`,e):h.style.removeProperty(`--sheet-room`),i.relayout())}function T(){let e=!h.hidden,t=e&&a.matches;m.style.left=t?`${h.offsetLeft/2}px`:``,m.style.width=t?`${Math.min(440,h.offsetLeft-24)}px`:``;let r=o.hidden?e&&!t?h:null:o;m.style.bottom=r?`${n.clientHeight-r.offsetTop+8}px`:``}return{update(){let m=t.view(i.current);if(!m){_!==null&&(_=v=null,o.hidden=p.hidden=!0,w(``),S(null)),T();return}let g=m.key!==_;_=m.key,m.step!==v&&m.step===`dam`&&i.close(),v=m.step,o.hidden=!1,$(s,m.title),$(l,m.text),$(c,m.count??``),$(u,m.number>0?B(`coach.step`,{n:m.number,total:m.total}):``),f.hidden=!m.button,$(f,m.button??``),d.hidden=!m.skippable,function(){let e=!h.hidden,t=a.matches;if(o.classList.toggle(`beside-panel`,t&&e),o.style.right=t&&e?`${n.clientWidth-h.offsetLeft+12}px`:``,o.style.maxWidth=t&&e?`${h.offsetLeft-24}px`:``,!t&&e){let e=o6(`dam-card`).getBoundingClientRect().bottom+12,t=h.offsetTop+h.offsetHeight;w(`${Math.max(140,Math.floor(t-e-o.offsetHeight-12))}px`)}else w(``);o.style.bottom=!t&&e?`${n.clientHeight-h.offsetTop+12}px`:``}(),T(),function(t,n){let i=t?.element?document.querySelector(t.element):null;if(S(i??(t?.also?document.querySelector(t.also):null)),i){n&&function(e){let t=e.closest(`#sheet-content`);if(!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();n.top<r.top?t.scrollTop-=r.top-n.top+12:n.bottom>r.bottom&&(t.scrollTop+=n.bottom-r.bottom+12)}(i);let e=i.getBoundingClientRect();if(e.width>0){t.noArrow||e.width>200?p.hidden=!0:C(e.left+e.width/2,e.top,e.bottom);return}}let a=t?.world?function(t){let n=function(t){if(r.isMoving)return null;let n=Z(e);if(n.status===`travel`)return null;let i=ip(n.plot);if(t===`dam`)return x(0,.4,i+sp.z);if(t===`goldenLog`){let{log:e,group:t}=r.eventsView;return e.visible?x(e.position.x,e.position.y+.8,t.position.z+e.position.z):null}for(let e=0;e<op.length;e++){if(!rh(n.trees[e]))continue;let t=x(op[e].x,3.2,i+op[e].z);if(t.visible)return t}return x(lp.x,1.2,i+lp.z)}(t);return n?.visible?n:null}(t.world):null;a?C(a.left,a.top,a.top):p.hidden=!0}(m.target,g)}}}(o8,m8,{canvas:n8,world:l8,sheet:tx,sideSheet:ex}),ix={tree:e=>function(e,t){let n=Z(e);if(!rh(n.trees[t]))return!1;gy(e);let r=u3(e),i=im(e.state,n)*r;sm(e,i);let a=n.trees.map((e,t)=>t).filter(e=>e!==t&&rh(n.trees[e])).sort((e,n)=>d3(t,e)-d3(t,n)).slice(0,e.state.upgrades.radius);oh(e,n,t,r,!0,i);for(let t of a){let a=i*K.click.neighborShare;sm(e,a),oh(e,n,t,r,!0,a)}return!0}(o8,e),pile:()=>function(e){gy(e);let t=im(e.state,Z(e))*K.click.pileWood*u3(e);sm(e,t),e.emit(`pileClick`,Z(e),t)}(o8),dam:()=>function(e){let t=Z(e);if(t.status===`travel`)return;if(gy(e),t.status===`building`){e.emit(`damClick`,t,0),t4(e,t,u3(e));return}let n=_m(e.state,t)*u3(e);e.emit(`damClick`,t,n),eh(e,t,n)}(o8),beaver:e=>function(e,t){let n=Z(e).units[t];n&&(gy(e),n.boost=K.click.beaverBoostSeconds,e.emit(`beaverClick`,Z(e),t))}(o8,e),baby:e=>function(e,t){if(e.state.events.babies.left===0)return;gy(e);let n=im(e.state,Z(e))*_y.babies.clickBonus;sm(e,n),e.emit(`babyClick`,t,n)}(o8,e),predator:e=>function(e,t){let{raid:n}=e.state;n.hp!==0&&ug(e.state,Z(e))&&(gy(e),n.hp=Math.max(0,n.hp-n.maxHp*K.raid.clickShare*u3(e)),e.emit(`predatorClick`,t))}(o8,e),goldenLog:()=>function(e){let{state:t}=e;if(t.events.goldenLog.left===0)return;gy(e),t.events.goldenLog.left=0;let{incomeSeconds:n,minClicks:r,doubleOfferSeconds:i}=_y.goldenLog,a=Math.max(t.woodRate*n,im(t,Z(e))*r);sm(e,a),t.events.goldenReward=a,t.events.doubleOffer=i,e.emit(`goldenCaught`,a)}(o8)},ax=function(e,{pick:t,onPress:n}){let r=!1,i=0,a=0,o=(n,r)=>t(n/e.clientWidth*2-1,-(r/e.clientHeight)*2+1);return e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0)return;let t=o(e.clientX,e.clientY);t&&n(t.type,t.index)}),e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(i=e.clientX,a=e.clientY,r=!0)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),{update(){r&&(r=!1,e.style.cursor=o(i,a)?`pointer`:``)}}}(n8,{pick:l8.pick,onPress(e,t){ox.size>0||ix[e](t)}});window.addEventListener(`pointerdown`,()=>c8.unlock()),c8.setMuted(`player`,s8.settings.muted),c8.setVolume(s8.settings.volume),c8.setMusicVolume(s8.settings.musicVolume);var ox=new Set,sx=0,cx=0,lx=0,ux=0;function dx(e){sx=requestAnimationFrame(dx);let t=Math.min((e-cx)/1e3,K.loop.maxFrameSeconds);cx=e,t<=0||(lx+=t,l3(o8,t),l8.update(t,lx),ax.update(),u8.update(t),p8.update(),tx.update(t),rx.update(),h8.tick(t),l8.render(),(ux+=t)>=K.save.autosaveSeconds&&(ux=0,i8.save(s8)))}function fx(e){ox.add(e),cancelAnimationFrame(sx),sx=0}function px(e){ox.delete(e),ox.size>0||sx!==0||(cx=performance.now(),sx=requestAnimationFrame(dx))}function mx(e){if(e<1)return;let t=function(e,t){let{state:n}=e,r=Math.min(Math.max(0,t),K.save.offlineCapSeconds),i=n.wood,a=n.expeditions.length;e.quiet=!0;try{for(let t=r;t>0;t-=f3)l3(e,Math.min(t,f3))}finally{e.quiet=!1}return{seconds:r,wood:n.wood-i,expeditions:a-n.expeditions.length}}(o8,e);u8.refresh(),e<K.save.offlineToastSeconds||(t.wood>=1&&d8.show(B(`away.wood`,{amount:c6(t.wood)}),{icon:f6.wood,seconds:6}),t.expeditions>0&&d8.show(B(`away.expeditions`,{n:t.expeditions}),{icon:f6.scout,seconds:6}))}var hx=0;function gx(){let e=n8.clientWidth,t=n8.clientHeight;e!==0&&t!==0&&(l8.resize(e,t),tx.relayout(),l8.render())}document.addEventListener(`visibilitychange`,()=>{document.hidden?(hx=Date.now(),i8.save(s8),c8.setMuted(`hidden`,!0),fx(`hidden`)):(hx>0&&!ox.has(`ad`)&&mx(a6(hx)),hx=0,c8.setMuted(`hidden`,!1),px(`hidden`))}),window.addEventListener(`beforeunload`,()=>i8.save(s8)),window.addEventListener(`pagehide`,()=>i8.save(s8)),a8&&mx(a6(a8.savedAt)),new ResizeObserver(gx).observe(n8),gx(),document.hidden?(hx=Date.now(),fx(`hidden`)):px(`hidden`),rr.watchMute(e=>c8.setMuted(`platform`,e)),rr.gameplayStart();