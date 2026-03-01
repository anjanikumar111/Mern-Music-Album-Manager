import React from "react";
import axios from "axios";

const AlbumCard = ({ album, fetchAlbums, setEditAlbum }) => {

  const deleteAlbum = async () => {
    await axios.delete(`http://localhost:5000/api/albums/${album._id}`);
    fetchAlbums();
  };

  return (
    <div style={{ border: "1px solid black", margin: 10, padding: 10 }}>
      <img src={`http://localhost:5000/uploads/${album.coverImage}`} width="100" />
      <h3>{album.albumName}</h3>
      <p>Artist: {album.artist}</p>
      <p>Genre: {album.genre}</p>
      <p>Year: {album.releaseYear}</p>
      <button onClick={() => setEditAlbum(album)}>Edit</button>
      <button onClick={deleteAlbum}>Delete</button>
    </div>
  );
};

export default AlbumCard;