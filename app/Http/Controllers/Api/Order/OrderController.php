<?php

namespace App\Http\Controllers\Api\Order;

use App\Http\Controllers\Api\Order\Services\OrderIndexService\OrderIndexService;
use App\Http\Controllers\Api\Order\Services\OrderShowService\OrderShowService;
use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth:api', 'active_account']);
        $this->middleware('throttle:60,1');
    }

    public function index(Request $request, OrderIndexService $service): JsonResponse
    {
        return $service->handle($request);
    }

    public function show(Order $order, OrderShowService $service): JsonResponse
    {
        return $service->handle($order);
    }
}
