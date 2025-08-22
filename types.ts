
export interface ImageItem {
  id: string;
  src: string;
}

export interface AlertMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}
