<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class GameController extends Controller
{
     public function index()
    {
        return view('game');
    }
    public function getGames()
    {
        $response = Http::get('https://steamspy.com/api.php?request=all');
        $games = collect($response->json())->values();


        $filtered = $games->filter(function ($game) {
            return isset($game['owners']) && str_contains($game['owners'], '..');
        })->values();

        $selected = $filtered->random(2)->values();


        return response()->json([
            'games' => $selected
        ]);
    }
}
