const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

// Status route
app.get("/", (req, res) => {
  res.json({ message: "Music Search API is running" });
});

// Search songs by keyword
app.get("/search", async (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).json({ error: "Query parameter 'q' is required" });

  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=20`;
  const response = await fetch(url);
  const data = await response.json();

  const results = data.results.map(song => ({
    id: song.trackId,
    title: song.trackName,
    artist: song.artistName,
    album: song.collectionName,
    artwork: song.artworkUrl100,
    preview: song.previewUrl
  }));

  res.json(results);
});

app.listen(3000, () => console.log("Music Search API running on port 3000"));
