import * as THREE from '../../vendor/three.module.min.js';
import { createCharacterMesh } from './characterFactory.js';

export class CombatSystem {
  constructor(scene, onToast, onBanditsCleared, onSpyDefeated) {
    this.scene = scene;
    this.onToast = onToast;
    this.onBanditsCleared = onBanditsCleared;
    this.onSpyDefeated = onSpyDefeated;

    this.enemies = [];
    this.banditsDefeatedCount = 0;
    this.banditsClearedFired = false;
    this.spyDefeatedFired = false;

    this.playerAttackTimer = 0;
    this.playerAttackCooldown = 0.42;
    this.swingVisualTimer = 0;

    // Slash arc effect attached around player when attacking
    this.slashMesh = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 2.3, 18, 1, -Math.PI * 0.45, Math.PI * 0.9),
      new THREE.MeshBasicMaterial({ color: 0xffd269, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
    );
    this.slashMesh.rotation.x = -Math.PI / 2;
    this.slashMesh.visible = false;
    scene.add(this.slashMesh);

    this.spawnInitialEnemies();
  }

  spawnInitialEnemies() {
    const banditSpawns = [
      { id: 'bandit_1', name: 'Border Bandit', x: -5.5, z: 66, hp: 50 },
      { id: 'bandit_2', name: 'Border Scout', x: 5.5, z: 62, hp: 50 },
      { id: 'bandit_3', name: 'Raider Captain', x: 0, z: 57, hp: 65 }
    ];

    banditSpawns.forEach((b, idx) => {
      const char = createCharacterMesh({
        skinColor: 0xa66b43,
        tunicColor: 0x3b2b22,
        drapeColor: idx === 2 ? 0xa62c22 : 0x7c231e,
        weapon: 'sword',
        hat: 'hood',
        mask: true,
        jewelry: idx === 2
      });
      char.root.position.set(b.x, 0, b.z);
      this.scene.add(char.root);

      const hpBar = this.createEnemyHpBar();
      hpBar.group.position.set(0, 2.55, 0);
      char.root.add(hpBar.group);

      this.enemies.push({
        id: b.id,
        name: b.name,
        kind: 'bandit',
        x: b.x,
        z: b.z,
        homeX: b.x,
        homeZ: b.z,
        hp: b.hp,
        maxHp: b.hp,
        alive: true,
        hostile: true,
        aggroRange: 18,
        attackRange: 2.3,
        attackCooldown: 1.3,
        attackTimer: 0.5,
        damage: 10,
        speed: 4.1,
        char,
        hpBar,
        walkPhase: 0,
        hitFlash: 0
      });
    });

    // Market Spy (starts disguised/non-hostile until confronted or attacked once Chanakya's quest is active)
    const spyChar = createCharacterMesh({
      skinColor: 0xb97c50,
      tunicColor: 0x262936,
      drapeColor: 0x5c2240,
      weapon: 'dagger',
      hat: 'hood',
      mask: true
    });
    spyChar.root.position.set(33, 0, 29);
    this.scene.add(spyChar.root);
    const spyHpBar = this.createEnemyHpBar();
    spyHpBar.group.position.set(0, 2.55, 0);
    spyHpBar.group.visible = false;
    spyChar.root.add(spyHpBar.group);

    this.enemies.push({
      id: 'market_spy',
      name: 'Hooded Market Spy',
      kind: 'spy',
      x: 33,
      z: 29,
      homeX: 33,
      homeZ: 29,
      hp: 80,
      maxHp: 80,
      alive: true,
      hostile: false,
      aggroRange: 16,
      attackRange: 2.2,
      attackCooldown: 1.15,
      attackTimer: 0.4,
      damage: 12,
      speed: 4.6,
      char: spyChar,
      hpBar: spyHpBar,
      walkPhase: 0,
      hitFlash: 0
    });
  }

  createEnemyHpBar() {
    const group = new THREE.Group();
    const bg = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.14),
      new THREE.MeshBasicMaterial({ color: 0x1a120c, side: THREE.DoubleSide })
    );
    const fill = new THREE.Mesh(
      new THREE.PlaneGeometry(1.16, 0.1),
      new THREE.MeshBasicMaterial({ color: 0xd9433b, side: THREE.DoubleSide })
    );
    fill.position.z = 0.01;
    group.add(bg, fill);
    return { group, fill };
  }

  makeSpyHostile() {
    const spy = this.enemies.find((e) => e.id === 'market_spy');
    if (spy && spy.alive && !spy.hostile) {
      spy.hostile = true;
      spy.hpBar.group.visible = true;
      this.onToast('The Hooded Market Spy draws a poisoned blade!');
    }
  }

  getSpy() {
    return this.enemies.find((e) => e.id === 'market_spy');
  }

  getLivingHostiles() {
    return this.enemies.filter((e) => e.alive && e.hostile);
  }

  triggerPlayerAttack(player) {
    if (this.playerAttackTimer > 0) return false;
    this.playerAttackTimer = this.playerAttackCooldown;
    this.swingVisualTimer = 0.22;

    this.slashMesh.visible = true;
    this.slashMesh.position.set(player.x, 1.1, player.z);
    this.slashMesh.rotation.y = player.yaw - Math.PI / 2;

    let hitAny = false;
    const attackReach = 3.5;

    for (const enemy of this.enemies) {
      if (!enemy.alive || !enemy.hostile) continue;
      const dx = enemy.x - player.x;
      const dz = enemy.z - player.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= attackReach) {
        const damage = 25;
        enemy.hp = Math.max(0, enemy.hp - damage);
        enemy.hitFlash = 0.2;
        // Knockback
        const nx = dist > 0.01 ? dx / dist : 0;
        const nz = dist > 0.01 ? dz / dist : -1;
        enemy.x += nx * 0.9;
        enemy.z += nz * 0.9;
        enemy.char.root.position.set(enemy.x, 0, enemy.z);

        const ratio = enemy.hp / enemy.maxHp;
        enemy.hpBar.fill.scale.x = Math.max(0.01, ratio);
        enemy.hpBar.fill.position.x = -(1 - ratio) * 0.58;

        hitAny = true;
        if (enemy.hp <= 0) {
          this.handleEnemyDefeated(enemy);
        }
      }
    }

    return hitAny;
  }

  handleEnemyDefeated(enemy) {
    enemy.alive = false;
    enemy.char.root.visible = false;
    this.onToast(`Defeated ${enemy.name}!`);

    if (enemy.kind === 'bandit') {
      this.banditsDefeatedCount += 1;
      if (this.banditsDefeatedCount >= 3 && !this.banditsClearedFired) {
        this.banditsClearedFired = true;
        this.onBanditsCleared();
      }
    } else if (enemy.kind === 'spy' && !this.spyDefeatedFired) {
      this.spyDefeatedFired = true;
      this.onSpyDefeated();
    }
  }

  update(dt, player, camera, canEngage) {
    if (this.playerAttackTimer > 0) {
      this.playerAttackTimer = Math.max(0, this.playerAttackTimer - dt);
    }

    if (this.swingVisualTimer > 0) {
      this.swingVisualTimer -= dt;
      player.char.rightArmPivot.rotation.x = -1.6 + (0.22 - this.swingVisualTimer) * 9;
      if (this.swingVisualTimer <= 0) {
        this.slashMesh.visible = false;
        player.char.rightArmPivot.rotation.x = 0;
      }
    }

    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;

      // Billboard HP bar toward camera
      enemy.hpBar.group.lookAt(camera.position);

      if (enemy.hitFlash > 0) {
        enemy.hitFlash -= dt;
        enemy.char.root.scale.setScalar(1.08);
      } else {
        enemy.char.root.scale.setScalar(1.0);
      }

      if (!enemy.hostile || !canEngage) {
        enemy.char.animateWalk(enemy.walkPhase, false);
        continue;
      }

      const dx = player.x - enemy.x;
      const dz = player.z - enemy.z;
      const dist = Math.hypot(dx, dz);

      if (dist <= enemy.aggroRange && dist > enemy.attackRange) {
        const nx = dx / dist;
        const nz = dz / dist;
        enemy.x += nx * enemy.speed * dt;
        enemy.z += nz * enemy.speed * dt;
        enemy.char.root.position.set(enemy.x, 0, enemy.z);
        enemy.char.root.rotation.y = Math.atan2(nx, nz);
        enemy.walkPhase += dt * 9;
        enemy.char.animateWalk(enemy.walkPhase, true);
      } else {
        enemy.char.animateWalk(enemy.walkPhase, false);
        if (dist <= enemy.attackRange) {
          enemy.char.root.rotation.y = Math.atan2(dx, dz);
          enemy.attackTimer -= dt;
          if (enemy.attackTimer <= 0) {
            enemy.attackTimer = enemy.attackCooldown;
            enemy.char.rightArmPivot.rotation.x = -1.3;
            setTimeout(() => {
              if (enemy.char) enemy.char.rightArmPivot.rotation.x = 0;
            }, 180);

            player.hp = Math.max(0, player.hp - enemy.damage);
            if (player.hp <= 0) {
              // Revive safely at border or central plaza so player never gets permanently stuck
              player.hp = player.maxHp;
              player.x = player.z > 50 ? 0 : 0;
              player.z = player.z > 50 ? 80 : 10;
              this.onToast('You fell briefly — Mauryan healers restore your strength!');
            }
          }
        }
      }
    }
  }
}
