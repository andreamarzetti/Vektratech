import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import chatRouter from "./chat";
import plansRouter from "./plans";
import checkoutRouter from "./checkout";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/products", productsRouter);
router.use("/chat", chatRouter);
router.use("/plans", plansRouter);
router.use("/checkout", checkoutRouter);
router.use("/stats", statsRouter);

export default router;
