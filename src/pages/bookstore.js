
import Navbar from "../components/Navbar";

export default function Bookstore() {
  return (
    <div>
      <Navbar />
      <section className="section">
        <h1>Book Store</h1>
        <div className="card">
          <h3>Power & Dominion</h3>
          <p>Discover your authority in Christ.</p>
          <button className="button">Buy Now</button>
        </div>
      </section>
    </div>
  );
}
