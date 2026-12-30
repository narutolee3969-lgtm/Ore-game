(function () {
  "use strict";

  window.IslandRegistry = window.IslandRegistry || {
    items: {},
    register(id, moduleDef) {
      this.items[id] = moduleDef;
    }
  };

  function createBlockyCharacter(options) {
    const THREE = options.THREE;
    const group = new THREE.Group();

    const skinMat = new THREE.MeshStandardMaterial({ color: options.skinColor || 0xf1c27d, roughness: 0.8 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: options.shirtColor || 0x2563eb, roughness: 0.7 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: options.pantsColor || 0x1e293b, roughness: 0.8 });
    const hairMat = new THREE.MeshStandardMaterial({ color: options.hairColor || 0x3b2314, roughness: 0.9 });

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), skinMat);
    head.position.y = 2.15;
    group.add(head);

    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.25, 0.8), hairMat);
    hair.position.y = 2.55;
    group.add(hair);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.05, 0.45), shirtMat);
    torso.position.y = 1.25;
    group.add(torso);

    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.38), skinMat);
    leftArm.position.set(-0.6, 1.28, 0);
    group.add(leftArm);

    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.38), shirtMat);
    rightArm.position.set(0.6, 1.28, 0);
    group.add(rightArm);

    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.75, 0.4), pantsMat);
    leftLeg.position.set(-0.2, 0.38, 0);
    group.add(leftLeg);

    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.75, 0.4), pantsMat);
    rightLeg.position.set(0.2, 0.38, 0);
    group.add(rightLeg);

    group.userData = {
      role: options.role || "npc",
      id: options.id || "unit",
      parts: { head, torso, leftArm, rightArm, leftLeg, rightLeg }
    };

    return group;
  }

  function createBlockyTree(THREE, heightScale) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 2.6 * heightScale, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 })
    );
    trunk.position.y = 1.3 * heightScale;
    g.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.BoxGeometry(2.8 * heightScale, 2.2 * heightScale, 2.8 * heightScale),
      new THREE.MeshStandardMaterial({ color: 0x4d9b38, roughness: 0.8 })
    );
    crown.position.y = 3.2 * heightScale;
    g.add(crown);
    return g;
  }

  const LAYOUT = {
    center: { x: 0, y: 0, z: 0 },
    radius: 36,
    playerSpawn: { x: 16, y: 1.4, z: 18 },
    questGiver: { x: 6, y: 1.4, z: 11 },
    boatDealer: { x: -15, y: 1.4, z: 11 },
    boatDockZone: { x: -21, y: 0.2, z: 18, width: 10, length: 12 },
    enemies: [
      { id: "dock_raider_1", x: -10, z: -14, level: 1, maxHp: 120 },
      { id: "dock_raider_2", x: -4,  z: -16, level: 3, maxHp: 150 },
      { id: "dock_raider_3", x: 3,   z: -15, level: 5, maxHp: 180 },
      { id: "dock_raider_4", x: 10,  z: -12, level: 8, maxHp: 220 },
      { id: "dock_raider_5", x: -14, z: -6,  level: 4, maxHp: 160 },
      { id: "dock_raider_6", x: -6,  z: -7,  level: 6, maxHp: 195 },
      { id: "dock_raider_7", x: 4,   z: -5,  level: 10, maxHp: 260 },
      { id: "dock_raider_8", x: 13,  z: -4,  level: 12, maxHp: 310 }
    ]
  };

  window.IslandRegistry.register("coral-dock", {
    id: "coral-dock",
    name: "Coral Dock",
    levelRange: [1, 35],

    build(context) {
      const THREE = context.THREE;
      const root = new THREE.Group();
      root.position.set(LAYOUT.center.x, LAYOUT.center.y, LAYOUT.center.z);

      // Placeholder island meshes (replaced by fantasy_island GLTF)
      // const baseMat = new THREE.MeshStandardMaterial({ color: 0x5ea843, roughness: 0.85 });
      // const islandBase = new THREE.Mesh(new THREE.CylinderGeometry(30, 35, 3.2, 16), baseMat);
      // islandBase.position.y = -0.3;
      // root.add(islandBase);
      //
      // const pond = new THREE.Mesh(
      //   new THREE.CylinderGeometry(4.5, 4.5, 0.35, 14),
      //   new THREE.MeshStandardMaterial({ color: 0x2299c7, roughness: 0.2 })
      // );
      // pond.position.set(0, 1.25, 2);
      // root.add(pond);
      //
      // const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc9b99a, roughness: 0.9 });
      // const terraceA = new THREE.Mesh(new THREE.BoxGeometry(20, 1.6, 12), stoneMat);
      // terraceA.position.set(3, 1.8, -11);
      // root.add(terraceA);

      const LoaderCtor = context.GLTFLoader || window.GLTFLoader;
      if (LoaderCtor) {
        const loader = new LoaderCtor();
        loader.load(
          "./assets/fantasy_island/scene.gltf",
          (gltf) => {
            const model = gltf.scene;
            model.scale.setScalar(1);

            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            model.position.set(-center.x, -box.min.y, -center.z);

            model.traverse((obj) => {
              if (obj.isMesh) {
                obj.castShadow = false;
                obj.receiveShadow = false;
              }
            });

            root.add(model);
          },
          undefined,
          (err) => {
            console.error("Island GLTF load error:", err);
            if (typeof context.onStatus === "function") {
              context.onStatus("GLTF load error (check console / path)");
            }
          }
        );
      } else {
        console.warn("GLTFLoader not available");
      }

      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc9b99a, roughness: 0.9 });
      const questPad = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 1.2, 10), stoneMat);
      questPad.position.set(LAYOUT.questGiver.x, 0.9, LAYOUT.questGiver.z);
      root.add(questPad);

      const dockMesh = new THREE.Mesh(
        new THREE.BoxGeometry(LAYOUT.boatDockZone.width, 0.5, LAYOUT.boatDockZone.length),
        new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.85 })
      );
      dockMesh.position.set(LAYOUT.boatDockZone.x, LAYOUT.boatDockZone.y, LAYOUT.boatDockZone.z);
      root.add(dockMesh);

      const treeCoords = [
        [-18, -15, 1.1], [-8, -22, 1.3], [14, -19, 1.0], [21, 2, 1.15], [-20, 2, 0.95]
      ];
      treeCoords.forEach(([x, z, s]) => {
        const tree = createBlockyTree(THREE, s);
        tree.position.set(x, 1.2, z);
        root.add(tree);
      });

      const questNpc = createBlockyCharacter({
        THREE,
        id: "quest_giver_coral",
        role: "quest_giver",
        shirtColor: 0x111827,
        pantsColor: 0x374151
      });
      questNpc.position.set(LAYOUT.questGiver.x, LAYOUT.questGiver.y, LAYOUT.questGiver.z);
      root.add(questNpc);

      const boatNpc = createBlockyCharacter({
        THREE,
        id: "boat_dealer_coral",
        role: "boat_dealer_empty",
        shirtColor: 0x7e22ce,
        pantsColor: 0x3b0764
      });
      boatNpc.position.set(LAYOUT.boatDealer.x, LAYOUT.boatDealer.y, LAYOUT.boatDealer.z);
      root.add(boatNpc);

      const enemies = LAYOUT.enemies.map((cfg) => {
        const mesh = createBlockyCharacter({
          THREE,
          id: cfg.id,
          role: "enemy",
          shirtColor: 0xdc2626,
          pantsColor: 0x450a0a
        });
        mesh.position.set(cfg.x, 1.4, cfg.z);
        root.add(mesh);

        return {
          ...cfg,
          hp: cfg.maxHp,
          alive: true,
          respawnTimer: 0,
          origin: { x: cfg.x, y: 1.4, z: cfg.z },
          mesh
        };
      });

      context.scene.add(root);

      return {
        root,
        layout: LAYOUT,
        enemies,
        createPlayerModel() {
          return createBlockyCharacter({
            THREE,
            id: "player",
            role: "player",
            shirtColor: 0xf97316,
            pantsColor: 0x0f172a
          });
        },
        dispose() {
          context.scene.remove(root);
          root.traverse((obj) => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
              if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
              else obj.material.dispose();
            }
          });
        }
      };
    }
  });
})();
