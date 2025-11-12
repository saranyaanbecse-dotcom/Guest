import React from "react";
import GuestItem from "./GuestItem";

function GuestList({ guests }) {
  return (
    <ul>
      {guests.map((guest) => (
        <GuestItem key={guest.id} guest={guest} />
      ))}
    </ul>
  );
}

export default GuestList;
