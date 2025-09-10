import React, { useEffect, useState } from "react";

function App() {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://game-api.axie.technology/api/v2/leaderboard/top/2010")
      .then((res) => res.json())
      .then((data) => {
        setLeaders(data.items || data); // la API puede variar
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20 }}>
      <h1>Axie Infinity Top 2010 Leaderboard</h1>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Posición</th>
              <th>Jugador</th>
              <th>MMR</th>
              <th>Avatar</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((player, idx) => (
              <tr key={player.id || idx}>
                <td>{idx + 1}</td>
                <td>{player.name || player.client_id}</td>
                <td>{player.elo || player.mmr}</td>
                <td>
                  <img
                    alt="Avatar"
                    src={player.avatar || `https://axiecdn.axieinfinity.com/ronin/${player.client_id}.png`}
                    width={40}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;