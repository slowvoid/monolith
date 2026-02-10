import express, { type Router } from "express";


export interface IController {
  getPrefix(): string;
  getRouter(): Router; 
}

export class BaseController implements IController {
  protected prefix: string;
  protected router: Router;

  constructor(inPrefix: string) {
    this.prefix = inPrefix;
    this.router = express.Router();
  }

  getPrefix(): string {
    return this.prefix;
  }

  getRouter(): Router {
    return this.router;
  }
}