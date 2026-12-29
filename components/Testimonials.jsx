"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";

const ITEMS = [
  {
    quote: "We bring smiles to your lips and beautiful memories to your heart — every wedding and celebration, planned with love and attention to detail.",
    name: "The Crown Events promise",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const go = (d) => setI((v) => (v + d + ITEMS.length) % ITEMS.length);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % ITEMS.length), 7000);
    return () => clearInterval(t);
  }, []);
  return (
    <div>
      <div className="testi__stage" aria-live="polite">
        {ITEMS.map((it, idx) => (
          <blockquote className={`tcard ${idx === i ? "is-active" : ""}`} key={it.name}>
            <p className="quote">“{it.quote}”</p>
            <div className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" className="stars__icon" size={14} />
              ))}
            </div>
            <div className="who">{it.name}</div>
          </blockquote>
        ))}
      </div>
      <div className="testi__ctrl">
        <button onClick={() => go(-1)} aria-label="Previous testimonial">❮</button>
        <button onClick={() => go(1)} aria-label="Next testimonial">❯</button>
      </div>
    </div>
  );
}
