# Faunway — сайт

Официальный сайт приложения Faunway («Any pet. Any need. One app.»). Статика: HTML,
CSS и немного JavaScript, без фреймворков и сборки. Дизайн-решения — в
[DESIGN.md](DESIGN.md).

## Файлы

```
index.html            главная (все разделы на одной странице, подробности — в окнах)
privacy.html          Privacy Policy — черновик
terms.html            Terms of Service — черновик
404.html              страница «не найдено»
assets/css/styles.css все стили
assets/js/main.js     меню, демо в телефоне, окна, формы, тексты про животных и услуги
assets/img/           фото животных (webp), карта, иконки, картинка для соцсетей
favicon.svg, site.webmanifest, robots.txt, sitemap.xml
tools/make-images.py  пересобирает PNG-иконки и og-image.jpg
```

## Посмотреть локально

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Открыть http://127.0.0.1:8080/. Открывать `index.html` двойным щелчком не стоит:
пути к файлам рассчитаны на сервер.

## Формы

На сайте три формы: Early Access, Join Faunway for Business и Contact (открывается
по ссылке Contact). Заявки приходят письмом на admin@faunway.com через сервис
FormSubmit (formsubmit.co), без аккаунта. Адрес — в начале `assets/js/main.js`:

```js
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/admin@faunway.com';
```

Самая первая заявка не доставляется: FormSubmit присылает на admin@faunway.com
письмо со ссылкой подтверждения, после клика формы работают. Если адрес сделать
пустым, формы только проверяют поля и пишут посетителю, что ничего не отправлено.

Формы шлют `POST` как обычная HTML-форма (urlencoded) с заголовком
`Accept: application/json`: так браузер не делает лишний предварительный запрос
CORS, а FormSubmit отвечает медленно (в декабре 2026 — около 25 секунд). Успех — ответ
2xx, в котором `success` не равно `"false"`. Тема письма зависит от формы
(`FORM_SUBJECTS`), Reply-To — email посетителя, так что на письмо можно просто
ответить. Какая это форма, видно и по полю `kind`: `owner`, `business` или
`contact`.

Поля: Early Access — `email`; бизнес — `company`, `email`, `category`;
Contact — `email`, `topic`, `message`. Поле `website_confirm` — ловушка для ботов:
люди его не видят. Если оно заполнено, браузер ничего не отправляет, но
показывает обычное «спасибо».

## Что заполнить до запуска

Контактная почта — admin@faunway.com (подвал, окно Contact, Privacy, Terms, JSON-LD).
Фотографии сгенерированы ИИ (пришли с версией ChatGPT).

- Соцсети: сейчас кнопка Social Media в подвале предлагает поделиться сайтом в
  LinkedIn и Facebook. Когда появятся свои аккаунты, заменить на ссылки на них.
- Юрлицо и адрес — `privacy.html`, `terms.html`.
- Штат, чьё право применяется — `terms.html`.
- Privacy Policy и Terms of Service — проверить у юриста и снять плашку черновика.
- Формы (отложено): FormSubmit отвечает 30–75 секунд и иногда даёт ошибку 500.
  Решить: перейти на Formspree (нужен аккаунт) или показать посетителю
  «Sending can take up to a minute».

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
