<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\File;

class NewsController extends Controller
{
    //
    function getAll(Request $request){
        $news = News::with('categories')->get('*')->all();
        return response()->json($news);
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
