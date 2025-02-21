<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Политика обработки данных | VENTUS OK 400</title>
        <meta name="description" content="Политика обработки данных">
        <meta name="keywords" content="ventus fresh, вентус фреш, ventus ok 400, политика обработка данных" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}/private-policy" />
        <meta property="og:title" content="Политика обработки данных | VENTUS OK 400">
        <meta property="og:description" content="Политика обработки данных">
        <meta property="og:image" content="{{env('APP_URL')}}/og.webp">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/private-policy" />
        <link rel="stylesheet" href="{{ mix('/build/js/policy/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div id="root">
            <noscript>
                <div id="root">
                    @include('shared.header')
                    @include('ssr.policy')
                    @include('shared.footer')
                </div>
            </noscript>
        </div>
        <script src="{{ mix('/build/js/policy/index.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
