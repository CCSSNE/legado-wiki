# AGENTS.md

本仓库的 AI 协作约定。

## 提交与推送

- 每次改完代码后，必须提交（commit）并推送（push）到远程仓库，不要只留在本地。

## 上游删库后的两条人工处理路径

上游仓库被删除（GitHub API 404）时，**由人判断知名度，决定走哪条路**。这是人工决定，不是自动化规则，脚本不做判断。

1. **知名度高 → 保留展示并挂补档（原版路径）**：条目继续留在页面上，不动；在 `scripts/update-data.mjs` 的该分支配置里加 `backupRelease`（指向补档仓的备份 Release）、`skipAutoForks: true` 和 `forks`（补档仓链接），并写 `manualAbandoned` 说明上游已删除；在 `index.html` 的分支树该节点下加 `{ external: { name: '<名称> 补档', repo: '<补档仓>' } }` 附件节点。参考：原版（`CCSSNE/legado`）、Tauri（`CCSSNE/Legado-Tauri`）、MAX（`legado-backup/legado-max`）、Cmbok（`legado-backup/legado-cmbok`）。
2. **知名度很低 → 从页面移除，仅留仓库备份（阅融FU路径）**：从 `scripts/update-data.mjs` 的 `branches[]`、`index.html` 的分支树和 `data/branches.json` 里删掉该条目，但 `legado-backup/legado-<id>` 的 Fork 备份和 Release 备份保留不删（或放进 `watchlist` 用 `hidden: true` 隐藏）。参考：阅融FU（删库时仅 6 Star）。

判断依据是知名度（Star 数、影响力），不是纯 Star 阈值；两条路都不由脚本自动触发。
