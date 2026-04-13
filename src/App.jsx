import React from "react";
import "./App.css";

const houses = [
  {
    id: 1,
    name: "Modern Villa",
    price: "$120,000",
    rooms: 5,
  },
  {
    id: 2,
    name: "Luxury Apartment",
    price: "$85,000",
    rooms: 3,
  },
  {
    id: 3,
    name: "Family House",
    price: "$60,000",
    rooms: 4,
  },
];

export default function App() {
  return (
    <div className="container">
      <h1 className="title">🏡 Dream Houses</h1>

      <div className="grid">
        {houses.map((house) => (
          <div className="card" key={house.id}>
            <div className="card-content">
              <h2>{house.name}</h2>
              <p>Rooms: {house.rooms}</p>
              <h3>{house.price}</h3>
              <button>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}