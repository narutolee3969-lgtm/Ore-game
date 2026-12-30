(function () {
  "use strict";

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function createAnimator(unit, options) {
    const opts = options || {};
    const parts = (unit && unit.userData && unit.userData.parts) || {};
    const baseScale = unit ? unit.scale.clone() : null;

    const anim = {
      state: "idle",
      time: 0,
      actionTimer: 0,
      actionDuration: 0,
      comboStep: 0,
      hitFlashTimer: 0,
      knockbackVel: { x: 0, z: 0 },
      baseMaterials: []
    };

    if (unit && unit.traverse) {
      unit.traverse((obj) => {
        if (obj.isMesh && obj.material && obj.material.emissive) {
          anim.baseMaterials.push({
            mat: obj.material,
            emissive: obj.material.emissive.clone(),
            emissiveIntensity: obj.material.emissiveIntensity || 0
          });
        }
      });
    }

    function resetPose(dt) {
      const lerp = 1 - Math.exp(-14 * dt);
      const { head, torso, leftArm, rightArm, leftLeg, rightLeg } = parts;

      if (head) {
        head.rotation.x += (0 - head.rotation.x) * lerp;
        head.rotation.y += (0 - head.rotation.y) * lerp;
      }
      if (torso) {
        torso.rotation.x += (0 - torso.rotation.x) * lerp;
        torso.rotation.y += (0 - torso.rotation.y) * lerp;
        torso.position.y += (1.25 - torso.position.y) * lerp;
      }
      if (leftArm) {
        leftArm.rotation.x += (0 - leftArm.rotation.x) * lerp;
        leftArm.rotation.z += (0 - leftArm.rotation.z) * lerp;
      }
      if (rightArm) {
        rightArm.rotation.x += (0 - rightArm.rotation.x) * lerp;
        rightArm.rotation.z += (0 - rightArm.rotation.z) * lerp;
      }
      if (leftLeg) leftLeg.rotation.x += (0 - leftLeg.rotation.x) * lerp;
      if (rightLeg) rightLeg.rotation.x += (0 - rightLeg.rotation.x) * lerp;
      if (unit && baseScale && anim.state !== "dead") {
        unit.rotation.z += (0 - unit.rotation.z) * lerp;
        unit.scale.lerp(baseScale, lerp);
      }
    }

    function triggerAction(stateName, duration, extra) {
      anim.state = stateName;
      anim.actionTimer = duration || 0.35;
      anim.actionDuration = duration || 0.35;
      if (stateName === "fist") anim.comboStep = (anim.comboStep + 1) % 3;
      if (extra && extra.knockback) {
        anim.knockbackVel.x = extra.knockback.x || 0;
        anim.knockbackVel.z = extra.knockback.z || 0;
      }
    }

    function triggerHitFlash(duration) {
      anim.hitFlashTimer = Math.max(anim.hitFlashTimer, duration || 0.12);
    }

    function updateHitFlash(dt) {
      if (anim.hitFlashTimer > 0) {
        anim.hitFlashTimer = Math.max(0, anim.hitFlashTimer - dt);
        const flash = anim.hitFlashTimer > 0;
        anim.baseMaterials.forEach((entry) => {
          if (flash) {
            entry.mat.emissive.setHex(0xff3b30);
            entry.mat.emissiveIntensity = 0.75;
          } else {
            entry.mat.emissive.copy(entry.emissive);
            entry.mat.emissiveIntensity = entry.emissiveIntensity;
          }
        });
      }
    }

    function applyActionPose(state, p, parts, unit, comboStep) {
      const { head, torso, leftArm, rightArm, leftLeg, rightLeg } = parts;
      const punchCurve = Math.sin(p * Math.PI);

      if (state === "fist") {
        const useLeft = comboStep === 1;
        const punchArm = useLeft ? leftArm : rightArm;
        const guardArm = useLeft ? rightArm : leftArm;
        if (punchArm) punchArm.rotation.x = -1.65 * punchCurve;
        if (guardArm) guardArm.rotation.x = -0.55;
        if (torso) torso.rotation.y = (useLeft ? 0.35 : -0.35) * punchCurve;
        if (comboStep === 2 && torso) torso.rotation.y = p * Math.PI * 2;
      } else if (state === "skill") {
        if (leftArm) { leftArm.rotation.x = -1.45; leftArm.rotation.z = 0.25 * punchCurve; }
        if (rightArm) { rightArm.rotation.x = -1.45; rightArm.rotation.z = -0.25 * punchCurve; }
        if (torso) torso.rotation.x = -0.18 * punchCurve;
      } else if (state === "dash" || state === "flash_step") {
        if (torso) torso.rotation.x = 0.42;
        if (leftArm) leftArm.rotation.x = 0.9;
        if (rightArm) rightArm.rotation.x = 0.9;
        if (leftLeg) leftLeg.rotation.x = -0.7;
        if (rightLeg) rightLeg.rotation.x = 0.7;
      } else if (state === "windup") {
        if (rightArm) rightArm.rotation.x = -2.4 * p;
        if (torso) torso.rotation.x = -0.25 * p;
        if (head) head.rotation.x = -0.2 * p;
      } else if (state === "enemy_attack") {
        if (rightArm) rightArm.rotation.x = -1.8 * punchCurve;
        if (leftArm) leftArm.rotation.x = -0.9 * punchCurve;
        if (torso) torso.rotation.x = 0.32 * punchCurve;
      } else if (state === "hit") {
        if (torso) torso.rotation.x = -0.35 * punchCurve;
        if (head) head.rotation.x = -0.45 * punchCurve;
      }
    }

    function update(dt, context) {
      const ctx = context || {};
      const speedRatio = clamp(ctx.speedRatio || 0, 0, 1.8);
      const isGrounded = ctx.isGrounded !== false;
      const isDead = Boolean(ctx.isDead);

      anim.time += dt;
      updateHitFlash(dt);

      if (unit && (Math.abs(anim.knockbackVel.x) > 0.01 || Math.abs(anim.knockbackVel.z) > 0.01)) {
        unit.position.x += anim.knockbackVel.x * dt;
        unit.position.z += anim.knockbackVel.z * dt;
        const decay = Math.exp(-10 * dt);
        anim.knockbackVel.x *= decay;
        anim.knockbackVel.z *= decay;
      }

      if (isDead) {
        anim.state = "dead";
        if (unit) unit.rotation.z += (-Math.PI / 2 - unit.rotation.z) * Math.min(1, dt * 8);
        return;
      }

      if (anim.actionTimer > 0) {
        anim.actionTimer = Math.max(0, anim.actionTimer - dt);
        const progress = 1 - anim.actionTimer / Math.max(0.001, anim.actionDuration);
        applyActionPose(anim.state, progress, parts, unit, anim.comboStep);
        if (anim.actionTimer === 0) anim.state = "idle";
        return;
      }

      resetPose(dt);

      const { head, torso, leftArm, rightArm, leftLeg, rightLeg } = parts;
      if (!isGrounded) {
        if (leftArm) leftArm.rotation.x = -2.2;
        if (rightArm) rightArm.rotation.x = -2.2;
        if (leftLeg) leftLeg.rotation.x = 0.55;
        if (rightLeg) rightLeg.rotation.x = -0.35;
        return;
      }

      if (speedRatio > 0.08) {
        const freq = opts.runFreq || 11;
        const amp = (opts.swingAmp || 0.85) * clamp(speedRatio, 0.4, 1.35);
        const phase = anim.time * freq;
        const swing = Math.sin(phase) * amp;
        if (leftLeg) leftLeg.rotation.x = swing;
        if (rightLeg) rightLeg.rotation.x = -swing;
        if (leftArm) leftArm.rotation.x = -swing * 0.9;
        if (rightArm) rightArm.rotation.x = swing * 0.9;
        if (torso) {
          torso.rotation.x = 0.14 * clamp(speedRatio, 0.4, 1.2);
          torso.position.y = 1.25 + Math.abs(Math.cos(phase)) * 0.08;
        }
        if (head) head.rotation.y = Math.sin(phase * 0.5) * 0.08;
      } else {
        const breath = Math.sin(anim.time * 2.4);
        if (torso) torso.position.y = 1.25 + breath * 0.03;
        if (rightArm) rightArm.rotation.z = -0.06 - breath * 0.04;
        if (leftArm) leftArm.rotation.z = 0.06 + breath * 0.04;
      }
    }

    return { anim, update, triggerAction, triggerHitFlash };
  }

  window.GameAnim = { createAnimator };
})();
