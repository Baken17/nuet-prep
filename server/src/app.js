import express from "express";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();

app.use(express.json());
app.use(logger);

app.use(notFound);
app.use(errorHandler);

export default app;
