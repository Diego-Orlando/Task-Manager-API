import jwt from "jsonwebtoken";

export function authVerification(req, res, next) {
  try {
    const token = req.cookies.authToken;

    const verification = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verification;

    next();
  } catch (error) {
    console.error(error);
    return res.status(401).send("you are unauthorized from entering this page");
  }
}
