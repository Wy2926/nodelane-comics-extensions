# Diva Scans

英文漫画 JS 来源，永久 ID `86001032`。提交的 `.com` 入口已跳转到 `divascans.org`。热门、最新和搜索限定漫画分类。详情顺序读取全部目录分页，核对作品、页码和总数，保留特别章及锁章。阅读器仅接受与该章对应的完整普通图片；锁定、预览和未支持的分片格式会明确报错。

在 App 刷新[正式目录](https://comics-extensions.nodelane.net/stable/index.json)即可安装。真实 HTTP 已验证热门及最新翻页、关键词与零结果、《Obedient Pregnancy》的 51 章完整目录、锁章提示及相邻两章的首尾 WebP。《Flower of Allure》的季终章保留 `Chapter 32` 编号。

Node 回归与 App QuickJS／DOM 契约通过。MuMu Android 从目录更新至 `0.1.2`，两次冷启动均可打开同一作品第 1 章（14 页）、跨到第 2 章（11 页），切后台后仍在 `8 / 11`。此前一次打开第 1 章时发生的原生 `SIGSEGV` 在复测中未重现，原因未定位。iOS 与 Android 真机未验收。
