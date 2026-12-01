import "./ImportantInfo.css";
import { CalendarX, CreditCard, CalendarCheck } from "lucide-react";

const data = [
  {
    icon: <CalendarX size={40} />,
    title: "CANCELLATION",
    text: "Due to the demand for our services and the critical loss of income to our stylists, appointments must be cancelled at least 24 hours in advance. Otherwise, the service's base price will be charged.",
  },
  {
    icon: <CreditCard size={40} />,
    title: "REFUNDS",
    text: "While we don't refund services, we strive to address any concerns within two weeks of your original appointment to ensure your satisfaction.",
  },
  {
    icon: <CalendarCheck size={40} />,
    title: "PUNCTUALITY",
    text: "A 15-minute grace period is granted to clients. Arriving later than 15 minutes may require rescheduling to ensure punctuality for other appointments.",
  },
];

export default function ImportantInfo() {
  return (
    <section className="important">
      <p className="sub-heading">IMPORTANT TO KNOW</p>

      <div className="important-grid">
        {data.map((item, index) => (
          <div className="important-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}