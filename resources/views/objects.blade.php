<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Завершенные объекты | VENTUS OK 400</title>
        <meta name="description" content="Узнайте о зданиях, в которых эффективно установлены клапаны приточной вентиляции Ventus OK 400. Исследуйте преимущества улучшенной вентиляции, оптимизации микроклимата и энергоэффективности. Подробная информация о разных типах зданий и их вентиляционных решениях.">
        <meta name="keywords" content="оконный вентиляционный клапан, клапан в пластиковые окна, клапан в ПВХ окна, клапан в алюминиевые окна, вентиляционный клапан с решеткой, вентиляция помещений, вентиляционные системы, вентиляция, ventus fresh, вентус фреш, проветривание, оконный клапан с фильтром" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}/objects" />
        <meta property="og:title" content="Завершенные объекты | VENTUS OK 400">
        <meta property="og:description" content="Узнайте о зданиях, в которых эффективно установлены клапаны приточной вентиляции Ventus OK 400. Исследуйте преимущества улучшенной вентиляции, оптимизации микроклимата и энергоэффективности. Подробная информация о разных типах зданий и их вентиляционных решениях.">
        <meta property="og:image" content="{{env('APP_URL')}}/og.webp">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/objects" />
        <link rel="stylesheet" href="{{ mix('/build/js/objects/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="position: absolute; left: -9999px;">
            <h1 itemprop="name">Завершенные объекты - VENTUS OK 400</h1>
            <img src="{{env('APP_URL')}}/images/shared/logo-dark.webp" itemprop="contentUrl" />
            <p itemprop="description">Узнайте о зданиях, в которых эффективно установлены клапаны приточной вентиляции Ventus OK 400. Исследуйте преимущества улучшенной вентиляции, оптимизации микроклимата и энергоэффективности. Подробная информация о разных типах зданий и их вентиляционных решениях.</p>
        </div>
        <div id="root">
            @include('ssr.objects')
        </div>
        <script src="{{ mix('/build/js/objects/index.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
