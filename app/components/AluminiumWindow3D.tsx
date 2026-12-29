'use client';

import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Layers, Minus, Plus, RotateCcw} from 'lucide-react';
import {useTranslations} from 'next-intl';

export type ViewMode = 'assembled' | 'exploded' | 'section';
export type SashAction = 'closed' | 'casement' | 'tilt';
export type FinishKey = 'charcoal' | 'bronze' | 'champagne' | 'ivory';
export type LayerKey = 'seal' | 'frame' | 'thermal' | 'glass' | 'hardware';

const FINISH_CONFIG: Record<
  FinishKey,
  {hex: string; swatch: string; metalness: number; roughness: number}
> = {
  charcoal: {hex: '#252423', swatch: '#2a2927', metalness: 0.72, roughness: 0.34},
  bronze: {hex: '#6d583e', swatch: '#786145', metalness: 0.78, roughness: 0.3},
  champagne: {hex: '#a99982', swatch: '#b3a38c', metalness: 0.82, roughness: 0.28},
  ivory: {hex: '#d8d1c5', swatch: '#e2dcd2', metalness: 0.28, roughness: 0.48}
};

const LAYER_ORDER: LayerKey[] = ['seal', 'frame', 'thermal', 'glass', 'hardware'];

const CAMERA_PRESETS: Record<
  ViewMode,
  {pos: [number, number, number]; target: [number, number, number]}
> = {
  assembled: {pos: [2.35, 0.72, 3.35], target: [0.0, 0.02, 0.0]},
  exploded: {pos: [3.25, 1.05, 3.2], target: [0.0, 0.0, 0.12]},
  section: {pos: [1.58, -0.42, 1.68], target: [0.42, -0.52, 0.06]}
};

export default function AluminiumWindow3D() {
  const t = useTranslations('WindowPage.viewer');
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>('assembled');
  const [sashAction, setSashAction] = useState<SashAction>('casement');
  const [finish, setFinish] = useState<FinishKey>('charcoal');
  const [activeLayer, setActiveLayer] = useState<LayerKey>('thermal');

  // Sync React state into Three.js render loop without tearing down WebGL
  const stateRef = useRef({
    viewMode: 'assembled' as ViewMode,
    sashAction: 'casement' as SashAction,
    finish: 'charcoal' as FinishKey,
    activeLayer: 'thermal' as LayerKey,
    targetCamPos: new THREE.Vector3(...CAMERA_PRESETS.assembled.pos),
    targetControlsTarget: new THREE.Vector3(...CAMERA_PRESETS.assembled.target),
    cameraAnimating: false,
    zoomDelta: 0
  });

  useEffect(() => {
    stateRef.current.viewMode = viewMode;
    const preset = CAMERA_PRESETS[viewMode];
    stateRef.current.targetCamPos.set(...preset.pos);
    stateRef.current.targetControlsTarget.set(...preset.target);
    stateRef.current.cameraAnimating = true;
  }, [viewMode]);

  useEffect(() => {
    stateRef.current.sashAction = sashAction;
  }, [sashAction]);

  useEffect(() => {
    stateRef.current.finish = finish;
  }, [finish]);

  useEffect(() => {
    stateRef.current.activeLayer = activeLayer;
  }, [activeLayer]);

  const handleResetView = () => {
    const preset = CAMERA_PRESETS[viewMode];
    stateRef.current.targetCamPos.set(...preset.pos);
    stateRef.current.targetControlsTarget.set(...preset.target);
    stateRef.current.cameraAnimating = true;
  };

  const handleZoom = (factor: number) => {
    stateRef.current.zoomDelta += factor;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
    } catch {
      container.innerHTML =
        '<div style="display:flex;height:100%;align-items:center;justify-content:center;padding:2rem;text-align:center;color:rgba(255,255,255,0.75);font-size:0.875rem;">3D WebGL preview unavailable on this device. Please inspect the five engineering layers on the right.</div>';
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#141312');

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.65;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(...CAMERA_PRESETS.assembled.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false; // Keep vertical page scroll smooth on desktop & mobile
    controls.minDistance = 1.35;
    controls.maxDistance = 6.2;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.68;
    controls.target.set(...CAMERA_PRESETS.assembled.target);

    const cancelAutoCam = () => {
      stateRef.current.cameraAnimating = false;
    };
    controls.addEventListener('start', cancelAutoCam);

    // Studio Lighting
    const hemiLight = new THREE.HemisphereLight('#f5efe6', '#1c1916', 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff5e6', 2.1);
    keyLight.position.set(3.5, 4.2, 4.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#c8b08e', 1.15);
    rimLight.position.set(-3.8, 2.0, -3.2);
    scene.add(rimLight);

    // Architectural Dark Stone Plinth Floor
    const floorGeo = new THREE.CylinderGeometry(3.2, 3.2, 0.06, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#181614',
      roughness: 0.88,
      metalness: 0.08
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -1.24;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const plinthRingGeo = new THREE.RingGeometry(1.55, 1.565, 64);
    const plinthRingMat = new THREE.MeshBasicMaterial({
      color: '#8e7657',
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const plinthRing = new THREE.Mesh(plinthRingGeo, plinthRingMat);
    plinthRing.rotation.x = -Math.PI / 2;
    plinthRing.position.y = -1.208;
    scene.add(plinthRing);

    // Shared Materials
    const aluMat = new THREE.MeshStandardMaterial({
      color: FINISH_CONFIG.charcoal.hex,
      metalness: FINISH_CONFIG.charcoal.metalness,
      roughness: FINISH_CONFIG.charcoal.roughness
    });

    const wallMat = new THREE.MeshStandardMaterial({
      color: '#312e2a',
      roughness: 0.92,
      metalness: 0.04
    });

    const siliconeMat = new THREE.MeshStandardMaterial({
      color: '#1b1a19',
      roughness: 0.65,
      metalness: 0.05
    });

    const pa66Mat = new THREE.MeshStandardMaterial({
      color: '#b48a54',
      roughness: 0.45,
      metalness: 0.15,
      emissive: new THREE.Color('#000000')
    });

    const epdmMat = new THREE.MeshStandardMaterial({
      color: '#101010',
      roughness: 0.82,
      metalness: 0.02
    });

    const glassOuterMat = new THREE.MeshPhysicalMaterial({
      color: '#c4d8d6',
      transparent: true,
      opacity: 0.34,
      roughness: 0.05,
      metalness: 0.08,
      reflectivity: 0.92,
      ior: 1.52,
      side: THREE.DoubleSide
    });

    const spacerMat = new THREE.MeshStandardMaterial({
      color: '#a8a49c',
      metalness: 0.85,
      roughness: 0.28
    });

    const steelMat = new THREE.MeshStandardMaterial({
      color: '#d4d1cb',
      metalness: 0.9,
      roughness: 0.22
    });

    // Helper: hollow perimeter frame built from 4 box members
    const addPerimeter = (
      parent: THREE.Group,
      w: number,
      h: number,
      t: number,
      depth: number,
      mat: THREE.Material,
      zPos = 0,
      castShadow = true
    ) => {
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, t, depth), mat);
      top.position.set(0, h / 2 - t / 2, zPos);
      top.castShadow = castShadow;
      top.receiveShadow = true;

      const bottom = new THREE.Mesh(new THREE.BoxGeometry(w, t, depth), mat);
      bottom.position.set(0, -h / 2 + t / 2, zPos);
      bottom.castShadow = castShadow;
      bottom.receiveShadow = true;

      const left = new THREE.Mesh(new THREE.BoxGeometry(t, h - t * 2, depth), mat);
      left.position.set(-w / 2 + t / 2, 0, zPos);
      left.castShadow = castShadow;
      left.receiveShadow = true;

      const right = new THREE.Mesh(new THREE.BoxGeometry(t, h - t * 2, depth), mat);
      right.position.set(w / 2 - t / 2, 0, zPos);
      right.castShadow = castShadow;
      right.receiveShadow = true;

      parent.add(top, bottom, left, right);
    };

    // Window overall dimensions (representing a 2-bay villa casement + fixed panoramic unit)
    const W = 2.3;
    const H = 1.72;
    const frameT = 0.085;

    const root = new THREE.Group();
    root.position.y = -0.02;
    scene.add(root);

    // LAYER 1: Wall Masonry Reveal & Exterior Waterproof Silicone Perimeter
    const layerSeal = new THREE.Group();
    const revealWallT = 0.14;
    addPerimeter(
      layerSeal,
      W + revealWallT * 2,
      H + revealWallT * 2,
      revealWallT,
      0.24,
      wallMat,
      -0.06
    );
    // Exterior sloped sill drip ledge (for typhoon water shedding)
    const sillLedge = new THREE.Mesh(
      new THREE.BoxGeometry(W + revealWallT * 2 + 0.04, 0.045, 0.3),
      wallMat
    );
    sillLedge.position.set(0, -H / 2 - 0.035, -0.05);
    sillLedge.rotation.x = 0.09; // ~5° outward fall
    sillLedge.castShadow = true;
    layerSeal.add(sillLedge);

    // Dual-pass weatherproof silicone perimeter seal bead
    addPerimeter(layerSeal, W + 0.024, H + 0.024, 0.018, 0.045, siliconeMat, 0.03, false);
    root.add(layerSeal);

    // LAYER 2: Multi-Chamber Exterior Aluminium Frame + Mullion + Concealed Drainage
    const layerFrame = new THREE.Group();
    addPerimeter(layerFrame, W, H, frameT, 0.075, aluMat, -0.025);

    // Structural center mullion dividing left fixed bay & right operable sash
    const mullion = new THREE.Mesh(
      new THREE.BoxGeometry(frameT * 0.9, H - frameT * 2, 0.075),
      aluMat
    );
    mullion.position.set(0, 0, -0.025);
    mullion.castShadow = true;
    layerFrame.add(mullion);

    // Concealed pressure-equalized storm drainage caps along outer bottom sill face
    const drainCapPositions = [-0.82, -0.28, 0.28, 0.82];
    for (const xPos of drainCapPositions) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.018, 0.022), siliconeMat);
      cap.position.set(xPos, -H / 2 + 0.034, 0.018);
      layerFrame.add(cap);
    }
    root.add(layerFrame);

    // LAYER 3: PA66 Thermal Break Core + Triple EPDM Weather Seals
    const layerThermal = new THREE.Group();
    addPerimeter(
      layerThermal,
      W - 0.02,
      H - 0.02,
      0.032,
      0.028,
      pa66Mat,
      0.026,
      false
    );
    const mullionThermal = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, H - frameT * 2, 0.028),
      pa66Mat
    );
    mullionThermal.position.set(0, 0, 0.026);
    layerThermal.add(mullionThermal);

    // Triple continuous EPDM weather gasket lines
    addPerimeter(layerThermal, W - 0.09, H - 0.09, 0.014, 0.016, epdmMat, 0.044, false);
    const leftSealGroup = new THREE.Group();
    addPerimeter(leftSealGroup, W / 2 - 0.16, H - 0.18, 0.012, 0.014, epdmMat, 0.046, false);
    leftSealGroup.position.x = -W / 4 - 0.012;
    layerThermal.add(leftSealGroup);
    const rightSealGroup = new THREE.Group();
    addPerimeter(rightSealGroup, W / 2 - 0.16, H - 0.18, 0.014, 0.014, epdmMat, 0.046, false);
    rightSealGroup.position.x = W / 4 + 0.012;
    layerThermal.add(rightSealGroup);
    root.add(layerThermal);

    // Left Fixed Bay Glazing (inside layerGlass)
    const layerGlass = new THREE.Group();
    const bayW = W / 2 - frameT * 1.45;
    const bayH = H - frameT * 2 - 0.02;
    const leftBayCenterX = -W / 4 - 0.012;

    const addDoubleIGU = (parent: THREE.Group, gW: number, gH: number, cx: number, cy: number) => {
      const igu = new THREE.Group();
      igu.position.set(cx, cy, 0.018);

      const outerPane = new THREE.Mesh(new THREE.BoxGeometry(gW, gH, 0.008), glassOuterMat);
      outerPane.position.z = -0.015;
      const innerPane = new THREE.Mesh(new THREE.BoxGeometry(gW, gH, 0.008), glassOuterMat);
      innerPane.position.z = 0.015;

      // Warm-edge spacer perimeter between the panes
      addPerimeter(igu, gW - 0.008, gH - 0.008, 0.018, 0.02, spacerMat, 0, false);
      igu.add(outerPane, innerPane);
      parent.add(igu);
    };

    // Left fixed bay IGU + interior glazing bead
    addDoubleIGU(layerGlass, bayW, bayH, leftBayCenterX, 0);
    const leftBeadGroup = new THREE.Group();
    leftBeadGroup.position.set(leftBayCenterX, 0, 0.045);
    addPerimeter(leftBeadGroup, bayW + 0.04, bayH + 0.04, 0.022, 0.022, aluMat, 0, false);
    layerGlass.add(leftBeadGroup);

    // Right Operable Sash Assembly (pivoted for casement or bottom tilt!)
    // Casement hinges along the right jamb (x = +W/2 - frameT), tilts along bottom sill
    const sashTiltPivot = new THREE.Group();
    const sashWidth = bayW - 0.02;
    const sashHeight = bayH - 0.02;
    const rightBayCenterX = W / 4 + 0.012;

    sashTiltPivot.position.set(rightBayCenterX, -sashHeight / 2, 0.045);

    const sashSwingPivot = new THREE.Group();
    // Hinge axis on right edge of the sash opening
    const hingeLocalX = sashWidth / 2;
    sashSwingPivot.position.set(hingeLocalX, sashHeight / 2, 0);
    sashTiltPivot.add(sashSwingPivot);

    const sashBody = new THREE.Group();
    sashBody.position.set(-hingeLocalX, 0, 0);
    sashSwingPivot.add(sashBody);

    // Sash aluminium profile + glazing inside sashBody
    const sashFrameGroup = new THREE.Group();
    addPerimeter(sashFrameGroup, sashWidth, sashHeight, 0.068, 0.062, aluMat, 0);
    sashBody.add(sashFrameGroup);

    // Sash glass inside a sub-group that also reflects exploded Z separation cleanly
    const sashGlassGroup = new THREE.Group();
    addDoubleIGU(sashGlassGroup, sashWidth - 0.11, sashHeight - 0.11, 0, 0);
    sashBody.add(sashGlassGroup);

    // LAYER 5: Hardware — Multi-Point Locking Bar, 304 Hinges & Lever Handle
    const layerHardware = new THREE.Group();

    // Handle mount on left stile of right operable sash
    const handlePivot = new THREE.Group();
    handlePivot.position.set(-sashWidth / 2 + 0.032, -0.04, 0.042);

    const escutcheon = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.125, 0.016), steelMat);
    const leverArm = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.135, 0.018), steelMat);
    leverArm.position.set(0, -0.055, 0.022);
    leverArm.castShadow = true;
    const leverNeck = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.024), steelMat);
    leverNeck.position.set(0, 0, 0.012);
    handlePivot.add(escutcheon, leverArm, leverNeck);
    layerHardware.add(handlePivot);

    // Multi-point locking rod & cam rollers along sash strike edge
    const lockRod = new THREE.Mesh(
      new THREE.BoxGeometry(0.01, sashHeight - 0.16, 0.012),
      steelMat
    );
    lockRod.position.set(-sashWidth / 2 - 0.004, 0, 0);
    layerHardware.add(lockRod);

    for (const camY of [-0.48, 0, 0.48]) {
      const cam = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.018, 12), steelMat);
      cam.rotation.z = Math.PI / 2;
      cam.position.set(-sashWidth / 2 - 0.008, camY, 0);
      layerHardware.add(cam);
    }

    // Heavy-duty 304 stainless steel hinges on right edge
    for (const hingeY of [-sashHeight / 2 + 0.15, sashHeight / 2 - 0.15]) {
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.075, 14), steelMat);
      hinge.position.set(sashWidth / 2 + 0.005, hingeY, 0.025);
      layerHardware.add(hinge);
    }

    sashBody.add(layerHardware);
    root.add(sashTiltPivot);

    // Note: Fixed bay IGU & Sash IGU are tracked; during exploded view, layers translate cleanly
    let animExplode = 0;
    let animCasement = 0;
    let animTilt = 0;
    let animHandle = 0;
    let rafId = 0;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const s = stateRef.current;

      // Finish material update
      const fc = FINISH_CONFIG[s.finish];
      aluMat.color.lerp(new THREE.Color(fc.hex), 0.14);
      aluMat.metalness += (fc.metalness - aluMat.metalness) * 0.14;
      aluMat.roughness += (fc.roughness - aluMat.roughness) * 0.14;

      // Layer highlight subtle emissive feedback
      const setHighlight = (mat: THREE.MeshStandardMaterial, active: boolean) => {
        const target = active ? new THREE.Color('#3b2c1a') : new THREE.Color('#000000');
        mat.emissive.lerp(target, 0.14);
      };
      setHighlight(siliconeMat, s.activeLayer === 'seal');
      setHighlight(wallMat, s.activeLayer === 'seal');
      setHighlight(aluMat, s.activeLayer === 'frame');
      setHighlight(pa66Mat, s.activeLayer === 'thermal');
      setHighlight(spacerMat, s.activeLayer === 'glass');
      setHighlight(steelMat, s.activeLayer === 'hardware');

      // Exploded view interpolation
      const targetExplode =
        s.viewMode === 'exploded' ? 1 : s.viewMode === 'section' ? 0.22 : 0;
      animExplode += (targetExplode - animExplode) * 0.1;

      layerSeal.position.z = -0.68 * animExplode;
      layerFrame.position.z = -0.26 * animExplode;
      layerThermal.position.z = 0.16 * animExplode;
      layerGlass.position.z = 0.56 * animExplode;
      sashTiltPivot.position.z = 0.045 + 0.52 * animExplode;
      sashGlassGroup.position.z = 0.2 * animExplode;
      layerHardware.position.z = 0.36 * animExplode;

      // Sash motion interpolation
      const targetCasement =
        s.sashAction === 'casement' ? 1 : s.viewMode === 'section' && s.sashAction === 'closed' ? 0.25 : 0;
      const targetTilt = s.sashAction === 'tilt' ? 1 : 0;
      const targetHandleAngle =
        s.sashAction === 'casement' ? Math.PI / 2 : s.sashAction === 'tilt' ? Math.PI : 0;

      animCasement += (targetCasement - animCasement) * 0.09;
      animTilt += (targetTilt - animTilt) * 0.09;
      animHandle += (targetHandleAngle - animHandle) * 0.12;

      // Inward architectural swing (positive around right hinge turns left edge toward viewer)
      sashSwingPivot.rotation.y = -0.96 * animCasement;
      sashTiltPivot.rotation.x = 0.24 * animTilt;
      handlePivot.rotation.z = animHandle;

      // Smooth camera transition to presets
      if (s.cameraAnimating) {
        camera.position.lerp(s.targetCamPos, 0.09);
        controls.target.lerp(s.targetControlsTarget, 0.09);
        if (
          camera.position.distanceTo(s.targetCamPos) < 0.02 &&
          controls.target.distanceTo(s.targetControlsTarget) < 0.02
        ) {
          s.cameraAnimating = false;
        }
      }

      // Button zoom +/-
      if (Math.abs(s.zoomDelta) > 0.001) {
        const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
        const currentDist = dir.length();
        const nextDist = THREE.MathUtils.clamp(currentDist + s.zoomDelta, 1.45, 5.8);
        dir.setLength(nextDist);
        camera.position.copy(controls.target).add(dir);
        s.zoomDelta = 0;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelAutoCam);
      controls.dispose();
      pmremGenerator.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (container) container.innerHTML = '';
    };
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* 3D Interactive Stage */}
      <div className="lg:col-span-8 flex flex-col border border-white/15 bg-[#141312]">
        <div className="relative h-[380px] sm:h-[480px] lg:h-[540px] w-full overflow-hidden">
          <div
            ref={mountRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D System Aluminium Window Model"
          />

          {/* Top-left subtle active layer pill */}
          <div className="pointer-events-none absolute top-4 left-4 right-16 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 border border-white/15 bg-obsidian/85 px-3 py-1.5 text-[11px] uppercase tracking-arch text-bronze-light backdrop-blur-sm">
              <Layers size={13} />
              <span>
                {t('activeLayerLabel')}: {t(`layers.${activeLayer}.num`)} ·{' '}
                {t(`layers.${activeLayer}.name`)}
              </span>
            </span>
          </div>

          {/* Top-right compact zoom & reset controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => handleZoom(-0.45)}
              aria-label={t('controls.zoomIn')}
              title={t('controls.zoomIn')}
              className="flex h-10 w-10 items-center justify-center border border-white/20 bg-obsidian/85 text-white/85 transition-colors hover:border-bronze hover:text-white cursor-pointer"
            >
              <Plus size={16} />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(0.45)}
              aria-label={t('controls.zoomOut')}
              title={t('controls.zoomOut')}
              className="flex h-10 w-10 items-center justify-center border border-white/20 bg-obsidian/85 text-white/85 transition-colors hover:border-bronze hover:text-white cursor-pointer"
            >
              <Minus size={16} />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label={t('controls.reset')}
              title={t('controls.reset')}
              className="flex h-10 w-10 items-center justify-center border border-white/20 bg-obsidian/85 text-white/85 transition-colors hover:border-bronze hover:text-white cursor-pointer"
            >
              <RotateCcw size={15} />
            </button>
          </div>

          {/* Bottom hint strip */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-transparent px-4 pt-6 pb-3">
            <p className="text-[11px] tracking-wide text-white/70">{t('controls.hint')}</p>
          </div>
        </div>

        {/* Interactive Controls Bar (View Mode / Sash Action / Finish Swatches) */}
        <div className="grid grid-cols-1 gap-4 border-t border-white/10 bg-[#181715] p-4 sm:grid-cols-3 sm:p-5">
          {/* View Mode */}
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-arch text-white/55">
              {t('modeLabel')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(['assembled', 'exploded', 'section'] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`min-h-[38px] border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                    viewMode === mode
                      ? 'border-bronze bg-bronze text-white'
                      : 'border-white/15 bg-obsidian text-white/80 hover:border-white/40'
                  }`}
                >
                  {t(`modes.${mode}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Sash Operation */}
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-arch text-white/55">
              {t('actionLabel')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(['closed', 'casement', 'tilt'] as SashAction[]).map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => setSashAction(action)}
                  className={`min-h-[38px] border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                    sashAction === action
                      ? 'border-bronze-light bg-[#2b2620] text-bronze-light'
                      : 'border-white/15 bg-obsidian text-white/80 hover:border-white/40'
                  }`}
                >
                  {t(`actions.${action}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Bespoke Finish Swatches */}
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-arch text-white/55">
              {t('finishLabel')} · {t(`finishes.${finish}`)}
            </p>
            <div className="flex items-center gap-2.5">
              {(Object.keys(FINISH_CONFIG) as FinishKey[]).map((key) => {
                const active = finish === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={t(`finishes.${key}`)}
                    title={t(`finishes.${key}`)}
                    onClick={() => setFinish(key)}
                    className={`flex h-9 w-9 items-center justify-center border transition-transform cursor-pointer ${
                      active
                        ? 'scale-105 border-bronze-light ring-1 ring-bronze-light/60'
                        : 'border-white/25 hover:border-white/60'
                    }`}
                    style={{backgroundColor: FINISH_CONFIG[key].swatch}}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 5-Layer Engineering Selector */}
      <div className="lg:col-span-4 flex flex-col justify-between border border-white/15 bg-[#191816] p-5 sm:p-6">
        <div>
          <p className="mb-4 text-xs uppercase tracking-arch text-bronze-light">
            {t('layersLabel')}
          </p>

          <div className="space-y-2.5">
            {LAYER_ORDER.map((layerKey) => {
              const active = layerKey === activeLayer;
              return (
                <button
                  key={layerKey}
                  type="button"
                  onClick={() => {
                    setActiveLayer(layerKey);
                    if (viewMode === 'assembled' && layerKey !== 'hardware') {
                      setViewMode('exploded');
                    }
                  }}
                  className={`w-full border p-3.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-bronze bg-[#23201c]'
                      : 'border-white/10 bg-[#141312] hover:border-white/30'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-editorial text-lg text-bronze-light">
                      {t(`layers.${layerKey}.num`)}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">
                        {t(`layers.${layerKey}.name`)}
                      </p>
                      <p className="mt-1 text-xs text-white/60">
                        {t(`layers.${layerKey}.spec`)}
                      </p>
                      {active && (
                        <p className="mt-2.5 border-t border-white/10 pt-2.5 text-xs leading-relaxed text-[#d7d0c5]">
                          {t(`layers.${layerKey}.why`)}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
