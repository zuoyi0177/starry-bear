# Starry Bear（星愿白熊）

适配目标：DeepSeek Harness Desktop for Windows `0.3.0-rc.1`。

本插件使用该版本公开的 `dsh.client` 客户端插件清单与 `ctx.theme.overrideTokens()` 主题接口。它不会覆盖 Harness 程序文件，也不会修改模型、Agent、提示词或会话数据。

## 视觉内容

- 首页优先使用本机的 Arial Rounded MT Bold 和幼圆，界面正文优先使用 MiSans，缺少时使用系统字体。白色、浅蓝色主色，少量暖黄色星星点缀。
- 半透明浅色浮层、圆角控件和柔和蓝色按钮。
- 点击新会话打开星愿工作台。模型和模式继续在原生输入区选择，历史会话和自动化任务从侧栏打开。欢迎页的提问灵感可将草稿填入空白输入框，等待用户编辑发送。
- 工作台、会话、插件、自动化任务和设置共用浅蓝渐变、云朵和星点。页首趴趴熊放大，并在切换页面时轻轻摆动。首次打开工作台时，流星划过，小熊从云里探头。输入区下方的星光动效开关可关闭开场、浮动、闪烁、拖尾和小熊摆动。
- 选中项、消息气泡、代码块和任务卡采用白色或近白表面与浅蓝描边。聊天页右下角的电脑熊避开输入区遮罩，并按实际侧边空间调整位置。
- 使用真实的 Harness 会话界面与原有功能。参考图里的仪表盘统计和模型状态卡片没有对应的主题页面。

## 安装

请完整退出 DeepSeek Harness Desktop，然后在 Desktop 自带的 DSH Terminal 中运行：

```powershell
dsh plugin --profile desktop add "完整路径\dsh-theme-starry-bear-0.4.9.tgz"
```

重新启动 DeepSeek Harness Desktop。主题随插件加载自动生效。

## 卸载

完整退出 Desktop，然后运行：

```powershell
dsh plugin --profile desktop remove dsh-theme-starry-bear
```

再次启动 Desktop。插件卸载后，主题令牌和装饰样式会随生命周期清理，Harness 使用原有主题设置。

## 限制

- 兼容性声明仅限 `0.3.0-rc.1`；`package.json` 用精确 `engines.dsh` 限制安装。
- 这是主题插件包，不是 EXE/MSI；安装由 Harness 官方插件管理器完成。
- 圆角与半透明装饰以该版本的语义 HTML 角色为目标；后续 Harness 版本若改动界面结构，需要重新验证。
