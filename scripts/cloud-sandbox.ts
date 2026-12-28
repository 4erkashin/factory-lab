import { Sandbox } from "@vercel/sandbox";

import { fetchThroughProxy } from "./proxy.ts";
import {
  checkOutPullRequest,
  devServerPort,
  installDependencies,
  repository,
  startDevServer,
  waitForDevServer,
} from "./sandbox-commands.ts";

const stopAfterMinutes = 45;

function nameSandbox(pullRequest: string) {
  return `${repository}-pr-${pullRequest}`;
}

export async function startCloudSandbox(pullRequest: string) {
  const sandbox = await Sandbox.getOrCreate({
    name: nameSandbox(pullRequest),
    fetch: fetchThroughProxy,
    image: "vercel/sandbox/node:26",
    source: {
      type: "git",
      url: `https://github.com/4erkashin/${repository}.git`,
    },
    ports: [devServerPort],
    timeout: stopAfterMinutes * 60 * 1000,
    keepLastSnapshots: { count: 1 },
  });

  await checkOutPullRequest(sandbox, pullRequest);
  await installDependencies(sandbox);
  await startDevServer(sandbox);
  await waitForDevServer(sandbox);

  return sandbox.domain(devServerPort);
}

export async function deleteCloudSandbox(pullRequest: string) {
  const sandbox = await Sandbox.get({
    name: nameSandbox(pullRequest),
    fetch: fetchThroughProxy,
  });

  await sandbox.delete({ deleteOrphanSnapshots: true });
}
