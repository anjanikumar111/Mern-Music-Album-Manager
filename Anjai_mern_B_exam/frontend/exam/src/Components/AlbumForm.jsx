import React, { useState, useEffect } from "react";
import axios from "axios";

const AlbumForm = ({ fetchAlbums, editAlbum, setEditAlbum }) => {
  const [formData, setFormData] = useState({
    albumName: "",
    artist: "",
    releaseYear: "",
    genre: "",
    coverImage: null
  });

  useEffect(() => {
    if (editAlbum) {
      setFormData(editAlbum);
    }
  }, [editAlbum]);

  const handleChange = (e) => {
    if (e.target.name === "coverImage") {
      setFormData({ ...formData, coverImage: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    for (let key in formData) {
      data.append(key, formData[key]);
    }

    if (editAlbum) {
      await axios.put(`http://localhost:5000/api/albums/${editAlbum._id}`, data);
      setEditAlbum(null);
    } else {
      await axios.post("http://localhost:5000/api/albums", data);
    }

    fetchAlbums();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="albumName" placeholder="Album Name" onChange={handleChange} value={formData.albumName || ""} />
      <input name="artist" placeholder="Artist" onChange={handleChange} value={formData.artist || ""} />
      <input name="releaseYear" placeholder="Year" onChange={handleChange} value={formData.releaseYear || ""} />
      <input name="genre" placeholder="Genre" onChange={handleChange} value={formData.genre || ""} />
      <input type="file" name="coverImage" onChange={handleChange} />
      <button type="submit">{editAlbum ? "Update" : "Add"} Album</button>
    </form>
  );
};

export default AlbumForm;