<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\File;

const ITEMS_ON_PAGE = 5;

class NewsController extends Controller
{
    //
    function getFiltered(Request $request){
        $page = $request->query('page', 1);
        $category = $request->query('category', '');
        $search = $request->query('search', '');
        
        $news = News::whereRelation('categories', 'name', 'like', "%$category%")
            ->where('title', 'like', "%$search%")
            ->with('categories')
            ->orderBy('created_at', 'desc');
        $news_count = $news->get('id')->count();
        $paginated_news = $news->paginate(ITEMS_ON_PAGE, '*', 'page', $page)->items();
        return response()->json([
            "pagination" => [
                "pages_count" => ceil($news_count/ITEMS_ON_PAGE),
                "items_on_page" => ITEMS_ON_PAGE,
            ],
            "data" => $paginated_news
        ]);
    }

    //
    function get(Request $request, int $id){
        $news = News::with('categories')->where('id', $id)->first();
        return response()->json($news);
    }

    //
    function create(Request $request){
        $validator = Validator::make($request->all(), [
            'title' => 'required|max:255',
            'text' => 'required',
            'images' => ['required', File::types(['png', 'jpg', 'webp'])->max(12 * 1024)],
        ]);
        if($validator->fails()) return response()->json($validator->messages(), 400);
        $news = new News($validator->validated());
        $news->save();
        return response()->json($news->id);
    }

    //
    function delete(Request $request){
        $validator = Validator::make($request->all(), [
            // 'id' => 'required'
        ]);
        if($validator->fails()) return response()->json($validator->messages(), 400);

        $data = $validator->validated();

        $news = News::find(1);
        return response()->json($news);
    }
}
