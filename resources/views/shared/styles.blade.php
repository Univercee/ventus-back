<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'">
<link rel="icon" href="{{env('APP_URL')}}/favicon.ico" type="image/x-icon">
<link rel="stylesheet" href="{{ mix('/build/css/index.css') }}">
<link rel="stylesheet" href="{{ mix('/build/css/components.css') }}">
<link rel="stylesheet" href="{{ mix('/build/css/fonts.css') }}">
<style>

#navigation {
  display: block;
}

@media screen and (min-width: 991px) {
  #navigation {
    display: none !important;
  }

}

#nav-toggler-open {
  display: block;
}

#nav-toggler-close {
  display: none;
}

#navigation:target nav {
    right: 0 !important;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
  }

#navigation:target #nav-toggler-open {
  display: none !important;
}

#navigation:target #nav-toggler-close {
  display: block !important;
}
</style>