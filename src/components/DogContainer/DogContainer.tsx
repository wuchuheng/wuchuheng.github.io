import React, { useEffect, useRef } from "react";
import styles from "./styles.module.scss";

export default function DogContainer() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    let disposed = false;

    async function updateMotion() {
      if (motion.matches) {
        stop?.();
        stop = undefined;
        return;
      }
      try {
        const { mountDog } = await import("./VoxelDog/VoxelDog");
        if (!disposed && !motion.matches && !stop) stop = mountDog(element);
      } catch (error) {
        console.warn("Using the static dog preview.", error);
      }
    }

    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => {
      disposed = true;
      motion.removeEventListener("change", updateMotion);
      stop?.();
    };
  }, []);

  return (
    <div className={styles.model} ref={container} aria-hidden="true">
      <img src="/img/voxel-dog.webp" alt="" />
    </div>
  );
}
