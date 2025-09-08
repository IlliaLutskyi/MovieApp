import express from "express";
import api from "../../lib/api.js";
import { options } from "../server.js";
import { isAxiosError } from "axios";
const router = express.Router();
router.get("/upcoming/:page", async (req, res) => {
  const page = req.params.page;
  try {
    if (!page) return res.json({ message: "Page is missing" });
    const movies = await api.get(`/movie/upcoming?page=${page}`, options);
    return res.json({
      movies: movies.data.results,
      total_pages: movies.data.total_pages,
    });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({ message: "Could not fetch movies", err: err.message });
  }
});
router.get("/now_playing/:page", async (req, res) => {
  const page = req.params.page;
  try {
    if (!page) return res.json({ message: "Page is missing" });
    const movies = await api.get(`/movie/now_playing?page=${page}`, options);
    return res.json({
      movies: movies.data.results,
      total_pages: movies.data.total_pages,
    });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({ message: "Could not fetch movies", err: err.message });
  }
});
router.get("/top_rated/:page", async (req, res) => {
  const page = req.params.page;
  try {
    if (!page) return res.json({ message: "Page is missing" });
    const movies = await api.get(`/movie/top_rated?page=${page}`, options);
    return res.json({
      movies: movies.data.results,
      total_pages: movies.data.total_pages,
    });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({ message: "Could not fetch movies", err: err.message });
  }
});
router.get("/popular/:page", async (req, res) => {
  const page = req.params.page;
  try {
    if (!page) return res.json({ message: "Page is missing" });
    const movies = await api.get(`/movie/popular?page=${page}`, options);
    return res.json({
      movies: movies.data.results,
      total_pages: movies.data.total_pages,
    });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({ message: "Could not fetch movies", err: err.message });
  }
});
router.get("/top10", async (req, res) => {
  try {
    const movies = await api.get("/trending/all/week", options);
    if (movies.data.results.length > 10)
      return res.json({ movies: movies.data.results.slice(0, 10) });
    else return res.json({ movies: movies.data.results });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({ message: "Could not fetch movies", err: err.message });
  }
});
router.get("/byId/:id", async (req, res) => {
  const id = req.params.id;
  try {
    if (!id) return res.json({ message: "Id is missing" });
    const movie = await api.get(`/movie/${id}`, options);
    if (!movie.data) return res.json({ message: "Could not find movie" });
    return res.json({ movie: movie.data });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({
        message: "Could not fetch movie",
        err: err.message,
      });
  }
});
router.get("/byKeyword/:keyword", async (req, res) => {
  const keyword = req.params.keyword;
  try {
    if (!keyword) return res.json({ message: "Keyword is missing" });
    const movies = await api.get(
      `/search/movie?query=${keyword}&page=1`,
      options
    );
    if (movies.data.results.length == 0)
      return res.json({ message: `No results for ${keyword}` });
    return res.json({ movies: movies.data.results });
  } catch (err) {
    if (isAxiosError(err))
      return res.json({ message: "Could not fetch movies", err: err.message });
  }
});

export default router;
