import {
  FighterActionState,
  RectAABB,
  AttackFrameData,
  FighterInputState,
  HitSparkParticle,
  CombatFloatingText,
} from "./fighter-types";

// =========================================================================
// FRAME-DATA CONSTANTS (60Hz DISCRETE TICKS)
// =========================================================================
export const KAI_MOVES: Record<"LIGHT" | "HEAVY" | "SPECIAL" | "ULTIMATE", AttackFrameData> = {
  LIGHT: {
    id: "kai_light_jab",
    name: "Kinetic Dagger Flick",
    startupFrames: 10,  // i10 Jab
    activeFrames: 3,
    recoveryFrames: 8,
    onBlockFrames: -2,  // Safe on block
    onHitFrames: +6,    // Links into Heavy!
    damage: 130,
    chipDamage: 10,
    pushbackOnHit: 22,
    pushbackOnBlock: 14,
    cancelWindow: [11, 14], // Can cancel into Heavy on hit!
    hitboxOffset: { x: 35, y: -90, width: 65, height: 40 },
  },
  HEAVY: {
    id: "kai_heavy_cleave",
    name: "Dual Blade Crescent",
    startupFrames: 16,  // i16 Hard strike
    activeFrames: 4,
    recoveryFrames: 16, // Punishable if whiffed!
    onBlockFrames: -12, // -12 Punishable on block!
    onHitFrames: +14,   // Knockdown advantage
    damage: 380,
    chipDamage: 35,
    pushbackOnHit: 45,
    pushbackOnBlock: 28,
    isCounterHitLauncher: true,
    cancelWindow: [18, 22],
    hitboxOffset: { x: 40, y: -95, width: 90, height: 60 },
  },
  SPECIAL: {
    id: "kai_card_surge",
    name: "Arcana Void Card Wave",
    startupFrames: 20,  // i20 Projectile surge
    activeFrames: 6,
    recoveryFrames: 18,
    onBlockFrames: -6,  // Safe at tip spacing
    onHitFrames: +12,
    damage: 520,
    chipDamage: 50,
    pushbackOnHit: 60,
    pushbackOnBlock: 35,
    cancelWindow: [22, 26],
    hitboxOffset: { x: 50, y: -90, width: 120, height: 70 },
  },
  ULTIMATE: {
    id: "kai_arcana_void_super",
    name: "Arcana Void Overdrive [THE FOOL]",
    startupFrames: 24, // High-impact cinematic flash
    activeFrames: 8,
    recoveryFrames: 24,
    onBlockFrames: +4, // Advantage on block
    onHitFrames: +30,  // Full launcher/crumple
    damage: 950,
    chipDamage: 120,
    pushbackOnHit: 90,
    pushbackOnBlock: 50,
    cancelWindow: [28, 32],
    hitboxOffset: { x: 50, y: -100, width: 140, height: 80 },
  },
};

export const BOSS_MOVES: Record<"STRIKE" | "SMASH", AttackFrameData> = {
  STRIKE: {
    id: "boss_cleaver_slash",
    name: "Skeletal Cleaver Slash",
    startupFrames: 14,
    activeFrames: 4,
    recoveryFrames: 14,
    onBlockFrames: -4,
    onHitFrames: +8,
    damage: 180,
    chipDamage: 25,
    pushbackOnHit: 25,
    pushbackOnBlock: 15,
    cancelWindow: [15, 18],
    hitboxOffset: { x: 40, y: -90, width: 80, height: 50 },
  },
  SMASH: {
    id: "boss_demon_crush",
    name: "Demon Cursed Slam",
    startupFrames: 24, // Slow, heavy telegraphed smash
    activeFrames: 5,
    recoveryFrames: 22,
    onBlockFrames: -16, // Heavy whiff punish window!
    onHitFrames: +20,
    damage: 460,
    chipDamage: 60,
    pushbackOnHit: 55,
    pushbackOnBlock: 30,
    cancelWindow: [25, 29],
    hitboxOffset: { x: 45, y: -100, width: 100, height: 80 },
  },
};

export interface FighterEntity {
  id: string;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  trailingHp: number;
  overdrive: number; // 0 to 100%
  facing: 1 | -1;    // 1 = Right, -1 = Left
  state: FighterActionState;
  stateFrame: number;
  currentMove: AttackFrameData | null;
  hasConnectedThisMove: boolean;
  isGrounded: boolean;
  hitStopFrames: number;
  iFrames: number;
  comboHits: number;
  isCounterHitTarget: boolean;
}

export class FighterEngine {
  public p1: FighterEntity;
  public p2: FighterEntity;
  public stageWidth = 800;
  public stageHeight = 450;
  public floorY = 380;
  public stageMinX = 50;
  public stageMaxX = 750;

  public matchTimerSec = 99;
  public matchTimerTicks = 0;
  public isMatchOver = false;
  public winner: "P1" | "P2" | "DRAW" | null = null;

  public particles: HitSparkParticle[] = [];
  public floatingTexts: CombatFloatingText[] = [];
  public screenShakeFrames = 0;
  public screenShakeIntensity = 0;

  private p1InputBuffer: FighterInputState = {
    left: false, right: false, up: false, down: false,
    lightAttack: false, heavyAttack: false, specialAttack: false, superAttack: false,
  };

  constructor(bossName = "Min-Jun (Seoul Gangnam Trainee)", bossMaxHp = 4500) {
    this.p1 = this.createFighter("kai", "Kai: The Fool", 220, 3600, 1);
    this.p2 = this.createFighter("boss", bossName, 580, bossMaxHp, -1);
  }

  private createFighter(id: string, name: string, x: number, hp: number, facing: 1 | -1): FighterEntity {
    return {
      id,
      name,
      x,
      y: this.floorY,
      vx: 0,
      vy: 0,
      hp,
      maxHp: hp,
      trailingHp: hp,
      overdrive: 0,
      facing,
      state: "IDLE",
      stateFrame: 0,
      currentMove: null,
      hasConnectedThisMove: false,
      isGrounded: true,
      hitStopFrames: 0,
      iFrames: 0,
      comboHits: 0,
      isCounterHitTarget: false,
    };
  }

  public setP1Inputs(inputs: FighterInputState) {
    this.p1InputBuffer = inputs;
  }

  // =========================================================================
  // DISCRETE 60Hz TICK UPDATE (Deterministic Simulation Step)
  // =========================================================================
  public tick() {
    if (this.isMatchOver) return;

    // 1. Match Timer Countdown (60 ticks = 1 second)
    this.matchTimerTicks++;
    if (this.matchTimerTicks >= 60) {
      this.matchTimerTicks = 0;
      this.matchTimerSec = Math.max(0, this.matchTimerSec - 1);
      if (this.matchTimerSec === 0) {
        this.resolveTimeOut();
      }
    }

    // 2. Camera Trauma Rumble Decay
    if (this.screenShakeFrames > 0) {
      this.screenShakeFrames--;
    }

    // 3. Trailing HP Decay (Hit-Lag Bar Animation)
    this.updateTrailingHp(this.p1);
    this.updateTrailingHp(this.p2);

    // 4. Update Particle Sparks & Combat Numbers
    this.updateParticles();
    this.updateFloatingTexts();

    // 5. Hit-Stop Freeze Check
    // If either fighter is in Hit-Stop freeze, positions don't advance this frame!
    const inHitStop = this.p1.hitStopFrames > 0 || this.p2.hitStopFrames > 0;
    if (this.p1.hitStopFrames > 0) this.p1.hitStopFrames--;
    if (this.p2.hitStopFrames > 0) this.p2.hitStopFrames--;

    if (inHitStop) {
      return; // Freeze simulation positions for visceral punch weight!
    }

    // 6. Dynamic Facing Direction (Always face your opponent unless in attack/hitstun)
    this.updateFacing();

    // 7. Update Fighter Physics & State Machines
    this.updateFighter(this.p1, this.p1InputBuffer, this.p2);
    this.updateBossAI(this.p2, this.p1);

    // 8. Hitbox vs Hurtbox AABB Intersections
    this.checkCombatCollisions(this.p1, this.p2);
    this.checkCombatCollisions(this.p2, this.p1);

    // 9. Check Victory / Knockdown Conditions
    if (this.p2.hp <= 0 && this.p2.state !== "DEFEAT") {
      this.p2.state = "DEFEAT";
      this.p1.state = "VICTORY";
      this.isMatchOver = true;
      this.winner = "P1";
      this.spawnFloatingText("K.O. // CHAPTER CLEARED!", "#FCEE0A", 400, 160, 1.8);
    } else if (this.p1.hp <= 0 && this.p1.state !== "DEFEAT") {
      this.p1.state = "DEFEAT";
      this.p2.state = "VICTORY";
      this.isMatchOver = true;
      this.winner = "P2";
      this.spawnFloatingText("DEFEAT // RETREAT TO SANCTUARY", "#FF2A4D", 400, 160, 1.8);
    }
  }

  // =========================================================================
  // DYNAMIC FACING DIRECTION
  // =========================================================================
  private updateFacing() {
    if (this.p1.state === "IDLE" || this.p1.state === "WALK_FWD" || this.p1.state === "WALK_BACK") {
      this.p1.facing = this.p1.x < this.p2.x ? 1 : -1;
    }
    if (this.p2.state === "IDLE" || this.p2.state === "WALK_FWD" || this.p2.state === "WALK_BACK") {
      this.p2.facing = this.p2.x < this.p1.x ? 1 : -1;
    }
  }

  // =========================================================================
  // FIGHTER STATE MACHINE & ACTION EXECUTION
  // =========================================================================
  private updateFighter(f: FighterEntity, input: FighterInputState, opp: FighterEntity) {
    f.stateFrame++;
    if (f.iFrames > 0) f.iFrames--;

    // Gravity & Ground Clamp
    if (!f.isGrounded) {
      f.vy += 0.72; // Gravity
      f.y += f.vy;
      f.x += f.vx;

      if (f.y >= this.floorY) {
        f.y = this.floorY;
        f.vy = 0;
        f.vx = 0;
        f.isGrounded = true;
        if (f.state === "JUMP_AIR") {
          f.state = "IDLE";
          f.stateFrame = 0;
        }
      }
    } else {
      f.x += f.vx;
    }

    // Wall Bounds Clamp
    f.x = Math.max(this.stageMinX, Math.min(this.stageMaxX, f.x));

    // Friction on horizontal velocity
    f.vx *= 0.82;

    // --- STATE MACHINE RESOLUTION ---
    switch (f.state) {
      case "IDLE":
      case "WALK_FWD":
      case "WALK_BACK":
        // 1. Attack Interrupts (Super > Special > Heavy > Light)
        if (input.superAttack && f.overdrive >= 100) {
          f.overdrive = 0;
          this.executeMove(f, KAI_MOVES.ULTIMATE);
          this.screenShakeFrames = 15;
          this.screenShakeIntensity = 10;
          this.spawnFloatingText("ARCANA VOID OVERDRIVE!", "#00F0FF", f.x, f.y - 120, 1.8);
          return;
        } else if (input.specialAttack) {
          this.executeMove(f, KAI_MOVES.SPECIAL);
          return;
        } else if (input.heavyAttack) {
          this.executeMove(f, KAI_MOVES.HEAVY);
          return;
        } else if (input.lightAttack) {
          this.executeMove(f, KAI_MOVES.LIGHT);
          return;
        } else if (input.up && f.isGrounded) {
          // Jump
          f.state = "JUMP_AIR";
          f.stateFrame = 0;
          f.vy = -13;
          f.vx = input.right ? 4 : input.left ? -4 : 0;
          f.isGrounded = false;
          return;
        }

        // 2. Horizontal Movement
        const movingTowardsOpp = (f.facing === 1 && input.right) || (f.facing === -1 && input.left);
        const movingAwayFromOpp = (f.facing === 1 && input.left) || (f.facing === -1 && input.right);

        if (movingTowardsOpp) {
          f.state = "WALK_FWD";
          f.vx = f.facing * 3.8;
        } else if (movingAwayFromOpp) {
          f.state = "WALK_BACK"; // Auto-guard state!
          f.vx = f.facing * -2.4;
        } else {
          f.state = "IDLE";
        }
        break;

      case "ATTACK_LIGHT":
      case "ATTACK_HEAVY":
      case "ATTACK_SPECIAL":
      case "ATTACK_SUPER":
        if (!f.currentMove) {
          f.state = "IDLE";
          f.stateFrame = 0;
          return;
        }

        const totalMoveFrames =
          f.currentMove.startupFrames + f.currentMove.activeFrames + f.currentMove.recoveryFrames;

        // Combo Cancel Window Check (Magic Series Chain!)
        const canCancel =
          f.hasConnectedThisMove &&
          f.stateFrame >= f.currentMove.cancelWindow[0] &&
          f.stateFrame <= f.currentMove.cancelWindow[1];

        if (canCancel) {
          if (input.superAttack && f.overdrive >= 100 && f.state !== "ATTACK_SUPER") {
            f.overdrive = 0;
            this.executeMove(f, KAI_MOVES.ULTIMATE);
            this.screenShakeFrames = 15;
            this.screenShakeIntensity = 10;
            this.spawnFloatingText("SUPER CANCEL!", "#FCEE0A", f.x, f.y - 120, 2.0);
            return;
          } else if (input.heavyAttack && f.state === "ATTACK_LIGHT") {
            this.executeMove(f, KAI_MOVES.HEAVY);
            return;
          } else if (input.specialAttack && (f.state === "ATTACK_LIGHT" || f.state === "ATTACK_HEAVY")) {
            this.executeMove(f, KAI_MOVES.SPECIAL);
            return;
          }
        }

        // Move Completed
        if (f.stateFrame >= totalMoveFrames) {
          f.state = "IDLE";
          f.stateFrame = 0;
          f.currentMove = null;
          f.hasConnectedThisMove = false;
        }
        break;

      case "BLOCK_STUN":
        if (f.stateFrame >= 12) {
          f.state = "IDLE";
          f.stateFrame = 0;
        }
        break;

      case "HIT_STUN":
        if (f.stateFrame >= 16) {
          f.state = "IDLE";
          f.stateFrame = 0;
          f.comboHits = 0;
        }
        break;

      case "COUNTER_HIT":
        // Crumple stun (long recovery, guaranteed punish window!)
        if (f.stateFrame >= 28) {
          f.state = "IDLE";
          f.stateFrame = 0;
          f.isCounterHitTarget = false;
        }
        break;

      case "WALL_SPLAT":
        // Wall bounce!
        if (f.stateFrame >= 24) {
          f.state = "IDLE";
          f.stateFrame = 0;
        }
        break;

      case "KNOCKDOWN":
        // Grounded & Wake-up recovery
        if (f.stateFrame >= 48) {
          f.state = "IDLE";
          f.stateFrame = 0;
        }
        break;
    }
  }

  // =========================================================================
  // BOSS AI STATE MACHINE (Tactical Spacing & Punishing)
  // =========================================================================
  private updateBossAI(boss: FighterEntity, target: FighterEntity) {
    boss.stateFrame++;
    boss.x += boss.vx;
    boss.vx *= 0.82;
    boss.x = Math.max(this.stageMinX, Math.min(this.stageMaxX, boss.x));

    if (boss.state === "BLOCK_STUN" || boss.state === "HIT_STUN" || boss.state === "COUNTER_HIT" || boss.state === "WALL_SPLAT" || boss.state === "KNOCKDOWN" || boss.state === "DEFEAT") {
      if (boss.state === "BLOCK_STUN" && boss.stateFrame >= 12) boss.state = "IDLE";
      if (boss.state === "HIT_STUN" && boss.stateFrame >= 16) boss.state = "IDLE";
      if (boss.state === "COUNTER_HIT" && boss.stateFrame >= 28) boss.state = "IDLE";
      if (boss.state === "WALL_SPLAT" && boss.stateFrame >= 24) boss.state = "IDLE";
      if (boss.state === "KNOCKDOWN" && boss.stateFrame >= 48) boss.state = "IDLE";
      return;
    }

    if (boss.state === "ATTACK_LIGHT" || boss.state === "ATTACK_HEAVY") {
      if (boss.currentMove) {
        const total = boss.currentMove.startupFrames + boss.currentMove.activeFrames + boss.currentMove.recoveryFrames;
        if (boss.stateFrame >= total) {
          boss.state = "IDLE";
          boss.stateFrame = 0;
          boss.currentMove = null;
          boss.hasConnectedThisMove = false;
        }
      }
      return;
    }

    // AI Neutral Decision Making
    const dist = Math.abs(boss.x - target.x);

    // If Kai is mid-attack and in range, 65% chance Boss guards!
    const isTargetAttacking = target.state === "ATTACK_LIGHT" || target.state === "ATTACK_HEAVY" || target.state === "ATTACK_SPECIAL" || target.state === "ATTACK_SUPER";
    if (isTargetAttacking && dist < 140 && Math.random() < 0.65) {
      boss.state = "WALK_BACK";
      boss.vx = boss.facing * -2.2;
      return;
    }

    // Advance or Attack
    if (dist > 160) {
      boss.state = "WALK_FWD";
      boss.vx = boss.facing * 2.8;
    } else {
      // In close range: strike!
      if (Math.random() < 0.04) {
        const move = Math.random() < 0.6 ? BOSS_MOVES.STRIKE : BOSS_MOVES.SMASH;
        this.executeMove(boss, move);
      } else {
        boss.state = "IDLE";
      }
    }
  }

  // =========================================================================
  // EXECUTE ATTACK MOVE
  // =========================================================================
  private executeMove(f: FighterEntity, move: AttackFrameData) {
    if (move.id.includes("super") || move.id.includes("ultimate")) {
      f.state = "ATTACK_SUPER";
    } else if (move.id.includes("heavy")) {
      f.state = "ATTACK_HEAVY";
    } else if (move.id.includes("special")) {
      f.state = "ATTACK_SPECIAL";
    } else {
      f.state = "ATTACK_LIGHT";
    }
    f.stateFrame = 0;
    f.currentMove = move;
    f.hasConnectedThisMove = false;
  }

  // =========================================================================
  // AABB COLLISION & COMBAT RESOLUTION
  // =========================================================================
  private checkCombatCollisions(attacker: FighterEntity, defender: FighterEntity) {
    if (!attacker.currentMove || attacker.hasConnectedThisMove || defender.iFrames > 0 || defender.state === "DEFEAT") {
      return;
    }

    const m = attacker.currentMove;
    const isHitboxActive =
      attacker.stateFrame >= m.startupFrames &&
      attacker.stateFrame < m.startupFrames + m.activeFrames;

    if (!isHitboxActive) return;

    // Calculate Attacker Hitbox Rect
    const hitbox: RectAABB = {
      x: attacker.facing === 1 ? attacker.x + m.hitboxOffset.x : attacker.x - m.hitboxOffset.x - m.hitboxOffset.width,
      y: attacker.y + m.hitboxOffset.y,
      width: m.hitboxOffset.width,
      height: m.hitboxOffset.height,
    };

    // Calculate Defender Hurtbox Rect (Torso + Body)
    const hurtbox: RectAABB = {
      x: defender.x - 35,
      y: defender.y - 140,
      width: 70,
      height: 140,
    };

    // AABB Intersection Test
    if (this.checkAABB(hitbox, hurtbox)) {
      attacker.hasConnectedThisMove = true;
      const contactX = (hitbox.x + hitbox.width / 2 + defender.x) / 2;
      const contactY = hitbox.y + hitbox.height / 2;

      // 1. CHECK IF DEFENDER IS BLOCKING (Holding Back)
      const isBlocking = defender.state === "WALK_BACK";

      if (isBlocking) {
        // --- GUARD / BLOCK EVENT ---
        defender.state = "BLOCK_STUN";
        defender.stateFrame = 0;
        defender.hp = Math.max(0, defender.hp - m.chipDamage);
        defender.vx = attacker.facing * m.pushbackOnBlock;
        attacker.hitStopFrames = 3;
        defender.hitStopFrames = 3;

        this.spawnSparks(contactX, contactY, "#00F0FF", 8);
        this.spawnFloatingText(`BLOCKED -${m.chipDamage}`, "#00F0FF", contactX, contactY - 20, 1.0);
        return;
      }

      // 2. CHECK IF COUNTER-HIT (CH) OCCURRED
      const isAttackerInStartup =
        defender.currentMove &&
        defender.stateFrame < defender.currentMove.startupFrames;

      if (isAttackerInStartup) {
        // --- COUNTER-HIT EVENT (CH CRUMPLE STUN) ---
        defender.state = "COUNTER_HIT";
        defender.stateFrame = 0;
        defender.isCounterHitTarget = true;
        const chDamage = Math.floor(m.damage * 1.5);
        defender.hp = Math.max(0, defender.hp - chDamage);
        defender.vx = attacker.facing * (m.pushbackOnHit * 1.3);

        attacker.hitStopFrames = 7; // Extended Hit-Stop Freeze!
        defender.hitStopFrames = 7;
        attacker.overdrive = Math.min(100, attacker.overdrive + 20);
        attacker.comboHits++;

        this.triggerCameraShake(18, 8);
        this.spawnSparks(contactX, contactY, "#FCEE0A", 18);
        this.spawnFloatingText(`✦ COUNTER-HIT! -${chDamage} ✦`, "#FCEE0A", contactX, contactY - 40, 1.4);
        return;
      }

      // 3. CLEAN HIT EVENT
      defender.state = "HIT_STUN";
      defender.stateFrame = 0;
      defender.hp = Math.max(0, defender.hp - m.damage);
      defender.vx = attacker.facing * m.pushbackOnHit;

      attacker.hitStopFrames = 4; // Standard Hit-Stop Freeze
      defender.hitStopFrames = 4;
      attacker.overdrive = Math.min(100, attacker.overdrive + 12);
      attacker.comboHits++;

      // Check Wall-Splat (Corner Bounce)
      const nearWall = defender.x <= this.stageMinX + 15 || defender.x >= this.stageMaxX - 15;
      if (nearWall && m.id.includes("heavy")) {
        defender.state = "WALL_SPLAT";
        defender.vx = attacker.facing * -6; // Wall bounce forward!
        this.triggerCameraShake(14, 6);
        this.spawnFloatingText("💥 WALL SPLAT!", "#FF2A4D", contactX, contactY - 30, 1.3);
      } else {
        this.triggerCameraShake(8, 4);
      }

      this.spawnSparks(contactX, contactY, "#FF7700", 12);
      this.spawnFloatingText(`-${m.damage}`, "#FFFFFF", contactX, contactY - 20, 1.1);
    }
  }

  private checkAABB(a: RectAABB, b: RectAABB): boolean {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  // =========================================================================
  // VISUAL FX (SPARKS, RUMBLE, COMBAT FLOATS)
  // =========================================================================
  private spawnSparks(x: number, y: number, color: string, count: number) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 6;
      this.particles.push({
        id: `p_${Date.now()}_${Math.random()}`,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: 0,
        maxLife: 12 + Math.floor(Math.random() * 8),
        size: 3 + Math.random() * 4,
      });
    }
  }

  private updateParticles() {
    this.particles = this.particles
      .map((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.9;
        p.vy *= 0.9;
        p.life++;
        return p;
      })
      .filter((p) => p.life < p.maxLife);
  }

  public spawnFloatingText(text: string, color: string, x: number, y: number, scale = 1.0) {
    this.floatingTexts.push({
      id: `txt_${Date.now()}_${Math.random()}`,
      text,
      color,
      x,
      y,
      vy: -1.8,
      life: 0,
      maxLife: 35,
      scale,
    });
  }

  private updateFloatingTexts() {
    this.floatingTexts = this.floatingTexts
      .map((t) => {
        t.y += t.vy;
        t.life++;
        return t;
      })
      .filter((t) => t.life < t.maxLife);
  }

  public triggerCameraShake(durationFrames: number, intensity: number) {
    this.screenShakeFrames = durationFrames;
    this.screenShakeIntensity = intensity;
  }

  private updateTrailingHp(f: FighterEntity) {
    if (f.trailingHp > f.hp) {
      f.trailingHp = Math.max(f.hp, f.trailingHp - (f.maxHp * 0.012));
    }
  }

  private resolveTimeOut() {
    this.isMatchOver = true;
    if (this.p1.hp > this.p2.hp) {
      this.winner = "P1";
      this.p1.state = "VICTORY";
      this.p2.state = "DEFEAT";
    } else if (this.p2.hp > this.p1.hp) {
      this.winner = "P2";
      this.p2.state = "VICTORY";
      this.p1.state = "DEFEAT";
    } else {
      this.winner = "DRAW";
    }
  }
}
