import { IModel } from "./model";

export enum OrderStatus {
  Pending = "Pending",
  Paid = "Paid",
  Cancelled = "Cancelled"
}

export interface Order extends IModel {
  status: OrderStatus;
  userId: string;
  addressId: string;
}