import React from "react";
import AlbumCard from "./AlbumCard";

const AlbumList = ({ albums, fetchAlbums, setEditAlbum }) => {
  return (
    <div>
      {albums.map(album => (
        <AlbumCard key={album._id} album={album} fetchAlbums={fetchAlbums} setEditAlbum={setEditAlbum} />
      ))}
    </div>
  );
};

export default AlbumList;