import { IModel } from "./model";

export interface Review extends IModel {
  contents: string;
  userId: string;
  productId: string;
}