
export type TemplateType = 'hearts' | 'flowers' | 'fire' | 'saturn' | 'fireworks';

export interface GestureState {
  expansion: number;  // 0 to 1: dispersion of particles
  scale: number;      // 0.5 to 2: overall size
  rotation: number;   // 0 to 360: rotation angle of the hand
  positionX: number;  // -5 to 5: mapped horizontal position
  positionY: number;  // -5 to 5: mapped vertical position
  isClosed: boolean;  // hand is in a fist
  handsDetected: boolean;
}

export interface AppConfig {
  color: string;
  template: TemplateType;
  particleCount: number;
}
