import { Component } from '@angular/core';
import { orderStatus } from './order-status.type';

@Component({
  selector: 'app-order-tracking',
  imports: [],
  templateUrl: './order-tracking.html',
  styleUrl: './order-tracking.css',
})
export class OrderTracking {
  orderStatus: orderStatus = 'pending';

  changeOrderStatus(newStatus: orderStatus) {
    this.orderStatus = newStatus;
  }
}
