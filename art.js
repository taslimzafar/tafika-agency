import {
  WebGLRenderer,
  Scene,
  OrthographicCamera,
  Mesh,
  ShaderMaterial,
  TorusKnotGeometry,
} from "three";
export function mount(canvas, reduced) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  const scene = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
  camera.position.z = 10;
  const material = new ShaderMaterial({
    vertexShader: `varying vec3 n;varying vec2 coord;varying float depth;
void main(){coord=uv;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);depth=p.z+10.;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec3 n; varying vec2 coord; varying float depth;
float band(float d,float w){return exp(-abs(d)/w);}
void main(){
float phase=(coord.y+coord.x*2.)*6.283185*42.;
vec3 N=normalize(n);
vec3 tang=normalize(dFdx(N)*dFdy(coord.x)-dFdy(N)*dFdx(coord.x));
N=normalize(N+.032*cos(phase)*tang);
vec3 r=reflect(vec3(0.,0.,-1.),N);
float h=r.y*.72+r.x*.38+r.z*.28;
vec3 violet=vec3(.41,.09,1.);
vec3 c=vec3(.032,.024,.065)+vec3(.68,.66,.8)*band(h-.44,.18);
c+=vec3(1.)*(band(h-.52,.048)+.85*band(h+.66,.032)+.6*band(r.x+.88,.05));
c+=violet*(1.5*band(h+.34,.16)+band(r.x-.72,.11)+.5*band(h-.86,.06));
c+=vec3(.74,.48,1.)*pow(1.-max(N.z,0.),3.);
c*=.94+.17*depth;
c*=.91+.09*sin(phase);
gl_FragColor=vec4(c,1.);
}`,
  });
  const mesh = new Mesh(undefined, material);
  scene.add(mesh);
  let x = 0,
    y = 0,
    index = 0,
    visible = true,
    frame;
  function draw(t = 0) {
    mesh.rotation.set(
      0.35 + y + 0.16 * Math.sin(t * 0.00048),
      -0.24 + x + 0.25 * Math.sin(t * 0.00032),
      0.48 + index * 0.7 + 0.09 * Math.cos(t * 0.0004),
    );
    renderer.render(scene, camera);
  }
  function loop(t) {
    draw(t);
    frame = requestAnimationFrame(loop);
  }
  function change(i) {
    index = i;
    mesh.geometry.dispose();
    mesh.geometry = new TorusKnotGeometry(
      1,
      [0.38, 0.29, 0.35][i],
      600,
      84,
      [2, 2, 3][i],
      [3, 5, 4][i],
    );
    mesh.geometry.center();
    draw();
  }
  change(0);
  new ResizeObserver(() => {
    let w = canvas.clientWidth,
      h = canvas.clientHeight,
      k = 2.18 / Math.min(w, h);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(w, h, false);
    Object.assign(camera, {
      left: -w * k,
      right: w * k,
      top: h * k,
      bottom: -h * k,
    });
    camera.updateProjectionMatrix();
    draw();
  }).observe(canvas);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(frame);
    if (visible && !reduced) frame = requestAnimationFrame(loop);
  }).observe(canvas);
  if (!reduced)
    window.addEventListener("pointermove", (e) => {
      x = (e.clientX / innerWidth - 0.5) * 0.56;
      y = (e.clientY / innerHeight - 0.5) * 0.56;
    });
  return change;
}
