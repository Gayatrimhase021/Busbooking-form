import React, { useState, useEffect } from "react";

function App() {
  const [booking, setBooking] = useState({
    name: "",
    source: "",
    destination: "",
    date: "",
    seats: "",
  });

 
  useEffect(() => {
    const savedData = localStorage.getItem("busData");

    if (savedData) {
      setBooking(JSON.parse(savedData));
    }
  }, []);

 
  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "busData",
      JSON.stringify(booking)
    );

    alert("Booking saved successfully!");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Bus Booking Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={booking.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="source"
          placeholder="Source"
          value={booking.source}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={booking.destination}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="date"
          name="date"
          value={booking.date}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="seats"
          placeholder="Seats"
          value={booking.seats}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Book Now
        </button>
      </form>
    </div>
  );
}

export default App;
