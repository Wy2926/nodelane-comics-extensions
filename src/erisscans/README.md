# Eris Scans

英文漫画 JS 来源，永久 ID `86001031`。热门、最新、作品索引都由源站一次返回；按网站的书名和别名筛选搜索。目录保留提前付费章节；公开阅读页从页面声明的 CDN 模板解析图片，不返回占位图。

在 App 刷新[正式目录](https://comics-extensions.nodelane.net/stable/index.json)即可安装。真实 HTTP 已验证热门、最新、关键词与零结果、完整目录、锁定提示和相邻两章的首尾图片。抽查的 CDN 响应标注 `text/plain`，实际文件头为 JPEG。

Node 回归与 App QuickJS／DOM 契约通过。MuMu Android 已从本地目录安装，实测最新列表及《Why Is This True?》从第 1 章切至第 2 章，切后台后仍在 `4 / 8`。iOS 与 Android 真机未验收。
