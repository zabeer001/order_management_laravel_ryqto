<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OrderItem extends Model
{
    protected $fillable = [
        'order_id',
        'item_name',
        'description',
        'size_type',
        'quantity',
        'unit_price',
        'line_total',
        'pp_qty',
        'yarn_qty',
        'material_amount',
        'remarks',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function proformaInvoiceItems(): HasMany
    {
        return $this->hasMany(ProformaInvoiceItem::class);
    }

    public function invoiceItems(): HasMany
    {
        return $this->hasMany(InvoiceItem::class);
    }

}
