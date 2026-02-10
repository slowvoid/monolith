import { IModel } from "./model";

export interface Product extends IModel {
  name: string;
  price: number;
  description?: string;
  tags?: string;
}