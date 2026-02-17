import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page">
      <h2>Your Ride, Right on Time</h2>
      <p>
        Book_A_Taxi helps you book city rides, airport transfers, and outstation
        trips in minutes.
      </p>
      <p>
        Choose your service, set pickup details, and get confirmation with a
        clean and fast booking experience.
      </p>
      <Link to="/booking" className="button">
        Start Booking
      </Link>
    </section>
  );
}

export default Home;
