import { useState, useEffect } from "react";

export default function Typewriter({ text, speed = 40 }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
  if (!text) return;

  let i = 0;
  setDisplayed(""); // start clean every time
  const id = setInterval(() => {
    setDisplayed(text.slice(0, i + 1)); // type from start
    i++;
    if (i >= text.length) clearInterval(id);
  }, speed);

  return () => clearInterval(id);
}, [text, speed]);
  return <span>{displayed}</span>;
}
