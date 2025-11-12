import React from "react";

function GuestItem({ guest }) {
  return (
    <li className="guest-item">
      <span className="guest-name">{guest.name}</span>{" "}
      <span className="guest-status">
        {guest.hasResponded ? (
          <span className="confirmed">✅ RSVP Confirmed</span>
        ) : (
          <span className="pending">⌛ Awaiting Response</span>
        )}
      </span>
    </li>
  );
}

export default GuestItem;
