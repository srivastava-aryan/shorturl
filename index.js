import dotenv from "dotenv";
dotenv.config();
import express from "express";
import urlRoutes from "./routes/url.routes.js";
import URL from "./models/url.models.js";
import connectDB from "./connect.js";

const app = express();
const PORT = 5000;
connectDB(process.env.MONGO_URI).then(() => console.log("MongoDB connected"));

app.use(express.json());

app.use("/url", urlRoutes);

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamps: Date.now(),
        },
      },
    },
  );
  res.redirect(entry.redirectUrl);
});
app.listen(PORT, () => console.log(`server running on PORT ${PORT}`));
