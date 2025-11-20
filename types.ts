export interface NotificationPayload {
  title: string;
  body: string;
  url?: string;
  icon?: string;
}

export enum ViewState {
  HOME = 'HOME',
  BROADCAST = 'BROADCAST',
}

export interface GeneratedContent {
  title: string;
  description: string;
}