import Image from "next/image";
import voxelCube24Blue from "@/assets/cubes/voxel-cube-24-blue.svg";
import voxelCube24Cyan from "@/assets/cubes/voxel-cube-24-cyan.svg";
import voxelCube36 from "@/assets/cubes/voxel-cube-36.svg";
import voxelCube52 from "@/assets/cubes/voxel-cube-52.svg";
import { cn } from "@/lib/utils";

type VoxelVariant = "36" | "52" | "24-cyan" | "24-blue";

type VoxelCubeProps = {
  className?: string;
  variant: VoxelVariant;
};

const voxelAssets: Record<
  VoxelVariant,
  { height: number; src: typeof voxelCube36; width: number }
> = {
  "36": { src: voxelCube36, width: 36, height: 36 },
  "52": { src: voxelCube52, width: 52, height: 52 },
  "24-cyan": {
    src: voxelCube24Cyan,
    width: 24,
    height: 24,
  },
  "24-blue": {
    src: voxelCube24Blue,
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
