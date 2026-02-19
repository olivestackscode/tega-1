
import Navbar from "../components/Navbar";
import dynamic from "next/dynamic";

const PaystackButton = dynamic(
  () => import("react-paystack").then((mod) => mod.PaystackButton),
  { ssr: false }
);

export default function Donate() {
  const config = {
    reference: new Date().getTime().toString(),
    email: "donor@email.com",
    amount: 10000 * 100,
    publicKey: "YOUR_PAYSTACK_PUBLIC_KEY"
  };

  return (
    <div>
      <Navbar />
      <section className="section">
        <h1>Offering / Tithes / Donations</h1>
        <PaystackButton {...config} text="Give Now" />
      </section>
    </div>
  );
}
