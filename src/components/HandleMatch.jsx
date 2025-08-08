// src/components/HandleMatch.jsx
import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import MatchForm from "../pages/MatchForm";
import MatchList from "../pages/Matchlist";
import Playerform from "../pages/Playerform";
import LiveAndComments from "../components/LiveAndComments";

const HandleMatch = () => {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(null);

  const handleAddMatch = (match) => {
    const newMatch = { ...match, playersSubmitted: false };
    setMatches((prev) => [...prev, newMatch]);
    navigate("/match-list");
  };

  const handlePlayersSubmitted = (matchIndex, playerData) => {
    setMatches((prev) =>
      prev.map((m, i) =>
        i === matchIndex
          ? { ...m, playersSubmitted: true, playerDetails: playerData }
          : m
      )
    );
    navigate("/match-list");
  };

  const handleGoLive = (index) => {
    setCurrentMatchIndex(index);
    navigate("/live");
  };

  return (
    <Routes>
      <Route path="/add-match" element={<MatchForm onSubmit={handleAddMatch} />} />

      <Route
        path="/match-list"
        element={
          <MatchList
            matches={matches}
            onGoLive={handleGoLive}
            onSelectMatch={setCurrentMatchIndex} // ✅ FIXED HERE
          />
        }
      />

      <Route
        path="/playerform"
        element={
          currentMatchIndex !== null ? (
            <Playerform
              matchIndex={currentMatchIndex}
              match={matches[currentMatchIndex]}
              onSubmit={(data) => handlePlayersSubmitted(currentMatchIndex, data)}
            />
          ) : (
            <div>No match selected.</div>
          )
        }
      />

      <Route
        path="/live"
        element={
          currentMatchIndex !== null ? (
            <LiveAndComments match={matches[currentMatchIndex]} />
          ) : (
            <div>No match selected.</div>
          )
        }
      />
    </Routes>
  );
};

export default HandleMatch; 
