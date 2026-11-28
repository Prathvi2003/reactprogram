import { useState } from 'react';
import BackToHome from '../components/BackToHome';
import { IPL_TEAMS } from '../data/iplTeams';

function TeamPlayersTable({ team, onGoBack }) {
  return (
    <div>
      <h2 className="page-title">{team.fullName}</h2>
      <p className="page-subtitle">Players List</p>

      <table className="players-table">
        <thead>
          <tr>
            <th>Sl.No</th>
            <th>Player Name</th>
          </tr>
        </thead>
        <tbody>
          {team.players.map((player, index) => (
            <tr key={player}>
              <td>{index + 1}</td>
              <td>{player}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button type="button" className="btn btn-primary" onClick={onGoBack}>
        Go Back
      </button>
    </div>
  );
}

function Question4View({ onBack }) {
  const [selectedTeamId, setSelectedTeamId] = useState(null);

  const selectedTeam = IPL_TEAMS.find((team) => team.id === selectedTeamId);

  return (
    <section className="card">
      {selectedTeam ? (
        <TeamPlayersTable
          team={selectedTeam}
          onGoBack={() => setSelectedTeamId(null)}
        />
      ) : (
        <div>
          <h2 className="page-title">IPL Teams</h2>

          <div className="team-list">
            {IPL_TEAMS.map((team) => (
              <button
                key={team.id}
                type="button"
                className="team-btn"
                onClick={() => setSelectedTeamId(team.id)}
              >
                {team.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <BackToHome onBack={onBack} />
    </section>
  );
}

export default Question4View;
