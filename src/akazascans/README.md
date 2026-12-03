# Akaza Scans

[Akaza Scans](https://akazascans.org/) 英文漫画 JS 来源，永久 ID `86001040`。支持热门、最新、关键词分页搜索、作品详情、完整目录和公开章节阅读。目录保留序章、番外与金币章节；未解锁时提示源站权限要求。章节使用阅读页的作品导航核对归属，正文保留源站图片顺序与重复页位。

在 App 的「来源」页刷新[正式目录](https://comics-extensions.nodelane.net/stable/index.json)，搜索 `Akaza Scans` 即可安装或打开。

真实 HTTP 已核对列表分页、有结果和无结果搜索，以及一部作品的完整 113 章（含 19 个金币章）；相邻两章的首尾图片均已下载并解码。合成样本已通过 Node 回归和 App QuickJS／DOM 契约。

MuMu Android 12 x86_64 已从本地目录安装 JS，验证热门、最新、搜索和《Shadow Slave》从序章切至第 1 章。切回前台仍在 `4 / 13`；安装包与目录不一致时安装失败，恢复正确包后重试可继续原页并切至第 2 章。iOS 和 Android 真机尚未验收。
