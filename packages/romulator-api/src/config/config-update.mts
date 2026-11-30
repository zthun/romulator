import { ApiProperty } from "@nestjs/swagger";
import { IsDefined, IsNotEmptyObject, IsObject } from "class-validator";

/**
 * Validates the HTTP body used to update settings.
 */
export class ZRomulatorConfigUpdateDto<
  T extends Record<string, unknown> = Record<string, unknown>,
> {
  /**
   * The nonempty object of settings values to merge into the persisted
   * contents.
   */
  @ApiProperty({ type: "object", properties: {} })
  @IsDefined({ message: "The contents of the config is required" })
  @IsObject({ message: "The contents of the config must be an object " })
  @IsNotEmptyObject()
  contents: T;
}
