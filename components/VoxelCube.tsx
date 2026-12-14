import Image from "next/image";
import { cn } from "@/lib/utils";

type VoxelVariant = "36" | "52" | "24-cyan" | "24-blue";

type VoxelCubeProps = {
  className?: string;
  variant: VoxelVariant;
};

const voxelAssets: Record<
  VoxelVariant,
  { height: number; src: string; width: number }
> = {
  "36": { src: "/icons/hero/voxel-cube-36.svg", width: 36, height: 36 },
  "52": { src: "/icons/hero/voxel-cube-52.svg", width: 52, height: 52 },
  "24-cyan": {
    src: "/icons/hero/voxel-cube-24-cyan.svg",
    width: 24,
    height: 24,
  },
  "24-blue": {
    src: "/icons/hero/voxel-cube-24-blue.svg",
    width: 24,
    height: 24,
  },
};

export function VoxelCube({ className, variant }: VoxelCubeProps) {
  const { height, src, width } = voxelAssets[variant];

  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      className={cn("pointer-events-none absolute", className)}
    />
  );
}
