<?php

use Illuminate\Support\Facades\Redirect;

    $json = file_get_contents(resource_path('data')."/distributors.json"); 
    if ($json === false) {
        die('Error reading the JSON file');
    }

    $data = json_decode($json, true); 
    if ($data === null) {
        die('Error decoding the JSON file');
    }

    $found_key = array_search($id, array_column($data, 'id'));
    if($found_key === false) {
        Redirect::to('/not-found');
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
        <title><?php echo $item["name"]; ?> - дистрибьютор Ventus Fresh</title>
        <meta name="description" content="<?php echo $item["name"]; ?> - дистрибьютор Ventus Fresh по региону <?php echo $item["area"]; ?>. Контактный номер <?php echo $item["phone"]; ?>">
        <meta property="og:type" content="website">
        <meta property="og:title" content="<?php echo $item["name"]; ?> - дистрибьютор Ventus Fresh">
        <meta property="og:description" content="<?php echo $item["name"]; ?> - дистрибьютор Ventus Fresh по региону <?php echo $item["area"]; ?>. Контактный номер <?php echo $item["phone"]; ?>">
        <meta rel="canonical" content="{{env('APP_URL')}}/items">
        <meta property="og:image" content="{{env('APP_URL')}}<?php echo $item["image"]; ?>">
        <meta property="og:image:type" content="image/webp" /> 
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        @include('shared.scripts')
    </head>
    <body>
        @include('shared.body')
    </body>
</html>
