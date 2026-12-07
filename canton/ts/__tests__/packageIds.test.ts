// The pinned package ids against the DARs: the vendored wormhole-core DAR and the ntt DAR of this
// repository. CANTON_NTT_DAR names an ntt DAR; else the dpm build output is read when present.
import fs from "node:fs";
import { CORE_PACKAGE_ID } from "@wormhole-foundation/sdk-canton";
import { NTT_PACKAGE_ID } from "../src/index.js";
import { readMainPackageIdOfDar } from "./fixtures/damlArchive.js";

const CORE_DAR_PATH = new URL(
  "../../dars/wormhole-core-0.15.0.dar",
  import.meta.url
);
const TOKEN_DAR_PATH = new URL(
  "../../dars/token-cip0056-0.2.0.dar",
  import.meta.url
);
const NTT_DAR_PATH =
  process.env["CANTON_NTT_DAR"] ??
  new URL("../../ntt/.daml/dist/ntt-0.13.0.dar", import.meta.url);
const itWithNttDar = fs.existsSync(NTT_DAR_PATH) ? it : it.skip;

describe("pinned package ids", () => {
  it("the vendored CORE_PACKAGE_ID is the main package of dars/wormhole-core-0.15.0.dar", () => {
    expect(readMainPackageIdOfDar(fs.readFileSync(CORE_DAR_PATH))).toBe(
      CORE_PACKAGE_ID
    );
  });

  itWithNttDar(
    "NTT_PACKAGE_ID is the main package of the ntt 0.13.0 DAR",
    () => {
      expect(readMainPackageIdOfDar(fs.readFileSync(NTT_DAR_PATH))).toBe(
        NTT_PACKAGE_ID
      );
    }
  );

  it("another DAR has another main package id", () => {
    const tokenPackageId = readMainPackageIdOfDar(
      fs.readFileSync(TOKEN_DAR_PATH)
    );
    expect(tokenPackageId).toMatch(/^[0-9a-f]{64}$/);
    expect(tokenPackageId).not.toBe(CORE_PACKAGE_ID);
    expect(tokenPackageId).not.toBe(NTT_PACKAGE_ID);
  });

  it.each([
    ["bytes that are not a zip", Buffer.from("not a DAR")],
    ["a truncated DAR", fs.readFileSync(CORE_DAR_PATH).subarray(0, 4096)],
  ])("refuses %s", (_caseName, bytes) => {
    expect(() => readMainPackageIdOfDar(bytes)).toThrow(
      /zip end-of-central-directory|runs past the end of the DAR|wrong signature/
    );
  });
});
