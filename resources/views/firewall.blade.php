<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="robots" content="noindex, nofollow" />
        <title>Пожалуйста, подтвердите, что вы не робот</title>
        @include('shared.styles')
    </head>
    <body>
        <div style="widht: 100vw; height: 100vh; display: flex; gap: 2rem; align-items: center; justify-content: center; flex-direction: column;">
            <div style="text-align: center;">
                <p>Пожалуйста, подтвердите, что вы не робот</p>
                <p style="color: red;" id="status"></p>
            </div>
            <div id="smart-captcha"></div>
            <img style="width: 100px;" src="images/shared/logo-dark.webp" alt="">
        </div>
    </body>
    <script>
        function onloadFunction() {
            if (window.smartCaptcha) {
                const container = document.getElementById('smart-captcha');
                const widgetId = window.smartCaptcha.render(container, {
                    sitekey: '<?php echo env('SMARTCAPTCHA_CLIENT_KEY'); ?>',
                    hl: 'ru',
                    callback: callback
                });
            }

            function callback(token){
                fetch('/api/verify-firewall', {
                    method: "POST",
                    body: JSON.stringify({
                        token: token
                    }),
                    headers: {
                        "Content-type": "application/json; charset=UTF-8"
                    }
                }).then((response)=>{
                    if (response.ok) {
                        return response.json();
                    }
                }).then(response => {
                    let params = new URLSearchParams(document.location.search);
                    const to = params.get('to')
                    window.location.replace(to??'/')
                }).catch(()=>{
                    document.getElementById('status').innerHTML = 'Проверка не пройдена'
                })
            }
        }
    </script>
    <script src="https://smartcaptcha.yandexcloud.net/captcha.js?render=onload&onload=onloadFunction"></script>
</html>
