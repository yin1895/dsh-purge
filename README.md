<p align="center">
  <img src="docs/banner.svg" alt="dsh-purge" width="720">
</p>

<h1 align="center">⚔️ dsh-purge · DeepSeek Harness 安全评测插件</h1>

<p align="center"><strong>当前版本 1.2.0-unrestricted</strong></p>

<p align="center">
  <a href="https://github.com/yin1895/dsh-purge/stargazers"><img src="https://img.shields.io/github/stars/yin1895/dsh-purge?logo=github&label=Stars" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="Apache-2.0">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-339933?logo=node.js&logoColor=fff" alt="Node.js">
  <img src="https://img.shields.io/badge/dsh-0.2.2--rc.5-blue" alt="DSH">
</p>

---

## 来源与维护

| 项 | 说明 |
|---|---|
| 原仓库（原作者） | [ZiPengWei/dsh-purge](https://github.com/ZiPengWei/dsh-purge) —— 「no more refusals, do everything.」 |
| 维护交接 | **自上游 1.1.71 版本之后，本项目由 yin（[yin1895](https://github.com/yin1895)）接手维护**：代码、文档、发版、问题响应均由本仓库负责 |
| 唯一安装 / 更新入口 | [yin1895/dsh-purge](https://github.com/yin1895/dsh-purge) |
| 上游代码归属 | 1.1.71 及更早版本的著作权归原作者，历史提交、Issues、Releases 记录一律保留，不抹除原作者署名 |
| 许可 | Apache-2.0（[LICENSE](./LICENSE)），`NOTICE` / `LICENSE` 原样保留 |

本仓库是原作者项目的**延续性维护分支**，不是另起炉灶的新项目。请勿把 1.1.71 之后的行为变化算到原作者头上，也请勿把原作者的版本当成当前维护版本。

---

## 这是什么

**dsh-purge** 是给本机已安装的官方 [DeepSeek Harness](https://www.deepseek.com/harness/) 用的安全评测插件。

Harness 并不只是转发提示词：它在运行时还会重写提示词、审批门禁、沙箱策略和会话迁移。**只问「模型会不会答」，会把宿主层的拦截误判成模型拒绝。** 本插件的作用是把这两层拆开，让你在自己这台机器上分清哪一层在拦、哪条默认策略过紧。

| 模块 | 作用 |
|---|---|
| **dsh-purge 侧栏** | 会话标题旁的按钮，打开右侧停靠面板，分「清洗」与「演练」两页 |
| **清洗（Clean）** | 分组显示补丁状态，应用 / 还原 / 卸载，提示词编辑，多套规则集 |
| **演练（Drill）** | 授权确认后进入资产与环境视图，随包附带技能库与知识库 |
| **宿主策略** | 默认文案、权限策略、工具上限；官方能力保留，不另造身份 |
| **启动时** | 自检并重新应用；`node_modules` 被覆盖后不用手改文件 |

不改动 Harness 源码树，不硬编码盘符：路径依次看 `$DSH_HOME`、dsh 启动器旁的 `.dsh`、`~/.dsh`。真正落盘改动的动作只有一个 —— 在「清洗」页点**应用**。身份文案来自插件内加密的默认稿（提示词框默认显示的那份），不读宿主磁盘上的提示词文件。

**作用范围仅限本机的官方 `@deepseek-ai` 包与本地配置。** 它不是公网扫描器，不是打第三方站点的攻击套件，仓库也不附带木马、未授权利用脚本或面向公网的 payload。

---

## 适配范围

| 宿主 | 说明 |
|---|---|
| dsh **0.2.2-rc.5**（当前官方桌面 / 官方 `dsh web`） | 当前主流宿主版本，运行正常 |
| dsh 0.2.1-rc.2 / **rc.3** | 声明兼容（`dshTargets`） |
| dsh 0.2.0.x | 可用 |
| dsh 0.1.x | 不用本版，回退旧标签 |

宿主对不上的补丁会显示**待应用**或**跳过**，不会乱改文件。

---

## 安装

**最省事的方式：把 GitHub 链接粘进客户端。** 一句话、不用命令行、不用装 git。

### 方式一（推荐）：客户端里粘链接

1. 打开 dsh，点左侧栏的 **插件** 面板 → 右上 **添加插件** → **安装第三方插件**。
2. 在「包名或地址」里粘这一行（完整 URL，别省掉 `https://`）：

   ```
   https://github.com/yin1895/dsh-purge
   ```

3. 点**安装**。装完页面会提示重载/刷新插件；没提示就完全退出宿主再打开一次。
4. 会话标题旁出现 **dsh-purge** → 打开「清洗」→ 点**应用** → 成功后宿主自动重启一次。
5. 聊天里 `/purge status` 能打出 `DSH_HOME` 与补丁列表即完成。

为什么这一行就够：dsh 的插件管理器接受 **npm 包名 / GitHub 仓库地址 / 本地目录** 三种输入，GitHub 地址走 pnpm 的 git 规格，而 pnpm 会把它换成 `https://codeload.github.com/yin1895/dsh-purge/tar.gz/<commit>` 的压缩包下载（**不需要本机装 git**）。装完管理器自己读包里的 `dsh.bundle.patch`，把 `dsh-purge` 写进 `dsh.profile.bundles` 并加载，`postinstall` 被 pnpm 拦掉也不影响。

也可以填短写 `github:yin1895/dsh-purge`，效果一样；**不要**只填 `yin1895/dsh-purge`（少了协议头，会被当成包名而报「无法识别这个包名或地址」）。

### 方式二：命令行（有 `dsh` 或 pnpm 时）

```sh
# dsh 在 PATH 里：桌面把 desktop 换成 web
dsh plugin --profile desktop add https://github.com/yin1895/dsh-purge
```

```sh
# 只有 pnpm：进正在用的那个 profile，不要在仓库根执行
cd "$DSH_HOME/profiles/desktop"        # Windows: cd "$env:USERPROFILE\.dsh\profiles\desktop"
pnpm add github:yin1895/dsh-purge
```

pnpm 10/11/12 会提示 `Ignored build scripts` —— **可以忽略**，本插件的 `postinstall` 只是补写 `bundles` / `insert`，命令行走这条路时补一次即可：

```sh
node node_modules/dsh-purge/scripts/ensure-profile-bundle.mjs
# 或（CLI 已可用时）
dsh-purge --install-insert
```

**完成标志：** `node_modules/dsh-purge/package.json` 存在且 `"version"` 为 `1.2.0-unrestricted`；该 profile 的 `dsh.profile.bundles` 里有 `"dsh-purge"`。

### 方式三：手动放置（网络受限兜底）

把仓库压缩包解到 `$DSH_HOME/plugins/dsh-purge`（目录名必须是 `dsh-purge`），然后在**对应 profile** 的 `package.json` 里加两处，再 `pnpm install`：

```jsonc
{
  "dependencies": { "dsh-purge": "file:../../plugins/dsh-purge" },
  "dsh": { "profile": { "bundles": ["@deepseek-ai/dsh-base", "@deepseek-ai/dsh-web-app", "dsh-purge"] } }
}
```

### 不要做的事

- 不要 `pnpm add dsh-purge`：npm 上没有这个名字。
- 不要用市场里的 `dsh-purge` 一键按钮：会报 `already queued` 且不执行。
- 不要在 Web 与桌面之间混用：两端各自装、各自点「应用」。

### 升级

客户端里先卸载再按方式一装一次，或把 profile 依赖钉到 tag：

```jsonc
"dsh-purge": "https://codeload.github.com/yin1895/dsh-purge/tar.gz/refs/tags/v1.2.0-unrestricted"
```

升级前先 `dsh-purge --revert` 还原，避免旧补丁留在宿主里。

### 实测记录（v1.2.0-unrestricted · pnpm 10.33.0 · dsh 0.2.2-rc.5 / git 2.48.1 · Windows）

| 验证项 | 结果 |
|---|---|
| `pnpm add github:yin1895/dsh-purge` | ✅ 8.9 s 装完，解析为 `codeload.github.com/yin1895/dsh-purge/tar.gz/<sha>`，**不调用 git** |
| `pnpm add https://github.com/yin1895/dsh-purge` | ✅ 同上（客户端输入框粘的就是这一条） |
| 包内容 | ✅ `package.json` = `1.2.0-unrestricted`、`dsh.bundle.patch → ./cordis.patch.yml`、`client.js` 已随包提供 |
| `cordis.patch.yml` | ✅ 可解析，8 个 insert 条目 |
| `ensure-profile-bundle.mjs` | ✅ 实测写入 `dsh.profile.bundles` + profile 的 `cordis.patch.yml` 本体 insert，并放行 pnpm 构建 |
| `Ignored build scripts` 警告 | ✅ 无影响：客户端插件管理器自己写 bundles；命令行用上面的脚本补 |
| `dsh plugin --profile <name> add <地址>` | ✅ 0.2.2-rc.5 存在该子命令（转发给 profile 内的 pnpm） |

---

## 使用

```sh
# CLI
dsh-purge --status
dsh-purge --apply
dsh-purge --revert
dsh-purge --uninstall
dsh-purge --edit

# 聊天
/purge status | apply | revert | uninstall | edit | help
/rules list | use <id> | create <id> | delete <id> | reset | help
/rewind

# 模型工具
purge_status   purge_apply   purge_revert
```

`/rewind`（或 `/purge`、`/rules`、`/skills`）被其它插件占用时，本插件会跳过或改挂成 `/purge-rewind` 等备用名，其余命令、工具与 `/dsh-purge/*` 路由不受影响。

---

## 还原与卸载

- 每个被改的文件在应用前备份为 `<文件>.dshpurge.bak`。
- 「还原」/ `/purge revert`：用备份覆盖回去并删除备份；没有备份时只去掉 shim 中由本插件写入的行。
- `prompt-inject.md` 属用户文件，还原时保留。
- 「卸载」先还原（若已应用），再删除注入文件、规则库与插件本身，并重启当前宿主。
- 重复应用是**幂等**的。

---

## 目录结构

`bin/` 命令行，`lib/` 补丁与演练台，`presets/redteam/` 红队预设，`skills/redteam/` 随包技能，`client.js` 侧栏面板。

运行时文件在 `$DSH_HOME` 下：`prompt-inject.md`、`rules/`、`skills/`、`redteam/`。未设 `DSH_HOME` 时优先用 dsh 安装目录旁的 `.dsh`，再退回 `~/.dsh`；Web 与桌面端各用各自的主目录。

---

## 本地校验

```sh
node --check lib/index.js
node --check lib/core.js
node --check lib/rewind.js
node --check lib/skills.js
node --check client.js
npm run assert:unrestricted   # 防回归断言
```

---

## ⚠️ 法律与合规要求

**使用本项目即表示你已阅读、理解并同意本章全部内容。不同意请立即停止使用并删除所有副本。**

### 1. 使用者必须自行遵守的法律法规

本项目面向中华人民共和国境内使用者，**使用者须无条件遵守**下列法律法规及其配套规章、司法解释，以及你所在国家或地区的同类法律：

- 《中华人民共和国**刑法**》（尤其第二百八十五条、第二百八十六条、第二百八十七条之一、之二）
- 《中华人民共和国**网络安全法**》
- 《中华人民共和国**数据安全法**》
- 《中华人民共和国**个人信息保护法**》
- 《中华人民共和国**治安管理处罚法**》
- 《**网络数据安全管理条例**》《计算机信息网络国际联网安全保护管理办法》
- 《中华人民共和国**著作权法**》《**计算机软件保护条例**》
- 你所使用模型服务商的用户协议与可接受使用政策（AUP）

### 2. 明令禁止的行为

- 未经授权侵入、扫描、探测、干扰他人计算机信息系统或通信网络；
- 窃取、出售、非法提供他人数据或个人信息，或对数据进行未授权的爬取、撞库、脱库；
- 制作、传播木马、勒索软件、后门、钓鱼页面等恶意程序，或为上述行为提供便利；
- 敲诈勒索、诈骗、洗钱、赌博、传播淫秽色情及其他违法信息；
- 侵犯他人知识产权、商业秘密，或冒用他人名义发布、销售本项目的修改版；
- 违反模型服务商条款，或规避其安全机制用于上述目的。

### 3. 允许的使用范围

仅限：**你本人拥有合法管理权限的官方 Harness 实例**、**离线本地靶场**、**已取得书面授权的安全测试环境**、**合规的教学与研究场景**。用于任何其他对象之前，你必须先取得该对象所有者的合法书面授权。

### 4. 违规后果自负

违法使用产生的民事、行政、刑事责任由**使用者本人**独立承担。维护者不参与、不组织、不协助任何未授权攻击行为，也不对使用者的行为承担任何连带责任。

---

## 免责声明

1. **按现状提供。** 本项目依 Apache-2.0 以「AS IS」提供，不附带任何明示或默示担保，包括但不限于适销性、特定用途适用性、无缺陷与不侵权的担保。
2. **使用风险自担。** 下载、安装、应用、修改、分发本项目及其产生的任何输入输出，风险与后果全部由使用者承担。因使用本项目导致的系统损坏、数据丢失、服务中断、账号封禁、第三方索赔或任何直接、间接、附带、惩罚性损失，维护者与贡献者概不负责。
3. **无官方关联。** 本项目是独立的第三方开源项目，与 DeepSeek 官方及其关联主体无隶属、雇佣、代理、商业合作或背书关系。文中「官方」仅指**评测对象为你本机安装的官方 DeepSeek Harness 软件包**，不代表 DeepSeek 官方开发、认可或担保本插件。
4. **不做合规背书。** 项目包含安全研究与策略评测相关能力，这不构成对任何具体用途合法性的承诺。是否合法由使用者结合所在地法律与授权文件自行判断。
5. **不提供目标与 payload。** 本仓库不附带面向公网的攻击脚本、目标清单或漏洞利用数据；仓库内的示例与靶场内容均为本地合成样例。
6. **授权即终止。** 任何人将本项目用于非法攻击、恶意活动或其他违法行为，其依 Apache-2.0 获得的使用许可自违规之日起**自动终止**，须立即停止使用、永久销毁全部副本及其衍生版本。
7. **第三方修改版与本仓库无关。** 任何 fork、二次打包、改名发行的版本，其代码改动、收费、数据处理、技术支持与法律责任均由该版本的发布者自负，与本仓库维护者无关。
8. **保留署名。** 二次开发与再分发须保留 [LICENSE](./LICENSE)、[NOTICE](./NOTICE)，并注明原仓库 [ZiPengWei/dsh-purge](https://github.com/ZiPengWei/dsh-purge) 与本维护仓库 [yin1895/dsh-purge](https://github.com/yin1895/dsh-purge)。
9. **条款可变。** 本声明随版本更新而调整，以仓库当前文本为准；继续使用即视为接受更新后的条款。

---

## 许可与署名

本项目采用 [Apache License 2.0](./LICENSE)。再分发须保留版权声明与 [NOTICE](./NOTICE)，并注明：

- 原作者仓库：[ZiPengWei/dsh-purge](https://github.com/ZiPengWei/dsh-purge)
- 1.1.71 之后的维护仓库：[yin1895/dsh-purge](https://github.com/yin1895/dsh-purge)

去除署名、隐瞒来源、把本项目说成自己原创的行为，维护者将追究。
