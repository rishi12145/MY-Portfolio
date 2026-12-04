import * as THREE from "three";
import type { SkyMode } from "@/providers/ThemeProvider";

export interface CosmicThemePalette {
  bgDeep: THREE.Color;
  bgMid: THREE.Color;
  nebulaA: THREE.Color;
  nebulaB: THREE.Color;
  nebulaC: THREE.Color;
  starTintA: THREE.Color;
  starTintB: THREE.Color;
  cometColor: THREE.Color;
  auroraStrength: number;
  nebulaStrength: number;
}

export const COSMIC_THEMES: Record<SkyMode, CosmicThemePalette> = {
  night: {
    bgDeep: new THREE.Color("#020308"),
    bgMid: new THREE.Color("#070c1b"),
    nebulaA: new THREE.Color("#1e3a8a"),
    nebulaB: new THREE.Color("#0f172a"),
    nebulaC: new THREE.Color("#3b82f6"),
    starTintA: new THREE.Color("#ffffff"),
    starTintB: new THREE.Color("#cbd5e1"),
    cometColor: new THREE.Color("#e2e8f0"),
    auroraStrength: 0.0,
    nebulaStrength: 0.35,
  },
  "purple-pink": {
    bgDeep: new THREE.Color("#05020d"),
    bgMid: new THREE.Color("#130728"),
    nebulaA: new THREE.Color("#7c3aed"),
    nebulaB: new THREE.Color("#ec4899"),
    nebulaC: new THREE.Color("#2563eb"),
    starTintA: new THREE.Color("#f5d0fe"),
    starTintB: new THREE.Color("#93c5fd"),
    cometColor: new THREE.Color("#f472b6"),
    auroraStrength: 0.0,
    nebulaStrength: 0.92,
  },
  aurora: {
    bgDeep: new THREE.Color("#020813"),
    bgMid: new THREE.Color("#051726"),
    nebulaA: new THREE.Color("#10b981"),
    nebulaB: new THREE.Color("#06b6d4"),
    nebulaC: new THREE.Color("#0f766e"),
    starTintA: new THREE.Color("#a7f3d0"),
    starTintB: new THREE.Color("#67e8f9"),
    cometColor: new THREE.Color("#5eead4"),
    auroraStrength: 1.0,
    nebulaStrength: 0.55,
  },
};
