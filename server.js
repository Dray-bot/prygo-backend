import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import orderRoutes from "./routes/orders.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/orders", orderRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
