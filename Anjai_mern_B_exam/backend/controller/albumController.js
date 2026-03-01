const Album = require("../models/Album");

exports.getAlbums = async (req, res) => {
  const genre = req.query.genre;
  const filter = genre ? { genre } : {};
  const albums = await Album.find(filter);
  res.json(albums);
};

exports.addAlbum = async (req, res) => {
  const { albumName, artist, releaseYear, genre } = req.body;

  const coverImage = req.file ? req.file.filename : "";

  const album = new Album({
    albumName,
    artist,
    releaseYear,
    genre,
    coverImage
  });

  await album.save();
  res.json({ message: "Album Added" });
};

exports.updateAlbum = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  if (req.file) {
    data.coverImage = req.file.filename;
  }

  await Album.findByIdAndUpdate(id, data);
  res.json({ message: "Album Updated" });
};

exports.deleteAlbum = async (req, res) => {
  await Album.findByIdAndDelete(req.params.id);
  res.json({ message: "Album Deleted" });
};