(function () {
  "use strict";
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function createAnimator(unit, options) {
    const opts = options || {};
    const parts = (unit && unit.userData && unit.userData.parts) || {};
    const anim = { time: 0, actionTimer: 0, actionDuration: 0, state: "idle", hitFlashTimer: 0, knockbackVel: { x: 0, z: 0 }, baseMaterials: [] };

    if (unit && unit.traverse) {
      unit.traverse((obj) => {
        if (obj.isMesh && obj.material && obj.material.emissive) {
          anim.baseMaterials.push({ mat: obj.material, emissive: obj.material.emissive.clone(), emissiveIntensity: obj.material.emissiveIntensity || 0 });
        }
      });
    }

    function triggerAction(stateName, duration, extra) {
      anim.state = stateName;
      anim.actionTimer = duration || 0.3;
      anim.actionDuration = duration || 0.3;
      if (extra && extra.knockback) { anim.knockbackVel.x = extra.knockback.x || 0; anim.knockbackVel.z = extra.knockback.z || 0; }
    }

    function triggerHitFlash(duration) { anim.hitFlashTimer = Math.max(anim.hitFlashTimer, duration || 0.12); }

    function update(dt, ctx) {
      const c = ctx || {};
      anim.time += dt;

      if (anim.hitFlashTimer > 0) {
        anim.hitFlashTimer = Math.max(0, anim.hitFlashTimer - dt);
        const flash = anim.hitFlashTimer > 0;
        anim.baseMaterials.forEach((e) => {
          e.mat.emissive.setHex(flash ? 0xff3b30 : e.emissive.getHex());
          e.mat.emissiveIntensity = flash ? 0.75 : e.emissiveIntensity;
        });
      }

      if (unit && (Math.abs(anim.knockbackVel.x) > 0.01 || Math.abs(anim.knockbackVel.z) > 0.01)) {
        unit.position.x += anim.knockbackVel.x * dt;
        unit.position.z += anim.knockbackVel.z * dt;
        const d = Math.exp(-10 * dt);
        anim.knockbackVel.x *= d; anim.knockbackVel.z *= d;
      }

      if (c.isDead) {
        if (unit) unit.rotation.z += (-Math.PI / 2 - unit.rotation.z) * Math.min(1, dt * 8);
        return;
      }

      const { head, torso, leftArm, rightArm, leftLeg, rightLeg } = parts;
      if (anim.actionTimer > 0) {
        anim.actionTimer = Math.max(0, anim.actionTimer - dt);
        const p = 1 - anim.actionTimer / Math.max(0.001, anim.actionDuration);
        const curve = Math.sin(p * Math.PI);
        if (anim.state === "fist" && rightArm) rightArm.rotation.x = -1.65 * curve;
        if (anim.state === "windup" && rightArm) rightArm.rotation.x = -2.2 * p;
        if (anim.state === "enemy_attack" && rightArm) rightArm.rotation.x = -1.7 * curve;
        return;
      }

      const speedRatio = clamp(c.speedRatio || 0, 0, 1.5);
      if (speedRatio > 0.08) {
        const phase = anim.time * (opts.runFreq || 11);
        const sw = Math.sin(phase) * (opts.swingAmp || 0.85);
        if (leftLeg) leftLeg.rotation.x = sw;
        if (rightLeg) rightLeg.rotation.x = -sw;
        if (leftArm) leftArm.rotation.x = -sw * 0.9;
        if (rightArm) rightArm.rotation.x = sw * 0.9;
        if (torso) torso.position.y = 1.25 + Math.abs(Math.cos(phase)) * 0.08;
      } else {
        if (leftLeg) leftLeg.rotation.x *= 0.85;
        if (rightLeg) rightLeg.rotation.x *= 0.85;
        if (leftArm) leftArm.rotation.x *= 0.85;
        if (rightArm) rightArm.rotation.x *= 0.85;
        if (torso) torso.position.y = 1.25 + Math.sin(anim.time * 2.4) * 0.03;
        if (head) head.rotation.y = 0;
      }
    }

    return { update, triggerAction, triggerHitFlash };
  }

  window.GameAnim = { createAnimator };
})();
