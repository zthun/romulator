import { ZCaption, ZH1 } from "@zthun/fashion-boutique";

/**
 * Renders the application name in the banner.
 */
export function ZRomulatorTitle() {
  return (
    <div className="ZRomulatorTitle-root">
      <ZH1 compact>Romulator</ZH1>
      <ZCaption compact>Organize your Games</ZCaption>
    </div>
  );
}
