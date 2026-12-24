# RC5 兼容验证

2026-12-23 至 24 日，使用 DeepSeek Harness 0.3.0-rc.5。宿主要求 Node.js 24.22.3 或符合官方要求的更新版本。

macOS ARM64 使用独立 Web profile 验证订阅、下载和断源播放。四平台构建和安装验收由 CI 执行。具体结果见 Release 和 CI。

恢复前备份 profile 数据。无活跃操作时安装上一版本包，并使用匹配的宿主。

GitHub 的 macOS 26 任务两次在分配 runner 前取消。CI 改用 macOS 15 ARM64，覆盖 README 声明的最低系统版本。其余平台与验收步骤保持不变。
