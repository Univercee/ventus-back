<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Контакты | Ventus OK 400</title>
        <meta name="description" content="Вы можете позвонить нам в рабочее время с 9:00 до 17:00 по телефону +74953637776, отправить письмо на почту info@ventus-fresh.ru или оставить заявку на сайте">
        <meta name="keywords" content="ventus fresh, вентус фреш, ventus OK 400, оконный клапан с фильтром, контакты, контактные данные, телефон, почта, форма обратной связи" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}/contacts" />
        <meta property="og:title" content="Контакты | Ventus OK 400">
        <meta property="og:description" content="Вы можете позвонить нам в рабочее время с 9:00 до 17:00 по телефону +74953637776, отправить письмо на почту info@ventus-fresh.ru или оставить заявку на сайте">
        <meta property="og:image" content="{{env('APP_URL')}}/og.webp">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/contacts" />
        <link rel="stylesheet" href="{{ mix('/build/js/contacts/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="position: absolute; left: -9999px;">
            <h1 itemprop="name">Контакты - Ventus OK 400</h1>
            <img src="{{env('APP_URL')}}/images/shared/logo-dark.webp" itemprop="contentUrl" />
            <p itemprop="description">Вы можете позвонить нам в рабочее время с 9:00 до 17:00 по телефону +74953637776, отправить письмо на почту info@ventus-fresh.ru или оставить заявку на сайте</p>
        </div>
        <div id="root">
            @include('ssr.contacts')
        </div>
        <script src="{{ mix('/build/js/contacts/index.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
