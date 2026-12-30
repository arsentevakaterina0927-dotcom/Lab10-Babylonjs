function start(build) {
  const canvas = document.querySelector('canvas');
  const engine = new BABYLON.Engine(canvas, true);
  const scene = new BABYLON.Scene(engine);
  const camera = new BABYLON.ArcRotateCamera('cam', -Math.PI / 2, Math.PI / 3, 9, new BABYLON.Vector3(0, 0.8, 0), scene);
  camera.attachControl(canvas, true);
  new BABYLON.HemisphericLight('light', new BABYLON.Vector3(0.3, 1, -0.4), scene);
  const mat = hex => { const m = new BABYLON.StandardMaterial(hex, scene); m.diffuseColor = BABYLON.Color3.FromHexString(hex); return m; };
  scene.clearColor = BABYLON.Color4.FromHexString('#a9d6e5ff');
  const ground = build(scene, mat);
  const sun = new BABYLON.DirectionalLight('sun', new BABYLON.Vector3(-0.5, -1, 0.5), scene);
  sun.position.set(5, 10, -5); sun.intensity = 0.6;
  const shadows = new BABYLON.ShadowGenerator(1024, sun); shadows.useBlurExponentialShadowMap = true;
  scene.meshes.forEach(m => m === ground ? m.receiveShadows = true : shadows.addShadowCaster(m));
  scene.onNewMeshAddedObservable.add(m => shadows.addShadowCaster(m));
  // WebXR: кнопка VR появится на поддерживаемых устройствах
  scene.createDefaultXRExperienceAsync({ floorMeshes: ground ? [ground] : [] }).catch(e => console.log('WebXR недоступен', e));
  engine.runRenderLoop(() => scene.render());
  addEventListener('resize', () => engine.resize());
}
