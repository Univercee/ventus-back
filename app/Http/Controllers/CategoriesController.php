<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoriesController extends Controller
{
    //
    function getAll(Request $request) {
        $categories = Category::get('*')->all();
        return response()->json($categories);
    }
}
