import React, { useState } from "react";
import "./FAQ.css";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "HOW TO MAKE A BOOKING?",
    answer:
      "Please use our book links or relevant pages to get to the booking system or give us a call."
  },
  {
    question: "DO YOU OFFER GIFT CERTIFICATES?",
    answer:
      "We are planning to launch VIP programs and memberships soon."
  },
  {
    question: "IS IT ALLOWED TO BRING CHILDREN?",
    answer:
      "We have limited space but we welcome you coming with your children, so please give us a call beforehand so we can find a solution."
  },
  {
    question: "HOW EARLY TO COME FOR AN APPOINTMENT?",
    answer:
      "We suggest to come 5-10 minutes before your appointment time."
  }
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">

      <h1 className="faq-title">
        FREQUENTLY ASKED QUESTIONS
      </h1>

      <div className="faq-container">

        {faqs.map((item, index) => (

          <div className="faq-item" key={index}>

            <button
              className="faq-question"
              onClick={() => toggle(index)}
            >
              {item.question}

              {active === index ? (
                <Minus size={28} />
              ) : (
                <Plus size={28} />
              )}

            </button>

            {active === index && (
              <div className="faq-answer">
                {item.answer}
              </div>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}