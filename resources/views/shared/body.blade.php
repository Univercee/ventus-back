<div id="root"></div>
@if (env('APP_ENV')=='production')
    <noscript><div><img src="https://mc.yandex.ru/watch/97650487" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
    <script type="module" src="./src/index.jsx"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-35B0QZ2260');
    </script>
    <script>
        ym(97650487, "init", {
            clickmap:true,
            trackLinks:true,
            accurateTrackBounce:true
        });
    </script>
@endif
@viteReactRefresh
@vite(['resources/js/index.jsx'])