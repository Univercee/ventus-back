<script src="{{ mix('/build/js/manifest.js') }}"></script>
<script src="{{ mix('/build/js/vendors.chunk.js') }}"></script>
<script src="{{mix('/build/js/axios.chunk.js')}}"></script>
<script src="https://smartcaptcha.yandexcloud.net/captcha.js" defer></script>
<script type="text/javascript">
  window.SMARTCAPTCHA_CLIENT_KEY = '<?php echo env('SMARTCAPTCHA_CLIENT_KEY'); ?>'
</script>

@if (env('APP_ENV')=='production')
  <noscript><div><img src="https://mc.yandex.ru/watch/97650487" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
  <script type="text/javascript" >
      (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
      k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
      (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  </script>
  <script>
    ym(97650487, "init", {
        clickmap:true,
        trackLinks:true,
        accurateTrackBounce:true,
        webvisor:true
    });
    ym(97650487, "params", { 
      ipaddress: "<?php echo $_SERVER['REMOTE_ADDR']; ?>"
    })
  </script>
  <script>(function(a,m,o,c,r,m){a[m]={id:"414138",hash:"507fdc37f9eefcda151676414fa692b4ed96c1f283c34e529c5bb9073be722cc",locale:"ru",inline:false,setMeta:function(p){this.params=(this.params||[]).concat([p])}};a[o]=a[o]||function(){(a[o].q=a[o].q||[]).push(arguments)};var d=a.document,s=d.createElement('script');s.async=true;s.id=m+'_script';s.src='https://gso.amocrm.ru/js/button.js';d.head&&d.head.appendChild(s)}(window,0,'amoSocialButton',0,0,'amo_social_button'));</script>
@endif