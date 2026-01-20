<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = auth()->user()->products()->orderBy('created_at', 'desc')->paginate(5);

        return ProductResource::collection($products);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request ->validate ([
            'product_name' => ['required', 'string', 'max:255'],
            'product_price' => ['required', 'integer'],
            'product_stock' => ['required', 'integer'],
            'product_description' => ['required', 'string'],
            'product_image' => ['required', 'string'],
        ]);
        $data['id_product'] = Str::slug($data['product_name']);
        Auth()->user()->products()->create($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Product created successfully',
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id_product): ProductResource
    {
        $product = Product::where('id_product', $id_product)->firstOrFail();
        return new ProductResource($product);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id_product)
    {
        $product = Product::where('id_product', $id_product)->firstOrFail();
        $data = $request->validate([
            'product_name' => ['required', 'string', 'max:255'],
            'product_price' => ['required', 'integer'],
            'product_stock' => ['required', 'integer'],
            'product_description' => ['required', 'string'],
            'product_image' => ['required', 'string'],
        ]);
        $data['id_product'] = Str::slug($data['product_name']);

        $product->update($data);
        return new ProductResource($product);

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id_product)
    {
        $product = Product::where('id_product', $id_product)->firstOrFail();
        $product->delete();
    }
}
