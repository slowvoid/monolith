import express from "express";
import { APP_SERVER_PORT } from "./config";
import { httpLogger, logger } from "./lib/logger";
import cors from "cors";
import { categoryController } from "./controllers/category.controller";
import { orderController } from "./controllers/order.controller";
import { productController } from "./controllers/product.controller";
import { reviewController } from "./controllers/review.controller";
import { shoppingCartController } from "./controllers/shoppingcart.controller";
import { userController } from "./controllers/user.controller";

const app = express();

app.use(express.json());
app.use(cors())
app.use(httpLogger);

// Controllers
app.use(categoryController.getPrefix(), categoryController.getRouter());
app.use(orderController.getPrefix(), orderController.getRouter());
app.use(productController.getPrefix(), productController.getRouter());
app.use(reviewController.getPrefix(), reviewController.getRouter());
app.use(shoppingCartController.getPrefix(), shoppingCartController.getRouter());
app.use(userController.getPrefix(), userController.getRouter());

app.listen(APP_SERVER_PORT, () => {
  logger.info(`Starting app on port ${APP_SERVER_PORT}`);
});