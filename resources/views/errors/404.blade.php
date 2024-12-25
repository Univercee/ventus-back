<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Страница не найдена | VENTUS OK 400</title>
        @include('shared.styles')
        <link rel="stylesheet" href="{{ mix('/build/js/notFound/index.css') }}">
    </head>
    <body>
        <div id="root"></div>
        <script src="{{ mix('/build/js/notFound/index.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
