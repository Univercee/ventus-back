<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class News extends Model
{
    protected $fillable = ['title', 'text', 'preview_text', 'created_at', 'updated_at'];
    protected $appends = ['images'];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function categories()
    {
        return $this->belongsToMany(Category::class, 'news_categories');
    }

    public function getImagesAttribute(){
        return Storage::disk('public')->files('images/'.$this->id);
    }
}
