import * as core from "@actions/core";
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
import axios from "axios";
// biome-ignore lint/style/useNodejsImportProtocol: keep consistent with upstream
import fs from "fs";
import send from "./send.js";

async function validateSubscription() {
  let repoPrivate;
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (eventPath && fs.existsSync(eventPath)) {
    const payload = JSON.parse(fs.readFileSync(eventPath, "utf8"));
    repoPrivate = payload?.repository?.private;
  }

  const upstream = "slackapi/slack-github-action";
  const action = process.env.GITHUB_ACTION_REPOSITORY;
  const docsUrl =
    "https://docs.stepsecurity.io/actions/stepsecurity-maintained-actions";

  core.info("");
  core.info("\u001b[1;36mStepSecurity Maintained Action\u001b[0m");
  core.info(`Secure drop-in replacement for ${upstream}`);
  if (repoPrivate === false)
    core.info("\u001b[32m\u2713 Free for public repositories\u001b[0m");
  core.info(`\u001b[36mLearn more:\u001b[0m ${docsUrl}`);
  core.info("");

  if (repoPrivate === false) return;
  const serverUrl = process.env.GITHUB_SERVER_URL || "https://github.com";
  const body = /** @type {{ action: string; ghes_server?: string }} */ ({
    action: action || "",
  });

  if (serverUrl !== "https://github.com") body.ghes_server = serverUrl;
  try {
    await axios.post(
      `https://agent.api.stepsecurity.io/v1/github/${process.env.GITHUB_REPOSITORY}/actions/maintained-actions-subscription`,
      body,
      { timeout: 3000 },
    );
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 403) {
      core.error(
        // biome-ignore lint/style/noUnusedTemplateLiteral: intentional
        `\u001b[1;31mThis action requires a StepSecurity subscription for private repositories.\u001b[0m`,
      );
      core.error(
        `\u001b[31mLearn how to enable a subscription: ${docsUrl}\u001b[0m`,
      );
      process.exit(1);
    }
    core.info("Timeout or API not reachable. Continuing to next step.");
  }
}
=======
import send from "./send.js";

>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
/**
 * Invoke the Slack GitHub Action job from this file but export actual logic
 * from the send.js file for testing purposes.
 */
try {
<<<<<<< a888b435b68f24f08cf39f628dc06731a2dfa16e
  await validateSubscription();
=======
>>>>>>> 400bd280776ba1ecb1332ec3d66e3abb07786e0b
  await send(core);
} catch (error) {
  if (error instanceof Error) {
    core.error(error.message);
    /** @type {import('./errors.js').Cause} */
    const causes = /** @type {any} */ (error.cause);
    if (causes?.values) {
      for (const cause of causes.values) {
        core.info(`${cause.stack}`);
      }
    } else {
      core.info(`${error.stack}`);
    }
  } else {
    core.error(`${error}`);
  }
  throw error;
}
