<?php

namespace App\Http\Controllers\Ui;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class DashBoardController extends Controller
{


 

    public function index(): Response
    {
        return Inertia::render('backend/pages/dashboard/DashBoardPage');
    }

    public function users(): Response
    {
        return Inertia::render('backend/pages/users/UsersPage');
    }

    public function userCreate(): Response
    {
        return Inertia::render('backend/pages/users/CreateUserPage');
    }

    public function userShow(int $user): Response
    {
        return Inertia::render('backend/pages/users/ShowUserPage', [
            'userId' => $user,
        ]);
    }

    public function userEdit(int $user): Response
    {
        return Inertia::render('backend/pages/users/EditUserPage', [
            'userId' => $user,
        ]);
    }

    public function dashboard(): Response
    {
        return Inertia::render('backend/pages/dashboard/DashBoardPage');
    }

    public function order(): Response
    {
        return Inertia::render('backend/pages/order/orderIndex/OrderIndexPage');
    }

    public function orderShow(int $order): Response
    {
        return Inertia::render('backend/pages/order/orderShow/OrderShowPage', [
            'orderId' => $order,
        ]);
    }

    public function productionOrder(): Response
    {
        return Inertia::render('backend/pages/productionOrder/ProductionOrderPage');
    }

    public function deliveryChallan(): Response
    {
        return Inertia::render('backend/pages/deliveryChallan/DeliveryChallanPage');
    }

    public function invoice(): Response
    {
        return Inertia::render('backend/pages/invoice/InvoicePage');
    }

    public function settings(): Response
    {
        return Inertia::render('backend/pages/settings/SettingsPage');
    }

    public function unauthorized(): Response
    {
        return Inertia::render('backend/pages/unauthorized/UnauthorizedPage');
    }
}
