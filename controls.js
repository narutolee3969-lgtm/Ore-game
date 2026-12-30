(function () {
  "use strict";

  const ORB_THEMES = {
    solar: { name: "Solar Orb", color: "#facc15", glow: "rgba(250, 204, 21, 0.45)" },
    toxic: { name: "Toxic Crystal", color: "#4ade80", glow: "rgba(74, 222, 128, 0.45)" },
    frost: { name: "Frost Shard", color: "#38bdf8", glow: "rgba(56, 189, 248, 0.45)" }
  };

  function injectStyles() {
    if (document.getElementById("es-controls-style")) return;
    const style = document.createElement("style");
    style.id = "es-controls-style";
    style.textContent = `
      .es-layer { position: fixed; inset: 0; pointer-events: none; z-index: 16; }
      .es-touch-zone { position: fixed; inset: 0; pointer-events: auto; touch-action: none; }

      .es-joy-base {
        position: fixed; left: 28px; bottom: 26px; width: 124px; height: 124px;
        border-radius: 50%; background: rgba(7, 24, 38, 0.45);
        border: 2px solid rgba(186, 230, 253, 0.35); pointer-events: auto; touch-action: none;
      }
      .es-joy-knob {
        position: absolute; left: 50%; top: 50%; width: 52px; height: 52px;
        margin: -26px 0 0 -26px; border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #e0f2fe, #0284c7);
        box-shadow: 0 4px 14px rgba(0,0,0,0.4); pointer-events: none;
      }

      .es-combat-cluster {
        position: fixed; right: 24px; bottom: 22px; width: 230px; height: 210px;
        pointer-events: none;
      }
      .es-btn {
        position: absolute; border-radius: 50%; border: 2px solid rgba(255,255,255,0.28);
        color: #fff; font-weight: 700; display: flex; flex-direction: column;
        align-items: center; justify-content: center; pointer-events: auto;
        touch-action: none; background: rgba(10, 25, 40, 0.65);
        box-shadow: 0 6px 18px rgba(0,0,0,0.35); transition: transform 0.08s ease;
      }
      .es-btn:active, .es-btn.is-down { transform: scale(0.92); }
      .es-btn small { font-size: 10px; opacity: 0.85; font-weight: 600; }

      .es-fist {
        right: 8px; bottom: 8px; width: 88px; height: 88px; font-size: 14px;
        background: radial-gradient(circle at 35% 30%, #fb923c, #c2410c);
        border-color: rgba(255, 237, 213, 0.7);
      }

      .es-orb-skill {
        width: 58px; height: 58px; font-size: 13px;
        box-shadow: 0 0 0 3px var(--orb-glow, rgba(250,204,21,0.4)), 0 6px 14px rgba(0,0,0,0.4);
        border-color: var(--orb-color, #facc15);
      }
      .es-skill-z { right: 108px; bottom: 10px; }
      .es-skill-x { right: 98px; bottom: 82px; }
      .es-skill-c { right: 20px; bottom: 112px; }

      .es-util-row {
        position: fixed; right: 28px; top: 54%; transform: translateY(-50%);
        display: flex; flex-direction: column; gap: 12px; pointer-events: none;
      }
      .es-util-btn {
        position: relative; width: 54px; height: 54px; font-size: 10px;
        background: rgba(15, 38, 58, 0.72); border-color: rgba(125, 211, 252, 0.5);
      }

      .es-orb-switch {
        position: fixed; right: 16px; top: 14px; display: flex; gap: 6px;
        pointer-events: auto; z-index: 22;
      }
      .es-orb-chip {
        padding: 6px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.25);
        background: rgba(6, 24, 38, 0.72); color: #e2e8f0; font-size: 11px; font-weight: 700;
      }
      .es-orb-chip.active { border-color: var(--orb-color); box-shadow: 0 0 10px var(--orb-glow); }
    `;
    document.head.appendChild(style);
  }

  function mount(options) {
    injectStyles();
    const mountEl = options.mountEl || document.body;
    const onAction = typeof options.onAction === "function" ? options.onAction : function () {};

    const root = document.createElement("div");
    root.className = "es-layer";

    const camZone = document.createElement("div");
    camZone.className = "es-touch-zone";
    root.appendChild(camZone);

    const joyBase = document.createElement("div");
    joyBase.className = "es-joy-base";
    const joyKnob = document.createElement("div");
    joyKnob.className = "es-joy-knob";
    joyBase.appendChild(joyKnob);
    root.appendChild(joyBase);

    const switcher = document.createElement("div");
    switcher.className = "es-orb-switch";
    let activeOrb = "solar";

    function applyOrbTheme(orbKey) {
      activeOrb = ORB_THEMES[orbKey] ? orbKey : "solar";
      const t = ORB_THEMES[activeOrb];
      root.style.setProperty("--orb-color", t.color);
      root.style.setProperty("--orb-glow", t.glow);
      switcher.querySelectorAll(".es-orb-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.orb === activeOrb);
      });
      onAction("orb_select:" + activeOrb);
    }

    Object.keys(ORB_THEMES).forEach((key) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "es-orb-chip";
      chip.dataset.orb = key;
      chip.textContent = ORB_THEMES[key].name.split(" ")[0];
      chip.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        applyOrbTheme(key);
      });
      switcher.appendChild(chip);
    });
    root.appendChild(switcher);

    const state = {
      moveX: 0,
      moveZ: 0,
      yaw: 0,
      pitch: 0.25,
      orb: activeOrb,
      actions: {
        fist: false,
        skill_z: false,
        skill_x: false,
        skill_c: false,
        dash: false,
        jump: false,
        flash_step: false
      }
    };

    const combat = document.createElement("div");
    combat.className = "es-combat-cluster";

    function makeBtn(cls, label, sub, actionName) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "es-btn " + cls;
      btn.innerHTML = `<span>${label}</span><small>${sub}</small>`;
      btn.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        btn.classList.add("is-down");
        state.actions[actionName] = true;
        onAction(actionName);
      });
      const release = (e) => {
        e && e.stopPropagation();
        btn.classList.remove("is-down");
        state.actions[actionName] = false;
      };
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointercancel", release);
      btn.addEventListener("pointerleave", release);
      return btn;
    }

    combat.appendChild(makeBtn("es-fist", "FIST", "M1", "fist"));
    combat.appendChild(makeBtn("es-orb-skill es-skill-z", "Z", "ORB", "skill_z"));
    combat.appendChild(makeBtn("es-orb-skill es-skill-x", "X", "ORB", "skill_x"));
    combat.appendChild(makeBtn("es-orb-skill es-skill-c", "C", "ORB", "skill_c"));
    root.appendChild(combat);

    const utilRow = document.createElement("div");
    utilRow.className = "es-util-row";
    utilRow.appendChild(makeBtn("es-util-btn", "DASH", "SHIFT", "dash"));
    utilRow.appendChild(makeBtn("es-util-btn", "JUMP", "SPACE", "jump"));
    utilRow.appendChild(makeBtn("es-util-btn", "FLASH", "STEP", "flash_step"));
    root.appendChild(utilRow);

    let joyPointerId = null;
    const maxRadius = 38;

    joyBase.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      joyPointerId = e.pointerId;
      joyBase.setPointerCapture(e.pointerId);
      updateJoystick(e.clientX, e.clientY);
    });

    function updateJoystick(clientX, clientY) {
      const rect = joyBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      state.moveX = dx / maxRadius;
      state.moveZ = dy / maxRadius;
    }

    function resetJoystick(e) {
      if (e && e.pointerId !== joyPointerId) return;
      joyPointerId = null;
      joyKnob.style.transform = "translate(0px, 0px)";
      state.moveX = 0;
      state.moveZ = 0;
    }

    joyBase.addEventListener("pointermove", (e) => {
      if (e.pointerId === joyPointerId) updateJoystick(e.clientX, e.clientY);
    });
    joyBase.addEventListener("pointerup", resetJoystick);
    joyBase.addEventListener("pointercancel", resetJoystick);

    let camPointerId = null;
    let lastCamX = 0;
    let lastCamY = 0;

    camZone.addEventListener("pointerdown", (e) => {
      if (camPointerId !== null) return;
      camPointerId = e.pointerId;
      lastCamX = e.clientX;
      lastCamY = e.clientY;
    });
    camZone.addEventListener("pointermove", (e) => {
      if (e.pointerId !== camPointerId) return;
      const dx = e.clientX - lastCamX;
      const dy = e.clientY - lastCamY;
      lastCamX = e.clientX;
      lastCamY = e.clientY;
      state.yaw -= dx * 0.006;
      state.pitch = Math.max(-0.25, Math.min(0.85, state.pitch + dy * 0.004));
    });
    const releaseCam = (e) => {
      if (e.pointerId === camPointerId) camPointerId = null;
    };
    camZone.addEventListener("pointerup", releaseCam);
    camZone.addEventListener("pointercancel", releaseCam);

    const keys = new Set();
    window.addEventListener("keydown", (e) => {
      keys.add(e.code);
      if (e.code === "KeyZ") onAction("skill_z");
      if (e.code === "KeyX") onAction("skill_x");
      if (e.code === "KeyC") onAction("skill_c");
      if (e.code === "ShiftLeft") onAction("dash");
      if (e.code === "KeyF") onAction("flash_step");
    });
    window.addEventListener("keyup", (e) => keys.delete(e.code));

    applyOrbTheme("solar");
    mountEl.appendChild(root);

    return {
      setOrb(orbKey) {
        applyOrbTheme(orbKey);
      },
      getState() {
        let kx = 0;
        let kz = 0;
        if (keys.has("KeyA") || keys.has("ArrowLeft")) kx -= 1;
        if (keys.has("KeyD") || keys.has("ArrowRight")) kx += 1;
        if (keys.has("KeyW") || keys.has("ArrowUp")) kz -= 1;
        if (keys.has("KeyS") || keys.has("ArrowDown")) kz += 1;

        const moveX = Math.abs(state.moveX) > 0.05 ? state.moveX : kx;
        const moveZ = Math.abs(state.moveZ) > 0.05 ? state.moveZ : kz;

        return {
          moveX,
          moveZ,
          yaw: state.yaw,
          pitch: state.pitch,
          jump: state.actions.jump || keys.has("Space"),
          orb: activeOrb,
          actions: Object.assign({}, state.actions)
        };
      }
    };
  }

  window.GameControls = { mount: mount };
})();
