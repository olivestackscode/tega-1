
import Navbar from "../components/Navbar";

export default function Charity() {
  return (
    <div>
      <Navbar />
      <section className="section">
        <h1>Charity Works</h1>
        <div className="card">
          <h3>Food Outreach</h3>
          <p>Feeding underprivileged communities.</p>
        </div>
      </section>
    </div>
  );
}
