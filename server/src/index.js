import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "https://my-sneaker-themed-project.vercel.app"
].filter(Boolean);

app.use(express.json());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);

app.get("", (req , res) => {
  res.json({
    greeting: "Your using the sneaker api 👟"
  })
})

app.use("/", authRoutes);
app.use("/", productRoutes);
app.use("/", categoryRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});