import dotenv from "dotenv";
dotenv.config({ quiet: true });

import express from "express";
import movieRouter from "./routes/movie.js";

export const options = {
  headers: {
    Authorization: `Bearer ${process.env.API_ACCESS_TOKEN}`,
  },
};
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/movies", movieRouter);

app.listen(port, () => console.log(`Server running on port ${port}`));
