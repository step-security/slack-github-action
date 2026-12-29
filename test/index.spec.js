import fs from "node:fs";
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
import webapi from "@slack/web-api";
import webhook from "@slack/webhook";
import sinon from "sinon";
=======
import { mock } from "node:test";
import webapi from "@slack/web-api";
import webhook from "@slack/webhook";
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b

/**
 * Hello experimenter! These tests are here to confirm that the happy paths keep
 * working and error cases are thrown.
 *
 * Tests are grouped with related related code using a file *.spec.js extension.
 * These test related functionalities of units but a full suite of integration
 * tests confirm correctness of the actual workflows in .github/workflows/*.yml.
 *
 * Actual tests begin in send.spec.js which has integration tests. Other modules
 * test the edges of this action.
 */

/**
 * The Mock class sets expected behaviors and test listeners for dependencies.
 */
export class Mock {
  /**
   * Setup stubbed dependencies and configure default input arguments for all
   * tests.
   *
   * @see {@link ../action.yml}
   */
  constructor() {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
    this.sandbox = sinon.createSandbox();
    this.calls = this.sandbox.stub(webapi.WebClient.prototype, "apiCall");
    this.core = {
      debug: this.sandbox.stub(),
      error: this.sandbox.stub(),
      getInput: this.sandbox.stub(),
      getBooleanInput: this.sandbox.stub(),
      info: this.sandbox.stub(),
      isDebug: this.sandbox.stub(),
      setFailed: this.sandbox.stub(),
      setOutput: this.sandbox.stub(),
      setSecret: this.sandbox.stub(),
      warning: this.sandbox.stub(),
    };
    this.fetch = this.sandbox.stub(globalThis, "fetch");
    this.fs = this.sandbox.stub(fs);
=======
    this.reset();
  }

  /**
   * Testing interface that restores existing mocks and replaces these with new
   * mocks without internal state.
   *
   * Values returned from inputs and files are matched to the arguments of the
   * call using the "inputs", "booleanInputs", and "files" maps.
   */
  reset() {
    mock.reset();
    this.booleanInputs = new Map();
    this.files = new Map();
    this.inputs = new Map([
      ["errors", "false"],
      ["retries", "5"],
    ]);
    this.calls = mock.method(
      webapi.WebClient.prototype,
      "apiCall",
      () => undefined,
    );
    this.core = {
      debug: mock.fn(),
      error: mock.fn(),
      getInput: mock.fn((name) => this.inputs.get(name)),
      getBooleanInput: mock.fn((name) => this.booleanInputs.get(name)),
      info: mock.fn(),
      isDebug: mock.fn(),
      setFailed: mock.fn(),
      setOutput: mock.fn(),
      setSecret: mock.fn(),
      warning: mock.fn(),
    };
    this.fetch = mock.method(globalThis, "fetch", () => undefined);
    this.fs = {
      readFileSync: mock.method(fs, "readFileSync", (file, encoding) =>
        encoding === "utf-8" ? this.files.get(file) : undefined,
      ),
    };
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
    this.webapi = {
      WebClient: function () {
        this.apiCall = () => ({
          ok: true,
        });
      },
    };
    this.webhook = {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      incoming: this.sandbox.stub(webhook.IncomingWebhook.prototype, "send"),
      trigger: this.sandbox.stub(webhook.WebhookTrigger.prototype, "send"),
    };
    this.core.getInput.withArgs("errors").returns("false");
    this.core.getInput.withArgs("retries").returns("5");
  }

  /**
   * Testing interface that removes internal state from existing stubs.
   */
  reset() {
    this.sandbox.reset();
    this.calls.resetHistory();
    this.core.debug.reset();
    this.core.error.reset();
    this.core.getInput.reset();
    this.core.getBooleanInput.reset();
    this.core.info.reset();
    this.core.isDebug.reset();
    this.core.setFailed.reset();
    this.core.setOutput.reset();
    this.core.setSecret.reset();
    this.core.warning.reset();
    this.fetch.reset();
    this.webapi = {
      WebClient: function () {
        this.apiCall = () => ({
          ok: true,
        });
      },
    };
    this.webhook.incoming.resetHistory();
    this.webhook.trigger.resetHistory();
    this.core.getInput.withArgs("errors").returns("false");
    this.core.getInput.withArgs("retries").returns("5");
=======
      incoming: mock.method(
        webhook.IncomingWebhook.prototype,
        "send",
        () => undefined,
      ),
      trigger: mock.method(
        webhook.WebhookTrigger.prototype,
        "send",
        () => undefined,
      ),
    };
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
    process.env.SLACK_TOKEN = "";
    process.env.SLACK_WEBHOOK_URL = "";
  }
}

export const mocks = new Mock();
