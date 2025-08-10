import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Match {
  _id: string;
  matchId: number;
  team1: string;
  team2: string;
  status: string;
  startTime: string;
}

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [team1, setTeam1] = useState('');
  const [team2, setTeam2] = useState('');

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await fetch('http://localhost:3001/matches');
      const data = await response.json();
      setMatches(data);
    } catch (error) {
      console.error('Error fetching matches:', error);
    }
  };

  const startMatch = async () => {
    if (!team1 || !team2) return;
    
    try {
      await fetch('http://localhost:3001/matches/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ team1, team2 }),
      });
      setTeam1('');
      setTeam2('');
      fetchMatches();
    } catch (error) {
      console.error('Error starting match:', error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Cricket Scoring App</h1>
      
      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc' }}>
        <h2>Start New Match</h2>
        <input
          type="text"
          placeholder="Team 1"
          value={team1}
          onChange={(e) => setTeam1(e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
        <input
          type="text"
          placeholder="Team 2"
          value={team2}
          onChange={(e) => setTeam2(e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        />
        <button onClick={startMatch} style={{ margin: '5px', padding: '8px 16px' }}>
          Start Match
        </button>
      </div>

      <h2>Ongoing Matches</h2>
      {matches.length === 0 ? (
        <p>No ongoing matches</p>
      ) : (
        <div>
          {matches.map((match) => (
            <div key={match._id} style={{ 
              border: '1px solid #ddd', 
              margin: '10px 0', 
              padding: '15px',
              backgroundColor: '#f9f9f9'
            }}>
              <h3>Match #{match.matchId}</h3>
              <p>{match.team1} vs {match.team2}</p>
              <p>Status: {match.status}</p>
              <Link href={`/matches/${match.matchId}`}>
                <button style={{ padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
                  View Match
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}