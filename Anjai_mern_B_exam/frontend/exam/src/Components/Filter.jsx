import React from "react";

const Filter = ({ setGenre }) => {
  return (
    <select onChange={(e) => setGenre(e.target.value)}>
      <option value="">All</option>
      <option value="Pop">Pop</option>
      <option value="Rock">Rock</option>
      <option value="HipHop">HipHop</option>
    </select>
  );
};

export default Filter;