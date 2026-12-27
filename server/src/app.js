import express from "express";
import { logger } from "./middleware/logger.js";

const app = express();

app.use(express.json());
app.use(logger);

export default app;
