import type { CSSProperties } from "react";
import Image from "next/image";
import voxelCube24Blue from "@/assets/cubes/voxel-cube-24-blue.svg";
import voxelCube24Cyan from "@/assets/cubes/voxel-cube-24-cyan.svg";
import voxelCube36 from "@/assets/cubes/voxel-cube-36.svg";
import voxelCube52 from "@/assets/cubes/voxel-cube-52.svg";
import { cn } from "@/lib/utils";

type VoxelVariant = "36" | "52" | "24-cyan" | "24-blue";

type VoxelCubeProps = {
  className?: string;
  delay?: number;
  variant: VoxelVariant;
};

const voxelAssets: Record<
  VoxelVariant,
  {
    duration: string;
    floatY: string;
    height: number;
    rotate: string;
    src: typeof voxelCube36;
    width: number;
  }
> = {
  "52": {
    src: voxelCube52,
    width: 52,
    height: 52,
    floatY: "-16px",
    rotate: "5deg",
    duration: "5.2s",
  },
  "36": {
    src: voxelCube36,
    width: 36,
    height: 36,
    floatY: "-13px",
    rotate: "-4.5deg",
    duration: "4.4s",
  },
  "24-cyan": {
    src: voxelCube24Cyan,
    width: 24,
    height: 24,
    floatY: "-10px",
    rotate: "6deg",
    duration: "3.6s",
  },
  "24-blue": {
    src: voxelCube24Blue,
    width: 24,
    height: 24,
    floatY: "-10px",
    rotate: "-5deg",
    duration: "3.9s",
  },
};

export function VoxelCube({
  className,
  delay = 0,
  variant,
}: VoxelCubeProps) {
  const { duration, floatY, height, rotate, src, width } =
    voxelAssets[variant];

  const motionStyle = {
    "--float-y": floatY,
    "--float-rot": rotate,
    "--float-duration": duration,
    "--float-delay": `${delay}s`,
  } as CSSProperties;

  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      style={motionStyle}
      className={cn(
        "pointer-events-none absolute animate-voxel select-none",
        className,
      )}
    />
  );
}