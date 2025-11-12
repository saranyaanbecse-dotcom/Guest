import React from "react";
import GuestList from "./components/GuestList";

function App() {
  const guests = [
    { id: 1, name: "Alice", isAttending: true, hasResponded: true },
    { id: 2, name: "Bob", isAttending: false, hasResponded: true },
    { id: 3, name: "Charlie", isAttending: true, hasResponded: false },
    { id: 4, name: "Diana", isAttending: false, hasResponded: false },
    { id: 5, name: "Ethan", isAttending: true, hasResponded: true },
    { id: 6, name: "Fiona", isAttending: false, hasResponded: false },
    { id: 7, name: "George", isAttending: false, hasResponded: false },
  ];

  const attendingGuests = guests.filter(
    (guest) => guest.isAttending && guest.hasResponded
  );

  const notAttendingGuests = guests.filter(
    (guest) => !guest.isAttending && guest.hasResponded
  );

  const nonResponders = guests.filter((guest) => !guest.hasResponded);

  return (
    <div className="app">
      <h1>🎉 Event RSVP Tracker</h1>

      {/* Summary (Rendered only if > 0 attending) */}
      {attendingGuests.length > 0 && (
        <h2>{attendingGuests.length} guests are coming!</h2>
      )}

      {/* Attending Guests List */}
      <section>
        <h3>Attending Guests</h3>
        {attendingGuests.length > 0 ? (
          <GuestList guests={attendingGuests} />
        ) : (
          <p>No RSVPs yet!</p>
        )}
      </section>

      {/* Not Attending Guests */}
      <section>
        <h3>Not Attending</h3>
        <GuestList guests={notAttendingGuests} />
      </section>

      {/* Non-Responders (Conditional Display if threshold > 5) */}
      {nonResponders.length > 5 && (
        <section>
          <h3>Non-Responders (Awaiting Reply)</h3>
          <GuestList guests={nonResponders} />
        </section>
      )}
    </div>
  );
}

export default App;
