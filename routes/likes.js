import express from "express";

import { requireAuth } from "../middleware/requireAuth.js";
import {
  toggleLike,
  getPostLikes,
  getPostInteractionState,
} from "../controllers/likeControllers.js";

export const likeRouter = express.Router();

likeRouter.post("/toggle", requireAuth, toggleLike);
likeRouter.get("/state/:postId", requireAuth, getPostInteractionState);
likeRouter.get("/:postId", getPostLikes);
