
import Navbar from "../components/Navbar";

export default function Sermons() {
  return (
    <div>
      <Navbar />
      <section className="section">
        <h1>Sermons / Media</h1>
        <iframe
          width="100%"
          height="500"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          allowFullScreen>
        </iframe>
      </section>
    </div>
  );
}
