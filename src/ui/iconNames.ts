const iconNames = [
  "arrow",
  "check",
  "close",
  "spark",
  "oil",
  "shield",
  "air",
  "wiper",
  "car",
] as const;

export type IconName = (typeof iconNames)[number];

export function isIconName(name: string): name is IconName {
  return iconNames.some((icon) => icon === name);
}
