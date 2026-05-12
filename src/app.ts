import express from "express";

export const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Desafio 2 - API de Vagas com SQLite" });
});
