import React, { useState } from "react";
import "./MatchForm.css";

const MatchForm = ({ onSubmit }) => {
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [venue, setVenue] = useState("");
  const [matchDate, setMatchDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [matchFormat, setMatchFormat] = useState(""); // New state for match format
  const [overs, setOvers] = useState(""); // New state for overs when "Other" is selected

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!teamA || !teamB || !venue || !matchDate || !startTime || !matchFormat) {
      alert("Please fill in all fields.");
      return;
    }

    if (matchFormat === "Other" && (!overs || isNaN(overs) || overs <= 0)) {
      alert("Please enter a valid number of overs.");
      return;
    }

    const match = {
      teamA,
      teamB,
      venue,
      matchDate,
      startTime,
      matchFormat,
      overs: matchFormat === "Other" ? overs : matchFormat === "T20" ? 20 : matchFormat === "ODI" ? 50 : null,
    };

    onSubmit(match);
  };

  return (
    <div className="page-wrapper">
      <div className="matchform-container">
        <h2>🏏 Add New Match</h2>
        <form className="matchform" onSubmit={handleSubmit}>
          <label>
            Team A:
            <input
              type="text"
              value={teamA}
              onChange={(e) => setTeamA(e.target.value)}
              required
            />
          </label>

          <label>
            Team B:
            <input
              type="text"
              value={teamB}
              onChange={(e) => setTeamB(e.target.value)}
              required
            />
          </label>

          <label>
            Venue:
            <input
              type="text"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              required
            />
          </label>

          <label>
            Match Date:
            <input
              type="date"
              value={matchDate}
              onChange={(e) => setMatchDate(e.target.value)}
              required
            />
          </label>

          <label>
            Start Time:
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </label>

          <label>
            Match Format:
            <select
              value={matchFormat}
              onChange={(e) => setMatchFormat(e.target.value)}
              required
            >
              <option value="">-- Select Format --</option>
              <option value="T20">T20</option>
              <option value="ODI">ODI</option>
              <option value="Test">Test</option>
              <option value="Other">Other (Enter Overs)</option>
            </select>
          </label>

          {matchFormat === "Other" && (
            <label>
              Number of Overs:
              <input
                type="number"
                min="1"
                value={overs}
                onChange={(e) => setOvers(e.target.value)}
                required={matchFormat === "Other"}
                placeholder="Enter number of overs"
              />
            </label>
          )}

          <button type="submit">➕ Submit Match</button>
        </form>
      </div>
    </div>
  );
};

export default MatchForm;
