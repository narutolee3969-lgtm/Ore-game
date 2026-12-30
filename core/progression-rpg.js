(function () {
  "use strict";

  const MAX_LEVEL = 3000;

  function xpForLevel(level) {
    const lv = Math.max(1, Math.min(MAX_LEVEL, level));
    return Math.floor(120 * Math.pow(lv, 1.38) + lv * 85);
  }

  function computeEnemyXp(playerLevel, enemyLevel, baseXp, hasActiveQuest) {
    if (playerLevel >= MAX_LEVEL) return 0;

    const diff = enemyLevel - playerLevel;
    let scale = 1.0;

    if (diff < -15) scale = 0.05;
    else if (diff < -5) scale = 0.25;
    else if (diff < 0) scale = 0.65;
    else scale = Math.min(1.6, 1 + diff * 0.04);

    const questMult = hasActiveQuest ? 2.2 : 1.0;
    return Math.max(1, Math.floor(baseXp * scale * questMult));
  }

  function createProgressionState(initial) {
    const state = {
      level: initial && initial.level ? initial.level : 1,
      xp: initial && initial.xp ? initial.xp : 0,
      beli: initial && initial.beli ? initial.beli : 0,
      activeQuest: null
    };

    function grantXp(amount) {
      let levelsGained = 0;
      state.xp += Math.max(0, amount);

      while (state.level < MAX_LEVEL) {
        const needed = xpForLevel(state.level);
        if (state.xp < needed) break;
        state.xp -= needed;
        state.level += 1;
        levelsGained += 1;
      }

      if (state.level >= MAX_LEVEL) {
        state.level = MAX_LEVEL;
        state.xp = 0;
      }

      return { levelsGained, level: state.level, xp: state.xp };
    }

    function startCoralQuest() {
      state.activeQuest = {
        id: "coral_raiders_1",
        targetRole: "enemy",
        requiredKills: 6,
        kills: 0,
        bonusXp: xpForLevel(state.level) * 0.45,
        bonusBeli: 350 + state.level * 15
      };
      return state.activeQuest;
    }

    function onEnemyDefeated(enemy) {
      const hasQuest = Boolean(state.activeQuest && state.activeQuest.kills < state.activeQuest.requiredKills);
      const baseXp = 45 + enemy.level * 22;
      const gained = computeEnemyXp(state.level, enemy.level, baseXp, hasQuest);
      const lvResult = grantXp(gained);

      state.beli += 25 + enemy.level * 8;

      let questCompleted = false;
      if (hasQuest) {
        state.activeQuest.kills += 1;
        if (state.activeQuest.kills >= state.activeQuest.requiredKills) {
          questCompleted = true;
          const qReward = grantXp(Math.floor(state.activeQuest.bonusXp));
          lvResult.levelsGained += qReward.levelsGained;
          state.beli += state.activeQuest.bonusBeli;
          state.activeQuest = null;
        }
      }

      return { gained, questCompleted, ...lvResult, beli: state.beli };
    }

    return { state, xpForLevel, grantXp, startCoralQuest, onEnemyDefeated };
  }

  window.GameProgression = { MAX_LEVEL, xpForLevel, computeEnemyXp, createProgressionState };
})();
