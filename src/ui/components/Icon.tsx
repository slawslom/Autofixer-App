import Svg, { Circle, Path, Rect } from "react-native-svg";
import { colors } from "../theme";

export type IconName =
  | "arrow"
  | "check"
  | "close"
  | "spark"
  | "oil"
  | "shield"
  | "air"
  | "wiper"
  | "car";
export function Icon({
  name,
  size = 22,
  color = colors.ink,
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <Path d="M5 12h14m-6-6 6 6-6 6" />,
    check: <Path d="m5 12 4 4L19 6" />,
    close: <Path d="m6 6 12 12M6 18 18 6" />,
    spark: (
      <>
        <Path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z" />
        <Path d="M20 2v4m-2-2h4" />
      </>
    ),
    oil: (
      <>
        <Path d="M5 9h11l3 5v5H5Zm3 0V6h6v3m5 5 3-2M2 7l3 3" />
        <Path d="M10 12c-3 3-2 5 0 5s3-2 0-5Z" />
      </>
    ),
    shield: (
      <>
        <Path d="m12 3 8 3v6c0 4-5 8-8 9-3-1-8-5-8-9V6Z" />
        <Path d="m8 12 3 3 5-6" />
      </>
    ),
    air: (
      <>
        <Path d="M3 8h12c5 0 4-6 1-5M3 12h16c4 0 4 6 0 6M3 16h8c4 0 4 5 1 5" />
      </>
    ),
    wiper: (
      <>
        <Path d="M3 15a12 12 0 0 1 18 0l-3 3a8 8 0 0 0-12 0Zm9 5 5-10" />
      </>
    ),
    car: (
      <>
        <Path d="m4 10 2-5h12l2 5m-17 0h18v8H3Z" />
        <Path d="M6 18v2m12-2v2M3 10H1m20 0h2" />
        <Circle cx="6.5" cy="14" r=".6" />
        <Circle cx="17.5" cy="14" r=".6" />
      </>
    ),
  };
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name as IconName] ?? (
        <Rect x="5" y="5" width="14" height="14" rx="4" />
      )}
    </Svg>
  );
}
