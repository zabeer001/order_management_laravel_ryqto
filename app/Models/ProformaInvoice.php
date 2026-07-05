<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ProformaInvoice extends Model
{
    protected $fillable = [
        'order_id',
        'customer_id',
        'pi_number',
        'pi_date',
        'currency',
        'payment_type',
        'conversion_rate',
        'subtotal',
        'bank_document_charge',
        'freight_courier_charge',
        'grand_total',
        'amount_in_words',
        'remarks',
        'terms_text',
        'status',
        'created_by',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function items(): HasMany
    {
        return $this->hasMany(ProformaInvoiceItem::class);
    }
}
