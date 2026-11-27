import Image, { ImageProps } from "next/image";
type IconProps = {
  width?: number;
  height?: number;
} & Omit<ImageProps, "width" | "height">;
export const Icon = ({ width = 22, height = 28, ...props }: IconProps) => {
  return <Image width={width} height={height} {...props} />;
};
