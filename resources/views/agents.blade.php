<?php

use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\URL;

    $json = file_get_contents(resource_path('data')."/agents.json"); 
    if ($json === false) {
        die('Error reading the JSON file');
    }

    $data = json_decode($json, true); 
    if ($data === null) {
        die('Error decoding the JSON file');
    }

    $found_key = array_search($id, array_column($data, 'id'));
    if($found_key === false) {
        header("Location: " . URL::to('/not-found'), true);
        exit();
    }
    else {
        $item = $data[$found_key];
    }

?>

<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title><?php echo $item["name"]; ?></title>
        <meta name="description" content="<?php echo $item["name"]; ?> - торговый агент Ventus Fresh. Контактный номер <?php echo $item["phone"]; ?>">
        <meta name="keywords" content="ventus fresh, вентус фреш, торговый агент, <?php echo $item["name"]; ?>" />
        <meta property="og:type" content="article">
        <meta property="og:url" content="{{env('APP_URL')}}/agents/<?php echo $id; ?>" />
        <meta property="og:title" content="<?php echo $item["name"]; ?>">
        <meta property="og:description" content="<?php echo $item["name"]; ?> - торговый агент Ventus Fresh">
        <meta property="og:image" content="{{env('APP_URL')}}<?php echo $item["image"]; ?>">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/agents/<?php echo $id; ?>" />
        @include('shared.scripts')
        <link rel="stylesheet" href="{{ mix('/build/js/agents/index.css') }}">
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="width: 0; height: 0; visibility: hidden; position: absolute; display: inline-flex;">
            <h2 itemprop="name"><?php echo $item["name"]; ?></h2>
            <img src="{{env('APP_URL')}}<?php echo $item["image"]; ?>" itemprop="contentUrl" />
            <span itemprop="description"><?php echo $item["name"]; ?> - торговый агент Ventus Fresh. Контактный номер <?php echo $item["phone"]; ?></span>
        </div>
        @include('shared.body')
        <script src="{{ mix('/build/js/agents/index.js') }}"></script>
    </body>
</html>
