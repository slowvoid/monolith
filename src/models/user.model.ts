import { IModel } from "./model";

export interface User extends IModel {
  name: string;
  email: string;
}