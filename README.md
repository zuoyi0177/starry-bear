# Starry Bear · 星愿白熊 0.4.9

为 Windows 上的 DeepSeek Harness Desktop `0.3.0-rc.1` 制作的社区主题插件。

![Starry Bear 主题宣传示意图](docs/starry-bear-showcase.png)

*上图为主题宣传示意图。实际首页保留 Harness 原生输入框，提供「整理思路」「拆解任务」「检查方案」三张小熊快捷卡片。图中的统计数字和模型状态面板仅用于展示设计风格。*

- 浅蓝渐变、云朵与星点贯穿欢迎页、会话、插件、自动化任务和设置。
- 消息气泡、代码块和任务卡采用近白底与浅蓝描边。趴趴熊会在切换页面时轻摆。
- 星星光标带蓝金流星拖尾，欢迎页的「星光动效」开关可关闭开场动画、闪烁、拖尾和小熊摆动。

## 安装和卸载

[下载 Starry Bear 0.4.9 安装包](https://github.com/zuoyi0177/starry-bear/raw/refs/heads/starry-bear-0.4.9/dist/dsh-theme-starry-bear-0.4.9.tgz)，保留 `.tgz` 文件。先确认 Desktop 已正常启动过一次，再完整退出客户端。

在 PowerShell 中安装。将示例路径换成下载文件的实际路径：

```powershell
dsh plugin --profile desktop add "C:\完整路径\dsh-theme-starry-bear-0.4.9.tgz"
```

如果 Windows 找不到 `dsh`，可从 Harness 的「应用」→「管理 dsh 命令」添加命令，也可直接调用 Desktop 安装目录里的 `resources\runtime\cli\bin\dsh.cmd`：

```powershell
& "C:\Harness安装目录\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add "C:\完整路径\dsh-theme-starry-bear-0.4.9.tgz"
```

启动客户端即可看到主题。卸载时先完整退出，运行 `dsh plugin --profile desktop remove dsh-theme-starry-bear`，再启动客户端。

此包的版本约束固定为 `0.3.0-rc.1`。在其他 Harness 版本上需要重新验证。

## 构建与测试

在仓库根目录运行（Node.js 24）：

```powershell
node starry-bear/scripts/build.mjs
node tests/validate.mjs
npm pack ./starry-bear --pack-destination ./dist
```

源码、贴纸和许可说明见 [starry-bear](starry-bear/)。
