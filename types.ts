export enum AppMode {
  LIVE = 'LIVE',
  CHAT = 'CHAT',
  CREATIVE = 'CREATIVE',
  SETTINGS = 'SETTINGS'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface VeoConfig {
  aspectRatio: '16:9' | '9:16';
  resolution: '720p' | '1080p';
}