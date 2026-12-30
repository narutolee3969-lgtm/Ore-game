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
      enemy.aiState = "idle";
      enemy.attackCooldown = 0;
      enemy.windupTimer = 0;
      enemy.patrolAngle = Math.random() * Math.PI * 2;
    });

    function damageEnemy(enemy, amount, hitDir, onDefeat) {
      if (!enemy || !enemy.alive) return;
      enemy.hp = Math.max(0, enemy.hp - amount);

      if (enemy.animator) {
        enemy.animator.triggerHitFlash(0.14);
        enemy.animator.triggerAction("hit", 0.22, {
          knockback: { x: (hitDir ? hitDir.x : 0) * 6.5, z: (hitDir ? hitDir.z : 0) * 6.5 }
        });
      }

      if (enemy.hp <= 0) {
        enemy.alive = false;
        enemy.respawnTimer = enemy.respawnDelay || 12;
        enemy.aiState = "dead";
        if (typeof onDefeat === "function") onDefeat(enemy);
      }
    }

    function update(dt, playerPos, onPlayerHit) {
      const aggroRange = opts.aggroRange || 11.5;
      const attackRange = opts.attackRange || 2.6;
      const leashRange = opts.leashRange || 24;

      enemies.forEach((enemy) => {
        if (!enemy.mesh) return;

        if (!enemy.alive) {
          enemy.respawnTimer -= dt;
          if (enemy.animator) enemy.animator.update(dt, { isDead: true });
          if (enemy.respawnTimer <= 0) {
            enemy.alive = true;
            enemy.hp = enemy.maxHp;
            enemy.aiState = "idle";
            enemy.mesh.position.set(enemy.origin.x, enemy.origin.y, enemy.origin.z);
            enemy.mesh.rotation.z = 0;
          }
          return;
        }

        enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);

        const dx = playerPos.x - enemy.mesh.position.x;
        const dz = playerPos.z - enemy.mesh.position.z;
        const distToPlayer = Math.hypot(dx, dz);

        const homeDx = enemy.origin.x - enemy.mesh.position.x;
        const homeDz = enemy.origin.z - enemy.mesh.position.z;
        const distFromHome = Math.hypot(homeDx, homeDz);

        let speedRatio = 0;

        if (enemy.windupTimer > 0) {
          enemy.windupTimer = Math.max(0, enemy.windupTimer - dt);
          enemy.mesh.rotation.y = Math.atan2(dx, dz);
          if (enemy.windupTimer === 0 && distToPlayer <= attackRange + 1.1) {
            if (enemy.animator) enemy.animator.triggerAction("enemy_attack", 0.35);
            enemy.attackCooldown = enemy.attackInterval || 1.6;
            const dmg = 10 + enemy.level * 3;
            onEnemyAttack(enemy, dmg);
            if (typeof onPlayerHit === "function") onPlayerHit(enemy, dmg);
          }
        } else if (distFromHome > leashRange) {
          const angle = Math.atan2(homeDx, homeDz);
          enemy.mesh.rotation.y = angle;
          enemy.mesh.position.x += Math.sin(angle) * 5.5 * dt;
          enemy.mesh.position.z += Math.cos(angle) * 5.5 * dt;
          speedRatio = 0.85;
        } else if (distToPlayer <= attackRange) {
          enemy.mesh.rotation.y = Math.atan2(dx, dz);
          if (enemy.attackCooldown <= 0) {
            enemy.windupTimer = 0.45;
            if (enemy.animator) enemy.animator.triggerAction("windup", 0.45);
          }
        } else if (distToPlayer <= aggroRange) {
          const angle = Math.atan2(dx, dz);
          enemy.mesh.rotation.y = angle;
          enemy.mesh.position.x += Math.sin(angle) * 6.2 * dt;
          enemy.mesh.position.z += Math.cos(angle) * 6.2 * dt;
          speedRatio = 1.05;
        } else {
          enemy.patrolAngle += dt * 0.45;
          const targetX = enemy.origin.x + Math.cos(enemy.patrolAngle) * 2.2;
          const targetZ = enemy.origin.z + Math.sin(enemy.patrolAngle) * 2.2;
          const pdx = targetX - enemy.mesh.position.x;
          const pdz = targetZ - enemy.mesh.position.z;
          const pdist = Math.hypot(pdx, pdz);
          if (pdist > 0.15) {
            const angle = Math.atan2(pdx, pdz);
            enemy.mesh.rotation.y = angle;
            enemy.mesh.position.x += (pdx / pdist) * 2.1 * dt;
            enemy.mesh.position.z += (pdz / pdist) * 2.1 * dt;
            speedRatio = 0.45;
          }
        }

        if (enemy.animator) {
          enemy.animator.update(dt, { speedRatio, isGrounded: true, isDead: false });
        }
      });
    }

    return { update, damageEnemy };
  }

  window.GameEnemyAI = { createEnemyAI };
})();
