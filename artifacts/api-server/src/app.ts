import express, { type Express } from "express";
import cors from "cors";
import path from "node:path";
import pinoHttp from "pino-http";
import apiRouter from "./routes";
import pagesRouter from "./routes/pages";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const artifactRoot = path.resolve(__dirname, "..");
app.set("view engine", "ejs");
app.set("views", path.join(artifactRoot, "views"));
app.use(express.static(path.join(artifactRoot, "public")));

app.use("/api", apiRouter);
app.use("/", pagesRouter);

export default app;
