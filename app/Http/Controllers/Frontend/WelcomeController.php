<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Post;

class WelcomeController extends Controller
{
    public function __invoke()
    {
        return response()->json(Post::all());
    }
}

