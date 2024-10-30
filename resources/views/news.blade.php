<?php
use App\Models\News;
use Illuminate\Support\Facades\URL;

    $item = News::with('categories')->where('id', $id)->first();
    if(!$item){
        header("Location: " . URL::to('/not-found'), true);
        exit();
    }
?>

<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title><?php echo $item["title"]; ?></title>
        <meta name="description" content="Новость Ventus Fresh от <?php echo date("d/m/Y", strtotime($item["created_at"])); ?> - <?php echo str_replace("\"", "'", $item["title"]); ?>">
        <meta name="keywords" content="ventus fresh, вентус фреш, ventus ok 400, новость" />
        <meta property="og:type" content="article">
        <meta property="og:url" content="{{env('APP_URL')}}/blog/<?php echo $id; ?>" />
        <meta property="og:title" content="<?php echo str_replace("\"", "'", $item["title"]); ?>">
        <meta property="og:description" content="Новость Ventus Fresh от <?php echo date("d/m/Y", strtotime($item["created_at"])); ?> - <?php echo str_replace("\"", "'", $item["title"]); ?>">
        <meta property="og:image" content="{{env('APP_URL')}}/storage/<?php echo $item["images"][0]; ?>">
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <link rel="canonical" href="{{env('APP_URL')}}/blog/<?php echo $id; ?>" />
        @include('shared.scripts')
        <link rel="stylesheet" href="{{ mix('/build/js/news/index.css') }}">
    </head>
    <body>
        <div itemscope itemtype="http://schema.org/ImageObject" style="width: 0; height: 0; visibility: hidden; position: absolute; display: inline-flex;">
            <h2 itemprop="name"><?php echo $item["title"]; ?></h2>
            <img src="{{env('APP_URL')}}/storage/<?php echo $item["images"][0]; ?>" itemprop="contentUrl" />
            <span itemprop="description">Новость Ventus Fresh от <?php echo date("d/m/Y", strtotime($item["created_at"])); ?> - <?php echo str_replace("\"", "'", $item["title"]); ?></span>
        </div>
        @include('shared.body')
        <script src="{{ mix('/build/js/news/index.js') }}"></script>
    </body>
</html>
