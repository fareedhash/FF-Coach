/**
 * Types and interfaces for the Free Fire Gaming Guide application.
 */

export interface SensitivitySettings {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniper: number;
  freeLook: number;
}

export interface PresetDevice {
  brand: string;
  model: string;
  screenSize: string; // e.g. "6.1 inches", "6.7 inches"
  dpiDefault: number;
  dpiRecommended: number;
  sensitivities: SensitivitySettings;
}

export interface DragStyle {
  id: string;
  name: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  controls: string[]; // Step-by-step
  proTip: string;
  iconName: string; // Lucide icon identifier
}

export interface GlooWallTechnique {
  id: string;
  name: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  executionSteps: string[];
  proTip: string;
  iconName: string;
}

export interface HudLayout {
  id: string;
  title: string;
  category: "Best 3-Finger HUD for Rushers" | "Best 4-Finger HUD for Competitive Players" | "Standard 2-Finger Speed HUD";
  description: string;
  primaryAttributes: string[];
  layoutSpecs: {
    fireButtonSize: string;
    fireButtonPosition: string;
    glooWallPosition: string;
    crouchButtonPosition: string;
    leftFireButton: string;
  };
  visualGuide: string; // Description of layout
}

export interface MovementStyle {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  mechanics: string;
  execution: string[];
  advantages: string[];
}

export interface CharacterItem {
  name: string;
  type: "Active" | "Passive";
  skillName: string;
  description: string;
  avatarPlaceholderColor: string; // for custom stylized aesthetic avatar card
}

export interface CharacterCombination {
  id: string;
  title: string;
  role: string;
  tagline: string;
  activeSkill: CharacterItem;
  passiveSkills: CharacterItem[]; // Exactly 3 passive skills
  strategy: string;
}
