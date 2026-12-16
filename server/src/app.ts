import express from "express";
import cors from "cors";
import authRoutes from "./routes/authroutes";
import noteRoutes from "./routes/noteRoute";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

export default app;