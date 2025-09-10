import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Typewriter from "./components/Typewriter";
import "./styles.css";

export default function App() {
  const [speech, setSpeech] = useState("");
  const [leader, setLeader] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchSpeech = async (leaderName) => {
    setLoading(true);
    setSpeech("");
    setLeader(leaderName);
    try {
      const res = await axios.post("http://localhost:5050/api/speech", {
        leader: leaderName
      });
      setSpeech(res.data.text);
      console.log("Text going into Typewriter:", speech);
    } catch (err) {
      console.error(err);
      setSpeech("⚠️ Error fetching speech. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const leaders = [
    { name: "Mahatma Gandhi", img: "/gandhi.jpeg", color: "var(--saffron)" },
    { name: "Subhas Chandra Bose", img: "/bose.jpeg", color: "var(--green)" },
    { name: "Rani Laxmi Bai", img: "/bai.jpeg", color: "var(--white)" }
  ];

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
       Voices of Freedom
      </motion.header>

      <motion.div
        className="container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
          {/* Prompt message */}
  <p className="prompt">Click the leader whose speech you want  </p>
        <div className="leader-grid">
          {leaders.map((l) => (
            <motion.div
              key={l.name}
              className="leader-card"
              style={{ borderColor: l.color }}
              whileHover={{ scale: 1.05 }}
              onClick={() => fetchSpeech(l.name)}
            >
              <img src={l.img} alt={l.name} />
              <h3>{l.name}</h3>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="speech-box"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Generating speech<span className="dots">...</span></p>
            </div>
          ) : (
            speech && <Typewriter text={speech} />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
