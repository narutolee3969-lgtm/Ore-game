(function () {
  "use strict";

  function createEnemyAI(options) {
    const opts = options || {};
    const enemies = opts.enemies || [];
    const onEnemyAttack = opts.onEnemyAttack || function () {};

    enemies.forEach((enemy) => {
      if (!enemy.animator && window.GameAnim && enemy.mesh) {
        enemy.animator = window.GameAnim.createAnimator(enemy.mesh, { runFreq: 8.5, swingAmp: 0.75 });
      }
      enemy.attackCooldown = 0;
      enemy.windupTimer = 0;
      enemy.patrolAngle = Math.random() * Math.PI * 2;
    });

    function damageEnemy(enemy, amount, hitDir, onDefeat) {
      if (!enemy || !enemy.alive) return;
      enemy.hp = Math.max(0, enemy.hp - amount);
      if (enemy.animator) {
        enemy.animator.triggerHitFlash(0.14);
        enemy.animator.triggerAction("hit", 0.2, { knockback: { x: (hitDir ? hitDir.x : 0) * 6, z: (hitDir ? hitDir.z : 0) * 6 } });
      }
      if (enemy.hp <= 0) {
        enemy.alive = false;
        enemy.respawnTimer = enemy.respawnDelay || 12;
        if (typeof onDefeat === "function") onDefeat(enemy);
      }
    }

    function update(dt, playerPos) {
      const aggroRange = opts.aggroRange || 12;
      const attackRange = opts.attackRange || 2.7;
      const leashRange = opts.leashRange || 26;

      enemies.forEach((enemy) => {
        if (!enemy.mesh) return;
        if (!enemy.alive) {
          enemy.respawnTimer -= dt;
          if (enemy.animator) enemy.animator.update(dt, { isDead: true });
          if (enemy.respawnTimer <= 0) {
            enemy.alive = true;
            enemy.hp = enemy.maxHp;
            enemy.mesh.position.set(enemy.origin.x, enemy.origin.y, enemy.origin.z);
            enemy.mesh.rotation.z = 0;
          }
          return;
        }

        enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);
        const dx = playerPos.x - enemy.mesh.position.x;
        const dz = playerPos.z - enemy.mesh.position.z;
        const dist = Math.hypot(dx, dz);
        const homeDist = Math.hypot(enemy.origin.x - enemy.mesh.position.x, enemy.origin.z - enemy.mesh.position.z);
        let speedRatio = 0;

        if (enemy.windupTimer > 0) {
          enemy.windupTimer = Math.max(0, enemy.windupTimer - dt);
          if (enemy.windupTimer === 0 && dist <= attackRange + 1.1) {
            if (enemy.animator) enemy.animator.triggerAction("enemy_attack", 0.35);
            enemy.attackCooldown = 1.6;
            onEnemyAttack(enemy, 10 + enemy.level * 3);
          }
        } else if (homeDist > leashRange) {
          const ang = Math.atan2(enemy.origin.x - enemy.mesh.position.x, enemy.origin.z - enemy.mesh.position.z);
          enemy.mesh.rotation.y = ang;
          enemy.mesh.position.x += Math.sin(ang) * 5.5 * dt;
          enemy.mesh.position.z += Math.cos(ang) * 5.5 * dt;
          speedRatio = 0.85;
        } else if (dist <= attackRange) {
          enemy.mesh.rotation.y = Math.atan2(dx, dz);
          if (enemy.attackCooldown <= 0) {
            enemy.windupTimer = 0.45;
            if (enemy.animator) enemy.animator.triggerAction("windup", 0.45);
          }
        } else if (dist <= aggroRange) {
          const ang = Math.atan2(dx, dz);
          enemy.mesh.rotation.y = ang;
          enemy.mesh.position.x += Math.sin(ang) * 6.2 * dt;
          enemy.mesh.position.z += Math.cos(ang) * 6.2 * dt;
          speedRatio = 1.05;
        } else {
          enemy.patrolAngle += dt * 0.45;
          const tx = enemy.origin.x + Math.cos(enemy.patrolAngle) * 2.2;
          const tz = enemy.origin.z + Math.sin(enemy.patrolAngle) * 2.2;
          const pdx = tx - enemy.mesh.position.x;
          const pdz = tz - enemy.mesh.position.z;
          const pdist = Math.hypot(pdx, pdz);
          if (pdist > 0.15) {
            enemy.mesh.rotation.y = Math.atan2(pdx, pdz);
            enemy.mesh.position.x += (pdx / pdist) * 2.1 * dt;
            enemy.mesh.position.z += (pdz / pdist) * 2.1 * dt;
            speedRatio = 0.45;
          }
        }

        if (enemy.animator) enemy.animator.update(dt, { speedRatio, isGrounded: true, isDead: false });
      });
    }

    return { update, damageEnemy };
  }

  window.GameEnemyAI = { createEnemyAI };
})();
