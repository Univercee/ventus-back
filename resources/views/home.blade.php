<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="google-site-verification" content="mdsVd-cx2KDiSOoc9NFdzrxXkBVJ-Nqw1koLZTkBd44" />
        <title>VENTUS OK 400 - Вентиляционный клапан</title>
        <meta name="description" content="Вентус-Фреш - ведущая компания на рынке приточной вентиляции в Москве и Московской области. Доставка и монтаж  по всей России.">
        <meta name="keywords" content="оконный вентиляционный клапан, клапан в пластиковые окна, клапан в ПВХ окна, клапан в алюминиевые окна, вентиляционный клапан с решеткой, вентиляция помещений, вентиляционные системы, вентиляция, ventus fresh, вентус фреш, проветривание, оконный клапан с фильтром" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}" />
        <meta property="og:title" content="VENTUS OK 400 - Вентиляционный клапан">
        <meta property="og:description" content="Вентус-Фреш - ведущая компания на рынке приточной вентиляции в Москве и Московской области. Доставка и монтаж  по всей России.">
        <meta property="og:image" content="{{env('APP_URL')}}/og.webp">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}" />
        <link rel="stylesheet" href="{{ mix('/build/js/home/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div id="root">
            <noscript>
                <div id="root">
                    @include('shared.header')
                    @include('ssr.home')
                    @include('shared.footer')
                </div>
            </noscript>
        </div>
        <script src="{{ mix('/build/js/home/index.js') }}"></script>
        <script src="{{ mix('/build/js/axios.chunk.js') }}"></script>
        <script src="{{ mix('/build/js/swiper.chunk.js') }}"></script>
        <script src="{{ mix('/build/js/three.chunk.js') }}"></script>
        <script defer src="{{ mix('/build/js/model.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
