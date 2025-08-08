// components/LiveAndComments.jsx
import React from "react";
import Liveupdate from "./Liveupdate";
import Comments from "./Comments";
import "./LiveAndComments.css";

const LiveAndComments = ({ match }) => {
  return (
    <div className="live-comments-wrapper">
      <div className="live-header">
        {match ? (
          <h3>
            🏏 Live Match: <span>{match.teamA}</span> vs <span>{match.teamB}</span>
          </h3>
        ) : (
          <h3>🏏 Live Match</h3>
        )}
      </div>

      <div className="live-content">
        <div className="liveupdate-half">
          <Liveupdate />
        </div>
        <div className="comments-half">
          <Comments />
        </div>
      </div>
    </div>
  );
};

export default LiveAndComments;
