<?php

namespace App\Http\Controllers\Api\Order\Services\OrderShowService;

use App\Http\Controllers\Api\Concerns\ApiResponse;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class OrderShowService
{
    use ApiResponse;

    public function handle(Order $order): JsonResponse
    {
        $this->validateOrderId($order);

        $order->load([
            'customer',
            'creator:id,name,email',
            'items',
            'proformaInvoice',
            'deliveryChallans',
            'invoice.orders:id,invoice_id,order_number,status,delivery_status',
            'invoice.payments.creator:id,name',
            'invoice.creator:id,name',
        ]);

        return $this->successResponse(
            OrderShowResource::make($order)->resolve(),
            'Order fetched successfully.'
        );
    }

    private function validateOrderId(Order $order): void
    {
        Validator::make(
            [
                'id' => $order->id,
            ],
            [
                'id' => [
                    'required',
                    'integer',
                    'min:1',
                    'max:999999999',
                ],
            ]
        )->validate();
        // order/hackingstrin
    }
}
