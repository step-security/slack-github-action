import assert from "node:assert";
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
import { beforeEach, describe, it } from "node:test";
import webapi from "@slack/web-api";
import webhook from "@slack/webhook";
import sinon from "sinon";
=======
import { beforeEach, describe, it, mock } from "node:test";
import webapi from "@slack/web-api";
import webhook from "@slack/webhook";
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
import Config from "../src/config.js";
import SlackError from "../src/errors.js";
import send from "../src/send.js";
import { mocks } from "./index.spec.js";

/**
 * Confirm values from the action input or environment variables are gathered
 * or errors are thrown for invalid inputs.
 *
 * An assumption is made around these same checks and parsings being done for
 * each collection of configurations, but only the edge cases of checks are done
 * here.
 */
describe("config", () => {
  beforeEach(() => {
    mocks.reset();
  });

  describe("inputs", () => {
    it("valid values are collected from the action inputs", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("api").returns("http://localhost:8080");
      mocks.core.getBooleanInput.withArgs("errors").returns(true);
      mocks.core.getInput.withArgs("method").returns("chat.postMessage");
      mocks.core.getInput.withArgs("payload").returns('"hello": "world"');
      mocks.core.getInput.withArgs("proxy").returns("https://example.com");
      mocks.core.getInput.withArgs("retries").returns("0");
      mocks.core.getInput.withArgs("token").returns("xoxb-example");
=======
      mocks.inputs.set("api", "http://localhost:8080");
      mocks.booleanInputs.set("errors", true);
      mocks.inputs.set("method", "chat.postMessage");
      mocks.inputs.set("payload", '"hello": "world"');
      mocks.inputs.set("proxy", "https://example.com");
      mocks.inputs.set("retries", "0");
      mocks.inputs.set("token", "xoxb-example");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      const config = new Config(mocks.core);
      assert.equal(config.inputs.api, "http://localhost:8080");
      assert.equal(config.inputs.errors, true);
      assert.equal(config.inputs.method, "chat.postMessage");
      assert.equal(config.inputs.payload, '"hello": "world"');
      assert.equal(config.inputs.proxy, "https://example.com");
      assert.equal(config.inputs.retries, config.Retries.ZERO);
      assert.equal(config.inputs.token, "xoxb-example");
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      assert.ok(mocks.core.setSecret.withArgs("xoxb-example").called);
=======
      assert.ok(
        mocks.core.setSecret.mock.calls.some(
          (call) => call.arguments[0] === "xoxb-example",
        ),
      );
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
    });

    it("allows token environment variables with a webhook", async () => {
      process.env.SLACK_TOKEN = "xoxb-example";
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("webhook").returns("https://example.com");
      mocks.core.getInput.withArgs("webhook-type").returns("incoming-webhook");
=======
      mocks.inputs.set("webhook", "https://example.com");
      mocks.inputs.set("webhook-type", "incoming-webhook");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      const config = new Config(mocks.core);
      assert.equal(config.inputs.token, "xoxb-example");
      assert.equal(config.inputs.webhook, "https://example.com");
      assert.equal(config.inputs.webhookType, "incoming-webhook");
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      assert.ok(mocks.core.setSecret.withArgs("xoxb-example").called);
      assert.ok(mocks.core.setSecret.withArgs("https://example.com").called);
=======
      assert.ok(
        mocks.core.setSecret.mock.calls.some(
          (call) => call.arguments[0] === "xoxb-example",
        ),
      );
      assert.ok(
        mocks.core.setSecret.mock.calls.some(
          (call) => call.arguments[0] === "https://example.com",
        ),
      );
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
    });

    it("allows webhook environment variables with a token", async () => {
      process.env.SLACK_WEBHOOK_URL = "https://example.com";
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("method").returns("chat.postMessage");
      mocks.core.getInput.withArgs("token").returns("xoxb-example");
=======
      mocks.inputs.set("method", "chat.postMessage");
      mocks.inputs.set("token", "xoxb-example");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      const config = new Config(mocks.core);
      assert.equal(config.inputs.method, "chat.postMessage");
      assert.equal(config.inputs.token, "xoxb-example");
      assert.equal(config.inputs.webhook, "https://example.com");
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      assert.ok(mocks.core.setSecret.withArgs("xoxb-example").called);
      assert.ok(mocks.core.setSecret.withArgs("https://example.com").called);
    });

    it("errors when both the token and webhook is provided", async () => {
      mocks.core.getInput.withArgs("token").returns("xoxb-example");
      mocks.core.getInput.withArgs("webhook").returns("https://example.com");
=======
      assert.ok(
        mocks.core.setSecret.mock.calls.some(
          (call) => call.arguments[0] === "xoxb-example",
        ),
      );
      assert.ok(
        mocks.core.setSecret.mock.calls.some(
          (call) => call.arguments[0] === "https://example.com",
        ),
      );
    });

    it("errors when both the token and webhook is provided", async () => {
      mocks.inputs.set("token", "xoxb-example");
      mocks.inputs.set("webhook", "https://example.com");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        new Config(mocks.core);
        assert.fail("Failed to error when invalid inputs are provided");
      } catch (err) {
        if (err instanceof SlackError) {
          assert.ok(
            err.message.includes(
              "Invalid input! Either the token or webhook is required - not both.",
            ),
          );
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
          assert.ok(mocks.core.setSecret.withArgs("xoxb-example").called);
          assert.ok(
            mocks.core.setSecret.withArgs("https://example.com").called,
=======
          assert.ok(
            mocks.core.setSecret.mock.calls.some(
              (call) => call.arguments[0] === "xoxb-example",
            ),
          );
          assert.ok(
            mocks.core.setSecret.mock.calls.some(
              (call) => call.arguments[0] === "https://example.com",
            ),
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
          );
        } else {
          assert.fail(err);
        }
      }
    });

    it("errors if the method is provided without a token", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("method").returns("chat.postMessage");
=======
      mocks.inputs.set("method", "chat.postMessage");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        new Config(mocks.core);
        assert.fail("Failed to error when invalid inputs are provided");
      } catch (err) {
        if (err instanceof SlackError) {
          assert.ok(
            err.message.includes(
              "Missing input! A token must be provided to use the method decided.",
            ),
          );
        } else {
          assert.fail(err);
        }
      }
    });

    it("errors if neither the token or webhook is provided", async () => {
      try {
        new Config(mocks.core);
        assert.fail("Failed to error when invalid inputs are provided");
      } catch (err) {
        if (err instanceof SlackError) {
          assert.ok(
            err.message.includes(
              "Missing input! Either a method or webhook is required to take action.",
            ),
          );
        } else {
          assert.fail(err);
        }
      }
    });

    it("errors if a webhook is provided without the type", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("webhook").returns("https://example.com");
=======
      mocks.inputs.set("webhook", "https://example.com");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        new Config(mocks.core);
        assert.fail("Failed to error when invalid inputs are provided");
      } catch (err) {
        if (err instanceof SlackError) {
          assert.ok(
            err.message.includes(
              "Missing input! The webhook type must be 'incoming-webhook' or 'webhook-trigger'.",
            ),
          );
        } else {
          assert.fail(err);
        }
      }
    });

    it("errors if the webhook type does not match techniques", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("webhook").returns("https://example.com");
      mocks.core.getInput.withArgs("webhook-type").returns("post");
=======
      mocks.inputs.set("webhook", "https://example.com");
      mocks.inputs.set("webhook-type", "post");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        new Config(mocks.core);
        assert.fail("Failed to error when invalid inputs are provided");
      } catch (err) {
        if (err instanceof SlackError) {
          assert.ok(
            err.message.includes(
              "Invalid input! The webhook type must be 'incoming-webhook' or 'webhook-trigger'.",
            ),
          );
        } else {
          assert.fail(err);
        }
      }
    });
  });

  describe("instrument", () => {
    it("adds metadata to webapi with package name and version", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      const stub = sinon.stub();
=======
      const stub = mock.fn();
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      const original = Object.getOwnPropertyDescriptor(
        webapi,
        "addAppMetadata",
      );
      Object.defineProperty(webapi, "addAppMetadata", {
        value: stub,
        configurable: true,
      });
      try {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
        mocks.core.getInput.withArgs("method").returns("chat.postMessage");
        mocks.core.getInput.withArgs("token").returns("xoxb-example");
        new Config(mocks.core);
        assert.ok(stub.calledOnce);
        const { name, version } = stub.firstCall.args[0];
        assert.equal(name, "slack-github-action");
=======
        mocks.inputs.set("method", "chat.postMessage");
        mocks.inputs.set("token", "xoxb-example");
        new Config(mocks.core);
        assert.equal(stub.mock.callCount(), 1);
        const { name, version } = stub.mock.calls[0].arguments[0];
        assert.equal(name, "@slack/slack-github-action");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
        assert.ok(version);
      } finally {
        Object.defineProperty(webapi, "addAppMetadata", original);
      }
    });

    it("adds metadata to webhook with package name and version", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      const stub = sinon.stub();
=======
      const stub = mock.fn();
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      const original = Object.getOwnPropertyDescriptor(
        webhook,
        "addAppMetadata",
      );
      Object.defineProperty(webhook, "addAppMetadata", {
        value: stub,
        configurable: true,
      });
      try {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
        mocks.core.getInput
          .withArgs("webhook")
          .returns("https://hooks.slack.com");
        mocks.core.getInput
          .withArgs("webhook-type")
          .returns("incoming-webhook");
        new Config(mocks.core);
        assert.ok(stub.calledOnce);
        const { name, version } = stub.firstCall.args[0];
        assert.equal(name, "slack-github-action");
=======
        mocks.inputs.set("webhook", "https://hooks.slack.com");
        mocks.inputs.set("webhook-type", "incoming-webhook");
        new Config(mocks.core);
        assert.equal(stub.mock.callCount(), 1);
        const { name, version } = stub.mock.calls[0].arguments[0];
        assert.equal(name, "@slack/slack-github-action");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
        assert.ok(version);
      } finally {
        Object.defineProperty(webhook, "addAppMetadata", original);
      }
    });
  });

  describe("mask", async () => {
    it("treats the provided token as a secret", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("token").returns("xoxb-example");
=======
      mocks.inputs.set("token", "xoxb-example");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        await send(mocks.core);
        assert.fail("Failed to error for incomplete inputs while testing");
      } catch {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
        assert.ok(mocks.core.setSecret.withArgs("xoxb-example").called);
=======
        assert.ok(
          mocks.core.setSecret.mock.calls.some(
            (call) => call.arguments[0] === "xoxb-example",
          ),
        );
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      }
    });

    it("treats the provided webhook as a secret", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.core.getInput.withArgs("webhook").returns("https://slack.com");
      mocks.core.getInput.withArgs("webhook-type").returns("incoming-webhook");
=======
      mocks.inputs.set("webhook", "https://slack.com");
      mocks.inputs.set("webhook-type", "incoming-webhook");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        await send(mocks.core);
        assert.fail("Failed to error for incomplete inputs while testing");
      } catch {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
        assert.ok(mocks.core.setSecret.withArgs("https://slack.com").called);
=======
        assert.ok(
          mocks.core.setSecret.mock.calls.some(
            (call) => call.arguments[0] === "https://slack.com",
          ),
        );
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      }
    });
  });

  describe("validate", () => {
    it('allow the "retries" option with lowercased space', async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.webhook.incoming.resolves({ text: "LGTM" });
      mocks.core.getInput.withArgs("retries").returns(" rapid ");
      mocks.core.getInput
        .withArgs("webhook")
        .returns("https://hooks.slack.com");
      mocks.core.getInput.withArgs("webhook-type").returns("incoming-webhook");
=======
      mocks.webhook.incoming.mock.mockImplementation(async () => ({
        text: "LGTM",
      }));
      mocks.inputs.set("retries", " rapid ");
      mocks.inputs.set("webhook", "https://hooks.slack.com");
      mocks.inputs.set("webhook-type", "incoming-webhook");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        await send(mocks.core);
      } catch (err) {
        if (err instanceof SlackError) {
          assert.ok(
            err.message.includes(
              'Invalid input! An unknown "retries" value was used: FOREVER',
            ),
          );
        } else {
          assert.fail(err);
        }
      }
    });

    it("errors if an invalid retries option is provided", async () => {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
      mocks.webhook.incoming.resolves({ text: "LGTM" });
      mocks.core.getInput.withArgs("retries").returns("FOREVER");
      mocks.core.getInput
        .withArgs("webhook")
        .returns("https://hooks.slack.com");
      mocks.core.getInput.withArgs("webhook-type").returns("incoming-webhook");
=======
      mocks.webhook.incoming.mock.mockImplementation(async () => ({
        text: "LGTM",
      }));
      mocks.inputs.set("retries", "FOREVER");
      mocks.inputs.set("webhook", "https://hooks.slack.com");
      mocks.inputs.set("webhook-type", "incoming-webhook");
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
      try {
        await send(mocks.core);
      } catch (err) {
        if (err instanceof SlackError) {
          assert.ok(
            err.message.includes(
              'Invalid input! An unknown "retries" value was used: FOREVER',
            ),
          );
        } else {
          assert.fail(err);
        }
      }
    });
  });
});
