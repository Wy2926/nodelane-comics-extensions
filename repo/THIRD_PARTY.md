# 插件来源与许可

NodeLane 自研及衍生 JavaScript 插件以 **GPL-3.0-only** 分发，全文见 [LICENSE](LICENSE)。直接分发的 Keiyoushi APK 保留原始 Apache-2.0 许可，不改标为 GPL。移植代码保留原作者、许可及声明；应用自身的 Apache-2.0 基线与插件分开。仓库文件服务提供 LICENSE、THIRD_PARTY 和每个版本的对应源码或原版二进制归档。本仓库从 node-comics-app 工作区的 extensions 目录迁出，原插件 ID 与协议来源保留；该目录当时尚未提交，因此不虚构迁出提交号。

## Comix 当前实现与原版归档

NodeLane Comix 0.4.0 从本仓库 0.2.3 恢复 JS 协议实现，改为调用 App 既有隐藏网页接口，在同源页面中请求和解析完整目录。代码归属 NodeLane Comics 项目及贡献者，GPL-3.0-only；不依赖同级 PC 项目，不使用原版 APK 的代码或运行库。

归档的 0.3.0 保留 ID `86001001` 和 Keiyoushi Comix **1.6.63**（上游 ID `7537715367149829912`），不转换、不反编译重写、不重新签名。下载来源为 [Keiyoushi 发布 APK](https://github.com/keiyoushi/extensions/releases/download/2c02d07/tachiyomi-en.comix-v1.6.63.apk)，对应 [上游源码](https://github.com/keiyoushi/extensions-source/tree/d39cb746d483487855f261d9d06ff78c5c25a5a3/src/en/comix)。版权与署名保留为 Keiyoushi/Tachiyomi 贡献者，原许可全文见 [归档 LICENSE](repo/sources/comix/0.3.0/LICENSE)。归档 `extension.apk` 为 137063 字节，SHA-256 `b9cf685a5f7724b0ec50e65fac5ca83bd2a4a94b6ee97c1febfbdfd1ebdbdc70`；APK 内第三方声明不变。恢复脚本只复制原版 APK，不声称可重编译上游。旧 0.2.x 产物、源码和 GPL 声明同样保留，不覆盖历史版本。

## 禁漫天堂原版 APK

NodeLane 分发版本 `0.2.0` 使用 Keiyoushi Jinmantiantang **1.6.64** 原包，永久 ID `86001014`，上游来源 ID 字符串 `6286738698187452081`。来源为 [Keiyoushi 发布 APK](https://github.com/keiyoushi/extensions/releases/download/b035310-3/tachiyomi-zh.jinmantiantang-v1.6.64.apk)，对应 [源码提交 b0353107338f4d7eb110a70f0c5ff83f83f75fba](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/zh/jinmantiantang)。版权归 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者，原始 Apache-2.0 全文见 [本站 LICENSE](src/jinmantiantang/LICENSE)。

`extension.apk` 为 152067 字节，SHA-256 `d3678778088c3e126f7ceef1d47de1c175b2a7df60260dd725adbbfb22a5fac9`；原样保存与分发，不重新签名，APK 内第三方声明不变。构建只复制并校验原包，归档恢复脚本不代表重新编译上游。`build.gradle.kts` 的 `NSFW` 标记作为成人标记依据；图标引用同一提交的 `res/mipmap-xhdpi/ic_launcher.png`，权利归原权利人。其他卡片分类与收费保持未标注。

已撤下的 JS `0.1.0` 仍保留 [源码、GPL-3.0-only 许可及协议参考声明](repo/sources/jinmantiantang/0.1.0/)，不改标为 Apache-2.0。站点内容、真实响应、Cookie 和签名图片地址不随插件分发。

## 浏览器来源对应的 Keiyoushi 原包

以下各包均原样分发。版权归 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者；每站目录中的 `LICENSE` 保留 Apache-2.0 全文，`manifest.json` 固定原包下载地址、源码提交、大小、SHA-256 及上游来源 ID。图标仅引用对应提交中的资源。浏览器版 GPL 代码未编入这些 APK。

| 站点 | 固定源码与许可 | 卡片资料依据 |
| --- | --- | --- |
| となりのヤングジャンプ | [Keiyoushi Tonari no Young Jump 1.6.2](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/ja/tonarinoyoungjump)、[LICENSE](src/tonarinoyj/LICENSE) | 上游 SAFE；[浏览器站点定义](https://github.com/Wy2926/node-comics/blob/9af732af4e3d7eb8d042db1c5f3877844086c6df/apps/extension/src/sources/sites/tonarinoyj/definition.ts)及公开连载支持日漫、免费页漫标注。 |
| 拷贝漫画 | [Keiyoushi Copy Manga 1.6.1](https://github.com/keiyoushi/extensions-source/tree/d0478bb62bbc485753d2830102aef4e1b87cb336/src/zh/kaobeimanhua)、[LICENSE](src/mangacopy/LICENSE) | 上游 MIXED；[两个浏览器入口的同站记录](https://github.com/Wy2926/node-comics/blob/9af732af4e3d7eb8d042db1c5f3877844086c6df/apps/extension/src/sources/sites/mangacopy/definition.ts)列明免费、日漫／韩漫与同人，页漫正文已抽查。 |
| MangaDex | [Keiyoushi MangaDex 1.6.4](https://github.com/keiyoushi/extensions-source/tree/d9420cd1c66ecd3385946b616aacfcf8f6314f70/src/all/mangadex)、[LICENSE](src/mangadex/LICENSE) | 上游 MIXED；[浏览器站点定义](https://github.com/Wy2926/node-comics/blob/9af732af4e3d7eb8d042db1c5f3877844086c6df/apps/extension/src/sources/sites/mangadex/definition.ts)和公开目录涵盖日／韩／国漫、条漫与同人，站内免费阅读。 |
| MangaSushi | [Keiyoushi Mangasushi 1.6.62](https://github.com/keiyoushi/extensions-source/tree/f1bd88dacd89dfe644369c397efedf79965bf4c0/src/en/mangasushi)、[LICENSE](src/mangasushi/LICENSE) | 上游 SAFE；[浏览器站点定义](https://github.com/Wy2926/node-comics/blob/9af732af4e3d7eb8d042db1c5f3877844086c6df/apps/extension/src/sources/sites/mangasushi/definition.ts)及实测公开章节支持英文免费日漫、页漫标注。 |
| MangaDNA | [Keiyoushi MangaDNA 1.6.2](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/all/mangadna)、[LICENSE](src/mangadna/LICENSE) | 上游 MIXED；[浏览器站点定义](https://github.com/Wy2926/node-comics/blob/9af732af4e3d7eb8d042db1c5f3877844086c6df/apps/extension/src/sources/sites/mangadna/definition.ts)与公开正文支持免费、韩漫／国漫和条漫标注。 |

## WEBTOON 七语 JS 来源

[`src/webtoons/extension.js`](src/webtoons/extension.js) 参考 [Keiyoushi Webtoons.com 1.6.5](https://github.com/keiyoushi/extensions-source/tree/b4f9106a5994790caef12a7744c85fb43c9b9249/src/all/webtoons) 的榜单、星期更新、搜索类型、目录接口和正文选择器；原版权归 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者，[Apache-2.0 声明](shared/gigaviewer-license.js)随各 JS 包分发。[原版 APK](https://github.com/keiyoushi/extensions/releases/download/b4f9106-0/tachiyomi-all.webtoons-v1.6.5.apk)（76,687 字节，SHA-256 `a7f485d2911d5d829c7795ff4e8096a89bac4eca2c5cf3664703670eb35a5215`）仅作设备对照，不随来源分发。

语言与 Originals／CANVAS 身份、`nextCursor` 分页及阅读页归属参考 [NodeLane 浏览器版 WEBTOON](https://github.com/Wy2926/node-comics/tree/00ee9fa52f4b81ff39d085d86d3dba4c76d7ad26/apps/extension/src/sources/sites/webtoons)，版权归 NodeLane Comics 及贡献者。App 适配以 GPL-3.0-only 分发。图标和 SAFE 标记来自固定的 Keiyoushi 提交；条漫与部分收费依据公开正文及 [WEBTOON 的 Coins 条款](https://www.webtoons.com/en/terms)。

## GigaViewer 三站 JS 移植

移植 [Keiyoushi GigaViewer](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/lib-multisrc/gigaviewer) 的 `GigaViewer.kt`、`Queries.kt`、`Dto.kt` 及下列各站的列表、筛选与权限语义；`ImageInterceptor.kt` 用于核对分块参数。原版权归 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者，[Apache-2.0 全文](shared/gigaviewer-license.js)随各 JS 包分发。NodeLane 使用 MProvider、游标搜索与完整目录检查，修改以 GPL-3.0-only 分发；APK 仅作对照，未打包。图标只引用同一源码提交的资源，三站上游均标记 SAFE。

| 站点源码 | 实测参照原包（SHA-256） | 卡片资料依据 |
| --- | --- | --- |
| [少年ジャンプ＋](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/ja/shonenjumpplus) | [1.6.3](https://github.com/keiyoushi/extensions/releases/download/b035310-2/tachiyomi-ja.shonenjumpplus-v1.6.3.apk) `8b0d338d322eb56e20ad1549e7469e73041e5ecb87c45a8cb7dde96b346b4af5` | [官网适配卡](https://comics.nodelane.net/sites/#site-shonenjumpplus-shonenjumpplus)与[源站](https://shonenjumpplus.com/)的公开、付费章节：日漫页漫，部分收费。 |
| [Seasons](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/ja/comicseasons) | [1.6.2](https://github.com/keiyoushi/extensions/releases/download/b035310-2/tachiyomi-ja.comicseasons-v1.6.2.apk) `bbf79cb5925979167b415744e34dc1071013f2aae8f02dda9af0074bb421ad97` | [官网适配卡](https://comics.nodelane.net/sites/#site-comicseasons-comicseasons)及[源站](https://comic-seasons.com/)的免费声明、小说改编介绍与公开页漫。 |
| [FEEL web](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/ja/feelweb) | [1.6.2](https://github.com/keiyoushi/extensions/releases/download/b035310-2/tachiyomi-ja.feelweb-v1.6.2.apk) `c0c34ef6aacd05e78853d7e040eaf70f7522f234750fdd41f6c7a7811bcf19f5` | [官网适配卡](https://comics.nodelane.net/sites/#site-feelweb-feelweb)与[源站](https://feelweb.jp/)的免费声明、日语刊物及公开页漫。 |

## Hachiraw JS 实现

改编自 [Wy2926/node-comics 的 Hachiraw 适配](https://github.com/Wy2926/node-comics/tree/04f40749ce9a69a798459764c2c994ebd5024404/apps/extension/src/sources/sites/hachiraw)，固定提交 `04f40749ce9a69a798459764c2c994ebd5024404`。版权归 NodeLane Comics 项目及贡献者，GPL-3.0-only，全文见本仓库 LICENSE。保留作品／章节身份、隐藏完整目录、正文导航与总页数、搜索分页校验，改为 MProvider 和设备 WebView 原生 DOM；不复制浏览器运行时，不依赖同级仓库。

| 原文件 | SHA-256 |
| --- | --- |
| `definition.ts` | `8017f6d535c312fd9aa0e0f4a2a93191f843486c461754fb5e96a5c813c4accb` |
| `html.ts` | `02e24029ea4f9e180ce9de90a9f2b2cf4ce88b624b6fbc1e24c8e00127a21242` |
| `network.ts` | `36a58fe515a96302195ef823f62d8d2a14ccb6b43ae0ff7811aea69502b5ed2a` |
| `search.ts` | `4d993e223538e3b9a97ae66deacb14b482bf6061521ba6fcbc251b131b2bbfdc` |

排序参数和封面 CDN 以当前网站链接核对；日期使用页面公开的日-月-年字段。图标只引用 [Keiyoushi 固定提交中的站点图标](https://raw.githubusercontent.com/keiyoushi/extensions-source/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/ja/hachiraw/res/mipmap-xhdpi/ic_launcher.png)，不打包图像。成人标记依据同一上游版本的 `ContentWarning.MIXED`。本实现不分发原版 APK 或其运行库，站点内容、Cookie 和签名图片地址不随包分发。

## 复用的协议实现

来源：[Wy2926/node-comics](https://github.com/Wy2926/node-comics)，提交 `af3df6ee75276ba1970ba0a7dc22488d54712e18`。归属 NodeLane Comics 项目及贡献者，许可证 GPL-3.0-only。从 `apps/extension/src/sources/sites/comix/` 迁入以下两文件：去掉 TypeScript 类型、模块导入／导出，将应用专用异常改为普通 Error；不依赖同级仓库运行或构建。

| 原文件 | 原始 SHA-256 | 本地文件 |
| --- | --- | --- |
| `protocol.ts` | `2110cc88e33a89cfa537853e04a4152cf08b6aa7850eb0d932f2f30dafc94da6` | `src/comix/protocol.js`（0.2.3 基础上封装为页面函数） |
| `protocol-source.ts` | `290c35a646d2e0242a91f5103e88417cb30989b263107e8acef3a6787ea6a621` | `src/comix/protocol-source.js`（同上，只解析常量，不执行下载的协议脚本） |
| `LICENSE` | `3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986` | `LICENSE` |

瓜子漫画适配参考并改写同一提交的 `apps/extension/src/sources/sites/guazimanhua/` 协议检查：用 `MProvider` 和 App DOM 桥实现作品绑定、结构化数据交叉核验与完整正文读取，增加分页筛选适配，不引入浏览器运行时。原代码归 NodeLane Comics 项目及贡献者，GPL-3.0-only。

| 原文件 | 原始 SHA-256 | 本地适配 |
| --- | --- | --- |
| `definition.ts` | `a24672fbfad16727b58b9529d135707627e876ee7992d05f81178100461a7b09` | `src/guazimanhua/parser.js` 的地址与归属标记 |
| `network.ts` | `cc4f4b3f64f51adff262847c5949b9b2322c11e09b4e4039b41c44f26bbc99fa` | `src/guazimanhua/parser.js` 的目录与正文核验 |
| `search.ts` | `75a7505a8f403abce183863268b3b7a5b363c91ae8e93d202dcad60c32c9bcaf` | `src/guazimanhua/parser.js` 的列表与分页核验 |

## 接口参考

### nhentai JS 来源

[`src/nhentai/`](src/nhentai/) 由 NodeLane Comics 项目及贡献者依据 [nhentai 官方 v2 接口规范](https://nhentai.net/api/v2/openapi.json)独立实现，以 GPL-3.0-only 分发。使用公开日榜、最新图集、搜索、图集详情及 CDN 配置；未移植第三方扩展。成人标记与页漫格式依据源站及其图集阅读器；仅引用[源站图标](https://nhentai.net/favicon.png)，不分发站点图片。

[官网首页简介](https://nhentai.net/)明确说明可免费阅读漫画和同人志；匿名实测取得完整图集页单及首尾原图，据此标注「免费」。浏览器预览选择器依据源站的[图集页](https://nhentai.net/_app/immutable/nodes/13.B_wsvT6H.js)、[阅读页](https://nhentai.net/_app/immutable/nodes/14.DMowdHxu.js)和[作品卡片](https://nhentai.net/_app/immutable/chunks/C9mzDf7a.js)公开模板，未复制站点脚本。

### Akaza Scans JS 来源

[`src/akazascans/`](src/akazascans/) 参考 [Keiyoushi Akaza Scans 1.6.2](https://github.com/keiyoushi/extensions-source/tree/b4f9106a5994790caef12a7744c85fb43c9b9249/src/en/akazascans) 和同版 [MangaThemesia](https://github.com/keiyoushi/extensions-source/tree/b4f9106a5994790caef12a7744c85fb43c9b9249/lib-multisrc/mangathemesia) 的列表、详情和目录选择器。原版权归 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者，[Apache-2.0 声明](shared/gigaviewer-license.js)随 JS 分发。图标与 `SAFE` 标记来自该提交。

章节与作品绑定、公共 DOM 与 `ts_reader.run` 图片清单核对，参考 [NodeLane 浏览器版 Akaza Scans](https://github.com/Wy2926/node-comics/tree/1c5dca89e1ec52f4b865ac78900477fcaaef6032/apps/extension/src/sources/sites/akazascans)及其 MangaThemesia 解析；MProvider 适配由 NodeLane Comics 项目及贡献者以 GPL-3.0-only 分发。卡片资料依据[源站目录](https://akazascans.org/manga/)的 Manga／Manhwa／Manhua 分类、公开页漫与条漫正文及金币锁章。

对照的[原版 APK](https://github.com/keiyoushi/extensions/releases/download/b4f9106-0/tachiyomi-en.akazascans-v1.6.2.apk)（上游 ID `8513894820944573933`，149951 字节，SHA-256 `efc6ad14ed7239fed46a49a5c772b60926f5906ac97afbb28a193c963db21c7b`）已在 MuMu 的 App Mihon 桥打开公开章节；其热门首屏为网页第 2 页的 4 部作品。原包仅作对照，不随 JS 分发。

### BatCave JS 来源

[`src/batcave/`](src/batcave/) 移植 [NodeLane 浏览器版 BatCave](https://github.com/Wy2926/node-comics/tree/fc8f5a2bc7b17f2f2814b29e8a1a2dea614d8f29/apps/extension/src/sources/sites/batcave) 的作品／阅读地址、搜索、内嵌目录、正文页数和父作品识别规则。原代码归 NodeLane Comics 项目及贡献者，GPL-3.0-only；App 版使用 MProvider，另实现长按卡片与 URL 摘要，不打包浏览器运行时。

热门排序表单、最新选择器、章节后缀和异步阅读接口依据 [Keiyoushi BatCave 1.6.14 源码](https://github.com/keiyoushi/extensions-source/tree/14e223961447ab0b21634d78ced6e49300613704/src/en/batcave)；其 `SAFE` 标记和图标来自同一提交。原版权归 Keiyoushi/Tachiyomi 贡献者，复用仓库已有的 [Apache-2.0 许可文本](shared/gigaviewer-license.js) 随 JS 分发。[原版 APK](https://github.com/keiyoushi/extensions/releases/download/14e2239/tachiyomi-en.batcave-v1.6.14.apk) 仅作对照，上游来源 ID `7422099479605463706`，SHA-256 `0fd9f79fa5e24c24eaa5e91dcd3d238406f323d86db4e010e93c714c0cf1e13d`。英文免费欧美页漫依据浏览器版站点资料、[源站目录](https://batcave.biz/comix/)和公开阅读器。

### Funbe、Comicaso、Eris Scans、Diva Scans

四个 MProvider JS 插件及宿主适配代码由 NodeLane Comics 项目及贡献者以 GPL-3.0-only 分发。Funbe 独立依据[源站](https://012.funbe.org/)的按星期更新栏、搜索表单、目录与阅读器图片标签实现；Keiyoushi 源码及原包目录未找到同站来源。韩文条漫与成人标记依据源站分类；免费阅读依据其[入口说明](https://www.xn--9w3b82ndvjljb.com/)与匿名章节实读。图标只引用站点 favicon。

下列三站参考 [Keiyoushi 源码提交 `c5803ad5`](https://github.com/keiyoushi/extensions-source/tree/c5803ad5f87e7195a50f01a1afa79a57099f4089)。原版权归 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者，原 [Apache-2.0 许可及署名](shared/gigaviewer-license.js)随各 JS 包分发。对照 APK 仅用于实测，不打包。三站上游均标记 `MIXED`。Comicaso 与 Eris 引用同一提交的站点图标，Diva 引用源站 favicon；不分发图片或网站脚本。

| 来源与协议参考 | 对照原包（上游来源 ID） | 采用范围 |
| --- | --- | --- |
| [Comicaso](https://github.com/keiyoushi/extensions-source/tree/c5803ad5f87e7195a50f01a1afa79a57099f4089/src/id/comicaso) | [1.6.7](https://github.com/keiyoushi/extensions/releases/download/7a82aaf/tachiyomi-id.comicaso-v1.6.7.apk) · `1390978553596884683` | 热榜、偏移列表、默认一般分类、目录与阅读图片；阅读身份依据网站的 `reader-history-data`。免费阅读依据[公开简介](https://www.facebook.com/p/comicaso-61573953485185/)「tempat baca komik manhwa terlengkap gratis」；章节滑块是访问验证。 |
| [Eris Scans](https://github.com/keiyoushi/extensions-source/tree/c5803ad5f87e7195a50f01a1afa79a57099f4089/src/en/erisscans) / [Keyoapp](https://github.com/keiyoushi/extensions-source/tree/c5803ad5f87e7195a50f01a1afa79a57099f4089/lib-multisrc/keyoapp) | [1.6.26](https://github.com/keiyoushi/extensions/releases/download/b4f9106-0/tachiyomi-en.erisscans-v1.6.26.apk) · `8358420357808595754` | 页面列表与别名搜索、Coin 标记、章节和图片 `uid`。地区与收费依据源站目录、免费正文及提前阅读提示。 |
| [Diva Scans](https://github.com/keiyoushi/extensions-source/tree/c5803ad5f87e7195a50f01a1afa79a57099f4089/src/en/divascans) / [VineTheme](https://github.com/keiyoushi/extensions-source/tree/c5803ad5f87e7195a50f01a1afa79a57099f4089/lib-multisrc/vinetheme) | [1.6.35](https://github.com/keiyoushi/extensions/releases/download/582615a/tachiyomi-en.divascans-v1.6.35.apk) · `3513996752712952755` | 漫画列表接口、公开页面的分页和阅读数据。保留锁定章节；只返回源站允许阅读的完整普通图片。卡片依据源站 Manhwa 分类和免费／付费章节。 |

### 嬉皮漫畫 JS 来源

[`src/hipmh/`](src/hipmh/) 依据[源站](https://m.hipmh.com/)公开的漫画和搜索接口、作品目录与[网站阅读器](https://reader.hipmh.top/)的 DOM 实现。正文取阅读器完成选线、解码后的 `data-total-images`、`data-index` 和 `data-src`；网站脚本和图片不随插件分发。JS 代码归 NodeLane Comics 项目及贡献者，GPL-3.0-only。

实测对照为 [Keiyoushi Xipi Manhua 1.6.3](https://github.com/keiyoushi/extensions/releases/download/b4f9106-3/tachiyomi-zh.xipimanhua-v1.6.3.apk)，[对应源码及 Apache-2.0 许可](https://github.com/keiyoushi/extensions-source/tree/b4f9106a5994790caef12a7744c85fb43c9b9249/src/zh/xipimanhua)，上游 ID `10879178251255350`，APK SHA-256 `c9458294f2acaa69b707d9047fe0e9cbc8f5cbd2d722e0adcba74a31336ade2a`。仅作对照，未移植 Kotlin 解码器或打包 APK。成人标记依据上游 `MIXED`；地区依据[探索分类](https://m.hipmh.com/explore)，免费与条漫依据首页「免費漫畫」资料及匿名公开条漫。图标仅引用[源站 favicon](https://m.hipmh.com/favicon-96x96.png)，权利归原权利人。

### Pixiv JS 来源

`src/pixiv/` 使用 Pixiv 网站的漫画榜单、标签搜索、投稿、系列和原图清单接口，由 NodeLane 以 GPL-3.0-only 实现。图标引用 [Keiyoushi Pixiv 固定提交的资源](https://github.com/keiyoushi/extensions-source/tree/b4f9106a5994790caef12a7744c85fb43c9b9249/src/all/pixiv)，作为协议对照的原版 APK 不随插件分发。图标和作品归各自权利人。

### Omega Scans JS 移植

依据 [Keiyoushi Omega Scans](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/en/omegascans) 与同次构建的 [HeanCMS](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/lib-multisrc/heancms)。对照的[原包 1.6.53](https://github.com/keiyoushi/extensions/releases/download/b035310-1/tachiyomi-en.omegascans-v1.6.53.apk) 上游 ID 为 `1534451209269193504`，SHA-256 `405d40a314450170447daefdcb0f3be21ac81440cc1d7d94ff361fefa1526985`，仅用于验证。

`OmegaScans.kt`、`HeanCms.kt`、`HeanCmsDto.kt`、`HeanCmsFilters.kt` 提供列表参数、作品与章节身份、分类、上传时间、付费章可见性及图片协议。原版权归 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者；原 Apache-2.0 许可全文保留在 [`extension.js`](src/omegascans/extension.js) 中，随包分发。NodeLane 改用 MProvider，按实际响应核对目录归属、总数和正文；修改按 GPL-3.0-only 分发，不含 APK 或其运行库。

成人标记与[引用的图标](https://raw.githubusercontent.com/keiyoushi/extensions-source/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/en/omegascans/res/mipmap-xhdpi/ic_launcher.png)来自同一固定提交。分类与收费依据站点的 Doujinshi 标签、公开条漫正文及免费／付费章节；题材 ID 取自 [公开标签 API](https://api.omegascans.org/tags)。图标和作品权利归原权利人，均不打包。

### WeLoveManga（Weloma）JS 实现

参考 [Keiyoushi WeLoveManga](https://github.com/keiyoushi/extensions-source/blob/5240ce7bec6e0dfbc871318f19884961bc1032e9/src/ja/rawlh/src/eu/kanade/tachiyomi/extension/ja/rawlh/WeLoveManga.kt) 与同一提交的 [FMReader](https://github.com/keiyoushi/extensions-source/blob/5240ce7bec6e0dfbc871318f19884961bc1032e9/lib-multisrc/fmreader/src/eu/kanade/tachiyomi/multisrc/fmreader/FMReader.kt)，固定提交 `5240ce7bec6e0dfbc871318f19884961bc1032e9`。原版权为 2015 Javier Tomás 与 Keiyoushi/Tachiyomi 贡献者，Apache-2.0 全文保留在 `src/weloma/extension.js`，随单文件包分发。

| 原文件 | SHA-256 | 使用方式 |
| --- | --- | --- |
| `WeLoveManga.kt` | `2f28a8c5f42806aa62489c13be0a97ee0e0762eb610635ba9f3b450082823f3b` | 背景封面、Base64 图片与章节 Referer |
| `FMReader.kt` | `86f6acd45e142bd8a04d6ec5ab3287bc43781dee9d3b801b5c102dde7314a046` | 列表／搜索参数、详情、目录及正文选择器 |
| `src/ja/rawlh/build.gradle.kts` | `17fcd639da966ce4806f30f646c6f3a2ce3bc9969b1b36f50bb8444e101b2309` | 日语、当前域名、MIXED 标记及上游 ID `7595224096258102519` |
| `LICENSE` | `b40930bbcf80744c86c46a12bc9da056641d722716c378f5659b9e555ef833e1` | 保留原文与署名 |

NodeLane 按请求改为 MProvider／DOM 桥；依据公开 HTML 独立实现 UTF-8 标题解码、阅读菜单核对、作品归属、完整 URL 与重复页槽保留、日期及失败语义。这些改动以 GPL-3.0-only 分发，不打包原 APK、JVM 或网站脚本。站点首页的免费阅读声明及公开日语页漫支持相应卡片资料，其他分类保持未知。

源站 favicon 返回 404，图标引用同一固定提交的 [ic_launcher.png](https://raw.githubusercontent.com/keiyoushi/extensions-source/5240ce7bec6e0dfbc871318f19884961bc1032e9/src/ja/rawlh/res/mipmap-xxxhdpi/ic_launcher.png)，192 × 192，SHA-256 `dba5489867784680c04286bbdd61055153f41e41b9931d4cfee1ee271c34d217`；图像不打包，权利仍归原权利人。

### Read Comics Online 移植

来自 [Keiyoushi/extensions-source](https://github.com/keiyoushi/extensions-source/blob/b647c92fd14801fda23e866d5a7da7d5fdd7ec92/src/en/readcomicsonline/src/eu/kanade/tachiyomi/extension/en/readcomicsonline/ReadComicsOnline.kt)，固定提交 `b647c92fd14801fda23e866d5a7da7d5fdd7ec92`。上游项目版权为 2015 Javier Tomás 及贡献者，Apache-2.0。

| 原文件 | SHA-256 | 使用方式 |
| --- | --- | --- |
| `src/en/readcomicsonline/.../ReadComicsOnline.kt` | `99e590957d8d157254b785a7349b9e8410b5f88cb428777c7dcb3295694e99bc` | 移植新版 HTML 选择器、列表／搜索地址、目录与图片解析到 `src/readcomicsonline/` |
| `src/en/readcomicsonline/build.gradle.kts` | `73bb6d220d9602238a43489f6718eea3d0d57f714ce43fafad55646289a9ddaf` | 核对语言、域名和内容标记，不复制构建体系 |
| `LICENSE` | `b40930bbcf80744c86c46a12bc9da056641d722716c378f5659b9e555ef833e1` | 全文保存在 `parser.js` 注释中，随单文件插件及逐版本源码分发 |

NodeLane 改用 `MProvider`／DOM 桥，依据站点表单补齐筛选，并增加请求限制、身份／页数核验、日期校验和错误分类；这些修改按 GPL-3.0-only 分发。未打包或依赖上游 APK、JVM、MMRCMS 运行库。Mangayomi 同一站点的 Dart 配置也已检索，其旧 MMRCMS 主题未用于本次实现。

### Raw Otaku 移植

来自同一 Keiyoushi 固定提交的 [RawOtaku](https://github.com/keiyoushi/extensions-source/blob/b647c92fd14801fda23e866d5a7da7d5fdd7ec92/src/ja/rawotaku/src/eu/kanade/tachiyomi/extension/ja/rawotaku/RawOtaku.kt) 和 [MangaReader](https://github.com/keiyoushi/extensions-source/blob/b647c92fd14801fda23e866d5a7da7d5fdd7ec92/lib-multisrc/mangareader/src/eu/kanade/tachiyomi/multisrc/mangareader/MangaReader.kt)，版权归 2015 Javier Tomás 及贡献者，Apache-2.0。

| 原文件 | SHA-256 | 使用方式 |
| --- | --- | --- |
| `src/ja/rawotaku/.../RawOtaku.kt` | `8c6b8c21baf781cc1d4b4ea3b12a499e80f8cf0f80a949b76a9005ddc02c199c` | 列表／搜索路径、正文 JSON、Referer 行为 |
| `src/ja/rawotaku/.../RawOtakuFilters.kt` | `ce70b295ff6cac240bd561b457107b63ba86d1f3100767de5346025edf2ceb74` | 按当前网站表单重核筛选参数与选项 |
| `lib-multisrc/mangareader/.../MangaReader.kt` | `5bf2726e14b7f4b6aba77989b0b15de9c7028ff39d302549cfd3f313a3b545b7` | 列表、详情、目录与图片选择器 |
| `src/ja/rawotaku/build.gradle.kts` | `56a3aee0a09c3fde4857bd160028410cfc2d450e0be330728c9f1d918ae729c4` | 语言、域名及 MIXED 内容标记 |
| `LICENSE` | `b40930bbcf80744c86c46a12bc9da056641d722716c378f5659b9e555ef833e1` | 原文保存在 `src/rawotaku/parser.js`，随插件及对应源码分发 |

NodeLane 改写为 `MProvider`／DOM 桥，校验页面身份、目录归属、图片顺序与地址格式；从当前章节菜单解析 ID，避开源站过期模板字段。修改按 GPL-3.0-only 分发，不依赖上游 APK 或 JVM。Mangayomi 同一固定提交的完整代码树与索引中未找到该站实现。

### Manga18fx 移植

来自 [Keiyoushi Manga18fx](https://github.com/keiyoushi/extensions-source/blob/48b291828458a32c97c3b167be453258c1bd5a86/src/all/manga18fx/src/eu/kanade/tachiyomi/extension/all/manga18fx/Manga18fx.kt) 和 [YiiMadara](https://github.com/keiyoushi/extensions-source/blob/48b291828458a32c97c3b167be453258c1bd5a86/lib-multisrc/yiimadara/src/eu/kanade/tachiyomi/multisrc/yiimadara/YiiMadara.kt)，固定提交 `48b291828458a32c97c3b167be453258c1bd5a86`。上游项目版权为 2015 Javier Tomás 及贡献者，Apache-2.0。

| 原文件 | SHA-256 | 使用方式 |
| --- | --- | --- |
| `src/all/manga18fx/.../Manga18fx.kt` | `a482d3b51243d28af11c31e0e5185fa7368ca6b603b0a9d38f5d9ec075bc5017` | 站点地址、搜索撇号处理、语言范围 |
| `lib-multisrc/yiimadara/.../YiiMadara.kt` | `ef470b8fd075ef9384dbbe2b74b6af412c0bb7ba6b804addb068c617fe569a3b` | 列表、详情、章节和图片协议 |
| `lib-multisrc/yiimadara/.../Filters.kt` | `2bc3c8fd9ffae049ee2f18d3ea5a2ad67c3bdc07a7660d34e135b471a4de9d1b` | 筛选参数与优先级，选项以当前网站核实结果为准 |
| `src/all/manga18fx/build.gradle.kts` | `bbd2b04de204902d75e3ede516291679892c207731fc0eefd8fa2044a3fff8da` | YiiMadara 主题与 NSFW 标记 |
| `LICENSE` | `b40930bbcf80744c86c46a12bc9da056641d722716c378f5659b9e555ef833e1` | 原文保存在 `src/manga18fx/parser.js`，随插件及对应源码分发 |

NodeLane 改写为 `MProvider`／DOM 桥，补充页面身份、分页条件、目录归属、日期、图片顺序与地址解析，以及有界请求与分类错误。修改按 GPL-3.0-only 分发，不依赖 APK 或 JVM。Mangayomi 固定提交 `6004f1f8…` 的完整代码树与索引未发现同站实现。

### Asura Scans 移植

来自 [Keiyoushi AsuraScans](https://github.com/keiyoushi/extensions-source/blob/48b291828458a32c97c3b167be453258c1bd5a86/src/en/asurascans/src/eu/kanade/tachiyomi/extension/en/asurascans/AsuraScans.kt)，固定提交 `48b291828458a32c97c3b167be453258c1bd5a86`。原版权为 2015 Javier Tomás 及贡献者，Apache-2.0。

| 原文件 | SHA-256 | 使用方式 |
| --- | --- | --- |
| `AsuraScans.kt` | `8023dce2cd760da8d1a3322fe97ef30d06e2c42139bb93c85bb75accb7c81044` | 移植 API 列表、Astro 详情及章节解析 |
| `Dto.kt` | `aed70708ccfbc56d4a7f95396ce8c52145ebcaf02576668a17e24138c6d61cd8` | 作品、章节、日期与锁定状态字段 |
| `Filters.kt` | `94cad321726b6dd9d3036c80dab5c7cc85d2ad4f4211b14c7b00bd54917221f3` | 排序、类型、状态、题材和创作者参数 |
| `build.gradle.kts` | `7712a6a351dca67d7f5eea66ceaa7f0f5527d093118a92a7e0ab2134ff8152f2` | 核对域名、语言与 SAFE 标记 |
| `LICENSE` | `b40930bbcf80744c86c46a12bc9da056641d722716c378f5659b9e555ef833e1` | 全文保存在 parser.js 注释，随插件包分发 |

NodeLane 改写为 MProvider／DOM 桥，使用稳定作品地址、完整目录计数、公开日期和图片清单；不隐藏付费章节，不迁入 Android 图片拦截器或账号令牌读取。NodeLane 修改以 GPL-3.0-only 分发。当前抽查的免费正文均为普通图片；遇到上游历史分块图片声明明确提示尚未支持，不输出错乱图片。

另检索 Mangayomi 固定提交 `6004f1f8d1a56f882dadb734ce26f50c626a3850` 的 `javascript/manga/src/en/asurascans.js`（SHA-256 `25fe2a577a10e3babb5a628e04f6e8da01e6da217456643916c240162f5de2c4`）；其 asuracomic.net 列表实测跳转到新站首页，旧 Next.js 选择器不适用，未复制该实现。

### 包子漫画移植

来自 [Keiyoushi Baozi](https://github.com/keiyoushi/extensions-source/blob/48b291828458a32c97c3b167be453258c1bd5a86/src/zh/baozimanhua/src/eu/kanade/tachiyomi/extension/zh/baozimanhua/Baozi.kt)，固定提交 `48b291828458a32c97c3b167be453258c1bd5a86`。原版权为 2015 Javier Tomás 及贡献者，Apache-2.0。

| 原文件 | SHA-256 | 使用方式 |
| --- | --- | --- |
| `Baozi.kt` | `98db7bc326d311b29c91c53df72e49b774272ec1c37a434d8675cad244f0a12e` | 分类、搜索、详情与目录选择器 |
| `Dto.kt` | `483ab19e65ff8bd1b29c2b41d420d00c4d6b55bdd7acf7952fb66b3dad29bb87` | 作品与分类字段 |
| `Filters.kt` | `9f374a5553eb8da1c81d9ff6d8d82e8c479058424f5d1bf07614e54a485a9c54` | 地区、状态、题材、首字母参数；选项按当前主站核对 |
| `GatekeeperInterceptor.kt` | `767a49d6220f472ccc61acf7a62b2c4b47aa66731ffd892776c3d24e3c2a6870` | 核对挑战检测、同会话验证和重新请求流程；未移植 Kotlin 拦截器或解题算法 |
| `build.gradle.kts` | `0ab95a8c06f5b36d77ab9b8a44ed490d172dc33c11771882081912da3fe5ce4d` | 语言、镜像和 SAFE 标记 |
| `LICENSE` | `b40930bbcf80744c86c46a12bc9da056641d722716c378f5659b9e555ef833e1` | 全文保存在 src/baozimh/parser.js，随插件包分发 |

NodeLane 改写为 MProvider／DOM 桥，按当前主站 AMP API 的 `next` 分页，按章节身份使用 `tw.twbzmg.com` 的公开阅读器，串行合并一话全部分页，保留已保存的章节 URL、页位及目录日期语义。Gatekeeper 通过现有 App 临时网页接口运行源站自身验证，再在同一会话请求原地址；网页执行本站 PoW 脚本，插件只等待验证状态并返回响应。未迁入原 App 镜像的图片裁切或替换图片。NodeLane 修改按 GPL-3.0-only 分发。

短目录布局、章节顺序和“查看全部”计数另参考 [node-comics 的包子适配](https://github.com/Wy2926/node-comics/blob/98f1c6223909885ffbf6cd3fc7cbff1641a0710f/apps/extension/src/sources/sites/baozimh/network.ts)，提交 `98f1c6223909885ffbf6cd3fc7cbff1641a0710f`，文件 SHA-256 `01c3f59a955a471d8c9e981fbb6fc6422bf30aa07f66f20fc5930244e5cea2c5`，GPL-3.0-only；按本仓库 DOM 契约实现，不引入同级目录依赖。

Mangayomi 固定提交 `6004f1f8d1a56f882dadb734ce26f50c626a3850` 的完整代码树未检出包子漫画同站实现。网站 HTML、脚本及漫画图片不随仓库分发。

当前图片选线协议另依据公开阅读器的 [page_runtime_v5.js?v=2025102603](https://cn.twbzmg.com/s/page_runtime_v5.js?v=2025102603)（SHA-256 `a46ce039ac9204122e622667eeceddf1035534d7a561dac051719a5a3dfe4325`）：地区节点和探测资源来自 `REQ_DOMAINS`／`REQ_FILES`；NodeLane 独立实现 HEAD 选线与域名映射，不复制、执行或打包网站脚本。此映射用于绕开故障节点，其他图片域名照常保留。

### 主机接口与协议资料

- [Mangayomi JavaScript 插件指南](https://github.com/kodjodevf/mangayomi-extensions/blob/6004f1f8d1a56f882dadb734ce26f50c626a3850/CONTRIBUTING-JS.md)：`MProvider`、`Client`、分页、详情及图片返回格式。SHA-256 `fb9e59455c55d5a4cf1077a9e8251b9e19463eb62e1bd78eb39d40adfd12d146`。
- 同一提交的 [Mangafire 插件](https://github.com/kodjodevf/mangayomi-extensions/blob/6004f1f8d1a56f882dadb734ce26f50c626a3850/javascript/manga/src/all/mangafire.js)，版本 `0.1.25`，Apache-2.0，SHA-256 `95c4ea61a17359f0be2cf5bb3c2d7f4de20713e9d0bfa4aea6e3b3f51df4c6e6`。仅参考契约与调用流程，没有复制其站点实现。
- [Comix](https://comix.to/) 的公开页面与 `apicore-tnxabt-CdoUI3T4.js`，SHA-256 `de90ece63f639c5bf6cac594de67ad1634b6fc08e0a36994988dea9109e9a05c`。源站脚本未声明开源许可，只在设备端作为协议数据解析，不打包、执行或分发下载的脚本。

没有打包第三方字体、模型、封面或站点图标。图标只引用下方源站地址；测试夹具使用合成数据，不得提交源站 Cookie、验证码、会话或签名图片地址。

## 站点图标引用

图标来自站点 favicon 或上游仓库保存的站点图标。只将 URL 写入 `iconUrl`，图片文件不进入源码或发布包；权利归各站点及相应权利人，不纳入本仓库 GPL 代码授权。摘要标识已核验的响应，源站后续可能更新内容。

| 站点 | 源站图标／当前资源版本 | 尺寸 | SHA-256 |
| --- | --- | --- | --- |
| [Comix](https://comix.to/) | [35595e3de3c99889c1bd2c56f3e3714fc0c457.png](https://comix.to/assets/uploads/35595e3de3c99889c1bd2c56f3e3714fc0c457.png) | 512 × 512 | `9d692cb5b15b7bc220a96bdb9a60ecb8bb33e3651e85b9c4754ce09fb443a002` |
| [S2READ](https://s2read.com/) | [cropped-Thiet-ke-chua-co-ten-5-192x192.png](https://s2read.com/wp-content/uploads/2026/08/cropped-Thiet-ke-chua-co-ten-5-192x192.png) | 192 × 192 | `20820eb9042beea3295424906b07e63232eca63418c81be16b4b9bb9831646a1` |
| [瓜子漫画](https://www.guazimanhua.com/) | [favicon.ico](https://www.guazimanhua.com/favicon.ico)（ICO） | 16 × 16、32 × 32 | `ddf19896c48eaaec5ff0d295ca97e0b24587f8fe2304b076a570d5ffc6a4bb3c` |
| [RIDI](https://ridibooks.com/) | [favicon-192x192.01frp6098zlb2.png](https://static.ridicdn.net/books-frontend/p/b28d6b/_next/static/media/favicon-192x192.01frp6098zlb2.png) | 192 × 192 | `932024489ab08a057c597da156a62c63ce652a122ab07cf22a676309c7f0d2fc` |
| [Read Comics Online](https://readcomicsonline.ru/) | [Mangayomi 固定提交中的 icon.png](https://raw.githubusercontent.com/kodjodevf/mangayomi-extensions/6004f1f8d1a56f882dadb734ce26f50c626a3850/dart/manga/multisrc/mmrcms/src/en/readcomicsonline/icon.png) | 96 × 96 | `38f9bad0d71e2561eb3d386d523a77990a86aeb4c61c2bd0000102d49de34a11` |
| [Raw Otaku](https://rawotaku.com/) | [favicon.png](https://rawotaku.com/theme/mangareader/images/favicon.png) | 180 × 180 | `aafb004739c79e8aa70aa762d1fb19069bc25b4b260e6bc4364174581b141412` |
| [Manga18fx](https://manga18fx.com/) | [favicon-160x160.jpg](https://manga18fx.com/images/favicon-160x160.jpg) | 160 × 160 | `b0a3018a46cdc4c0903059b4e9b740ef037f61b479af72c33c163a44fda79f3e` |
| [Asura Scans](https://asurascans.com/) | [logo.webp](https://asurascans.com/images/logo.webp) | — | — |
| [包子漫画](https://cn.baozimh.com/) | [Keiyoushi 固定提交中的 ic_launcher.png](https://raw.githubusercontent.com/keiyoushi/extensions-source/48b291828458a32c97c3b167be453258c1bd5a86/src/zh/baozimanhua/res/mipmap-xxxhdpi/ic_launcher.png) | 192 × 192 | `06d3e6ae8fd1e49673cfac258c15e149b1c402c0c844ae3abce36333fa33f8d7` |

Read Comics Online 源站 favicon 受 CF 验证影响，故引用上游已公开的图标地址。包子漫画的 static-tw 图标域名同样被 CF 拦截，使用 Keiyoushi 固定版本中的站点图标。

## 来源卡片资料依据

卡片描述网站覆盖范围，以下资料只作为分类与收费声明的依据，不改变阅读权限或插件现有内容过滤。

| 来源 | 核对依据 |
| --- | --- |
| Comix | 站点公开免费目录及 Keiyoushi 固定提交的 `src/en/comix`：MIXED 内容标记，类型／题材含漫画、条漫、同人和改编 |
| S2READ | [站点题材目录](https://s2read.com/manga-genre/smut/)：Manga／Manhua／Manhwa、Webtoon、Doujinshi、Adaptation、Adult；公开正文免费 |
| 瓜子漫画 | [分类页面](https://www.guazimanhua.com/category.php) 的地区与漫画类型；[会员说明](https://www.guazimanhua.com/member.php) 为去广告服务，免费阅读能力不变 |
| RIDI | [官方条漫目录](https://ridibooks.com/webtoon/romance) 的免费／付费、19+ 内容及漫画／条漫分类；已购权限由网站决定 |
| Read Comics Online | [搜索分类](https://readcomicsonline.ru/advanced-search) 及公开目录／阅读器：欧美页漫、原创与改编、免费阅读；上游当前内容标记 SAFE，不作为全年龄认证 |
| Raw Otaku | [首页](https://rawotaku.com/) 的免费阅读声明、[分类](https://rawotaku.com/filter/) 的成人类别、公开日本页漫与改编作品目录；上游标记 MIXED |
| Manga18fx | [首页](https://manga18fx.com/) 的免费阅读声明、Manhwa／Manhua 分类、Mature／Uncensored 题材及公开条漫正文；上述 `48b29182…` 提交明确标记 NSFW，原创／改编保持未知 |
| Asura Scans | [浏览目录](https://asurascans.com/browse) 的 Manhwa／Manhua 分类、公开条漫和关联小说；免费与锁定章节并存。上游 `48b29182…` 提交标记 SAFE |
| 包子漫画 | [分类](https://cn.baozimh.com/classify) 的国漫／日本／韩国／欧美选项、公开页漫与条漫、小说改编和 C103 同人搜索结果；抽查正文免费，上游标记 SAFE |

本节其他 Keiyoushi 引用固定到上述 `b647c92f…` 提交。成人标记依据网站整体目录，不代表插件会扩展现有的非成人筛选。

## 新实现的协议参考

- **漫画猫（00jf）**：移植 [node-comics 的 jf00 站点实现](https://github.com/Wy2926/node-comics/tree/9af732af4e3d7eb8d042db1c5f3877844086c6df/apps/extension/src/sources/sites/jf00) 中的地址、搜索、目录与公开阅读协议（`definition.ts`、`search.ts`、`network.ts`、`html.ts`）。NodeLane Comics 及贡献者，GPL-3.0-only。卡片依据[网站分类](https://www.00jf.com/category/)中的国漫、日漫、韩漫和同人、浏览器站点定义及首页的免费阅读说明。图标只引用[源站标识](https://www.00jf.com/template/pc/zizhi001/img/logo.png)；不打包网站脚本或图片。
- **MangaPill**：移植 [node-comics 的 MangaPill 适配](https://github.com/Wy2926/node-comics/tree/9af732af4e3d7eb8d042db1c5f3877844086c6df/apps/extension/src/sources/sites/mangapill)（`definition.ts`、`search.ts`、`network.ts`）。NodeLane Comics 及贡献者，GPL-3.0-only。按[源站搜索表单](https://mangapill.com/search)核对类型、状态、题材和翻页；图标仅引用源站。英文免费页漫、同人及地区分类依据浏览器站点记录、公开正文与分类表单；成人标记依据 [Keiyoushi 1.6.1 的 MIXED 声明](https://github.com/keiyoushi/extensions-source/tree/b0353107338f4d7eb110a70f0c5ff83f83f75fba/src/en/mangapill)。该 APK 仅作实测对照，未复制 Kotlin 代码。
- Comix 图片还原参数依据同一 `node-comics` 提交中的 `images.ts`，SHA-256 `3a7eedd0c9a8fbf1a14e67f89285d71f71dfc2e40d60fa3ce67e66ce0ad92113`。本插件仅声明已知算法与种子掩码，通用像素置换由 App 独立实现，不复制浏览器 Canvas／Blob 运行时。
- S2READ 依据 [s2read.com](https://s2read.com/) 当前原始响应与同一提交的 `sites/s2manga/README.md`（SHA-256 `ceaaf52a083fec840cb29fc18cac59f42bf813d8a3a338d3c341d77a82667ced`）及 `shared/madara/search.ts`（SHA-256 `3676260b1908a7d30a020d04ead94c6ff1715d43671dde9801ce160cdebb81fb`）核对协议，独立实现 Mangayomi DOM 适配器，未复制共享引擎代码。网站 HTML 和图片未进入发布包。
- RIDI 依据 [官方站点](https://ridibooks.com/) 的公开 HTML、只读 GraphQL 和阅读器响应独立实现。参考官方前端版本 `b28d6b` 的 [目录查询](https://static.ridicdn.net/books-frontend/p/b28d6b/_next/static/chunks/03ezojnr9-n3s.js)（SHA-256 `40a28b9fa5eb0480ff2ae336a63a711bdb9d12fa552c88365d040d485cf7946b`）、[搜索查询](https://static.ridicdn.net/books-frontend/p/b28d6b/_next/static/chunks/0vui-y-2njyvl.js)（`e9d9bd7300436063ced97a7ac4bca2e40fe7cc282b6118406a2a600384271895`），以及阅读器版本 `e8fef6` 的 [index-CErQqw3J.js](https://static.ridicdn.net/web-viewer/p/e8fef6/assets/index-CErQqw3J.js)（`0292a67b41233bed5475fc99ba984f40155ec92e6971016835e5b1de9365fce1`）。官方脚本未声明开源许可，仅核对字段、请求路径与权限语义，不复制、执行或分发下载的脚本，不处理 DRM 或购买流程。站点内容与签名地址不进入仓库。
- New XTOON 按本次自研 JS 要求，依据 [newxtoon5.com](https://newxtoon5.com/) 的公开列表、搜索、`/comics/{id}/chapters` JSON 和阅读页独立实现 `src/newxtoon/extension.js`，版权归 NodeLane Comics 项目及贡献者，GPL-3.0-only。已检索 Keiyoushi 同名实现作协议核对，未复制其代码或打包 APK。站点的韩文条漫、一般／BL·GL／成人分类与公开免费正文作为卡片资料依据；仅引用 [favicon.ico](https://newxtoon5.com/favicon.ico)，图标和漫画内容权利归各自权利人，不随插件分发。测试样本均为合成数据。

## 开发依赖

[LinkeDOM](https://github.com/WebReflection/linkedom) 0.18.12，ISC，仅供 Node 测试和开发 HTTP 检查中的 DOM 模拟；不打包到插件或 App。精确包版本、来源与 npm SHA-512 integrity 摘要见 `package-lock.json`，完整许可在安装包 `node_modules/linkedom/LICENSE`。传递依赖同样由锁文件固定并保留各自许可。
