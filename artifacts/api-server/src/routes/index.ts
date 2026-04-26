import { Router, type IRouter } from "express";
import healthRouter from "./health";
import pagesRouter from "./pages";

const router: IRouter = Router();

router.use(healthRouter);
router.use(pagesRouter);

export default router;
