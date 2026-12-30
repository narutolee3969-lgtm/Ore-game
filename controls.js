(function () {
  "use strict";

  function injectStyles() {
    if (document.getElementById("es-controls-style")) return;
    const style = document.createElement("style");
    style.id = "es-controls-style";
    style.textContent = `
      .es-layer { position: fixed; inset: 0; pointer-events: none; z-index: 16; }

      .es-joy-base {
        position: fixed; left: 24px; bottom: 22px; width: 118px; height: 118px;
        border-radius: 50%; background: rgba(7, 24, 38, 0.48);
        border: 2px solid rgba(186, 230, 253, 0.38); pointer-events: auto; touch-action: none;
      }
      .es-joy-knob {
        position: absolute; left: 50%; top: 50%; width: 48px; height: 48px;
        margin: -24px 0 0 -24px; border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #e0f2fe, #0284c7);
        box-shadow: 0 4px 14px rgba(0,0,0,0.4); pointer-events: none;
      }

      .es-btn {
        border-radius: 50%; border: 2px solid rgba(255,255,255,0.3);
        color: #fff; font-weight: 700; display: flex; flex-direction: column;
        align-items: center; justify-content: center; pointer-events: auto;
        touch-action: none; background: rgba(15, 38, 58, 0.78);
        box-shadow: 0 6px 16px rgba(0,0,0,0.35); transition: transform 0.08s ease;
      }
      .es-btn:active, .es-btn.is-down { transform: scale(0.92); }
      .es-btn small { font-size: 9px; opacity: 0.85; font-weight: 600; }

      .es-fist {
        position: fixed; right: 24px; bottom: 22px; width: 88px; height: 88px; font-size: 14px;
        background: radial-gradient(circle at 35% 30%, #fb923c, #c2410c);
        border-color: rgba(255, 237, 213, 0.75);
      }

      .es-util-row {
        position: fixed; right: 16px; top: 14px;
        display: flex; flex-direction: row; gap: 8px; pointer-events: none;
      }
      .es-util-btn {
        width: 48px; height: 48px; font-size: 9px;
        border-color: rgba(125, 211, 252, 0.55);
      }
      .es-fly-btn {
        background: rgba(88, 28, 135, 0.85);
        border-color: rgba(216, 180, 254, 0.78);
      }
    `;
    document.head.appendChild(style);
  }

  function mount(options) {
    injectStyles();
    const mountEl = options.mountEl || document.body;
    const onAction = typeof options.onAction === "function" ? options.onAction : function () {};

    const root = document.createElement("div");
    root.className = "es-layer";

    const joyBase = document.createElement("div");
    joyBase.className = "es-joy-base";
    const joyKnob = document.createElement("div");
    joyKnob.className = "es-joy-knob";
    joyBase.appendChild(joyKnob);
    root.appendChild(joyBase);

    const state = {
      moveX: 0,
      moveZ: 0,
      actions: {
        fist: false,
        dash: false,
        jump: false,
        flash_step: false,
        toggle_fly: false
      }
    };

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

    root.appendChild(makeBtn("es-fist", "FIST", "M1", "fist"));

    const utilRow = document.createElement("div");
    utilRow.className = "es-util-row";
    utilRow.appendChild(makeBtn("es-util-btn es-fly-btn", "FLY", "DEV", "toggle_fly"));
    utilRow.appendChild(makeBtn("es-util-btn", "DASH", "SHIFT", "dash"));
    utilRow.appendChild(makeBtn("es-util-btn", "JUMP", "UP", "jump"));
    utilRow.appendChild(makeBtn("es-util-btn", "FLASH", "DN", "flash_step"));
    root.appendChild(utilRow);

    let joyPointerId = null;
    const maxRadius = 36;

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

    joyBase.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      joyPointerId = e.pointerId;
      joyBase.setPointerCapture(e.pointerId);
      updateJoystick(e.clientX, e.clientY);
    });
    joyBase.addEventListener("pointermove", (e) => {
      if (e.pointerId === joyPointerId) updateJoystick(e.clientX, e.clientY);
    });
    joyBase.addEventListener("pointerup", resetJoystick);
    joyBase.addEventListener("pointercancel", resetJoystick);

    const keys = new Set();
    window.addEventListener("keydown", (e) => {
      keys.add(e.code);
      if (e.code === "ShiftLeft") onAction("dash");
      if (e.code === "KeyF") onAction("flash_step");
      if (e.code === "KeyG") onAction("toggle_fly");
    });
    window.addEventListener("keyup", (e) => keys.delete(e.code));

    mountEl.appendChild(root);

    return {
      getState() {
        let kx = 0, kz = 0;
        if (keys.has("KeyA") || keys.has("ArrowLeft")) kx -= 1;
        if (keys.has("KeyD") || keys.has("ArrowRight")) kx += 1;
        if (keys.has("KeyW") || keys.has("ArrowUp")) kz -= 1;
        if (keys.has("KeyS") || keys.has("ArrowDown")) kz += 1;

        return {
          moveX: Math.abs(state.moveX) > 0.05 ? state.moveX : kx,
          moveZ: Math.abs(state.moveZ) > 0.05 ? state.moveZ : kz,
          jump: state.actions.jump || keys.has("Space"),
          actions: Object.assign({}, state.actions)
        };
      }
    };
  }

  window.GameControls = { mount: mount };
})();
