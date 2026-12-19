// 发布一个版本：npm run release -- 0.2.0
//
// 1. 在 main 上把 package.json 的版本改成新版本并提交。
// 2. 在这个提交之上另做一个只给 tag 用的发布提交，里面带上构建好的 dist/。
// 3. 给发布提交打 vX.Y.Z 标签，然后回到 main。main 上永远不提交 dist/。
//
// 应用通过 git 依赖引用这个 tag，安装时不需要构建（也就不会装 co-ui 的开发依赖）。
// 脚本不推送，最后会打印推送命令。

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  fail("用法：npm run release -- <x.y.z>");
}
const tag = `v${version}`;

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const run = (command) => execFileSync(command, { stdio: "inherit", shell: true });

if (git("branch", "--show-current") !== "main") fail("请在 main 分支上发布。");
if (git("status", "--porcelain") !== "") fail("工作区有未提交的改动。");
if (git("tag", "--list", tag) !== "") fail(`标签 ${tag} 已存在。`);

run("npm run check");
run("npm test");

const pkgPath = "package.json";
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
if (pkg.version !== version) {
  pkg.version = version;
  writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
  run("npm install --package-lock-only --ignore-scripts");
  run("npm run docs:meta");
  git("add", pkgPath, "package-lock.json", "llms.txt", "llms-full.txt", "site/data/generated-api.ts");
  git("commit", "-m", `chore(release): ${tag}`);
}

run("npm run build");

git("checkout", "--detach");
try {
  git("add", "--force", "dist");
  git("commit", "-m", `build: ${tag} dist`);
  git("tag", "-a", tag, "-m", tag);
} finally {
  git("checkout", "main");
}

console.log(`\n已创建 ${tag}。确认后推送：\n  git push origin main ${tag}\n`);

function fail(message) {
  console.error(message);
  process.exit(1);
}
