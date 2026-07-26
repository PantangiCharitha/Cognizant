import "./App.css";

function App() {
  const heading = "Office Space";

  const image =
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800";

  const offices = [
    {
      Name: "DBS",
      Rent: 50000,
      Address: "Chennai",
    },
    {
      Name: "Regus",
      Rent: 65000,
      Address: "Hyderabad",
    },
    {
      Name: "WeWork",
      Rent: 75000,
      Address: "Bangalore",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>{heading}</h1>

      <img
        src={image}
        alt="Office Space"
        width="500"
      />

      <hr />

      {offices.map((office, index) => (
        <div key={index}>
          <h2>Name : {office.Name}</h2>

          <h3
            style={{
              color: office.Rent < 60000 ? "red" : "green",
            }}
          >
            Rent : {office.Rent}
          </h3>

          <h3>Address : {office.Address}</h3>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;