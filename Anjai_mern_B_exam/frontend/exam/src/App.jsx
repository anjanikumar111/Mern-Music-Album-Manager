import React, { useState, useEffect } from "react";
import axios from "axios";
import AlbumForm from "./components/AlbumForm";
import AlbumList from "./components/AlbumList";
import Filter from "./components/Filter";

function App() {
  const [albums, setAlbums] = useState([]);
  const [editAlbum, setEditAlbum] = useState(null);
  const [genre, setGenre] = useState("");

  const fetchAlbums = async () => {
    const res = await axios.get(`http://localhost:5000/api/albums?genre=${genre}`);
    setAlbums(res.data);
  };

  useEffect(() => {
    fetchAlbums();
  }, [genre]);

  return (
    <div>
      <h1>Music Album Manager</h1>
      <Filter setGenre={setGenre} />
      <AlbumForm fetchAlbums={fetchAlbums} editAlbum={editAlbum} setEditAlbum={setEditAlbum} />
      <AlbumList albums={albums} fetchAlbums={fetchAlbums} setEditAlbum={setEditAlbum} />
    </div>
  );
}

export default App;