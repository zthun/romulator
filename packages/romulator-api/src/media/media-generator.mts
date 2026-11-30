import { Injectable } from "@nestjs/common";
import { html } from "@zthun/helpful-fn";

/**
 * The injection token for the media generator.
 */
export const ZRomulatorMediaGeneratorToken = Symbol("media-generator");

/**
 * A generator that generates in memory media for systems and
 * games that have their media missing.
 */
export interface IZRomulatorMediaGenerator {
  /**
   * Generates a 373 × 187 SVG logo with centered uppercase white text on a
   * transparent background.
   *
   * @param name -
   *        The text to render. An empty or whitespace-only value is rendered as
   *        a question mark.
   *
   * @returns
   *        A promise that resolves to a buffer containing the SVG.
   */
  generate(name: string): Promise<Buffer>;
}

/**
 * An implementation of the ZRomulatorMediaGenerator.
 */
@Injectable()
export class ZRomulatorMediaGenerator implements IZRomulatorMediaGenerator {
  /** {@inheritDoc IZRomulatorMediaGenerator.generate} */
  public generate(name: string): Promise<Buffer> {
    const width = 373;
    const height = 187;
    const fallbackName = name?.trim().length ? name.trim() : "?";
    const uppercaseName = fallbackName.toUpperCase();
    const escapedName = this.escapeSvgText(uppercaseName);

    const svg = html`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="${width}"
        height="${height}"
        viewBox="0 0 ${width} ${height}"
      >
        <text
          x="50%"
          y="50%"
          fill="#fff"
          font-size="48"
          text-anchor="middle"
          textLength="${width}"
          lengthAdjust="spacingAndGlyphs"
        >
          ${escapedName}
        </text>
      </svg>
    `;

    return Promise.resolve(Buffer.from(svg));
  }

  private escapeSvgText(value: string): string {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }
}
