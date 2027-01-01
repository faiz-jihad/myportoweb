import type { CSSProperties, ForwardRefExoticComponent, RefAttributes } from 'react';

export interface SignalMapPoint {
  id: string;
  label: string;
  lat: number;
  lng: number;
  value?: string | number;
}

export interface SignalMapHandle {
  send: (fromId: string, toId: string) => void;
  burst: (fromId: string) => void;
}

export interface SignalMapProps {
  points?: SignalMapPoint[];
  routes?: [string, string][];
  projection?: 'miller' | 'natural' | 'equirectangular';
  grid?: 'hex' | 'square';
  dotShape?: 'circle' | 'square';
  theme?: 'auto' | 'dark' | 'light';
  labels?: 'hover' | 'always' | 'none';
  density?: number;
  dotSize?: number;
  rate?: number;
  travel?: number;
  arcHeight?: number;
  trail?: number;
  rippleSize?: number;
  height?: number | string;
  ocean?: boolean;
  trace?: boolean;
  ripple?: boolean;
  markers?: boolean;
  autoplay?: boolean;
  showPause?: boolean;
  interactive?: boolean;
  accentColor?: string;
  dotColor?: string;
  textColor?: string;
  className?: string;
  style?: CSSProperties;
}

declare const SignalMap: ForwardRefExoticComponent<SignalMapProps & RefAttributes<SignalMapHandle>>;
export default SignalMap;
