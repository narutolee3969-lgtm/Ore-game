(function () {
  "use strict";
  window.IslandRegistry = window.IslandRegistry || { items: {}, register(id, def) { this.items[id] = def; } };

  const GROUND = {"x":98,"z":98,"color":"#4d9b38"};
  const BLOCKS = [
    {"id":"part_1","shape":"cylinder","color":"#1e293b","pos":[24.88,4.2,-24.58],"scale":[3.5,3.5,3.5],"rot":[0,0,0]},
    {"id":"part_2","shape":"cylinder","color":"#1e293b","pos":[13.85,11.49,-18.54],"scale":[9.2,9.2,9.2],"rot":[0,0,0]},
    {"id":"part_3","shape":"box","color":"#e2c799","pos":[20.4,1.1,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_4","shape":"box","color":"#e2c799","pos":[19.83,1.1,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_5","shape":"box","color":"#e2c799","pos":[20.14,1.1,0.58],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_6","shape":"box","color":"#e2c799","pos":[20.04,1.1,2.78],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_7","shape":"box","color":"#e2c799","pos":[19.79,1.1,4.98],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_8","shape":"box","color":"#e2c799","pos":[20.37,1.1,7.18],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_9","shape":"box","color":"#e2c799","pos":[20.02,1.1,9.38],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_91","shape":"slab","color":"#c9b99a","pos":[38.5,8,-2.38],"scale":[4.8,4.8,4.8],"rot":[1.571,1.571,0]},
    {"id":"part_227","shape":"slab","color":"#c9b99a","pos":[-18.72,-0.22,-2.92],"scale":[1,1,1],"rot":[0,0,0]},
    {"id":"part_228","shape":"slab","color":"#c9b99a","pos":[-9.36,0.22,-2.92],"scale":[1,1,1],"rot":[0,0,0]}
  ];

  const NPCS = [
    {
      id: "npc_253",
      name: "Dock Guide",
      ringRadius: 4.5,
      skinColors: { hair: "#3b2314", skin: "#f1c27d", shirt: "#7e22ce", pants: "#1e293b" },
      pos: [45.07, -0.01, 44.22],
      rotY: 0
    }
  ];

  const ENEMIES_CFG = [
    { id: "enemy_237", name: "dock_raider_238", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: -29.97, y: -0.01, z: 47.15 },
    { id: "enemy_238", name: "dock_raider_239", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: 15, y: 22.08, z: -18.87 },
    { id: "enemy_245", name: "dock_raider_246", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: 35.1, y: -0.01, z: 4.17 },
    { id: "enemy_246", name: "dock_raider_247", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: 22.9, y: -0.01, z: 5.43 },
    { id: "enemy_247", name: "dock_raider_248", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: -13.49, y: -0.01, z: -26.24 },
    { id: "enemy_248", name: "dock_raider_249", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: 14.33, y: -0.01, z: 3.04 },
    { id: "enemy_249", name: "dock_raider_250", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: -24.84, y: -0.01, z: -1.75 },
    { id: "enemy_251", name: "dock_raider_252", level: 1, maxHp: 120, skinColors: { hair: "#1f2937", skin: "#f1c27d", shirt: "#dc2626", pants: "#450a0a" }, x: -7.18, y: -0.01, z: -10.32 }
  ];

  function makeGeo(THREE, shape) {
    if (shape === "cylinder") return new THREE.CylinderGeometry(1.4, 1.4, 2.4, 16);
    if (shape === "cone") return new THREE.ConeGeometry(1.6, 3.0, 12);
    if (shape === "slab") return new THREE.BoxGeometry(3.6, 0.45, 2.4);
    if (shape === "sphere") return new THREE.SphereGeometry(1.35, 16, 12);
    return new THREE.BoxGeometry(2.2, 2.2, 2.2);
  }

  function makeChar(THREE, c, id, role) {
    const g = new THREE.Group();
    const s = new THREE.MeshStandardMaterial({ color: c.skin, roughness: 0.8 });
    const sh = new THREE.MeshStandardMaterial({ color: c.shirt, roughness: 0.7 });
    const p = new THREE.MeshStandardMaterial({ color: c.pants, roughness: 0.8 });
    const h = new THREE.MeshStandardMaterial({ color: c.hair, roughness: 0.9 });
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), s); head.position.y = 2.15;
    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.25, 0.8), h); hair.position.y = 2.55;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.05, 0.45), sh); torso.position.y = 1.25;
    const la = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.38), s); la.position.set(-0.6, 1.28, 0);
    const ra = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.38), sh); ra.position.set(0.6, 1.28, 0);
    const ll = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.75, 0.4), p); ll.position.set(-0.2, 0.38, 0);
    const rl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.75, 0.4), p); rl.position.set(0.2, 0.38, 0);
    g.add(head, hair, torso, la, ra, ll, rl);
    g.userData = { id, role, parts: { head, torso, leftArm: la, rightArm: ra, leftLeg: ll, rightLeg: rl } };
    return g;
  }

  function createDialogueUI(onAccept, onClose) {
    let box = document.getElementById("es-npc-dialog");
    if (box) return box;

    box = document.createElement("div");
    box.id = "es-npc-dialog";
    box.style.cssText = `
      position: fixed; left: 50%; bottom: 26px; transform: translateX(-50%);
      z-index: 40; width: min(440px, 90vw); padding: 14px 16px; border-radius: 14px;
      background: rgba(8, 20, 34, 0.94); border: 1px solid rgba(255,255,255,0.28);
      color: #f8fafc; display: none; flex-direction: column; gap: 10px;
      box-shadow: 0 12px 30px rgba(0,0,0,0.45);
    `;
    box.innerHTML = `
      <div id="es-npc-title" style="font-weight:700;font-size:15px;color:#fde047;"></div>
      <div id="es-npc-text" style="font-size:13px;line-height:1.5;color:#e2e8f0;"></div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button id="es-npc-close" type="button" style="padding:7px 14px;border-radius:8px;border:0;background:#334155;color:#fff;font-weight:700;">Close</button>
        <button id="es-npc-accept" type="button" style="padding:7px 14px;border-radius:8px;border:0;background:#22c55e;color:#052e16;font-weight:700;">Accept Quest</button>
      </div>
    `;
    document.body.appendChild(box);

    box.querySelector("#es-npc-close").addEventListener("click", onClose);
    box.querySelector("#es-npc-accept").addEventListener("click", onAccept);
    return box;
  }

  window.IslandRegistry.register("custom-island", {
    id: "custom-island",
    name: "Custom Island",
    levelRange: [1, 50],
    build(context) {
      const THREE = context.THREE;
      const scene = context.scene;
      const camera = context.camera;
      const domElement = context.domElement;
      const progression = context.progression;
      const onStatus = context.onStatus || function () {};
      const root = new THREE.Group();

      const ground = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1.2, 1),
        new THREE.MeshStandardMaterial({ color: GROUND.color, roughness: 0.88 })
      );
      ground.position.y = -0.6;
      ground.scale.set(GROUND.x, 1, GROUND.z);
      root.add(ground);

      for (const b of BLOCKS) {
        const mesh = new THREE.Mesh(makeGeo(THREE, b.shape), new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.78 }));
        mesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        mesh.scale.set(b.scale[0], b.scale[1], b.scale[2]);
        mesh.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
        root.add(mesh);
      }

      const npcEntries = [];
      for (const n of NPCS) {
        const m = makeChar(THREE, n.skinColors, n.id, "npc");
        m.position.set(n.pos[0], n.pos[1], n.pos[2]);
        m.rotation.y = n.rotY || 0;
        root.add(m);

        const ringRadius = n.ringRadius || 4.5;
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(ringRadius - 0.35, ringRadius, 32),
          new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(n.pos[0], 0.08, n.pos[2]);
        root.add(ring);

        npcEntries.push({ cfg: n, mesh, ring, radius: ringRadius });
      }

      const enemies = ENEMIES_CFG.map((cfg) => {
        const mesh = makeChar(THREE, cfg.skinColors, cfg.id, "enemy");
        mesh.position.set(cfg.x, cfg.y, cfg.z);
        root.add(mesh);
        return { ...cfg, hp: cfg.maxHp, alive: true, respawnTimer: 0, origin: { x: cfg.x, y: cfg.y, z: cfg.z }, mesh };
      });

      scene.add(root);

      let activeNpc = null;
      let latestPlayerPos = { x: 45, y: 0, z: 44 };

      const dialogEl = createDialogueUI(
        () => {
          if (progression && progression.startCoralQuest) {
            const q = progression.startCoralQuest();
            onStatus(`Quest accepted: Defeat ${q.requiredKills} raiders`);
          }
          dialogEl.style.display = "none";
        },
        () => {
          dialogEl.style.display = "none";
        }
      );

      function openNpcDialog(npc) {
        dialogEl.querySelector("#es-npc-title").textContent = npc.cfg.name || "NPC";
        const activeQ = progression && progression.state && progression.state.activeQuest;
        dialogEl.querySelector("#es-npc-text").textContent = activeQ
          ? `Raider တွေကို ဆက်နှိမ်နင်းပါ (${activeQ.kills}/${activeQ.requiredKills})။`
          : "ဟေ့... Dock Raider ၆ ကောင်ကို ရှင်းပေးနိုင်မလား? XP နဲ့ Beli ဆုချမယ်။";
        dialogEl.style.display = "flex";
      }

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      if (domElement && camera) {
        domElement.addEventListener("pointerup", (e) => {
          if (!activeNpc) return;
          const rect = domElement.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObject(activeNpc.mesh, true);
          if (hits.length > 0) {
            openNpcDialog(activeNpc);
          }
        });
      }

      return {
        root,
        layout: { playerSpawn: { x: 45.07, y: 1.4, z: 49.5 }, enemies: ENEMIES_CFG },
        enemies,
        createPlayerModel() {
          return makeChar(THREE, { hair: "#3b2314", skin: "#f1c27d", shirt: "#f97316", pants: "#0f172a" }, "player", "player");
        },
        update(dt, playerPos) {
          latestPlayerPos = playerPos;
          let near = null;
          for (const entry of npcEntries) {
            const d = Math.hypot(playerPos.x - entry.cfg.pos[0], playerPos.z - entry.cfg.pos[2]);
            entry.ring.material.opacity = d <= entry.radius ? 1.0 : 0.45;
            if (d <= entry.radius) near = entry;
          }
          if (near !== activeNpc) {
            activeNpc = near;
            if (activeNpc) {
              onStatus(`Inside ${activeNpc.cfg.name}'s ring — tap NPC to talk`);
            } else {
              dialogEl.style.display = "none";
            }
          }
        },
        dispose() {
          scene.remove(root);
          if (dialogEl && dialogEl.parentNode) dialogEl.parentNode.removeChild(dialogEl);
        }
      };
    }
  });
})();
