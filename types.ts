
export enum GameState {
  INTRO,
  MINI_GAME,
  AI_APOLOGY,
  FINAL_DECISION,
  FORGIVEN
}

export interface Heart {
  id: number;
  x: number;
  y: number;
  value: string;
  speed: number;
}
