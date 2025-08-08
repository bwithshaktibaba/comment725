import React, { useState } from "react";
import "./Liveupdate.css";

const Liveupdate = () => {
  const [striker, setStriker] = useState("Batsman A");
  const [nonStriker, setNonStriker] = useState("Batsman B");
  const [bowler, setBowler] = useState("Bowler X");
  const [ballSpeed, setBallSpeed] = useState(""); // ball speed

  const [batsmenStats, setBatsmenStats] = useState({
    "Batsman A": { runs: 0, balls: 0 },
    "Batsman B": { runs: 0, balls: 0 },
  });

  const [bowlerStats, setBowlerStats] = useState({
    "Bowler X": { balls: 0, runs: 0, wickets: 0 },
  });

  const [matchRuns, setMatchRuns] = useState(0);
  const [matchWickets, setMatchWickets] = useState(0);
  const [legalBalls, setLegalBalls] = useState(0);

  const [runInput, setRunInput] = useState(0);
  const [isLegal, setIsLegal] = useState(true);
  const [extraType, setExtraType] = useState("none");

  // Ball-by-ball commentary
  const [commentary, setCommentary] = useState([]);

  // Input for manual comment
  const [newComment, setNewComment] = useState("");

  const handleBallUpdate = () => {
    const runs = parseInt(runInput, 10);
    if (isNaN(runs)) return;

    const updatedBatsmen = { ...batsmenStats };
    const updatedBowler = { ...bowlerStats };

    let extraRuns = 0;
    let batsmanRuns = 0;

    if (!updatedBowler[bowler]) {
      updatedBowler[bowler] = { balls: 0, runs: 0, wickets: 0 };
    }

    switch (extraType) {
      case "none":
        batsmanRuns = runs;
        break;
      case "wide":
      case "no-ball":
        extraRuns = runs + 1;
        break;
      case "bye":
      case "leg-bye":
        extraRuns = runs;
        break;
    }

    const totalRunsThisBall = batsmanRuns + extraRuns;

    if (extraType === "none") {
      updatedBatsmen[striker].runs += batsmanRuns;
      updatedBatsmen[striker].balls += 1;
    }

    updatedBowler[bowler].runs += totalRunsThisBall;

    if (isLegal || extraType === "no-ball") {
      updatedBowler[bowler].balls += 1;
    }

    setMatchRuns((prev) => prev + totalRunsThisBall);
    if (isLegal && extraType === "none") {
      setLegalBalls((prev) => prev + 1);
    }

    const swapStrike =
      (extraType === "none" && runs % 2 !== 0) ||
      ((extraType === "bye" || extraType === "leg-bye") && runs % 2 !== 0);
    if (swapStrike) {
      const temp = striker;
      setStriker(nonStriker);
      setNonStriker(temp);
    }

    if ((legalBalls + 1) % 6 === 0 && isLegal) {
      const temp = striker;
      setStriker(nonStriker);
      setNonStriker(temp);
    }

    setBatsmenStats(updatedBatsmen);
    setBowlerStats(updatedBowler);

    const ballNumber = `${Math.floor(legalBalls / 6)}.${(legalBalls % 6) + 1}`;
    const extraText =
      extraType !== "none" ? `, Extra: ${extraType.replace("-", " ")}` : "";
    const commentaryText = `Over ${ballNumber} - ${bowler} to ${striker}: ${runs} run(s)${extraText}, Speed: ${ballSpeed || "N/A"} km/h`;

    setCommentary((prev) => [commentaryText, ...prev]);

    setRunInput(0);
    setIsLegal(true);
    setExtraType("none");
    setBallSpeed("");
  };

  const handleWicket = () => {
    setMatchWickets((prev) => prev + 1);

    const updatedBowler = { ...bowlerStats };
    if (!updatedBowler[bowler]) {
      updatedBowler[bowler] = { balls: 0, runs: 0, wickets: 0 };
    }
    updatedBowler[bowler].wickets += 1;
    setBowlerStats(updatedBowler);

    const newName = prompt("Enter new batsman name:");
    if (newName && newName.trim() !== "") {
      const updatedBatsmen = { ...batsmenStats };
      updatedBatsmen[newName] = { runs: 0, balls: 0 };
      setBatsmenStats(updatedBatsmen);
      setStriker(newName);
    }

    const ballNumber = `${Math.floor(legalBalls / 6)}.${(legalBalls % 6) + 1}`;
    setCommentary((prev) => [
      `Over ${ballNumber} - Wicket! ${bowler} took a wicket.`,
      ...prev,
    ]);
  };

  const overs = `${Math.floor(legalBalls / 6)}.${legalBalls % 6}`;

  const handleCommentSubmit = () => {
    if (newComment.trim()) {
      setCommentary((prev) => [newComment.trim(), ...prev]);
      setNewComment("");
    }
  };

  return (
    <div className="liveupdate-container">
      <div className="liveupdate-panel">
        <h4>🏏 Live Match Update</h4>

        <div className="liveupdate-row">
          <label>Striker:</label>
          <select value={striker} onChange={(e) => setStriker(e.target.value)}>
            {Object.keys(batsmenStats).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="liveupdate-row">
          <label>Non-Striker:</label>
          <select
            value={nonStriker}
            onChange={(e) => setNonStriker(e.target.value)}
          >
            {Object.keys(batsmenStats).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="liveupdate-row">
          <label>Bowler:</label>
          <select value={bowler} onChange={(e) => setBowler(e.target.value)}>
            {Object.keys(bowlerStats).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="liveupdate-row">
          <label>Ball Speed (km/h):</label>
          <input
            type="number"
            value={ballSpeed}
            onChange={(e) => setBallSpeed(e.target.value)}
            placeholder="e.g. 140"
            min="0"
          />
        </div>

        <div className="liveupdate-row">
          <label>Runs on Ball:</label>
          <input
            type="number"
            value={runInput}
            onChange={(e) => setRunInput(e.target.value)}
          />
        </div>

        <div className="liveupdate-row checkbox">
          <label>
            <input
              type="checkbox"
              checked={isLegal}
              onChange={(e) => setIsLegal(e.target.checked)}
            />
            Legal Delivery
          </label>
        </div>

        <div className="liveupdate-row">
          <label>Extras:</label>
          <select value={extraType} onChange={(e) => setExtraType(e.target.value)}>
            <option value="none">None</option>
            <option value="wide">Wide</option>
            <option value="no-ball">No Ball</option>
            <option value="bye">Bye</option>
            <option value="leg-bye">Leg Bye</option>
          </select>
        </div>

        <div className="liveupdate-row buttons">
          <button onClick={handleBallUpdate}>Update Ball</button>
          <button onClick={handleWicket}>Record Wicket</button>
        </div>

        <div className="liveupdate-summary">
          <h5>📊 Match Summary</h5>
          <p>Total Runs: {matchRuns}</p>
          <p>Wickets: {matchWickets}</p>
          <p>Overs: {overs}</p>

          <h5>👨‍🏏 Batsman Stats</h5>
          <ul>
            {Object.entries(batsmenStats).map(([name, stats]) => (
              <li key={name}>
                {name}: {stats.runs} ({stats.balls})
              </li>
            ))}
          </ul>

          <h5>🎯 Bowler Stats</h5>
          <ul>
            {Object.entries(bowlerStats).map(([name, stats]) => (
              <li key={name}>
                {Math.floor(stats.balls / 6)}.{stats.balls % 6} overs, {stats.runs} runs, {stats.wickets} wickets
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="liveupdate-commentary">
        <h4>📝 Ball-by-Ball Commentary</h4>
        <div className="commentary-list">
          {commentary.length === 0 && <p>No commentary yet.</p>}
          {commentary.map((line, idx) => (
            <p key={idx}>• {line}</p>
          ))}
        </div>

        <textarea
          placeholder="Add manual comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button onClick={handleCommentSubmit}>Add Comment</button>
      </div>
    </div>
  );
};

export default Liveupdate;
