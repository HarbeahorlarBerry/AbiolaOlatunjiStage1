import express from "express";
import cors from "cors";
import profileRoutes from "./routes/profileRoutes.js";

const app = express();

app.use(cors({ origin: "*" })); // REQUIRED
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "success", message: "API is running" });
});

app.use("/api/profiles", profileRoutes);

export default app;