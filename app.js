import express from "express";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { getPool } from "./database/db.js";
import { authRouter } from "./routes/auth.js";
import { postRouter } from "./routes/post.js";
import { commentRouter } from "./routes/comment.js";
import { likeRouter } from "./routes/likes.js";
import { savedPostRouter } from "./routes/savedpost.js";
import { profileRouter } from "./routes/profileroutes.js";

const PgSession = connectPgSimple(session);

export function createApiApp() {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    throw new Error(
      "SESSION_SECRET must be configured before starting the API.",
    );
  }
  if (process.env.NODE_ENV === "production" && sessionSecret.length < 32) {
    throw new Error(
      "SESSION_SECRET must be at least 32 characters in production.",
    );
  }

  const app = express();
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "1mb" }));
  app.use(
    session({
      store: new PgSession({
        pool: getPool(),
        tableName: "user_sessions",
        createTableIfMissing: true,
      }),
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      },
    }),
  );

  app.use("/api/auth", authRouter);
  app.use("/api/posts", postRouter);
  app.use("/api/comments", commentRouter);
  app.use("/api/likes", likeRouter);
  app.use("/api/saved-posts", savedPostRouter);
  app.use("/api/profile", profileRouter);

  return app;
}
