# DeepSeek Harness 0.3.0-rc.3 适配

SubCast 0.1.6 使用精确的 DSH 0.3.0-rc.3 宿主声明。官方要求 Node.js 24.22.3 或满足官方范围的更新版本。CI 在 macOS ARM64、Windows x64、Linux x64 和 Linux ARM64 使用同一宿主版本。

项目检查包括前端、原生引擎和离线订阅播放。每个平台生成独立安装包，并在干净的 DSH Web profile 中使用本地音频测试订阅、下载与断源播放。发布后通过工作流重新下载公开安装包验证。

更新前备份 profile 数据。恢复时选择上一版对应平台安装包，并使用匹配的宿主。
