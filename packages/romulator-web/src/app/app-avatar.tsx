import { ZImage } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

/**
 * Renders the Romulator logo in the application banner.
 */
export function ZRomulatorAvatar() {
  return (
    <ZImage
      src="/png/romulator-256x256.png"
      width={ZSizeFixed.Medium}
      fit="contain"
    />
  );
}
