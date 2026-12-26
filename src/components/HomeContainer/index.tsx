import React from "react";
import type { HomeContainerProps } from "./index.d";
import HomepageFeatures from "../HomepageFeatures";
import styles from "./styles.module.scss";

export default function HomeContainer({ children }: HomeContainerProps) {
  return (
    <main className={styles.home}>
      <div className={styles.hero}>{children}</div>
      <HomepageFeatures />
    </main>
  );
}
