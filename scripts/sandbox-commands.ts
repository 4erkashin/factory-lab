import type { Sandbox } from "@vercel/sandbox";

export const repository = "factory-lab";
export const devServerPort = 3000;

async function runAndWait(sandbox: Sandbox, cmd: string, args: string[]) {
  const result = await sandbox.runCommand({ cmd, args, cwd: repository });
  const output = await result.output();

  if (result.exitCode !== 0) {
    throw new Error(output);
  }

  return output;
}

export async function checkOutPullRequest(
  sandbox: Sandbox,
  pullRequest: string,
) {
  await runAndWait(sandbox, "git", [
    "fetch",
    "origin",
    `pull/${pullRequest}/head`,
  ]);

  const gitMessage = await runAndWait(sandbox, "git", [
    "switch",
    "--detach",
    "FETCH_HEAD",
  ]);
  console.log(gitMessage);
}

export async function installDependencies(sandbox: Sandbox) {
  await runAndWait(sandbox, "pnpm", ["install", "--frozen-lockfile"]);
}

export async function startDevServer(sandbox: Sandbox) {
  await sandbox.runCommand({
    cmd: "pnpm",
    args: ["dev"],
    cwd: repository,
    detached: true,
  });
}

export async function waitForDevServer(sandbox: Sandbox) {
  await runAndWait(sandbox, "curl", [
    "--fail",
    "--retry-connrefused",
    "--retry",
    "30",
    "--retry-delay",
    "1",
    `localhost:${devServerPort}`,
  ]);
}
