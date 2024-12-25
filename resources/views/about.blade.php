<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>О компании | VENTUS OK 400</title>
        <meta name="description" content="Ventus Fresh 2 года на рынке приточной вентиляции. Мы осуществляем доставку и монтаж вентиляционных систем в Москве, Московской области и других городах и регионах России">
        <meta name="keywords" content="оконный вентиляционный клапан, клапан в пластиковые окна, клапан в ПВХ окна, клапан в алюминиевые окна, вентиляционный клапан с решеткой, вентиляция помещений, вентиляционные системы, вентиляция, ventus fresh, вентус фреш, проветривание, оконный клапан с фильтром" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}/about" />
        <meta property="og:title" content="О компании | VENTUS OK 400">
        <meta property="og:description" content="Ventus Fresh 2 года на рынке приточной вентиляции. Мы осуществляем доставку и монтаж вентиляционных систем в Москве, Московской области и других городах и регионах России">
        <meta property="og:image" content="{{env('APP_URL')}}/og.webp">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/about" />
        <link rel="stylesheet" href="{{ mix('/build/js/about/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="position: absolute; left: -9999px;">
            <h1 itemprop="name">О компании | VENTUS OK 400</h1>
            <img src="{{env('APP_URL')}}/images/shared/logo-dark.webp" itemprop="contentUrl" />
            <p itemprop="description">Компания Ventus Fresh основана в 2023 году. Контактный телефон +7 (495) 363-77-76. Электронная почта info@ventus-fresh.ru</p>
        </div>
        <div id="root">
            @include('ssr.about')
        </div>
        <script src="{{ mix('/build/js/about/index.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
