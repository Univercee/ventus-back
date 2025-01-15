<?php

use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\URL;

    $json = file_get_contents(resource_path('data')."/objects.json"); 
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
        $item["name"] = str_replace("\"", "'", $item["name"]);
    }

?>

<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title><?php echo $item['name']." | VENTUS OK 400"; ?></title>
        <meta name="description" content="<?php echo $item["name"]; ?> - компания Ventus Fresh установила в здании вентиляционные клапаны в <?php echo $item["year"]; ?> году">
        <meta name="keywords" content="оконный вентиляционный клапан, клапан в пластиковые окна, клапан в ПВХ окна, клапан в алюминиевые окна, вентиляционный клапан с решеткой, вентиляция помещений, вентиляционные системы, вентиляция, ventus fresh, вентус фреш, проветривание, оконный клапан с фильтром" />
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{env('APP_URL')}}/objects" />
        <meta property="og:title" content="<?php echo $item["name"]; ?> | VENTUS OK 400">
        <meta property="og:description" content="<?php echo $item["name"]; ?> - компания Ventus Fresh установила в здании вентиляционные клапаны в <?php echo $item["year"]; ?> году">
        <meta property="og:image" content="{{env('APP_URL')}}/<?php echo $item["image"]; ?>">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/objects/<?php echo $id; ?>" />
        <link rel="stylesheet" href="{{ mix('/build/js/object/index.css') }}">
        @include('shared.styles')
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="position: absolute; left: -9999px;">
            <h1 itemprop="name"><?php echo $item["name"]; ?> - VENTUS OK 400</h1>
            <img src="{{env('APP_URL')}}/<?php echo $item["image"]; ?>" itemprop="contentUrl" />
            <p itemprop="description"><?php echo $item["name"]; ?> - компания Ventus Fresh установила в здании вентиляционные клапаны в <?php echo $item["year"]; ?> году</p>
        </div>
        <div id="root">
            @include('ssr.object')
        </div>
        <script src="{{ mix('/build/js/object/index.js') }}"></script>
        <script src="{{ mix('/build/js/icons.chunk.js') }}"></script>
        @include('shared.scripts')
    </body>
</html>
