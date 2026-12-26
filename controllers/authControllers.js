import bcrypt from "bcrypt";
import { getDBConnection } from "../database/db.js";
import validator from "validator";

// Regsitration controller to handle the user registration
export async function registerUser(req, res) {
  let { username, password, email } = req.body;

  if (!username || !password || !email) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  username = username.trim();
  email = email.trim().toLowerCase();
  password = password.trim();

  if (!/^[a-zA-Z0-9_-]{1,20}$/.test(username)) {
    return res
      .status(400)
      .json({
        success: false,
        message:
          "Username must be 1-20 characters long and can only contain letters, numbers, underscores, and hyphens",
      });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  try {
    const db = await getDBConnection();
    const existingUseremail = await db.get(
      `SELECT * FROM users WHERE email = ? `,
      [email],
    );
    if (existingUseremail) {
      return res
        .status(400)
        .json({
          success: false,
          message: "User with this email already exists",
        });
    }
    const existingUserName = await db.get(
      `SELECT * FROM users WHERE username = ? `,
      [username],
    );
    if (existingUserName) {
      return res
        .status(400)
        .json({ success: false, message: "Username already Taken" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.run(
      `INSERT INTO users (username, email, password) VALUES (?,?,?) RETURNING id`,
      [username, email, hashedPassword],
    );
    req.session.userId = result.lastID;
    res
      .status(201)
      .json({ success: true, message: "User registered suscessfully" });
  } catch (err) {
    console.error("Regsitration Error", err);
    return res
      .status(500)
      .json({
        success: false,
        message: "Registration failed due to server error",
      });
  }
}

// user login controller to handle user login

export async function authenticateUser(req, res) {
  let { email, password } = req.body;

  if (!email || !password) {
    res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  }
  email = email.trim().toLowerCase();

  if (!validator.isEmail(email)) {
    res.status(400).json({ success: false, message: "Invalid email format" });
  }

  try {
    const db = await getDBConnection();
    const user = await db.get(`SELECT * FROM users WHERE email = ?`, [email]);
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: " Invalid email or password" });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    req.session.user = {
      id: user.id,
      username: user.username,
      email: user.email,
    };
    // Keep a consistent session field for other controllers/middleware
    req.session.userId = user.id;
    // console.log('session created')
    // console.log(req.session)
    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Authentication Error", err);
    res
      .status(500)
      .json({ success: false, message: "Login failed please try again" });
  }
}
export function logoutUser(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Logout failed",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  });
}

export function checkAuth(req, res) {
  if (req.session.user) {
    return res.status(200).json({
      success: true,
      user: req.session.user,
    });
  }
  return res.status(401).json({
    success: false,
    message: "Not authenticated",
  });
}
