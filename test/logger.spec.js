import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { LogLevel } from "@slack/logger";
import Logger from "../src/logger.js";
import { mocks } from "./index.spec.js";

describe("logger", () => {
  beforeEach(() => {
    mocks.reset();
  });

  describe("level", () => {
    it("debug", () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.isDebug.returns(true);
=======
      mocks.core.isDebug.mock.mockImplementation(() => true);
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      const { logger } = new Logger(mocks.core);
      const actual = logger.getLevel();
      const expected = LogLevel.DEBUG;
      assert.strictEqual(actual, expected);
    });

    it("info", () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.isDebug.returns(false);
=======
      mocks.core.isDebug.mock.mockImplementation(() => false);
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      const { logger } = new Logger(mocks.core);
      const actual = logger.getLevel();
      const expected = LogLevel.INFO;
      assert.strictEqual(actual, expected);
    });
  });
});
