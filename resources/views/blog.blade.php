<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Новости | VENTUS OK 400</title>
        <meta name="description" content="Здесь вы можете найти полезную информацию о вентиляции помещений, вентиляционном клапане Ventus OK 400 и новости компании Ventus Fresh">
        <meta name="keywords" content="ventus fresh, вентус фреш, ventus ok 400, оконный приточный клапан, новости, блог" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}/blog" />
        <meta property="og:title" content="Новости | VENTUS OK 400">
        <meta property="og:description" content="Здесь вы можете найти полезную информацию о вентиляции помещений, вентиляционном клапане Ventus OK 400 и новости компании Ventus Fresh">
        <meta property="og:image" content="{{env('APP_URL')}}/og.webp">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/blog" />
        <link rel="stylesheet" href="{{ mix('/build/js/blog/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="position: absolute; left: -9999px;">
            <h1 itemprop="name">Новости - VENTUS OK 400</h1>
            <img src="{{env('APP_URL')}}/images/shared/logo-dark.webp" itemprop="contentUrl" />
            <p itemprop="description">Здесь вы можете найти полезную информацию о вентиляции помещений, вентиляционном клапане Ventus OK 400 и новости компании Ventus Fresh</p>
        </div>
        <div id="root">
            @include('ssr.blog')
        </div>
        <script src="{{ mix('/build/js/blog/index.js') }}"></script>
        <script src="{{ mix('/build/js/htmlparser.chunk.js') }}"></script>
        <script src="{{ mix('/build/js/redux.chunk.js') }}"></script>
        <script src="{{ mix('/build/js/swiper.chunk.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
