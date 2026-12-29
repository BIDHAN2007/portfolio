import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { JOURNEY, PROFILE, PROJECTS, SKILLS } from '../data/portfolio';
import type { ModalPayload } from './TourModals';
import {
  createBrickPBR,
  createCardFaceTexture,
  createDoorTexture,
  createHeroWordTexture,
  createParticleTexture,
  createPlasterPBR,
  createSignTexture,
  createVolumetricBeamTexture,
  createWaterBumpTexture,
  createWetStonePBR,
  createWoodFloorPBR,
} from '../three/pbrTextures';

export type ZoneId = 'exterior' | 'hallway' | 'projects' | 'achievements' | 'about' | 'contact';

interface World3DProps {
  zone: ZoneId;
  onZoneChange: (zone: ZoneId) => void;
  onOpenModal: (payload: ModalPayload) => void;
  onCopyEmail: () => void;
}

interface InteractiveTarget {
  mesh: THREE.Object3D;
  kind: 'door' | 'project' | 'upcoming' | 'achievement' | 'skill' | 'contact-link';
  id: string;
  label: string;
  onClick: () => void;
}

export function World3D({ zone, onZoneChange, onOpenModal, onCopyEmail }: World3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<ZoneId>(zone);
  const hoverLabelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    zoneRef.current = zone;
  }, [zone]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // ======== RENDERER (Color Grading + Soft Shadows + High-DPI) ========
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#E8F3FF');
    scene.fog = new THREE.FogExp2('#F6F1EA', 0.018);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 180);
    camera.position.set(0, 2.35, 11.2);

    // Subtle procedural environment reflection map using Room/Sky colors (great for wet reflections!)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#F2F7FF');
    const envSun = new THREE.Mesh(
      new THREE.SphereGeometry(2, 16, 16),
      new THREE.MeshBasicMaterial({ color: '#FFE8B8' }),
    );
    envSun.position.set(10, 12, 8);
    envScene.add(envSun);
    const envTint = new THREE.Mesh(
      new THREE.SphereGeometry(2, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#93C5FD' }),
    );
    envTint.position.set(-10, 8, -8);
    envScene.add(envTint);
    scene.environment = pmrem.fromScene(envScene).texture;
    pmrem.dispose();

    // ======== LIGHTING (Soft Shadows + Warm Key + Cool Fill + Hemisphere) ========
    const hemi = new THREE.HemisphereLight('#FFFDF8', '#D7E6F8', 1.15);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight('#FFF3D6', 1.85);
    sunLight.position.set(10, 16, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 60;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.radius = 4;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#B8D8FF', 0.72);
    rimLight.position.set(-12, 9, -10);
    scene.add(rimLight);

    // ======== SHARED PBR TEXTURES ========
    const brickPBR = createBrickPBR(4.5, 2.2);
    const oakPBR = createWoodFloorPBR(3.5, 11);
    const plasterPBR = createPlasterPBR(3, 1.5);
    const wetStonePBR = createWetStonePBR(6, 5);
    const beamTex = createVolumetricBeamTexture('#FFF1C4');
    const cyanBeamTex = createVolumetricBeamTexture('#C8ECFF');
    const particleTex = createParticleTexture();
    const waterBump = createWaterBumpTexture();

    const targets: InteractiveTarget[] = [];
    const doorPivots: Record<string, { pivot: THREE.Group; targetAngle: number }> = {};

    const addBeam = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      rotZ = 0,
      rotY = 0,
      tex = beamTex,
      opacity = 0.24,
    ) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
        }),
      );
      m.position.set(x, y, z);
      m.rotation.set(0, rotY, rotZ);
      parent.add(m);
      return m;
    };

    // Helper: create a hinged colorful PBR door
    const createHingedDoor = (
      key: string,
      label: string,
      doorColor: string,
      accent: string,
      stickers: { text: string; bg: string; fg: string; x: number; y: number; r?: number; rot?: number }[],
      hingeSide: 'left' | 'right',
      onClick: () => void,
    ) => {
      const group = new THREE.Group();
      const dw = 2.0;
      const dh = 3.55;

      // Oak Door Frame
      const frameMat = new THREE.MeshStandardMaterial({
        color: '#8B5E3C',
        roughness: 0.45,
        metalness: 0.08,
      });
      const leftJamb = new THREE.Mesh(new THREE.BoxGeometry(0.18, dh + 0.18, 0.28), frameMat);
      leftJamb.position.set(-dw / 2 - 0.09, dh / 2, 0);
      leftJamb.castShadow = true;
      group.add(leftJamb);
      const rightJamb = leftJamb.clone();
      rightJamb.position.x = dw / 2 + 0.09;
      group.add(rightJamb);
      const topJamb = new THREE.Mesh(new THREE.BoxGeometry(dw + 0.36, 0.18, 0.3), frameMat);
      topJamb.position.set(0, dh + 0.09, 0);
      group.add(topJamb);

      // Glowing room portal interior behind the door
      const portal = new THREE.Mesh(
        new THREE.PlaneGeometry(dw - 0.02, dh - 0.02),
        new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.28 }),
      );
      portal.position.set(0, dh / 2, -0.05);
      group.add(portal);

      // Overhead crisp sign plaque
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 0.74),
        new THREE.MeshBasicMaterial({ map: createSignTexture(label, accent) }),
      );
      sign.position.set(0, dh + 0.88, 0.14);
      group.add(sign);

      // Swinging Door Leaf Pivot
      const pivot = new THREE.Group();
      pivot.position.set(hingeSide === 'left' ? -dw / 2 : dw / 2, 0, 0.04);
      const leafTex = createDoorTexture(doorColor, stickers);
      const leafMat = new THREE.MeshStandardMaterial({
        map: leafTex,
        roughness: 0.36,
        metalness: 0.08,
      });
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(dw, dh, 0.11), leafMat);
      leaf.position.set(hingeSide === 'left' ? dw / 2 : -dw / 2, dh / 2, 0);
      leaf.castShadow = true;
      leaf.receiveShadow = true;
      pivot.add(leaf);

      // Metallic brass lever handle
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.07, 0.12),
        new THREE.MeshStandardMaterial({ color: '#F2C96B', metalness: 0.85, roughness: 0.2 }),
      );
      handle.position.set(hingeSide === 'left' ? dw - 0.24 : -dw + 0.24, 1.65, 0.11);
      pivot.add(handle);

      group.add(pivot);
      doorPivots[key] = { pivot, targetAngle: 0 };

      targets.push({ mesh: leaf, kind: 'door', id: key, label: `Enter ${label}`, onClick });
      targets.push({ mesh: sign, kind: 'door', id: key, label: `Enter ${label}`, onClick });
      return group;
    };

    // ======== ZONE GROUPS (positioned far apart for smooth crisp transitions) ========
    const exteriorGroup = new THREE.Group();
    const hallwayGroup = new THREE.Group();
    const projectsGroup = new THREE.Group();
    const achieveGroup = new THREE.Group();
    const aboutGroup = new THREE.Group();
    const contactGroup = new THREE.Group();
    scene.add(exteriorGroup, hallwayGroup, projectsGroup, achieveGroup, aboutGroup, contactGroup);

    // ================================================================
    // 1. EXTERIOR: Colorful Brick House Facade + Tree + Wet Courtyard
    // ================================================================
    const brickWall = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 11),
      new THREE.MeshStandardMaterial({
        map: brickPBR.map,
        bumpMap: brickPBR.bumpMap,
        bumpScale: 0.08,
        roughnessMap: brickPBR.roughnessMap,
        roughness: 0.82,
      }),
    );
    brickWall.position.set(0, 5.2, 0);
    brickWall.receiveShadow = true;
    exteriorGroup.add(brickWall);

    // Wet reflective cobblestone courtyard ground (PBR + clearcoat!)
    const courtyardFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 24),
      new THREE.MeshPhysicalMaterial({
        map: wetStonePBR.map,
        bumpMap: wetStonePBR.bumpMap,
        bumpScale: 0.06,
        roughnessMap: wetStonePBR.roughnessMap,
        roughness: 0.42,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14,
      }),
    );
    courtyardFloor.rotation.x = -Math.PI / 2;
    courtyardFloor.position.set(0, 0, 10);
    courtyardFloor.receiveShadow = true;
    exteriorGroup.add(courtyardFloor);

    // Main PORTFOLIO Front Door (colorful stickers like reference video!)
    const mainDoor = createHingedDoor(
      'main',
      'PORTFOLIO',
      '#B46D3E',
      '#2563EB',
      [
        { text: 'HI!', bg: '#FACC15', fg: '#141110', x: 0.28, y: 0.24, rot: -10, r: 44 },
        { text: 'DEV', bg: '#2563EB', fg: '#FFFFFF', x: 0.68, y: 0.22, rot: 8, r: 48 },
        { text: 'PY', bg: '#10B981', fg: '#FFFFFF', x: 0.34, y: 0.42, rot: 5, r: 40 },
        { text: 'REACT', bg: '#EC4899', fg: '#FFFFFF', x: 0.66, y: 0.45, rot: -7, r: 48 },
        { text: 'BCA', bg: '#7C3AED', fg: '#FFFFFF', x: 0.48, y: 0.62, rot: 6, r: 44 },
        { text: 'AI', bg: '#F97316', fg: '#FFFFFF', x: 0.29, y: 0.78, rot: -8, r: 38 },
        { text: 'SEC', bg: '#0891B2', fg: '#FFFFFF', x: 0.68, y: 0.76, rot: 10, r: 42 },
      ],
      'left',
      () => {
        doorPivots.main.targetAngle = -Math.PI * 0.58;
        window.setTimeout(() => onZoneChange('hallway'), 480);
      },
    );
    mainDoor.position.set(0, 0, 0.14);
    exteriorGroup.add(mainDoor);

    // Side sunlit window
    const extWinFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 2.2, 0.16),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.35 }),
    );
    extWinFrame.position.set(5.4, 2.8, 0.12);
    exteriorGroup.add(extWinFrame);
    const extWinGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 1.85),
      new THREE.MeshPhysicalMaterial({
        color: '#93C5FD',
        roughness: 0.08,
        metalness: 0.1,
        clearcoat: 1,
        transparent: true,
        opacity: 0.85,
      }),
    );
    extWinGlass.position.set(5.4, 2.8, 0.22);
    exteriorGroup.add(extWinGlass);

    // Lush colorful leafy tree (left side) casting soft shadow
    const treeGroup = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.46, 4.6, 12),
      new THREE.MeshStandardMaterial({ color: '#6E4730', roughness: 0.85 }),
    );
    trunk.position.y = 2.3;
    trunk.castShadow = true;
    treeGroup.add(trunk);

    const canopyColors = ['#22C55E', '#10B981', '#4ADE80', '#F9A8D4', '#34D399'];
    const canopyPos = [
      [0, 5.4, 0, 1.65],
      [-1.1, 4.8, 0.3, 1.25],
      [1.1, 4.9, 0.2, 1.2],
      [-0.5, 6.2, -0.2, 1.15],
      [0.8, 5.9, 0.4, 1.05],
    ];
    canopyPos.forEach(([x, y, z, r], i) => {
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r, 1),
        new THREE.MeshStandardMaterial({ color: canopyColors[i % canopyColors.length], roughness: 0.72 }),
      );
      puff.position.set(x, y, z);
      puff.castShadow = true;
      treeGroup.add(puff);
    });
    treeGroup.position.set(-4.8, 0, 2.6);
    exteriorGroup.add(treeGroup);

    // Exterior Volumetric Sunbeams
    addBeam(exteriorGroup, -2.5, 5.8, 3.2, 4.5, 11, -0.35, 0, beamTex, 0.22);
    addBeam(exteriorGroup, 3.2, 6.2, 2.2, 3.6, 11, -0.28, 0, beamTex, 0.2);

    // ================================================================
    // 2. HALLWAY: Polished PBR Oak Floor + Skylights + 4 Swinging Doors
    // ================================================================
    const hallFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(10.5, 34),
      new THREE.MeshPhysicalMaterial({
        map: oakPBR.map,
        bumpMap: oakPBR.bumpMap,
        bumpScale: 0.04,
        roughnessMap: oakPBR.roughnessMap,
        roughness: 0.32,
        clearcoat: 0.42,
        clearcoatRoughness: 0.16,
      }),
    );
    hallFloor.rotation.x = -Math.PI / 2;
    hallFloor.position.set(0, 0, -10);
    hallFloor.receiveShadow = true;
    hallwayGroup.add(hallFloor);

    const wallMat = new THREE.MeshStandardMaterial({
      map: plasterPBR.map,
      bumpMap: plasterPBR.bumpMap,
      bumpScale: 0.02,
      roughness: 0.88,
    });
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(34, 6.2), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-5.25, 3.1, -10);
    leftWall.receiveShadow = true;
    hallwayGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(34, 6.2), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(5.25, 3.1, -10);
    rightWall.receiveShadow = true;
    hallwayGroup.add(rightWall);

    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(10.5, 34),
      new THREE.MeshStandardMaterial({ color: '#FFFDF8', roughness: 0.9 }),
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 6.2, -10);
    hallwayGroup.add(ceiling);

    // Colorful sunlit back wall portal glow
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(10.5, 6.2),
      new THREE.MeshBasicMaterial({ color: '#E8F3FF' }),
    );
    backWall.position.set(0, 3.1, -27);
    hallwayGroup.add(backWall);

    // Recessed Skylight Panels + Volumetric God Rays down the corridor!
    [-2, -9, -16, -23].forEach((sz, idx) => {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 2.2),
        new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? '#FFF7E0' : '#E0F2FE' }),
      );
      panel.rotation.x = Math.PI / 2;
      panel.position.set(0, 6.17, sz);
      hallwayGroup.add(panel);
      addBeam(hallwayGroup, 0, 3.1, sz, 4.4, 6.4, 0, 0, idx % 2 === 0 ? beamTex : cyanBeamTex, 0.2);
    });

    // Huge floating colorful hero wordmark inside hallway start ("BIDHAN")
    const heroWord = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 1.86),
      new THREE.MeshBasicMaterial({
        map: createHeroWordTexture(PROFILE.name.toUpperCase(), 'ASPIRING SOFTWARE DEVELOPER'),
        transparent: true,
      }),
    );
    heroWord.position.set(0, 3.4, -3.5);
    hallwayGroup.add(heroWord);

    // 4 Colorful Interactive Doors lining the corridor!
    const doorProjects = createHingedDoor(
      'projects',
      'PROJECTS',
      '#2563EB',
      '#1D4ED8',
      [
        { text: 'WEB', bg: '#FACC15', fg: '#141110', x: 0.36, y: 0.28, rot: -8 },
        { text: 'CC', bg: '#EC4899', fg: '#FFFFFF', x: 0.64, y: 0.56, rot: 7 },
      ],
      'left',
      () => {
        doorPivots.projects.targetAngle = -Math.PI * 0.55;
        window.setTimeout(() => onZoneChange('projects'), 420);
      },
    );
    doorProjects.rotation.y = Math.PI / 2;
    doorProjects.position.set(-5.12, 0, -6.5);
    hallwayGroup.add(doorProjects);

    const doorAchievements = createHingedDoor(
      'achievements',
      'ACHIEVEMENTS',
      '#D97706',
      '#B45309',
      [
        { text: 'BCA', bg: '#2563EB', fg: '#FFFFFF', x: 0.42, y: 0.3, rot: -6 },
        { text: '10H', bg: '#10B981', fg: '#FFFFFF', x: 0.58, y: 0.6, rot: 8 },
      ],
      'right',
      () => {
        doorPivots.achievements.targetAngle = Math.PI * 0.55;
        window.setTimeout(() => onZoneChange('achievements'), 420);
      },
    );
    doorAchievements.rotation.y = -Math.PI / 2;
    doorAchievements.position.set(5.12, 0, -11.5);
    hallwayGroup.add(doorAchievements);

    const doorAbout = createHingedDoor(
      'about',
      'ABOUT & SKILLS',
      '#0F766E',
      '#0891B2',
      [
        { text: 'PY', bg: '#FACC15', fg: '#141110', x: 0.5, y: 0.32, rot: -5 },
        { text: 'AI', bg: '#7C3AED', fg: '#FFFFFF', x: 0.48, y: 0.62, rot: 6 },
      ],
      'left',
      () => {
        doorPivots.about.targetAngle = -Math.PI * 0.55;
        window.setTimeout(() => onZoneChange('about'), 420);
      },
    );
    doorAbout.rotation.y = Math.PI / 2;
    doorAbout.position.set(-5.12, 0, -17.5);
    hallwayGroup.add(doorAbout);

    const doorContact = createHingedDoor(
      'contact',
      'CONTACT',
      '#BE123C',
      '#EC4899',
      [
        { text: 'HI', bg: '#FDE68A', fg: '#141110', x: 0.5, y: 0.45, rot: -8 },
      ],
      'right',
      () => {
        doorPivots.contact.targetAngle = Math.PI * 0.55;
        window.setTimeout(() => onZoneChange('contact'), 420);
      },
    );
    doorContact.rotation.y = -Math.PI / 2;
    doorContact.position.set(5.12, 0, -22.5);
    hallwayGroup.add(doorContact);

    // Potted botanical plant inside hallway
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.32, 0.72, 16),
      new THREE.MeshStandardMaterial({ color: '#E07A5F', roughness: 0.5 }),
    );
    pot.position.set(4.1, 0.36, -3.5);
    pot.castShadow = true;
    hallwayGroup.add(pot);
    const plantTop = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.75, 1),
      new THREE.MeshStandardMaterial({ color: '#10B981', roughness: 0.7 }),
    );
    plantTop.position.set(4.1, 1.45, -3.5);
    plantTop.castShadow = true;
    hallwayGroup.add(plantTop);

    // ================================================================
    // 3. PROJECTS ROOM: Rooftop City Skyline + Billboard Cards (frames 00:10–00:14)
    // ================================================================
    const roofFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 14),
      new THREE.MeshPhysicalMaterial({
        map: wetStonePBR.map,
        roughnessMap: wetStonePBR.roughnessMap,
        roughness: 0.35,
        clearcoat: 0.55,
        clearcoatRoughness: 0.15,
      }),
    );
    roofFloor.rotation.x = -Math.PI / 2;
    roofFloor.position.set(0, 0, 2);
    roofFloor.receiveShadow = true;
    projectsGroup.add(roofFloor);

    // Colorful geometric city skyline silhouettes behind railing
    const cityColors = ['#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#14B8A6', '#F59E0B'];
    for (let i = 0; i < 18; i++) {
      const bw = 1.6 + (i % 3) * 0.7;
      const bh = 3.2 + ((i * 37) % 6);
      const bldg = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, 1.8),
        new THREE.MeshStandardMaterial({
          color: cityColors[i % cityColors.length],
          roughness: 0.45,
          metalness: 0.15,
        }),
      );
      bldg.position.set(-15 + i * 1.85, bh / 2 - 0.5, -6.5 - (i % 3) * 1.6);
      projectsGroup.add(bldg);
    }

    // Balcony railing bar
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(28, 0.12, 0.14),
      new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.75, roughness: 0.3 }),
    );
    rail.position.set(0, 1.25, -2.5);
    projectsGroup.add(rail);

    // Billboard Project Cards on poles!
    const projectBillboards = [
      {
        title: PROJECTS[0].title,
        subtitle: PROJECTS[0].tagline,
        badge: 'LIVE PLATFORM',
        c1: '#1D4ED8',
        c2: '#7C3AED',
        x: -2.4,
        onClick: () => onOpenModal({ kind: 'project', item: PROJECTS[0] }),
        kind: 'project' as const,
      },
      {
        title: 'Next Build Slot',
        subtitle: 'Web · Python · AI / ML',
        badge: 'UPCOMING 02',
        c1: '#BE123C',
        c2: '#F59E0B',
        x: 2.4,
        onClick: () => onOpenModal({ kind: 'upcoming' }),
        kind: 'upcoming' as const,
      },
    ];
    projectBillboards.forEach((b) => {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 2.2, 10),
        new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.6, roughness: 0.3 }),
      );
      pole.position.set(b.x, 1.1, -1.6);
      projectsGroup.add(pole);

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 2.52, 0.16),
        new THREE.MeshStandardMaterial({
          map: createCardFaceTexture(b.title, b.subtitle, b.badge, b.c1, b.c2),
          roughness: 0.25,
          metalness: 0.1,
        }),
      );
      board.position.set(b.x, 2.95, -1.6);
      board.castShadow = true;
      projectsGroup.add(board);
      targets.push({ mesh: board, kind: b.kind, id: b.title, label: `Inspect ${b.title}`, onClick: b.onClick });
    });
    addBeam(projectsGroup, 0, 5.5, -2.5, 8, 12, -0.32, 0, beamTex, 0.22);

    // ================================================================
    // 4. ACHIEVEMENTS: Floating 3D Retro-TV / Showcase Monitors (frames 00:21–00:27)
    // ================================================================
    const achFloats: THREE.Mesh[] = [];
    const achColors = [
      ['#1D4ED8', '#0EA5E9'],
      ['#7C3AED', '#EC4899'],
      ['#D97706', '#EF4444'],
      ['#047857', '#14B8A6'],
    ];
    JOURNEY.forEach((item, i) => {
      const [c1, c2] = achColors[i % achColors.length];
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(3.3, 2.2, 0.9),
        new THREE.MeshStandardMaterial({
          map: createCardFaceTexture(
            item.category === 'Education' ? 'BCA Honours' : item.category === 'Credential' ? 'Cybersecurity' : item.title.split(' ')[0],
            item.subtitle.slice(0, 32),
            item.category,
            c1,
            c2,
          ),
          roughness: 0.28,
          metalness: 0.2,
        }),
      );
      const col = i % 2 === 0 ? -2.7 : 2.7;
      const row = i < 2 ? 3.5 : 1.1;
      box.position.set(col, row, -1.8 + (i % 2) * 0.8);
      box.rotation.y = i % 2 === 0 ? 0.22 : -0.22;
      box.castShadow = true;
      achieveGroup.add(box);
      achFloats.push(box);
      targets.push({
        mesh: box,
        kind: 'achievement',
        id: item.id,
        label: item.title,
        onClick: () => onOpenModal({ kind: 'journey', item }),
      });
    });
    addBeam(achieveGroup, 0, 5.2, -2, 8, 12, 0.15, 0, cyanBeamTex, 0.22);

    // ================================================================
    // 5. ABOUT & SKILLS: Colorful Cloud Sky + Floating Skill Balloons (frames 00:33–00:42)
    // ================================================================
    const cloudMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.92 });
    const cloudCoords = [
      [-6, 1.2, -4, 1.3],
      [6, 0.8, -5, 1.4],
      [-2, -0.4, -3, 1.6],
      [3, -0.2, -4.5, 1.2],
      [0, 5.2, -8, 1.8],
    ];
    cloudCoords.forEach(([x, y, z, s]) => {
      const c = new THREE.Group();
      [[0, 0, 0, 1], [-0.9, -0.2, 0, 0.72], [0.95, -0.15, 0, 0.78]].forEach(([px, py, pz, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r * s, 16, 12), cloudMat);
        puff.position.set(px * s, py * s, pz * s);
        c.add(puff);
      });
      c.position.set(x, y, z);
      aboutGroup.add(c);
    });

    // Colorful floating Skill Balloons tethered softly in the sky!
    const balloonColors = ['#2563EB', '#EC4899', '#7C3AED', '#F59E0B', '#059669', '#0891B2', '#EF4444'];
    const balloons: THREE.Group[] = [];
    SKILLS.slice(0, 7).forEach((skill, i) => {
      const g = new THREE.Group();
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 24, 24),
        new THREE.MeshPhysicalMaterial({
          color: balloonColors[i % balloonColors.length],
          roughness: 0.22,
          clearcoat: 0.85,
          clearcoatRoughness: 0.12,
        }),
      );
      sphere.castShadow = true;
      g.add(sphere);

      const labelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 0.48),
        new THREE.MeshBasicMaterial({
          map: createSignTexture(skill.name.toUpperCase(), balloonColors[i % balloonColors.length]),
        }),
      );
      labelMesh.position.set(0, 0.92, 0.2);
      g.add(labelMesh);

      const str = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6),
        new THREE.MeshBasicMaterial({ color: '#64748B' }),
      );
      str.position.set(0, -1.2, 0);
      g.add(str);

      const angle = (i - 3) * 0.42;
      g.position.set(Math.sin(angle) * 5.2, 2.2 + (i % 2) * 1.15, -3.5 - Math.abs(i - 3) * 0.8);
      aboutGroup.add(g);
      balloons.push(g);
      targets.push({
        mesh: sphere,
        kind: 'skill',
        id: skill.name,
        label: `Inspect ${skill.name}`,
        onClick: () => onOpenModal({ kind: 'skill', item: skill }),
      });
    });

    // ================================================================
    // 6. CONTACT: Wet Reflective Ocean Pier + Signposts (frames 00:48–00:50)
    // ================================================================
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120),
      new THREE.MeshPhysicalMaterial({
        color: '#0EA5E9',
        bumpMap: waterBump,
        bumpScale: 0.18,
        roughness: 0.12,
        metalness: 0.25,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(0, -0.35, -10);
    contactGroup.add(ocean);

    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.25, 16),
      new THREE.MeshPhysicalMaterial({
        map: oakPBR.map,
        bumpMap: oakPBR.bumpMap,
        bumpScale: 0.05,
        roughness: 0.4,
        clearcoat: 0.45,
      }),
    );
    pier.position.set(0, 0.05, 1.5);
    pier.receiveShadow = true;
    contactGroup.add(pier);

    // Distant colorful coastal lighthouse
    const lhBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.65, 3.8, 16),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.5 }),
    );
    lhBase.position.set(-7.5, 1.5, -18);
    contactGroup.add(lhBase);
    const lhCap = new THREE.Mesh(
      new THREE.ConeGeometry(0.58, 0.9, 16),
      new THREE.MeshStandardMaterial({ color: '#E11D48', roughness: 0.4 }),
    );
    lhCap.position.set(-7.5, 3.8, -18);
    contactGroup.add(lhCap);

    // Interactive Directional Pier Signposts
    const signDefs = [
      { label: 'GITHUB', accent: '#1D4ED8', x: -2.3, z: -2.2, onClick: () => window.open(PROFILE.links.github, '_blank', 'noreferrer') },
      { label: 'EMAIL', accent: '#BE123C', x: 2.3, z: -2.2, onClick: onCopyEmail },
      { label: 'LINKEDIN', accent: '#7C3AED', x: -2.4, z: -5.2, onClick: () => window.open(PROFILE.links.linkedinPlaceholder, '_blank', 'noreferrer') },
      { label: 'MESSAGE', accent: '#059669', x: 2.4, z: -5.2, onClick: () => onOpenModal({ kind: 'message' }) },
    ];
    signDefs.forEach((s) => {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 2.3, 8),
        new THREE.MeshStandardMaterial({ color: '#78350F', roughness: 0.75 }),
      );
      post.position.set(s.x, 1.0, s.z);
      contactGroup.add(post);

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(2.1, 0.66, 0.1),
        new THREE.MeshStandardMaterial({ map: createSignTexture(s.label, s.accent) }),
      );
      board.position.set(s.x, 2.0, s.z);
      board.rotation.y = s.x < 0 ? 0.25 : -0.25;
      contactGroup.add(board);
      targets.push({ mesh: board, kind: 'contact-link', id: s.label, label: s.label, onClick: s.onClick });
    });

    // ======== FEMALE TOURIST / GUIDE AVATAR (from user's reference photo!) ========
    const avatarGroup = new THREE.Group();
    const texLoader = new THREE.TextureLoader();
    const avatarTex = texLoader.load('/avatar-guide.png');
    avatarTex.colorSpace = THREE.SRGBColorSpace;
    const avatarMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 3.25),
      new THREE.MeshBasicMaterial({
        map: avatarTex,
        transparent: true,
        alphaTest: 0.08,
        side: THREE.DoubleSide,
      }),
    );
    avatarMesh.position.y = 1.62;
    avatarGroup.add(avatarMesh);

    // Soft grounded contact shadow oval beneath shoes
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.68, 24),
      new THREE.MeshBasicMaterial({ color: '#0F172A', transparent: true, opacity: 0.22, depthWrite: false }),
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.02;
    avatarGroup.add(shadowDisc);
    scene.add(avatarGroup);

    // ======== PARTICLE SYSTEM (420 sunlit golden motes & pastel blossom particles!) ========
    const pCount = 420;
    const pPos = new Float32Array(pCount * 3);
    const pColors = new Float32Array(pCount * 3);
    const paletteHex = ['#FFE8A3', '#F9A8D4', '#93C5FD', '#A7F3D0', '#FDE68A'];
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 28;
      pPos[i * 3 + 1] = Math.random() * 9;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 32 - 4;
      const c = new THREE.Color(paletteHex[i % paletteHex.length]);
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.22,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    scene.add(particles);

    // ======== CURSOR & SCROLL STATE ========
    const mouse = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hallScrollZ = 1.5;
    let targetHallZ = 1.5;
    let lastAvatarX = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const visibleMeshes = targets
        .filter((t) => t.mesh.visible && isObjectVisible(t.mesh))
        .map((t) => t.mesh);
      const hits = raycaster.intersectObjects(visibleMeshes, false);
      if (hits.length > 0) {
        const hit = targets.find((t) => t.mesh === hits[0].object);
        renderer.domElement.style.cursor = 'pointer';
        if (hoverLabelRef.current && hit) {
          hoverLabelRef.current.textContent = hit.label;
          hoverLabelRef.current.style.opacity = '1';
          hoverLabelRef.current.style.transform = `translate(${e.clientX + 14}px, ${e.clientY - 12}px)`;
        }
      } else {
        renderer.domElement.style.cursor = 'default';
        if (hoverLabelRef.current) hoverLabelRef.current.style.opacity = '0';
      }
    };

    const isObjectVisible = (obj: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (!cur.visible) return false;
        cur = cur.parent;
      }
      return true;
    };

    const onClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const visibleMeshes = targets.filter((t) => isObjectVisible(t.mesh)).map((t) => t.mesh);
      const hits = raycaster.intersectObjects(visibleMeshes, false);
      if (hits.length > 0) {
        const found = targets.find((t) => t.mesh === hits[0].object);
        found?.onClick();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (zoneRef.current === 'hallway') {
        targetHallZ = Math.max(-20.5, Math.min(2.2, targetHallZ - e.deltaY * 0.012));
      }
    };

    const onResize = () => {
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onClick);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('resize', onResize);

    // ======== ANIMATION LOOP ========
    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const z = zoneRef.current;

      // Toggle visible zone world cleanly
      exteriorGroup.visible = z === 'exterior';
      hallwayGroup.visible = z === 'hallway';
      projectsGroup.visible = z === 'projects';
      achieveGroup.visible = z === 'achievements';
      aboutGroup.visible = z === 'about';
      contactGroup.visible = z === 'contact';

      // Color-graded sky/fog per zone
      const bgTarget =
        z === 'exterior'
          ? '#DCEEFF'
          : z === 'hallway'
            ? '#FAF5EC'
            : z === 'projects'
              ? '#D4ECFF'
              : z === 'achievements'
                ? '#F3E8FF'
                : z === 'about'
                  ? '#C7E8FF'
                  : '#FFE7D1';
      (scene.background as THREE.Color).lerp(new THREE.Color(bgTarget), 0.05);
      (scene.fog as THREE.FogExp2).color.lerp(new THREE.Color(bgTarget), 0.05);

      // Animate hinged swinging doors
      Object.values(doorPivots).forEach((d) => {
        d.pivot.rotation.y += (d.targetAngle - d.pivot.rotation.y) * 0.08;
      });

      // Animate hallway scroll & camera gently tracking cursor
      if (z === 'hallway') {
        hallScrollZ += (targetHallZ - hallScrollZ) * 0.08;
        camera.position.lerp(new THREE.Vector3(mouse.x * 0.85, 2.35 + mouse.y * 0.25, hallScrollZ + 5.2), 0.07);
        camera.lookAt(mouse.x * 0.5, 2.15, hallScrollZ - 8);
      } else if (z === 'exterior') {
        camera.position.lerp(new THREE.Vector3(mouse.x * 0.7, 2.6 + mouse.y * 0.22, 11.4), 0.06);
        camera.lookAt(0, 2.2, 0);
      } else if (z === 'projects') {
        camera.position.lerp(new THREE.Vector3(mouse.x * 1.1, 2.6 + mouse.y * 0.2, 6.2), 0.06);
        camera.lookAt(0, 2.4, -2);
      } else if (z === 'achievements') {
        camera.position.lerp(new THREE.Vector3(mouse.x * 0.9, 2.45 + mouse.y * 0.25, 6.8), 0.06);
        camera.lookAt(0, 2.3, -1.8);
      } else if (z === 'about') {
        camera.position.lerp(new THREE.Vector3(mouse.x * 1.15, 2.6 + mouse.y * 0.28, 6.8), 0.06);
        camera.lookAt(0, 2.5, -3.5);
      } else if (z === 'contact') {
        camera.position.lerp(new THREE.Vector3(mouse.x * 0.85, 2.35 + mouse.y * 0.2, 7.6), 0.06);
        camera.lookAt(0, 1.4, -4);
      }

      // ===== CURSOR-FOLLOWING FEMALE TOURIST / GUIDE AVATAR =====
      const avatarTargetX = mouse.x * (z === 'hallway' ? 2.6 : 3.2);
      const avatarTargetZ =
        z === 'hallway'
          ? hallScrollZ - 0.8
          : z === 'exterior'
            ? 4.2
            : z === 'projects'
              ? 1.8
              : z === 'achievements'
                ? 2.2
                : z === 'about'
                  ? 1.5
                  : 3.1;
      const avatarBaseY = z === 'about' ? -0.1 : z === 'contact' ? 0.16 : 0;

      avatarGroup.position.x += (avatarTargetX - avatarGroup.position.x) * 0.055;
      avatarGroup.position.z += (avatarTargetZ - avatarGroup.position.z) * 0.08;
      const dx = avatarGroup.position.x - lastAvatarX;
      lastAvatarX = avatarGroup.position.x;

      // Subtle walking stride bob & lean toward movement direction!
      const speed = Math.min(1, Math.abs(dx) * 18);
      avatarMesh.position.y = 1.62 + avatarBaseY + Math.sin(t * (2.6 + speed * 5.2)) * (0.04 + speed * 0.08);
      avatarMesh.rotation.z = THREE.MathUtils.clamp(-dx * 2.2, -0.12, 0.12);
      shadowDisc.position.y = avatarBaseY + 0.02;
      shadowDisc.scale.setScalar(1 - speed * 0.1);
      // Always gently face the camera
      avatarMesh.lookAt(camera.position.x, avatarMesh.position.y + avatarGroup.position.y, camera.position.z);

      // Animate drifting achievements & skill balloons
      achFloats.forEach((b, i) => {
        b.position.y += Math.sin(t * 1.1 + i * 1.4) * 0.0028;
      });
      balloons.forEach((g, i) => {
        g.position.y += Math.sin(t * 1.2 + i) * 0.0035;
      });

      // Animate wet ocean water ripple reflection
      waterBump.offset.x += 0.0008;
      waterBump.offset.y += 0.0012;

      // Animate floating ambient particle system
      const attr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pCount; i++) {
        let py = attr.getY(i) + 0.004 + (i % 3) * 0.0015;
        if (py > 9) py = 0.2;
        attr.setY(i, py);
        attr.setX(i, attr.getX(i) + Math.sin(t * 0.6 + i) * 0.0018);
      }
      attr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onOpenModal, onZoneChange, onCopyEmail]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div ref={containerRef} className="h-full w-full" />
      {/* Subtle cinematic color-grading overlay (warm highlights, gentle depth vignette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 88% 82% at 50% 45%, rgba(255,248,232,0) 58%, rgba(20,30,55,0.16) 100%)',
        }}
      />
      {/* Dynamic 3D hover tooltip following cursor */}
      <div
        ref={hoverLabelRef}
        className="pointer-events-none fixed left-0 top-0 z-50 rounded-full border border-white/80 bg-[#0F172A]/88 px-3 py-1 font-mono text-[10.5px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-150"
      />
    </div>
  );
}
