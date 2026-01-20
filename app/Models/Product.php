<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Product extends Model
{
    protected $fillable = [ 'product_name', 'product_price', 'product_stock', 'product_description', 'product_image'];
    protected $table = 'products';
    protected $primaryKey = 'id_product';
    protected $keyType = 'string';
    public $incrementing = false;
}
