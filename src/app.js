import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import leadRoutes from "./routes/lead.routes.js";
import authRoutes from "./routes/auth.routes.js";
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/leads", leadRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3005;

app.listen(PORT, () => console.log(`Backend - Running on port: ${PORT}\nURL: http://localhost:${PORT}`));
