import {readFile} from 'node:fs/promises';

export const fixtureHtml = input => input.startsWith('<') ? input : readFile(new URL(input, import.meta.url), 'utf8');
const flight = row => `<script>self.__next_f.push(${JSON.stringify([1, 'a:' + JSON.stringify(row) + '\n'])})</script>`;
const omega = JSON.parse(await fixtureHtml('omegascans-detail.json'));
const comix = {read:{mangaHid:'abc', chapterId:9}, queries:{
  [JSON.stringify(['manga','detail','abc'])]:{hid:'abc',url:'/title/abc-sky',title:'Sky',contentRating:'safe'},
}};
const batBook = '/42-sky-/-sea.html', batCard = await fixtureHtml('batcave-card.html');
const pillBook = '/manga/42/sky', pillChapter = '/chapters/42-10/first';
const comicasoDetail = '<h1 class="detail-title">Sky</h1><a class="detail-chapter-row" href="/read/sky/10">Bab 10</a>';
const comicasoReader = await fixtureHtml('comicaso-reader.html');
const nhGallery = `<div id="cover"><a href="/g/42/1/"><img src="/art/cover.webp"></a></div>
  <div id="info"><h1 class="title">Star Map</h1><h3 id="gallery_id"><span>#</span>42</h3></div>
  <div id="thumbnail-container"><a class="gallerythumb" href="/g/42/2/"><img src="/art/page2.webp"></a></div>
  <div id="related-container"><div class="gallery"><a class="cover" href="/g/71/?ref=related">
    <img data-src="//thumb.example.test/sea"><div class="caption">Sea &amp; Sky</div></a></div></div>`;
const nhReader = `<html><head><title>Star Map - Page 2 » nhentai</title></head><body>
  <section class="reader-bar"><a class="go-back" href="/g/42/" aria-label="Back to gallery"></a></section></body></html>`;

// 依次为来源、当前页、书架作品、书名、页面样本，以及可选的长按链接选择器和附加字段。
export const cases = [
  ['asurascans', '/comics/fixture-ab39de10', '/comics/fixture', '契约漫画 🌊', 'asurascans-detail.html'],
  ['asurascans', '/', '/comics/the-immortal', 'Sky',
    `<astro-island props='{"items":[1,[[0,{"public_url":[0,"/comics/the-immortal-ab39de10"],"slug":[0,"the-immortal"],"title":[0,"Sky"]}]]]}'>
      <a href="/comics/the-immortal-ab39de10"><h3>Sky</h3></a></astro-island>`, 'a'],
  ['asurascans', '/comics/the-immortal/chapter/0', '/comics/the-immortal', 'Sky',
    `<astro-island props='{"seriesSlug":[0,"the-immortal"],"chapterNumber":[0,0],"seriesName":[0,"Sky"]}'></astro-island>`],
  ['baozimh', '/comic/fixture', '/comic/fixture', '漫画🌊', 'baozimh-detail.html', '.comics-chapters a'],
  ['batcave', '/search/sky/', batBook, 'Sky & Sea',
    batCard.replaceAll('42-', '900-').replace('Sky &amp; Sea', 'Other') + batCard,
    `a[href="${batBook}"]`, {imageUrl:'https://batcave.biz/art/cover'}],
  ['batcave', '/search/sky/', batBook, 'Sky & Sea', batCard, '.readed > a:last-child'],
  ['batcave', batBook, batBook, 'Sky & Sea', 'batcave-detail.html'],
  ['batcave', batBook, batBook, 'Sky & Sea', 'batcave-detail.html', 'main > a', {chapterName:'Annual'}],
  ['batcave', '/reader/42/71', batBook, 'Sky & Sea', 'batcave-reader.html'],
  ['comicaso', '/manga/sky', '/manga/sky', 'Sky', comicasoDetail],
  ['comicaso', '/', '/manga/sky', 'Sky', '<a class="trending-card" href="/manga/sky"><h3>Sky</h3></a>', 'a'],
  ['comicaso', '/manga/sky', '/manga/sky', 'Sky', comicasoDetail, 'a', {chapterName:'Bab 10'}],
  ['comicaso', '/read/sky/10', '/manga/sky', 'Sky', comicasoReader, null, {chapterName:'Bab 10'}],
  ['comix', '/title/abc-sky/9-chapter-1', '/title/abc-sky', 'Sky', `<script id="initial-data">${JSON.stringify(comix)}</script>`],
  ['divascans', '/series/comic/sky', '/series/comic/sky', 'Sky', 'divascans-detail-1.html'],
  ['divascans', '/', '/series/comic/sky', 'Sky', '<a href="/series/comic/sky?ref=home"><h3>Sky</h3></a>', 'a'],
  ['divascans', '/series/comic/sky/chapter/1', '/series/comic/sky', 'Sky', 'divascans-reader.html'],
  ['erisscans', '/series/sky/', '/series/sky/', 'Sky', 'erisscans-detail.html', '#chapters a'],
  ['erisscans', '/chapter/sky-a/', '/series/sky/', 'Sky', 'erisscans-reader.html'],
  ['funbe', '/sky', '/sky', '하늘', 'funbe-detail.html', '.tk-eplnk'],
  ['funbe', '/sky-1.html', '/sky', '하늘', 'funbe-reader.html'],
  ['funbe', '/', '/sky%5B%EB%B3%84%5D?edition=B', 'Sky',
    '<div class="section-item"><a class="cover" href="/sky[별]?edition=B"></a><div class="section-item-title"><a href="/sky[별]?edition=B">Sky</a></div></div>', '.cover'],
  ['guazimanhua', '/comic.php?id=123', '/comic.php?id=123', '契约漫画 🌊', 'guazimanhua-detail.html', '.all-chapter-grid a'],
  ['guazimanhua', '/category.php', '/comic.php?id=123', '契约漫画 🌊', 'guazimanhua-list.html', 'h3 a'],
  ['hachiraw', '/manga/sample-book', '/manga/sample-book', 'Sample & Book 🌊', 'hachiraw-detail.html', '.ChapterLink'],
  ['hachiraw', '/manga/sample-book/chapter-1', '/manga/sample-book', 'Sample Book', 'hachiraw-reader.html'],
  ['hachiraw', '/search', '/manga/sky', 'Sky',
    '<div class="top-15" ng-repeat="Series in vm.Directory"><a class="SeriesName" ng-bind-html="Series.s" href="/manga/sky">Sky</a></div>', 'a'],
  ['hipmh', '/zh/works/bTo0Mg-star', '/works/bTo0Mg', '星海', '<div id="chapters-config" data-mid="bTo0Mg" data-manga-id="42" data-title="星海"></div>'],
  ['jf00', '/chapter_42_2.html', '/comic_42.html', '星海', 'jf00-reader.html'],
  ['jf00', '/search/sky', '/comic_42.html', '星海', 'jf00-search.html', 'a.comic-cover'],
  ['manga18fx', '/manga/fixture', '/manga/fixture', '契约漫画 🌊', 'manga18fx-detail.html', '.row-content-chapter a'],
  ['manga18fx', '/manga/fixture/chapter-0.5', '/manga/fixture', 'Fixture', 'manga18fx-reader.html'],
  ['manga18fx', '/', '/manga/sky', 'Sky', '<div class="hot-item"><a href="/manga/sky" title="Sky"><h3>Sky</h3></a></div>', 'a'],
  ['newxtoon', '/comics/42/chapters/10', '/comics/42', '마법 🌊', 'newxtoon-reader.html'],
  ['newxtoon', '/search', '/comics/42', '마법 🌊', 'newxtoon-list.html', 'a.comic-link:not([data-cover-ad])'],
  ['nhentai', '/g/42?ref=home', '/g/42/', 'Star Map', nhGallery],
  ['nhentai', '/g/43/', '/g/43/', '星図',
    '<meta property="og:title" content="星図"><meta property="og:image" content="/art/sky.webp"><div id="info"><h3 id="gallery_id">#43</h3></div>',
    null, {imageUrl:'https://nhentai.net/art/sky.webp'}],
  ['nhentai', '/g/42/', '/g/42/', 'Star Map', nhGallery, '.gallerythumb', {imageUrl:'https://nhentai.net/art/cover.webp'}],
  ['nhentai', '/g/42/', '/g/71/', 'Sea & Sky', nhGallery, '.gallery .cover', {imageUrl:'https://thumb.example.test/sea'}],
  ['nhentai', '/g/42/2/', '/g/42/', 'Star Map', nhReader],
  ['omegascans', '/series/paper-moon', '/series/paper-moon#42', 'Paper Moon', flight(omega)],
  ['omegascans', '/series/paper-moon/first#103', '/series/paper-moon#42', 'Paper Moon',
    flight({id:103,chapter_slug:'first',series_id:42,chapter_name:'First',series:omega})],
  ['pixiv', '/en/artworks/81', '/user/30/series/12', '星海',
    `<meta id="meta-preload-data" content='{"illust":{"81":{"id":"81","title":"第一话","userId":"30","illustType":1,"seriesNavData":{"seriesId":"12","title":"星海"}}}}'>`],
  ['pixiv', '/artworks/81', '/user/30/series/12', '星海',
    '<main><figure><img src="/art.jpg"></figure><figcaption><h1>第一話</h1><a href="/user/30/series/12">一覧</a><a href="/user/30/series/12">星海 #1</a></figcaption></main>'],
  ['pixiv', '/user/30/series/12', '/user/30/series/12', '星海',
    '<script id="__NEXT_DATA__">{"query":{"user_id":"30","series_id":"12"},"props":{"pageProps":{"meta":{"title":"「星海」/「作者」のシリーズ [pixiv]"}}}}</script><main><section><div>作者</div></section><section><div><div>星海</div><a href="/artworks/81">読む</a></div></section></main>'],
  ['readcomicsonline', '/comic/fixture/1.1', '/comic/fixture', '契约漫画 🌊', 'readcomicsonline-pages.html'],
  ['readcomicsonline', '/advanced-search', '/comic/fixture', '契约漫画 🌊', 'readcomicsonline-search.html', 'a.group'],
  ['ridibooks', '/books/100', '/books/100', '契约漫画 🌊', 'ridibooks-detail.html'],
  ['ridibooks', '/books/101/view', '/books/100', 'Sky',
    '<script id="app_init">{"detail":{"book":{"b_id":"101","series_id":"100","series_title":"Sky","content_type":{"is_comic":true}}}}</script>'],
  ['s2read', '/manga/fixture/', '/manga/fixture/', '测试漫画 🌊', 's2read-detail.html', '.wp-manga-chapter a'],
  ['s2read', '/', '/manga/sky/', 'Sky', '<div class="slider__content_item"><div class="post-title"><h4><a href="/manga/sky/">Sky</a></h4></div></div>', 'a'],
  ['weloma', '/m/M1', '/m/M1', '契約漫画 🌊', 'weloma-detail.html'],
  ['weloma', '/c/C3', '/m/M1', '契約漫画 🌊', 'weloma-reader.html'],
  ['weloma', '/', '/m/M1', 'Sky', '<div class="popular-thumb-item"><div class="series-title"><a href="/m/M1" title="Sky">Sky</a></div></div>', 'a'],
  ['mangapill', '/search', pillBook, 'Sky & Sea', (await fixtureHtml('mangapill-search.html')).replace('<div><a href=',
    '<div><a href="/manga/99/other"><div class="line-clamp-2">Other</div></a></div><div><a href='),
    `a[href="${pillBook}"]`, {imageUrl:'https://covers.example.test/sky'}],
  ['mangapill', '/chapters', pillBook, 'Sky',
    `<div class="featured-grid"><div><a href="${pillChapter}"><img src="/sky.jpg"></a>
    <a href="${pillChapter}">#0</a><a href="${pillBook}"><div class="line-clamp-2">Sky</div></a></div></div>`, 'a',
    {chapterName:'#0', imageUrl:'https://mangapill.com/sky.jpg'}],
  ['mangapill', pillBook, pillBook, 'Sky & Sea', 'mangapill-detail.html'],
  ['mangapill', pillBook, pillBook, 'Sky & Sea', 'mangapill-detail.html', `a[href="${pillChapter}"]`, {chapterName:'Chapter 0', status:1}],
  ['mangapill', pillChapter, '/manga/42', 'Sky & Sea', 'mangapill-reader.html', null, {chapterName:'Group 2 Chapter 0'}],
  ...['comicseasons','shonenjumpplus','feelweb'].map(slug =>
    [slug, '/episode/300', '/series/9200000000000000001/first_episode', '空の旅', 'gigaviewer-reader.html']),
];
export const rejected = [
  ['batcave', '/search/sky/', batCard],
  ['batcave', '/reader/42/71', (await fixtureHtml('batcave-reader.html')).replace('href="/42-sky', 'href="/99-sky')],
  ['comicaso', '/read/other/10', comicasoReader],
  ['comicaso', '/read/sky/11', comicasoReader],
  ['comicaso', '/read/sky/10', comicasoReader.replace('<body>', '<body><div data-detail-track></div>')],
  ['divascans', '/series/comic/lake/chapter/1', 'divascans-reader.html'],
  ['guazimanhua', '/comic.php?id=124', 'guazimanhua-detail.html'],
  ['hipmh', '/works/bTo0MQ-star', '<div id="chapters-config" data-mid="bTo0Mg" data-manga-id="42" data-title="星海"></div>'],
  ['mangapill', '/search?q=sky', 'mangapill-detail.html'],
  ['newxtoon', '/comics/41/chapters/10', 'newxtoon-reader.html'],
  ['nhentai', '/g/43/', nhGallery],
  ['nhentai', '/g/42/', nhGallery.replace('/g/42/2/', '/g/71/2/'), '.gallerythumb'],
  ['nhentai', '/g/42/2/', nhReader.replace('href="/g/42/"', 'href="/g/71/"')],
  ['nhentai', '/g/42/3/', nhReader],
  ['omegascans', '/series/paper-moon/first', flight({id:103,chapter_slug:'first',series_id:43,series:omega})],
  ['pixiv', '/artworks/81', '<main><figure><video></video><img></figure><figcaption><h1>Animation</h1></figcaption></main>'],
  ['ridibooks', '/books/101', 'ridibooks-detail.html'],
  ['jf00', '/find', '<div class="comic-item"><a class="cover" href="/comic_41.html"></a><h3><a href="/comic_42.html">Sky</a></h3></div>', '.cover'],
  ['shonenjumpplus', '/series', 'gigaviewer-jump.html', 'li a'],
];
