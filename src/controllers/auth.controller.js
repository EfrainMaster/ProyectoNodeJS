import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "changeme_supersecret";

export const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(422).json({ error: "Username and password are required" });
  }

  // Demo: simple hardcoded user. Replace with DB lookup in production.
  if (username === "admin" && password === "admin") {
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: "1h" });
    return res.json({ token: `Bearer ${token}` });
  }

  return res.status(401).json({ error: "Credenciales inválidas" });
};
