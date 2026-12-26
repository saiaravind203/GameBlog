import "dotenv/config";
import serverless from "serverless-http";
import { createApiApp } from "../../app.js";

export const handler = serverless(createApiApp());
