<?php

namespace App\Http\Controllers\Api\Order\Services\OrderShowService;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderShowResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $orderedQty = (float) $this->items->sum('quantity');
        $deliveredQty = (float) $this->deliveryChallans->sum('delivery_qty');
        $invoiceTotal = (float) ($this->invoice?->total_amount ?? 0);
        $paidTotal = (float) ($this->invoice?->payments->sum('paid_amount') ?? 0);

        return [
            'order' => $this->resource,
            'sections' => [
                'order_details' => $this->resource,
                'order_items' => $this->items,
                'proforma_invoice' => $this->proformaInvoice,
                'delivery_challans' => $this->deliveryChallans,
                'invoice' => $this->invoice,
                'payments' => $this->invoice?->payments ?? [],
            ],
            'delivery_progress' => [
                'ordered_qty' => $orderedQty,
                'delivered_qty' => $deliveredQty,
                'remaining_qty' => max($orderedQty - $deliveredQty, 0),
            ],
            'payment_summary' => [
                'invoice_total' => $invoiceTotal,
                'paid_total' => $paidTotal,
                'due_total' => max($invoiceTotal - $paidTotal, 0),
            ],
        ];
    }
}
