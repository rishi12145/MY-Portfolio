export interface SceneRuntimeProps {
  /** Normalized storyboard timeline progress from 0.0 (start) to 1.0 (completed). */
  progress: number;
  /** Zero-based index of the currently active workflow stage. */
  activeStage: number;
  /** Whether playback is active. */
  playing: boolean;
  /** Whether optional explanatory 3D labels should be rendered. */
  showLabels: boolean;
}

export interface CameraKeyframe {
  position: [number, number, number];
  target: [number, number, number];
}
