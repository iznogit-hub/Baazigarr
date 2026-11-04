# MY DEMON IDOL: IRON LEGACY
> **K-Pop Meets Jujutsu Kaisen** — Interactive Rhythm-Driven Anime Battler with Reality-Warping Domain Expansions & 1080p Hardware Video Clashes.

![System Status](https://img.shields.io/badge/System-ONLINE-success?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15.1-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![PWA 60 FPS](https://img.shields.io/badge/Performance-Locked_60_FPS_PWA-purple?style=for-the-badge)

---

## 🎬 1. The Core Vision: An Interactive Playable Anime

**My Demon Idol: Iron Legacy** completely purges residual card/casino terms and turns combat into a **K-Pop x Occult Anime Spectacle** inspired by *God of War*, *Asura's Wrath*, and *Jujutsu Kaisen*:

* **The Lore:** By day, K-Pop Idols conquer the global charts; by night, they operate as high-ranking Demon Hunter Overwatch Commanders directing lethal, techwear-clad Shikigami heroes (**Kai: The Fool**) and their loyal occult armies.
* **The "Beat-Drop" Rhythm QTE System:** Combat inputs pulse to the BPM of the dynamic K-Pop / Cyber-Synth soundtrack:
  * Tap **`[ 💖 HEAL ARMY ]`** on the beat to restore Fanatic frontline health.
  * Time **`[ ⚔️ CRIT STRIKE ]`** on the bass kick for 3x damage and dynamic audio layer escalation.
  * Time **`[ 🛡️ PARRY / COUNTER ]`** on the snare to deflect boss attacks and trigger stagger counters.
* **"Domain Expansion" Reality Warp:** When Overdrive reaches 100%, the UI shatters with a **Black Flash inversion** (`filter: invert(1)` for 120ms), the bloody cockpit is hijacked and replaced by a blinding, neon-lit K-Pop stadium packed with 80,000 screaming cultist fans, and the 1080p hardware-accelerated MP4 cutscene executes the boss!

---

## 🪖 2. The 5-Tier Occult Squad Matrix

All residual card terminology is eliminated. The army is organized into **Kai (The Apex Hero)** commanding **5 Occult Tiers**:

1. **TIER 1: FANATICS (Swarm Units / Cannon Fodder):** Crazed idol cultists. They absorb opening strikes and deal steady chip damage. Restored by tapping `[HEAL ARMY]`.
2. **TIER 2: TRAINEES (Infiltrators / Assassins):** Agile recruits. Adds bleeding damage ticks during clashes.
3. **TIER 3: CIPHERS (Techwear Casters / Conduits):** Frequency hackers. Shields the team and accelerates Stage Hype generation.
4. **TIER 4: TITANS (Heavy Frontline Bruisers):** Armored bouncers and heavy enforcers. Stuns the enemy boss on counter-parries.
5. **TIER 5: APEX (Contracted Sub-Boss Beasts):** Legendary celestial demons bound by contract seals. Unlocks team buffs and finisher resonance.

---

## ⚡ 3. The PWA Technical Architecture (Zero Thermal, Locked 60 FPS)

To achieve native-app performance inside mobile and web browsers:

1. **Zero-Flicker GIF State Machine (`src/lib/rpg/asset-cacher.ts`):** 
   Instantiates in-memory JavaScript `Image()` objects for all 11 of Kai's GIF states on boot. The loading bar only finishes when all sprites are warm, ensuring **instant 0ms DOM swaps** during combat.
2. **MP4 Pre-Warming Protocol (`src/components/rpg/VideoCacheNode.tsx`):**
   Mounts the 1080p Shockwave MP4 invisibly on the DOM (`opacity: 0.001; playsinline muted loop`) the moment the match begins. When Overdrive hits 100%, it instantly swaps to full opacity and un-mutes. **Zero buffering, zero black screens.**
3. **Mobile Haptics Integration (`src/lib/rpg/haptics-engine.ts`):**
   Utilizes the Web Vibration API for visceral feedback: subtle heartbeat pulse during army clashes, sharp snap on Perfect Parries, and a thunderous rumble during Black Flash Domain Expansions.

---

## 💎 4. Meta-Progression & Monetization

* **The "Audition" Gacha System:** Spend Blood Diamonds to pull new Major Arcana Vanguards (The Emperor, The High Priestess), Idol wardrobe skins (+10% Stage Hype), and Tier 5 Apex monsters.
* **Tarot Memory Loadouts:** Equip 3 passive memory cards (e.g. *The Chariot* converts heals into attack buffs; *The Hermit* expands parry windows).
* **Agency Fandoms & Billboard Charts:** Guilds ("Fandoms") compete weekly on global Billboard charts. Weekend 50-player raids against trillion-HP Archangel World Bosses!
* **Global Razorpay Multi-Currency Gateway:** Multi-currency international IAP checkout supporting USD, EUR, GBP, JPY, KRW, and INR.

---

## 🛠️ 5. Master Asset Registry (`public/kaigif/` & `public/videos/`)

| File Name | Format | Duration | Visual Action & Combat Role |
| :--- | :---: | :---: | :--- |
| **`kai_idle_1080p.mp4`** (or `.gif`) | MP4 / WebP | Loop | Kai breathing in tactical techwear ready stance. |
| **`kai_attack_card_throw.gif`** | GIF | 1.4s | Kai dashing forward, throwing kinetic energy blades. |
| **`kai_dodge_sidestep.gif`** | GIF | 0.9s | Kai rolling or sidestepping enemy attack (triggered on Parry QTE). |
| **`kai_hit_light.gif`** | GIF | 0.6s | Minor flinch reaction when Fanatic army takes damage. |
| **`kai_stagger_heavy_hit_1080p.mp4`** | MP4 | 1.2s | The uploaded stagger hit (`dda3c921 / 6b87cee3`): heavy boss hit reaction. |
| **`kai_energy_shockwave_1080p.mp4`** | MP4 | 2.5s | The uploaded energy shockwave (`f2bae21a / b8419c3f`): 1080p Domain Expansion finisher. |
| **`kai_exhausted_low_hp.gif`** | GIF | Loop | Kai breathing heavily below 25% HP, warning to tap `[HEAL ARMY]`. |
| **`kai_victory_pose.gif`** | GIF | Loop | Victorious swagger after boss defeat. |
| **`kai_defeat_kneel.gif`** | GIF | Loop | Drops to knees upon defeat. |
| **`army_clash_loop_1080p.mp4`** | MP4 | Loop | Continuous army showdown loop in dark void. |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to enter the cockpit.
