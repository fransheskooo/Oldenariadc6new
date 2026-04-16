<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inventory extends Model
{
    use HasFactory;

    protected $table = 'inventory';

    protected $fillable = [
        'product_id',
        'quantity',
        'low_stock_threshold',
        'last_updated',
    ];

    protected $casts = [
        'last_updated' => 'datetime',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function isLowStock()
    {
        return $this->quantity <= $this->low_stock_threshold;
    }

    public function updateQuantity($newQuantity)
    {
        $this->update([
            'quantity' => $newQuantity,
            'last_updated' => now(),
        ]);
    }

    public function addStock($amount)
    {
        $this->updateQuantity($this->quantity + $amount);
    }

    public function removeStock($amount)
    {
        $this->updateQuantity(max(0, $this->quantity - $amount));
    }
}
