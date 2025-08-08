import React from 'react';
import './Scoreboard.css';

const Scoreboard = ({ matchInfo, liveStats }) => {
  const {
    teamA,
    teamB,
  } = matchInfo;

  const {
    overs,
    runs,
    wickets,
    striker,
    nonStriker,
    bowler,
  } = liveStats;

  return (
    <div className="scoreboard-container">
      <div className="teams">
        <span className="team">{teamA}</span>
        <span>vs</span>
        <span className="team">{teamB}</span>
      </div>

      <div className="score-details">
        <div className="score-block">
          <span className="label">Score:</span>
          <span className="value">{runs}/{wickets}</span>
        </div>
        <div className="score-block">
          <span className="label">Overs:</span>
          <span className="value">{overs}</span>
        </div>
      </div>

      <div className="batting-info">
        <div>
          <span className="label">Striker:</span>
          <span className="value">{striker}</span>
        </div>
        <div>
          <span className="label">Non-Striker:</span>
          <span className="value">{nonStriker}</span>
        </div>
      </div>

      <div className="bowler-info">
        <span className="label">Bowler:</span>
        <span className="value">{bowler}</span>
      </div>
    </div>
  );
};

export default Scoreboard;
