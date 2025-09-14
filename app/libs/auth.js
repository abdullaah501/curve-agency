import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET;

// Generate JWT Token
export function generateToken(user) {
  return jwt.sign({ username: user.username }, SECRET_KEY, { expiresIn: "1h" });
}

// Verify JWT Token
export function verifyToken(token) {
  const tokenStr = token.toString();

  console.log("sdasdasdasdasdasd", token);
  

  try {
    const res = jwt.verify(token.value, SECRET_KEY);

    return {
      success: true,
      user: res,
      message: "Token verified successfully",
    };
  } catch (error) {
    console.error("JWT Verification Failed:", error.message);
    return { success: false, message: error.message || "Invalid or expired token" };
  }
}