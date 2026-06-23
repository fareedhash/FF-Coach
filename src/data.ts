import { PresetDevice, DragStyle, GlooWallTechnique, HudLayout, MovementStyle, CharacterCombination, SensitivitySettings } from "./types";

/**
 * Predefined popular devices for Free Fire players with their properties and base sensitivities.
 */
export const POPULAR_DEVICES: PresetDevice[] = [
  {
    brand: "Apple",
    model: "iPhone 15 Pro Max",
    screenSize: "6.7 inches",
    dpiDefault: 326,
    dpiRecommended: 120, // iOS equivalent tweak
    sensitivities: {
      general: 98,
      redDot: 92,
      scope2x: 88,
      scope4x: 85,
      sniper: 65,
      freeLook: 75,
    }
  },
  {
    brand: "Apple",
    model: "iPhone 14 Pro / 13 Pro",
    screenSize: "6.1 inches",
    dpiDefault: 326,
    dpiRecommended: 110,
    sensitivities: {
      general: 99,
      redDot: 94,
      scope2x: 90,
      scope4x: 87,
      sniper: 60,
      freeLook: 80,
    }
  },
  {
    brand: "Apple",
    model: "iPhone 11 / XR (Highly Classic)",
    screenSize: "6.1 inches",
    dpiDefault: 326,
    dpiRecommended: 120,
    sensitivities: {
      general: 100,
      redDot: 96,
      scope2x: 92,
      scope4x: 88,
      sniper: 55,
      freeLook: 85,
    }
  },
  {
    brand: "Samsung",
    model: "Galaxy S23 / S24 Ultra",
    screenSize: "6.8 inches",
    dpiDefault: 411,
    dpiRecommended: 480,
    sensitivities: {
      general: 95,
      redDot: 89,
      scope2x: 84,
      scope4x: 80,
      sniper: 50,
      freeLook: 70,
    }
  },
  {
    brand: "Samsung",
    model: "Galaxy A54 / A34 (Mid-range King)",
    screenSize: "6.4 inches",
    dpiDefault: 384,
    dpiRecommended: 440,
    sensitivities: {
      general: 97,
      redDot: 90,
      scope2x: 86,
      scope4x: 82,
      sniper: 52,
      freeLook: 72,
    }
  },
  {
    brand: "Xiaomi",
    model: "Redmi Note 12 / 13 Pro",
    screenSize: "6.67 inches",
    dpiDefault: 392,
    dpiRecommended: 460,
    sensitivities: {
      general: 96,
      redDot: 91,
      scope2x: 87,
      scope4x: 84,
      sniper: 48,
      freeLook: 65,
    }
  },
  {
    brand: "Xiaomi",
    model: "Poco F5 / F6 / X6 Pro (Gamer Favorite)",
    screenSize: "6.67 inches",
    dpiDefault: 392,
    dpiRecommended: 512,
    sensitivities: {
      general: 98,
      redDot: 93,
      scope2x: 89,
      scope4x: 86,
      sniper: 45,
      freeLook: 75,
    }
  },
  {
    brand: "Realme",
    model: "Realme GT Series / Number Series",
    screenSize: "6.7 inches",
    dpiDefault: 360,
    dpiRecommended: 420,
    sensitivities: {
      general: 97,
      redDot: 92,
      scope2x: 88,
      scope4x: 85,
      sniper: 50,
      freeLook: 70,
    }
  },
  {
    brand: "Infinix / Tecno",
    model: "Infinix Hot / Tecno Pova (Budget Esports)",
    screenSize: "6.78 inches",
    dpiDefault: 360,
    dpiRecommended: 440,
    sensitivities: {
      general: 98,
      redDot: 94,
      scope2x: 89,
      scope4x: 87,
      sniper: 50,
      freeLook: 80,
    }
  },
  {
    brand: "ASUS",
    model: "ROG Phone 7 / 8 Ultimate",
    screenSize: "6.78 inches",
    dpiDefault: 391,
    dpiRecommended: 400, // Highly responsive naturally
    sensitivities: {
      general: 92,
      redDot: 86,
      scope2x: 82,
      scope4x: 78,
      sniper: 40,
      freeLook: 60,
    }
  }
];

export const DRAG_SHOT_STYLES: DragStyle[] = [
  {
    id: "one-tap",
    name: "One-Tap Drag (Jumpshot Control)",
    difficulty: "Advanced",
    description: "The ultimate showstopper. This drag is used for immediate headshots with one-shot weapons like the Desert Eagle or M1887. It requires precise centering, crosshair color monitoring, and rapid recoil cancellation.",
    controls: [
      "Keep your crosshair slightly below or beside the enemy's feet (white crosshair, not red).",
      "Jump up to catch them in mid-air or wait till their feet touch the ground (steady ground).",
      "Smash the fire button downwards slightly and immediately whip it straight UP towards the enemy's head.",
      "Instantly switch to your fist/melee weapon or Gloo Wall and tap sprint to cancel the fire animation and recoil."
    ],
    proTip: "Do not hold down the fire button. Press it once, flick quickly, and weapon switch immediately. This keeps the gun from spraying and resets your bullet dispersion.",
    iconName: "Zap"
  },
  {
    id: "rotation-drag",
    name: "Rotation Drag (Close Quarters Combat)",
    difficulty: "Intermediate",
    description: "Essential for close combat (clash squad rush). Standard straight drag often locks on the chest when the enemy is moving laterally. Rotation drag bends the trajectory of your crosshair to loop onto the head.",
    controls: [
      "Keep your crosshair to the left or right of the enemy's chest (white crosshair).",
      "Rotate your fire button in a semi-circular U-shape (down-left-up or down-right-up) matching the side the enemy is moving towards.",
      "The fast curve bypasses the chest default lock-on (aim assist) and directly forces the trigger line to the head heights."
    ],
    proTip: "Perfect for high fire-rate SMGs like MP40 or UMP. Lowering your Fire Button Size to 40% - 45% increases the rotation space on your screen dramatically.",
    iconName: "RotateCw"
  },
  {
    id: "straight-drag",
    name: "Straight Drag (Mid to Long Range)",
    difficulty: "Beginner",
    description: "The classic drag technique for Marksman Rifles (SVD, Woodpecker) and Assault Rifles (M4A1, AK47) at mid-to-long distances. Simple, reliable, and deadly when combined with steady standing posture.",
    controls: [
      "Position your crosshair directly on the enemy's chest (red crosshair target).",
      "Drag the Fire Button in a perfectly straight line upwards.",
      "Drag gently for long range, and aggressively for mid range. Release once the crosshair locks the head."
    ],
    proTip: "Stand absolutely still for half a second while dragging. Moving while firing expands your crosshair scatter, making headshots miss their mark.",
    iconName: "ArrowUp"
  }
];

export const GLOO_WALL_TECHNIQUES: GlooWallTechnique[] = [
  {
    id: "360-gloo",
    name: "360° Circular Gloo Wall",
    difficulty: "Advanced",
    description: "The ultimate emergency shield. Used when surrounded by multiple squads, or when healing a knocked teammate in open fields. It blocks all angles of incoming fire in less than one second.",
    executionSteps: [
      "Immediately tap your Gloo Wall button and crouch simultaneously.",
      "Press and hold your Left Fire Button (essential for 360° walls).",
      "Swipe your main screen camera quickly in a full horizontal circle while dragging the wall placements."
    ],
    proTip: "Turn on 'Always Show Left Fire Button' in your basic Free Fire settings. It is 3x faster than relying on the right-hand rotate thumb.",
    iconName: "ShieldAlert"
  },
  {
    id: "sit-down-gloo",
    name: "Sit-Down Gloo Wall (Fast Shield)",
    difficulty: "Intermediate",
    description: "The professional hallmark. Crouching while dropping a Gloo Wall forces the wall to spawn closer to your character model, reducing the gap where enemies could otherwise shoot through.",
    executionSteps: [
      "Fire at the enemy with your drag technique.",
      "Instantly press the Gloo Wall button while pulling your crosshair straight down to your feet.",
      "Tap the Crouch button, then tap your Fire button to release the shield.",
      "Immediately tap Sprint to slide away from the wall's direct cover edge."
    ],
    proTip: "Aligning your Crouch and Gloo Wall buttons near your left thumb allows you to perform these steps as a single fluid muscle memory tap.",
    iconName: "Shield"
  },
  {
    id: "fast-rush-gloo",
    name: "Fast Rush (Double Wall Push)",
    difficulty: "Beginner",
    description: "Aggressive tactical advances. It involves deploying Gloo Walls continuously ahead of yourself while sprinting, creating a safe corridor of approach towards nested snipers.",
    executionSteps: [
      "Hold a reliable close shotgun/SMG and deploy a Gloo Wall at maximum distance in front.",
      "Sprint forward, reload, and just before exiting the current wall cover, drop the next Gloo Wall.",
      "Slightly angle each subsequent wall left/right to confuse the enemy's pre-aim angle."
    ],
    proTip: "Do not stop sprinting! Use 'Quick Weapon Switch' to cycle back and forth to keep your momentum capped at maximum speeds.",
    iconName: "ZapOff"
  }
];

export const HUD_LAYOUTS: HudLayout[] = [
  {
    id: "3-finger-rusher",
    title: "Best 3-Finger HUD for Rushers",
    category: "Best 3-Finger HUD for Rushers",
    description: "Designed for players who want to jump, switch weapons, and slide seamlessly while aiming. The left index finger is assigned exclusively to the Jump and Gloo Wall triggers, unlocking god-tier movement.",
    primaryAttributes: ["Maximum Speed", "Fast Gloo Wall Placement", "Fluid Jump Shots"],
    layoutSpecs: {
      fireButtonSize: "45% to 50%",
      fireButtonPosition: "Bottom-Right (X: 75%, Y: 25%)",
      glooWallPosition: "Top-Left (X: 15%, Y: 80% - Big Size)",
      crouchButtonPosition: "Bottom-Right, near fire button for easy sit-down setups",
      leftFireButton: "On, positioned top-left for rapid 3-finger triggers"
    },
    visualGuide: "The right thumb only focuses on dragging and crouching, while the left index finger trigger handles high-tempo actions like jumping and deploying walls. This splits the load evenly and prevents thumbs collisions."
  },
  {
    id: "4-finger-competitive",
    title: "Best 4-Finger HUD for Competitive",
    category: "Best 4-Finger HUD for Competitive Players",
    description: "The esports gold standard. Highly recommended for intense scrims and tournament lobbies. Allows you to run, target lock, crouch, weapon switch, shoot, and drop a wall all inside a fraction of a second.",
    primaryAttributes: ["Zero Input Delay", "Tournament-Level Accuracy", "Perfection 360 Walls"],
    layoutSpecs: {
      fireButtonSize: "40% to 45% (Smaller for better drag radius)",
      fireButtonPosition: "Bottom-Right quadrant",
      glooWallPosition: "Left side middle-upper",
      crouchButtonPosition: "Top-Right (Triggered by modern right-index finger)",
      leftFireButton: "Top-Left (Triggered by left-index finger)"
    },
    visualGuide: "Splits chores into four triggers: Left index for firing and wall activation; Left thumb for sprinting and joystick; Right index for weapon switching and crouching; Right thumb exclusively for visual rotating and drag aiming."
  },
  {
    id: "2-finger-speed",
    title: "Standard 2-Finger Speed HUD",
    category: "Standard 2-Finger Speed HUD",
    description: "For players who value standard layouts but want maximized efficiency. Fits traditional grip. Perfect for mid-range, sniper players, or anyone comfortable with high general sensitivity offsets.",
    primaryAttributes: ["Easy Learning Curve", "Comfortable Grip", "Consistent Recoil Control"],
    layoutSpecs: {
      fireButtonSize: "55% (Larger for zero missing clicks)",
      fireButtonPosition: "Bottom-Right (Standard position, comfortable elevation)",
      glooWallPosition: "Bottom-Left (Next to joystick, 100% size)",
      crouchButtonPosition: "Bottom-Right (Slightly left of Fire button)",
      leftFireButton: "Off or small (Unused mostly)"
    },
    visualGuide: "Optimizes standard button positioning by clustering high-use buttons. Keeping the Gloo Wall close to the thumb rest ensures fast defensive reactions even without complex finger layouts."
  }
];

export const MOVEMENT_STYLES: MovementStyle[] = [
  {
    id: "zig-zag",
    title: "Zig-Zag Bullet Evasion",
    difficulty: "Intermediate",
    description: "Sprinting in straight lines is suicidal against decent snipers or drag shot riflemen. Zig-zag movement leverages fast screen rotation and sprinting coordinates to render you a difficult moving target.",
    mechanics: "Quickly swipe your camera screen left and right in high frequencies while holding down the forward-sprint lock. Do not use the manual cursor joystick.",
    execution: [
      "Ensure General Sensitivity is at least 95 - 100.",
      "Tap Sprint.",
      "Swipe camera left 45° -> immediately tap quick swap -> swipe camera right 45°.",
      "Repeat continuous switches to glide like lightning."
    ],
    advantages: ["Breaks opponent auto-aim target locks", "Looks incredibly slick in gameplay records", "Gives you immediate angles on side-covers"]
  },
  {
    id: "quick-switch-sprint",
    title: "Weapon Switch Sprinting",
    difficulty: "Beginner",
    description: "A foundational skill for any competitive rusher. Holding a heavy assault weapon or shotgun slows your character movement by 15-20%. Switching to fists or a medical item allows running at genuine maximum speed.",
    mechanics: "Cycling gun layout directly to unarmed before moving, and instantly drawing weapon when jumping.",
    execution: [
      "Equip 'Quick Weapon Switch' button right above your left joystick or near your right thumb.",
      "When running, instantly trigger quick switch (cycles to fist/melee) to trigger max run speed.",
      "The moment you spot an enemy, jump up, trigger quick switch again (draws a shotgun), and direct aim in mid-air."
    ],
    advantages: ["+20% movement speed while maneuvering", "Pre-aiming jumps with absolute weapon stability", "Quick reloads are canceled safely"]
  },
  {
    id: "jump-shot-surprise",
    title: "The Jump-Shot Decoy",
    difficulty: "Advanced",
    description: "Surprising camping enemies hiding behind walls. By jumping past their cover line, you exploit the latency delay of the game and auto-aim mechanics to strike their head before they can coordinate their screen swipe.",
    mechanics: "A combination of weapon switch sprint, high jumping angle, and immediate rotation drag.",
    execution: [
      "Approach their wall diagonally (not straight).",
      "Slightly before reaching the wall edge, jump outwards (sideways) from the corner.",
      "In mid-air, rotate your camera to view behind their cover wall, switch to close weapon, and execute a fast straight headshot drag."
    ],
    advantages: ["Annihilates corner campers completely", "Leverages client peeker's advantage", "Catches them in awkward static crosshair positions"]
  }
];

export const CHARACTER_COMBINATIONS: CharacterCombination[] = [
  {
    id: "aggressive-rusher",
    title: "The Aggressive Rusher Build",
    role: "Clash Squad & High Kill Contests",
    tagline: "Destroy squads in close range with health regen, extra speed, and shield penetrations.",
    activeSkill: {
      name: "Wukong",
      type: "Active",
      skillName: "Camouflage",
      description: "Turns into a bush for 15s. Running into an enemy or firing resets camouflage. Scoring a knock down immediately refreshes the skill cooldown!",
      avatarPlaceholderColor: "from-green-500 to-emerald-700"
    },
    passiveSkills: [
      {
        name: "Hayato AWAKENED",
        type: "Passive",
        skillName: "Art of Blades",
        description: "Your armor penetration increases by 10% for every 10% loss in your maximum HP. Reduces frontal damage when health drops.",
        avatarPlaceholderColor: "from-blue-600 to-indigo-900"
      },
      {
        name: "Kelly REBORN",
        type: "Passive",
        skillName: "Deadly Velocity",
        description: "Increases sprinting speed by 6%. After 4 seconds of sprinting, your first weapon shot deals 106% damage.",
        avatarPlaceholderColor: "from-yellow-500 to-orange-600"
      },
      {
        name: "Jota",
        type: "Passive",
        skillName: "Sustained Raids",
        description: "Hitting an enemy with guns recovers some HP for the user. Knocking down an enemy recovers 20% of maximum HP for free.",
        avatarPlaceholderColor: "from-slate-700 to-slate-900"
      }
    ],
    strategy: "Activate bush mode to approach the enemy's cover silently. Jump and fire with MP40 or M1887. If you knock them, Jota instantly heals you, and Wukong resets! Re-bush immediately to confuse the remaining team."
  },
  {
    id: "rank-push-survival",
    title: "The Rank Push Survival Build",
    role: "Battle Royale Safe Edge / Survival",
    tagline: "Ideal for surviving outside the safe zone, healing your team, and securing placement points.",
    activeSkill: {
      name: "K (Captain Booyah)",
      type: "Active",
      skillName: "Master of All",
      description: "Max EP increases by 50. Jiu-jitsu Mode: Allies within 6m get 500% EP-to-HP conversion. Psychology Mode: Recover 3 EP every 2s, up to 250 EP.",
      avatarPlaceholderColor: "from-red-600 to-rose-900"
    },
    passiveSkills: [
      {
        name: "Moco AWAKENED",
        type: "Passive",
        skillName: "Enigma's Eye",
        description: "Tags enemies you hit for up to 6.5s. Tag info is instantly shared with all teammates on their mini-map.",
        avatarPlaceholderColor: "from-teal-400 to-cyan-700"
      },
      {
        name: "Ford",
        type: "Passive",
        skillName: "Iron Will",
        description: "Reduces damage taken when outside the Safe Zone by 24%. In addition, regenerates health immediately when taking any damage.",
        avatarPlaceholderColor: "from-amber-700 to-amber-950"
      },
      {
        name: "Maxim",
        type: "Passive",
        skillName: "Gluttony",
        description: "Reduces the eating time of Mushrooms and using Medkits speed by 25%. Ensures rapid recuperation under firefights.",
        avatarPlaceholderColor: "from-gray-400 to-gray-600"
      }
    ],
    strategy: "Use K's psychology mode to keep your EP pool topped off at 250 EP. If stuck deep in the blue zone, Ford and K will keep your HP bar from dropping. Maxim lets you heal faster than anyone can press a trigger."
  },
  {
    id: "sniper-precision",
    title: "The Ghost Sniper Build",
    role: "Long Range Squad Support",
    tagline: "Mark targets from afar, penetrate walls, and stay invisible from enemy thermal radars.",
    activeSkill: {
      name: "Homer",
      type: "Active",
      skillName: "Senses Shockwave",
      description: "Releases a drone towards the nearest enemy within 100m. Creates a 5m-radius electromagnetic pulse that reduces gun movement and firing rates by 35%.",
      avatarPlaceholderColor: "from-purple-600 to-pink-800"
    },
    passiveSkills: [
      {
        name: "Laura",
        type: "Passive",
        skillName: "Sharp Shooter",
        description: "Increases accuracy by a massive 35% when scoped in, turning semi-automatic snipers into laser-accurate railguns.",
        avatarPlaceholderColor: "from-cyan-500 to-blue-800"
      },
      {
        name: "Rafael",
        type: "Passive",
        skillName: "Dead Silent",
        description: "Adds silencer effect automatically when using Snipers and Marksman Rifles. Knocked-out enemies bleed out 85% faster.",
        avatarPlaceholderColor: "from-neutral-800 to-neutral-950"
      },
      {
        name: "Maru",
        type: "Passive",
        skillName: "Falcon Fervor",
        description: "Damage increases with distance, up to 25%. Also deals 3.5% more damage to marked enemies.",
        avatarPlaceholderColor: "from-yellow-600 to-yellow-900"
      }
    ],
    strategy: "Keep your distance in a secure elevated mountain brush. Use Rafal's silent sniping to eliminate targets. Since Laura keeps your scope locked and Rafael accelerates downing bleed-out, squads will disintegrate before they spot you!"
  }
];

export function calculateSensitivities(deviceModel: string, customDpi: number, handPreference: "precision" | "speed"): SensitivitySettings {
  // Let's create a dynamic calculation engine based on device characteristics!
  // Android generally requires high sensitivity offsets to combat lower touch screen sampling rates compared to iOS.
  // Lower screen sizes require higher base sensitivity to achieve equivalent swipes.
  // Higher DPI requires lower game general sensitivity because the pointer is already moving faster.
  
  let baseGeneral = 95;
  let devMatch = POPULAR_DEVICES.find(d => deviceModel.toLowerCase().includes(d.model.toLowerCase()) || d.model.toLowerCase().includes(deviceModel.toLowerCase()));
  if (devMatch) {
    baseGeneral = devMatch.sensitivities.general;
  } else {
    // General fallback calculation
    if (customDpi > 500) {
      baseGeneral = 90;
    } else if (customDpi < 360) {
      baseGeneral = 100;
    } else {
      baseGeneral = 96;
    }
  }

  // Adjust for preference
  if (handPreference === "speed") {
    baseGeneral = Math.min(100, baseGeneral + 3);
  } else {
    baseGeneral = Math.max(88, baseGeneral - 4);
  }

  // Generate related scopes based on general
  const general = baseGeneral;
  const redDot = Math.min(100, Math.round(general * 0.94));
  const scope2x = Math.min(100, Math.round(general * 0.90));
  const scope4x = Math.min(100, Math.round(general * 0.86));
  const sniper = Math.min(100, Math.round(general * 0.50 + (handPreference === "precision" ? -5 : 5)));
  const freeLook = Math.min(100, Math.round(general * 0.75));

  return {
    general,
    redDot,
    scope2x,
    scope4x,
    sniper,
    freeLook
  };
}
