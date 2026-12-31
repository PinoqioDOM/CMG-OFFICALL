import type { CSSProperties, ReactElement } from "react";

interface LiquidItem {
  title: string;
  image: string;
  background?: string;
  color?: string;
  imageScale?: number;
}

interface LiquidDragProps {
  items?: LiquidItem[];
  showArrows?: boolean;
  loop?: boolean;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  onIndexChange?: (index: number) => void;
  fontFamily?: string;
  fontWeight?: number;
}

export default function LiquidDrag(props: LiquidDragProps): ReactElement | null;