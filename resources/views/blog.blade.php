<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>VENTUS OK 400 - Новости</title>
        <meta name="description" content="Все о компании Ventus Fresh. Все новости компании Ventus Fresh">
        <meta property="og:type" content="website">
        <meta property="og:title" content="VENTUS OK 400 - Новости">
        <meta property="og:description" content="Все о компании Ventus Fresh. Все новости компании Ventus Fresh">
        <meta rel="canonical" content="https://ventus-fresh.ru/blog">
    </head>
    <body>
        <div id="root"></div>
        @viteReactRefresh
        @vite(['resources/js/index.jsx'])
    </body>
</html>
