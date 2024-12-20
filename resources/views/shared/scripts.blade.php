
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'">
<link rel="icon" href="{{env('APP_URL')}}/favicon.ico" type="image/x-icon">
<link href="{{ mix('/build/css/index.css') }}" rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'">
<link href="{{ mix('/build/css/fonts.css') }}" rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'">

<noscript>
  <link rel="stylesheet" href="{{ mix('/build/css/index.css') }}">
  <link rel="stylesheet" href="{{ mix('/build/css/fonts.css') }}">
</noscript>

@if (env('APP_ENV')=='production')
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-35B0QZ2260"></script>
  <script type="text/javascript" >
      (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
      k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
      (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  </script>
  <script>(function(a,m,o,c,r,m){a[m]={id:"414138",hash:"507fdc37f9eefcda151676414fa692b4ed96c1f283c34e529c5bb9073be722cc",locale:"ru",inline:false,setMeta:function(p){this.params=(this.params||[]).concat([p])}};a[o]=a[o]||function(){(a[o].q=a[o].q||[]).push(arguments)};var d=a.document,s=d.createElement('script');s.async=true;s.id=m+'_script';s.src='https://gso.amocrm.ru/js/button.js';d.head&&d.head.appendChild(s)}(window,0,'amoSocialButton',0,0,'amo_social_button'));</script>
@endif