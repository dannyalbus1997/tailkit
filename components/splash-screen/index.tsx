import type { JSX } from "react";
import type { SplashScreenProps } from "./splash-screen.types";
import { styles } from "./splash-screen.styles";

export function SplashScreen({ children }: SplashScreenProps): JSX.Element {
  return <div className={styles.mainContainer}>{children}</div>;
}
