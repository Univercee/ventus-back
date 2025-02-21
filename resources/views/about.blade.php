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
        <link rel="stylesheet" href="{{ mix('/dist/pages/about/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div id="root">
            <noscript>
                @include('shared.header')
                @include('ssr.about')
                @include('shared.footer')
            </noscript>
        </div>
        <script src="{{ mix('/dist/pages/about/index.js') }}"></script>
        <script src="{{ mix('/dist/vendors/lottiefiles.chunk.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
