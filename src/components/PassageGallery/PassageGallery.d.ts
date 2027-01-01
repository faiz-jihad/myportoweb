import type { ComponentType } from 'react';

export interface PassageGalleryItem {
  title: string;
  src?: string;
  alt?: string;
}

export interface PassageGalleryProps {
  theme?: 'dark' | 'light';
  accent?: string;
  title?: string;
  depth?: number;
  size?: number;
  radius?: number;
  speed?: number;
  showLabels?: boolean;
  showControls?: boolean;
  autoPlay?: boolean;
  interval?: number;
  items?: PassageGalleryItem[];
  id?: string;
  className?: string;
}

declare const PassageGallery: ComponentType<PassageGalleryProps>;
export default PassageGallery;

