import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Playerform.css";

const Playerform = ({ match, matchIndex, onSubmit }) => {
  const navigate = useNavigate();

  const teamA = match?.teamA || "Team A";
  const teamB = match?.teamB || "Team B";

  const [teamAPlayers, setTeamAPlayers] = useState(["", ""]);
  const [teamBPlayers, setTeamBPlayers] = useState(["", ""]);
  const [referee, setReferee] = useState("");
  const [groundUmpire, setGroundUmpire] = useState("");
  const [thirdUmpire, setThirdUmpire] = useState("");
  const [tossWinner, setTossWinner] = useState("");
  const [tossChoice, setTossChoice] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const maxPlayers = 11;
  const minPlayers = 2;

  const handleChange = (setter, index, value) => {
    setter((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const addPlayer = () => {
    if (teamAPlayers.length < maxPlayers && teamBPlayers.length < maxPlayers) {
      setTeamAPlayers((prev) => [...prev, ""]);
      setTeamBPlayers((prev) => [...prev, ""]);
    }
  };

  const removePlayer = () => {
    if (teamAPlayers.length > minPlayers && teamBPlayers.length > minPlayers) {
      setTeamAPlayers((prev) => prev.slice(0, -1));
      setTeamBPlayers((prev) => prev.slice(0, -1));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      teamAPlayers.some((p) => p.trim() === "") ||
      teamBPlayers.some((p) => p.trim() === "")
    ) {
      alert("Please fill in all player names.");
      return;
    }

    if (!referee.trim() || !groundUmpire.trim() || !thirdUmpire.trim()) {
      alert("Please fill in all officials.");
      return;
    }

    if (!tossWinner || !tossChoice) {
      alert("Please complete the toss details.");
      return;
    }

    const formData = {
      teamAPlayers,
      teamBPlayers,
      referee,
      groundUmpire,
      thirdUmpire,
      tossWinner,
      tossChoice,
      matchIndex,
    };

    if (typeof onSubmit === "function") {
      onSubmit(formData);
    }

    setSubmitted(true);
    alert("Player and official data submitted successfully!");

    setTimeout(() => {
      navigate("/match-list");
    }, 500);
  };

  return (
    <div className="playerform-container">
      <h2>🧑‍🤝‍🧑 Players & Officials</h2>
      <form onSubmit={handleSubmit} className="playerform-grid">
        <div className="team-column">
          <h3>{teamA} - Players: {teamAPlayers.length}</h3>
          {teamAPlayers.map((player, index) => (
            <input
              key={`teamA-${index}`}
              type="text"
              placeholder={`Player ${index + 1}`}
              value={player}
              onChange={(e) => handleChange(setTeamAPlayers, index, e.target.value)}
              required
              disabled={submitted}
            />
          ))}
        </div>

        <div className="team-column">
          <h3>{teamB} - Players: {teamBPlayers.length}</h3>
          {teamBPlayers.map((player, index) => (
            <input
              key={`teamB-${index}`}
              type="text"
              placeholder={`Player ${index + 1}`}
              value={player}
              onChange={(e) => handleChange(setTeamBPlayers, index, e.target.value)}
              required
              disabled={submitted}
            />
          ))}
        </div>

        <div className="player-buttons">
          <button type="button" onClick={addPlayer} disabled={submitted || teamAPlayers.length >= maxPlayers}>
            ➕ Add Player
          </button>
          <button type="button" onClick={removePlayer} disabled={submitted || teamAPlayers.length <= minPlayers}>
            ➖ Remove Player
          </button>
        </div>

        <div className="officials-column">
          <h3>Officials</h3>
          <input
            type="text"
            placeholder="Referee"
            value={referee}
            onChange={(e) => setReferee(e.target.value)}
            required
            disabled={submitted}
          />
          <input
            type="text"
            placeholder="Ground Umpire"
            value={groundUmpire}
            onChange={(e) => setGroundUmpire(e.target.value)}
            required
            disabled={submitted}
          />
          <input
            type="text"
            placeholder="Third Umpire"
            value={thirdUmpire}
            onChange={(e) => setThirdUmpire(e.target.value)}
            required
            disabled={submitted}
          />
        </div>

        <div className="toss-section">
          <h3>Toss</h3>
          <label>
            Toss Winner:
            <select
              value={tossWinner}
              onChange={(e) => setTossWinner(e.target.value)}
              disabled={submitted}
              required
            >
              <option value="">Select</option>
              <option value={teamA}>{teamA}</option>
              <option value={teamB}>{teamB}</option>
            </select>
          </label>

          <label>
            Elected to:
            <select
              value={tossChoice}
              onChange={(e) => setTossChoice(e.target.value)}
              disabled={submitted || !tossWinner}
              required
            >
              <option value="">Select</option>
              <option value="Bat">Bat</option>
              <option value="Field">Field</option>
            </select>
          </label>
        </div>

        <div className="submit-wrapper">
          <button type="submit" disabled={submitted}>
            {submitted ? "Submitted" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Playerform;
