// src/pages/Matchlist.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MatchList.css";

const MatchList = ({ matches, onGoLive, onSelectMatch }) => {
  const navigate = useNavigate();

  const handleAddPlayers = (match, index) => {
    if (typeof onSelectMatch === "function") {
      onSelectMatch(match); // set current match in parent
    }

    navigate("/playerform", { state: { ...match, matchIndex: index } });
  };


  return (
    <div className="matchlist-container">
      <h2 className="matchlist-header">📋 Match List</h2>
      <ul className="matchlist-list">
        {matches.length === 0 ? (
          <p>No matches added yet.</p>
        ) : (
          matches.map((match, index) => {
            const isPlayersSubmitted = match.playersSubmitted;

            return (
              <li key={index} className="matchlist-item">
                <strong>{match.teamA}</strong> vs <strong>{match.teamB}</strong>
                <div className="matchlist-info">
                  📍 <strong>Venue:</strong> {match.venue}
                  <br />
                  📅 <strong>Date:</strong> {match.matchDate}
                  <br />
                  ⏰ <strong>Start Time:</strong> {match.startTime}
                </div>
                <div className="matchlist-buttons">
                  {!isPlayersSubmitted && (
                    <button
                      className="matchlist-button"
                      onClick={() => handleAddPlayers(index)}
                    >
                      ➕ Add Players & Officials
                    </button>
                  )}
                  {isPlayersSubmitted && (
                    <button
                      className="matchlist-button"
                      onClick={() => onGoLive(index)}
                    >
                      🚀 Go Live
                    </button>
                  )}
                </div>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
};

export default MatchList;
