# Faunway — сайт

Официальный сайт приложения Faunway («Any pet. Any need. One app.»). Статика: HTML,
CSS и немного JavaScript, без фреймворков и сборки. Дизайн-решения — в
[DESIGN.md](DESIGN.md).

## Файлы

```
index.html            главная (все разделы на одной странице)
privacy.html          Privacy Policy — черновик
terms.html            Terms of Service — черновик
404.html              страница «не найдено»
assets/css/styles.css все стили
assets/js/main.js     меню, демо в телефоне, фильтр услуг, формы
assets/img/           логотип, иконки, картинка для соцсетей
favicon.svg, site.webmanifest, robots.txt, sitemap.xml
tools/make-images.py  пересобирает PNG-иконки и og-image.png
```

## Посмотреть локально

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Открыть http://127.0.0.1:8080/. Открывать `index.html` двойным щелчком не стоит:
пути к файлам рассчитаны на сервер.

## Формы

Сейчас формы никуда не отправляют данные: они проверяют поля и пишут посетителю,
что форма ещё не подключена. Чтобы подключить, впишите адреса в начале
`assets/js/main.js`:

```js
const FORM_ENDPOINTS = {
  early: 'https://…',     // Early Access
  business: 'https://…'   // Join Faunway for Business
};
```

Форма отправляет `POST` с `FormData` и заголовком `Accept: application/json`;
любой ответ 2xx считается успехом. Так работают, например, Formspree и Basin.
Поле `company_site` — ловушка для ботов: люди его не видят и не заполняют. Если
оно заполнено, браузер ничего не отправляет, но показывает обычное «спасибо».

Поля Early Access: `email`, `animals` (несколько значений).
Поля для бизнеса: `name`, `email`, `business_name`, `business_type`, `location`,
`website`, `animals`, `message`.

## Что заполнить до запуска

- Контактный email — подвал `index.html`, раздел Contact в `privacy.html` и `terms.html`.
- Ссылки на соцсети — подвал `index.html`.
- Юрлицо и адрес — `privacy.html`, `terms.html`.
- Штат, чьё право применяется — `terms.html`.
- Сервисы форм и рассылки — `privacy.html`, раздел Sharing.
- Privacy Policy и Terms of Service — проверить у юриста и снять плашку черновика.
- Фотографии животных — на сайте их пока нет.

Все места помечены комментарием `<!-- TODO -->` или классом `todo` (в браузере
такой текст выделен курсивом).

## Домен

Адрес сайта прописан как `https://faunway.com/` в `index.html` (canonical,
Open Graph, JSON-LD), `sitemap.xml`, `robots.txt` и текстах правовых страниц.
Если домен другой — заменить во всех этих файлах.

## Картинки

Иконки 180 и 512 px и картинка для соцсетей 1200×630 собираются из кода:

```powershell
python tools/make-images.py
```

Нужен Playwright для Python (`pip install playwright`, затем
`playwright install chromium`) и интернет для шрифта.

## Публикация

Подходит любой статический хостинг (GitHub Pages, Cloudflare Pages, Netlify):
корень репозитория = корень сайта, сборка не нужна. `404.html` такие хостинги
подхватывают сами.

## Другие языки

Сейчас сайт на американском английском (`lang="en-US"`). Для нового языка:
скопировать страницы в папку с кодом языка (например `es/`), перевести тексты,
добавить в `<head>` всех версий ссылки `<link rel="alternate" hreflang="…">` и
добавить новые адреса в `sitemap.xml`.
