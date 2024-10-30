<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Видео | VENTUS OK 400</title>
        <meta name="description" content="Здесь вы сможете найти видео о клапане Ventus OK 400 и о компании Ventus Fresh">
        <meta name="keywords" content="ventus fresh, вентус фреш, ventus ok 400, видео, медиа, видео от блогеров" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}/videos" />
        <meta property="og:title" content="Видео | VENTUS OK 400">
        <meta property="og:description" content="Здесь вы сможете найти видео о клапане Ventus OK 400 и о компании Ventus Fresh">
        <meta property="og:image" content="{{env('APP_URL')}}/og.webp">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/videos" />
        <link rel="stylesheet" href="{{ mix('/build/js/videos/index.css') }}">
        @include('shared.scripts')
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="width: 0; height: 0; visibility: hidden; position: absolute; display: inline-flex;">
            <h2 itemprop="name">Видео | VENTUS OK 400</h2>
            <img src="{{env('APP_URL')}}/og.webp" itemprop="contentUrl" />
            <span itemprop="description">Здесь вы сможете найти видео о клапане Ventus OK 400 и о компании Ventus Fresh</span>
        </div>
        @include('shared.body')
        <script src="{{ mix('/build/js/videos/index.js') }}"></script>
    </body>
</html>
