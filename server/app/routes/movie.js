import express from "express";
import api from "../../lib/api.js";
import { options } from "../server.js";
import axios, { isAxiosError } from "axios";

const router = express.Router();

router.get("/byCategory/:filter/:page", async (req, res) => {
  const filter = req.params.filter;
  const page = req.params.page;
  try {
    if (!filter || !page)
      return res.status(400).json({ message: "Filter or page is missing" });
    const movies = await api.get(`/movie/${filter}?page=${page}`, options);
    return res.json({
      movies: movies.data.results,
      total_pages: movies.data.total_pages,
    });
  } catch (err) {
    if (isAxiosError(err))
      return res.status(500).json({
        message: "Could not fetch movies",
        err: err.response.data.status_message,
      });
  }
});
router.get("/top10", async (_, res) => {
  try {
    const movies = await api.get("/trending/all/week", options);
    if (movies.data.results.length > 10)
      return res.json({ movies: movies.data.results.slice(0, 10) });
    else return res.json({ movies: movies.data.results });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({
        message: "Could not fetch movies",
        err: err.response.data.status_message,
      });
  }
});
router.get("/byId/:type/:id", async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;
  let movie;
  try {
    if (!id || !type) return res.status(400).json({ message: "Id is missing" });
    if (type == "movie") {
      movie = await api.get(`/movie/${id}`, options);
    } else {
      movie = await api.get(`/tv/${id}`, options);
    }
    if (!movie.data)
      return res.status(404).json({ message: "Could not find movie" });

    return res.json({ movie: movie.data });
  } catch (err) {
    if (isAxiosError(err))
      return res.status(500).json({
        message: "Could not fetch movie",
        err: err.response.data.status_message,
      });
  }
});
router.get("/search/:keyword", async (req, res) => {
  const keyword = req.params.keyword;
  const limit = req.query.limit || 10;
  try {
    if (!keyword)
      return res.status(400).json({ message: "Keyword is missing" });
    const movies = await api.get(
      `/search/movie?query=${keyword}&page=1`,
      options
    );
    if (movies.data.results.length == 0)
      return res.status(404).json({ message: `No results for ${keyword}` });
    return res.json({ movies: movies.data.results.slice(0, limit) });
  } catch (err) {
    console.log(err);
    if (isAxiosError(err))
      return res.status(500).json({
        message: "Could not fetch movies",
        err: err.response.data.status_message,
      });
  }
});

router.get("/cast/:type/:id", async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;
  try {
    if (!id) return res.status(400).json({ message: "Id is missing" });
    const cast = await api.get(`/${type}/${id}/credits`, options);
    return res.json({ cast: cast.data.cast });
  } catch (err) {
    if (isAxiosError(err))
      return res.status(500).json({
        message: "Could not fetch cast",
        err: err.response.data.status_message,
      });
  }
});
router.get("/similar/:type/:id", async (req, res) => {
  const id = req.params.id;
  const type = req.params.type || "movie";
  try {
    if (!id) return res.status(400).json({ message: "Id is missing" });
    const similar = await api.get(`/${type}/${id}/similar`, options);
    return res.json({ movies: similar.data.results });
  } catch (err) {
    console.log(err);
    if (isAxiosError(err))
      return res.status(500).json({
        message: "Could not fetch similar",
        err: err.response.data.status_message,
      });
  }
});
router.post("/watchlist", async (req, res) => {
  const movies = req.body.movies;
  try {
    if (!movies) return res.status(400).json({ message: "Watchlist is empty" });
    const reqs = movies.map((movie) => {
      if (movie.type == "tv") return api.get(`/tv/${movie.id}`, options);
      return api.get(`/movie/${movie.id}`, options);
    });
    const watchlist = await axios.all(reqs);
    return res.json({ movies: watchlist.map((movie) => movie.data) });
  } catch (err) {
    if (isAxiosError(err))
      return res.status(500).json({
        message: "Could not fetch watchlist",
        err: err.response.data.status_message,
      });
  }
});
export default router;
