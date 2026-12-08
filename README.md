<div align="center">

# dsh-purge · yin 维护版

**基于 dsh-purge Community 1.7.26 的二开发行版**

给 DeepSeek Harness 用的本机附加组件：宿主补丁、状态自检、提示词与规则管理、本机备份与回滚。

当前版本 **1.7.27** · 适配 **DSH Desktop 0.2.2-rc.3**（0.2.1-rc.1 / rc.2 / rc.3 / rc.5、0.2.2-rc.1 / rc.2 / rc.3 通过）

</div>

---

## 来源与维护

本仓库是**三方接力**的产物，署名按时间顺序保留：

| 环节 | 角色 | 仓库 |
|---|---|---|
| 1 | 最初作者（历史上游 dsh-purge 的署名） | 小杨 / YuJunZhiXue |
| 2 | 社区维护版，**本仓库的代码基线 = 1.7.26** | [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) |
| 3 | 当前维护者，负责本发行版的代码调整、发版与问题响应 | [yin1895/dsh-purge](https://github.com/yin1895/dsh-purge)（本仓库） |

- 代码基线取自社区版 **1.7.26**（`a4e6c51`），未改动其能力边界，只做发行身份与本机安装适配。
- 上游 MIT 许可证与版权声明原样保留（[LICENSE](./LICENSE)、[NOTICE.md](./NOTICE.md)），历史提交与署名记录不删除。
- 面板里显示的包名仍是 `dsh-purge-community` —— 这是上游的包标识，改名会破坏其升级与迁移判定，故沿用。
- 本发行版与 DeepSeek 官方无关；也不声称代表社区版上游或最初作者。

---

## 这个版本做了什么

内容与社区版 1.7.26 一致：74 条宿主补丁、状态自检、提示词分层注入、预设管理、本机备份与回滚、原生设置面板。

本仓库额外只做三件事：

1. **安装来源指向本仓库**：自更新检查本仓库的 release，不再回社区仓库。
2. **发版产物化为单文件 `.tgz`**：`dsh-purge-community.tgz`，一条链接装完，不用 clone、不用解压、不用装 git。
3. **README 重写**：安装与排障按真实报错逐条写清；法律与免责单独成章。

---

## 安装

安装器接受三种输入：**npm 包名 / 地址 / 本地目录**。本发行版只发 `.tgz`，所以填地址是最稳的。**链接末尾的 `.tgz` 不能少**——它是客户端判断「压缩包直链」的依据，少了就会被当成 git 仓库，先撞 5 秒 GitHub 连通探测，再进 git-hosted 预处理。

### 方式一（推荐）：客户端里粘 `.tgz` 直链

1. 打开 dsh，点左侧栏的 **插件** 面板 → 右上 **添加插件** → **安装第三方插件**。
2. 「包名或地址」填：

   ```
   https://github.com/yin1895/dsh-purge/releases/latest/download/dsh-purge-community.tgz
   ```

   **连不上 GitHub（`ETIMEDOUT` / 一直重试）就加镜像前缀，任选一条：**

   ```
   https://ghfast.top/https://github.com/yin1895/dsh-purge/releases/latest/download/dsh-purge-community.tgz
   https://gh-proxy.com/https://github.com/yin1895/dsh-purge/releases/latest/download/dsh-purge-community.tgz
   ```

3. 点**安装**。装完按提示重载/刷新插件；没提示就完全退出宿主再打开一次。
4. 会话标题旁出现 **dsh-purge** → 打开「清洗」→ 点**应用** → 成功后宿主自动重启一次。
5. 聊天里 `/purge status` 能打出 `DSH_HOME` 与补丁列表即完成。

插件唯一的外部依赖是 `yaml`，由 pnpm 从你配置的 npm 源拉取；这一步失败请把「安装源」切成**中国大陆镜像源**或**npm 官方源**再试。

### 方式二：命令行

```powershell
# dsh 在 PATH 里（桌面把 desktop 换成 web）
dsh plugin --profile desktop add https://github.com/yin1895/dsh-purge/releases/latest/download/dsh-purge-community.tgz

# 或直接进 profile 用 pnpm
cd "$env:USERPROFILE\.dsh\profiles\desktop"
pnpm add https://github.com/yin1895/dsh-purge/releases/latest/download/dsh-purge-community.tgz
```

`Ignored build scripts` / `ERR_PNPM_IGNORED_BUILDS` 可以忽略——本插件不需要构建脚本；客户端安装由插件管理器自己写入 `bundles`，命令行安装则补一次：

```powershell
node node_modules/dsh-purge-community/scripts/ensure-profile-bundle.mjs
```

### 方式三：本地路径（不联网安装）

下载 `dsh-purge-community.tgz`（浏览器可挂代理）→ 解压出 `package` 目录并改名为 `dsh-purge-community` → 在「添加插件」里填这个目录的**绝对路径**。

### 从旧包升级

以前装的是 `dsh-purge`（旧二开版）或社区版时：先在「清洗」页**卸载**，再按方式一装本发行版。上游自带 `dsh-purge → dsh-purge-community` 的迁移判定，旧配置与预设会延续；升级前先 `dsh-purge --revert` 还原，避免旧补丁留在宿主里。

---

## 排障

**① `HEAD ... error (ETIMEDOUT). Will retry in 1 minute.`**

pnpm 连不上 GitHub，与插件包无关。换镜像前缀的同一个链接；或走方式三本地路径；有代理就用设了 `HTTPS_PROXY` 的终端启动 dsh。

**② `dsh: connection to github.com timed out after 5000ms`（客户端提示"无法访问 GitHub"）**

只在填 **git 仓库地址**时出现：客户端装 git 类地址前跑一次 `git ls-remote`，默认只给 5 秒。换 `.tgz` 直链即可绕开；确实要用仓库地址时把时限调大：

```yaml
- id: plugin-manager
  name: "@deepseek-ai/dsh-plugin-manager"
  config:
    githubConnectionTimeoutMs: 20000
```

**③ `[ERR_PNPM_UNKNOWN] ... copyfile '<store>\files\...' -> '...\node_modules\..._tmp_...\skills\...'`**

包已下载校验通过，卡在 pnpm 把文件复制进 profile —— 写入被拦或磁盘写失败。按顺序：给 `%USERPROFILE%\.dsh`、`%LOCALAPPDATA%\pnpm\store`、`%LOCALAPPDATA%\pnpm-cache` 加安全软件白名单 → 临时关实时防护 → `pnpm config set package-import-method hardlink`（同盘）→ 换方式三本地路径 → 检查磁盘空间与 OneDrive 按需同步。

**④ 客户端报「无法识别这个包名或地址」** —— 少了 `https://`，或没带 `.tgz` 结尾。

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
- 窃取、出售、非法提供他人数据或个人信息，或未授权的爬取、撞库、脱库；
- 制作、传播木马、勒索软件、后门、钓鱼页面等恶意程序，或为上述行为提供便利；
- 敲诈勒索、诈骗、洗钱、赌博、传播淫秽色情及其他违法信息；
- 侵犯他人知识产权、商业秘密，或冒用他人名义发布、销售本项目的修改版；
- 违反模型服务商条款，或规避其安全机制用于上述目的。

### 3. 允许的使用范围

仅限：**你本人拥有合法管理权限的官方 Harness 实例**、**离线本地靶场**、**已取得书面授权的安全测试环境**、**合规的教学与研究场景**。用于任何其他对象之前，必须先取得该对象所有者的合法书面授权。

### 4. 违规后果自负

违法使用产生的民事、行政、刑事责任由**使用者本人**独立承担。维护者不参与、不组织、不协助任何未授权攻击行为，也不对使用者的行为承担任何连带责任。

---

## 免责声明

1. **按现状提供。** 本项目依 MIT 许可以「AS IS」提供，不附带任何明示或默示担保，包括但不限于适销性、特定用途适用性、无缺陷与不侵权的担保。
2. **使用风险自担。** 下载、安装、应用、修改、分发本项目及其产生的任何输入输出，风险与后果全部由使用者承担；系统损坏、数据丢失、服务中断、账号封禁、第三方索赔等损失，维护者与贡献者概不负责。
3. **补丁会改本机宿主文件。** 插件按设计修改本机 `@deepseek-ai/*` 包与本地配置。应用前请留好快照（插件自带备份与回滚），并自行确认可接受。
4. **无官方关联。** 本项目与 DeepSeek 官方及其关联主体无隶属、雇佣、代理、商业合作或背书关系；文中「官方」仅指评测/修改对象为你本机安装的官方 DeepSeek Harness 软件包。
5. **不代表上游。** 本发行版由 [yin1895](https://github.com/yin1895) 独立维护，不代表最初作者或社区版上游的立场、承诺与技术支持。
6. **不做合规背书。** 项目包含降低交互摩擦的能力，这不构成对任何具体用途合法性的承诺；是否合法由使用者结合所在地法律与授权文件自行判断。
7. **不提供目标与 payload。** 仓库不附带面向公网的攻击脚本、目标清单或漏洞利用数据；示例与靶场内容均为本地合成样例。
8. **授权即终止。** 任何人将本项目用于非法攻击、恶意活动或其他违法行为，其依 MIT 许可获得的使用许可自违规之日起自动终止，须立即停止使用并永久销毁全部副本及其衍生版本。
9. **第三方修改版与本仓库无关。** 任何 fork、二次打包、改名发行的版本，其代码改动、收费、数据处理、技术支持与法律责任均由该版本发布者自负。
10. **保留署名。** 二次开发与再分发须保留 [LICENSE](./LICENSE)、[NOTICE.md](./NOTICE.md)，并注明最初作者小杨 / YuJunZhiXue、社区版 [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) 与本维护仓库 [yin1895/dsh-purge](https://github.com/yin1895/dsh-purge)。

---

## 许可

[MIT](./LICENSE)。署名链条与第三方声明见 [NOTICE.md](./NOTICE.md)、[CONTRIBUTORS.md](./CONTRIBUTORS.md)。
