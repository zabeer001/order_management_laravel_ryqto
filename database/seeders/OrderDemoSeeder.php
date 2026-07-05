<?php

namespace Database\Seeders;

use App\Models\Customer;
use App\Models\DeliveryChallan;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\ProformaInvoice;
use App\Models\User;
use Illuminate\Database\Seeder;

class OrderDemoSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->where('email', 'admin@gmail.com')->first();

        $customer = Customer::query()->updateOrCreate(
            ['email' => 'accounts@abc-garments.test'],
            [
                'name' => 'ABC Garments Ltd',
                'address' => 'House 12, Road 8, Dhaka',
                'delivery_address' => 'ABC Garments Factory, Gazipur',
                'mobile' => '+8801700000000',
                'bin_vat_number' => 'BIN-ABC-1001',
                'contact_person' => 'Mr. Rahman',
                'notes' => 'Demo customer for order history.',
            ]
        );

        $order101 = Order::query()->updateOrCreate(
            ['order_number' => 'ORD-101'],
            [
                'customer_id' => $customer->id,
                'production_order_number' => 'PO-101',
                'order_date' => '2026-07-05',
                'delivery_date' => '2026-07-25',
                'po_number' => 'BUYER-PO-101',
                'currency' => 'USD',
                'payment_type' => 'TT',
                'status' => 'processing',
                'delivery_status' => 'delivered',
                'remarks' => 'Demo order with full operational history.',
                'created_by' => $admin?->id,
            ]
        );

        $zipperItem = $this->seedOrderItem($order101, 'Nylon Zipper', 10000, 0.50, 'Nylon zipper', 'Standard');
        $sliderItem = $this->seedOrderItem($order101, 'Metal Slider', 5000, 0.20, 'Metal slider', 'Small');
        $locketItem = $this->seedOrderItem($order101, 'Locket', 2000, 0.10, 'Locket', 'Regular');

        $order102 = Order::query()->updateOrCreate(
            ['order_number' => 'ORD-102'],
            [
                'customer_id' => $customer->id,
                'production_order_number' => 'PO-102',
                'order_date' => '2026-07-08',
                'delivery_date' => '2026-07-28',
                'po_number' => 'BUYER-PO-102',
                'currency' => 'USD',
                'payment_type' => 'TT',
                'status' => 'processing',
                'delivery_status' => 'partial',
                'remarks' => 'Second demo order linked to the same invoice.',
                'created_by' => $admin?->id,
            ]
        );

        $order102Item = $this->seedOrderItem($order102, 'Locket', 8000, 0.10, 'Locket', 'Regular');

        ProformaInvoice::query()->updateOrCreate(
            ['order_id' => $order101->id],
            [
                'customer_id' => $customer->id,
                'pi_number' => 'PI-001',
                'pi_date' => '2026-07-06',
                'currency' => 'USD',
                'payment_type' => 'TT',
                'subtotal' => 6200,
                'grand_total' => 6200,
                'amount_in_words' => 'Six thousand two hundred dollars only',
                'status' => 'approved',
                'created_by' => $admin?->id,
            ]
        );

        ProformaInvoice::query()->updateOrCreate(
            ['order_id' => $order102->id],
            [
                'customer_id' => $customer->id,
                'pi_number' => 'PI-002',
                'pi_date' => '2026-07-09',
                'currency' => 'USD',
                'payment_type' => 'TT',
                'subtotal' => 800,
                'grand_total' => 800,
                'amount_in_words' => 'Eight hundred dollars only',
                'status' => 'approved',
                'created_by' => $admin?->id,
            ]
        );

        foreach ([
            ['number' => 'CH-001', 'date' => '2026-07-10', 'qty' => 3000],
            ['number' => 'CH-002', 'date' => '2026-07-15', 'qty' => 4000],
            ['number' => 'CH-003', 'date' => '2026-07-20', 'qty' => 3000],
        ] as $challanData) {
            DeliveryChallan::query()->updateOrCreate(
                ['challan_number' => $challanData['number']],
                [
                    'customer_id' => $customer->id,
                    'order_id' => $order101->id,
                    'challan_date' => $challanData['date'],
                    'delivery_qty' => $challanData['qty'],
                    'delivery_person_name' => 'Delivery Team',
                    'package_info' => $challanData['qty'].' pcs',
                    'status' => 'delivered',
                    'created_by' => $admin?->id,
                ]
            );
        }

        DeliveryChallan::query()->updateOrCreate(
            ['challan_number' => 'CH-004'],
            [
                'customer_id' => $customer->id,
                'order_id' => $order102->id,
                'challan_date' => '2026-07-22',
                'delivery_qty' => 5000,
                'delivery_person_name' => 'Delivery Team',
                'package_info' => '5000 pcs',
                'status' => 'delivered',
                'created_by' => $admin?->id,
            ]
        );

        $invoice = Invoice::query()->updateOrCreate(
            ['invoice_number' => 'INV-001'],
            [
                'customer_id' => $customer->id,
                'document_type' => 'invoice',
                'invoice_date' => '2026-07-21',
                'currency' => 'USD',
                'payment_type' => 'TT',
                'subtotal' => 7000,
                'total_amount' => 7000,
                'payable_amount' => 7000,
                'amount_in_words' => 'Seven thousand dollars only',
                'payment_status' => 'paid',
                'status' => 'issued',
                'created_by' => $admin?->id,
            ]
        );

        $order101->update(['invoice_id' => $invoice->id]);
        $order102->update(['invoice_id' => $invoice->id]);

        $this->seedInvoiceItem($invoice, $zipperItem);
        $this->seedInvoiceItem($invoice, $sliderItem);
        $this->seedInvoiceItem($invoice, $locketItem);
        $this->seedInvoiceItem($invoice, $order102Item);

        foreach ([
            ['reference' => 'PAY-001', 'date' => '2026-07-22', 'amount' => 3000, 'note' => 'First partial payment.'],
            ['reference' => 'PAY-002', 'date' => '2026-07-24', 'amount' => 2000, 'note' => 'Second partial payment.'],
            ['reference' => 'PAY-003', 'date' => '2026-07-26', 'amount' => 2000, 'note' => 'Final payment.'],
        ] as $paymentData) {
            Payment::query()->updateOrCreate(
                [
                    'invoice_id' => $invoice->id,
                    'reference_number' => $paymentData['reference'],
                ],
                [
                    'payment_date' => $paymentData['date'],
                    'paid_amount' => $paymentData['amount'],
                    'payment_method' => 'bank_transfer',
                    'payment_note' => $paymentData['note'],
                    'created_by' => $admin?->id,
                ]
            );
        }
    }

    private function seedOrderItem(
        Order $order,
        string $itemName,
        float $quantity,
        float $unitPrice,
        string $description,
        string $sizeType
    ): OrderItem {
        return OrderItem::query()->updateOrCreate(
            [
                'order_id' => $order->id,
                'item_name' => $itemName,
            ],
            [
                'description' => $description,
                'size_type' => $sizeType,
                'quantity' => $quantity,
                'unit_price' => $unitPrice,
                'line_total' => $quantity * $unitPrice,
            ]
        );
    }

    private function seedInvoiceItem(Invoice $invoice, OrderItem $orderItem): void
    {
        InvoiceItem::query()->updateOrCreate(
            [
                'invoice_id' => $invoice->id,
                'order_item_id' => $orderItem->id,
            ],
            [
                'description' => $orderItem->description,
                'size_type' => $orderItem->size_type,
                'quantity' => $orderItem->quantity,
                'unit_price' => $orderItem->unit_price,
                'line_total' => $orderItem->line_total,
            ]
        );
    }
}
