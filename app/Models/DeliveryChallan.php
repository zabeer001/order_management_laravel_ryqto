<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DeliveryChallan extends Model
{
    protected $fillable = [
        'customer_id',
        'order_id',
        'challan_number',
        'challan_date',
        'delivery_qty',
        'delivery_person_name',
        'package_info',
        'gross_weight',
        'net_weight',
        'remarks',
        'status',
        'created_by',
    ];

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

}
