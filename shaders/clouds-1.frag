/*
{
    "author": "Thalia Bunch",
    "color": "#000000",
    "movement": true,
    "parameters": [
        {
		"default": 0.5,
		"name": "octave1",
		"min": 0.0,
		"max": 1.0
        },
		{
		"default": 0.7,
		"name": "octave2",
		"min": 0.0,
		"max": 1.0
        },
		{
		"default": 0.8,
		"name": "octave3",
		"min": 0.0,
		"max": 1.0
        },
		{
		"default": 0.5,
		"name": "octave4",
		"min": 0.0,
		"max": 1.0
        },	
		{
		"default": 0.4,
		"name": "cloudR",
		"min": 0.0,
		"max": 1.0
        },
		{
		"default": 0.1,
		"name": "cloudG",
		"min": 0.0,
		"max": 1.0
        },
		{
		"default": 0.7,
		"name": "cloudB",
		"min": 0.0,
		"max": 1.0
        }
    ],
    "url": "https://x.com/thaliabunch",
    "uuid": "8c1ad6f7-30ab-416c-b8c7-930efc5d2200"
}
*/

#ifdef GL_ES
precision highp float;
#endif

float random2D(vec2 st) {
	return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5463);
}

float noise2D(vec2 st) {
	vec2 i = floor(st);
	vec2 f = fract(st);

	float a = random2D(i);
	float b = random2D(i + vec2(1.0, 0.0));
	float c = random2D(i + vec2(0.0, 1.0));
	float d = random2D(i + vec2(1.0, 1.0));

	vec2 u = smoothstep(0.0, 1.0, f);

	return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 st) {
	float value = 0.0;
	float amplitude = 0.7;
	float frequency = 1.0;

	value += amplitude * noise2D(st * frequency) * octave1;
	frequency *= 2.0;
	amplitude *= 0.5;

	value += amplitude * noise2D(st * frequency) * octave2;
	frequency *= 2.0;
	amplitude *= 0.5;

	value += amplitude * noise2D(st * frequency) * octave3;
	frequency *= 2.0;
	amplitude *= 0.5;

	value += amplitude * noise2D(st * frequency) * octave4;
	frequency *= 2.0;
	amplitude *= 0.5;

	return value;
}
	

float random(float x) {
	return fract(sin(x * 12.9898) * 43758.5453);
}

void main() {
	
    vec2 uv = texCoord * 4.0;
    
    uv += time * vec2(0.1, -0.1);
    
    float n = fbm(uv);
    n = smoothstep(0.2, 0.8, n);
    
    vec3 skyColor = color.rgb;
    vec3 cloudColor = vec3(cloudR, cloudG, cloudB);
    
    vec3 finalColor = mix(skyColor, cloudColor, n);
    
    gl_FragColor = vec4(finalColor, alpha);
	
}
