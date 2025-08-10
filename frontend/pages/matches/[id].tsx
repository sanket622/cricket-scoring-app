import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { io, Socket } from 'socket.io-client';

interface Commentary {
  over: number;
  ball: number;
  eventType: string;
  description?: string;
  timestamp: string;
}

interface Match {
  _id: string;
  matchId: number;
  team1: string;
  team2: string;
  status: string;
  commentary: Commentary[];
}

export default function MatchDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [match, setMatch] = useState<Match | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [over, setOver] = useState(1);
  const [ball, setBall] = useState(1);
  const [eventType, setEventType] = useState('run');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (id) {
      fetchMatch();
      const newSocket = io('http://localhost:3001');
      setSocket(newSocket);

      newSocket.on(`match-${id}-commentary`, (newCommentary) => {
        setMatch(prev => prev ? {
          ...prev,
          commentary: [...prev.commentary, newCommentary]
        } : null);
      });

      return () => newSocket.close();
    }
  }, [id]);

  const fetchMatch = async () => {
    try {
      const response = await fetch(`http://localhost:3001/matches/${id}`);
      const data = await response.json();
      setMatch(data);
    } catch (error) {
      console.error('Error fetching match:', error);
    }
  };

  const addCommentary = async () => {
    if (!id) return;

    try {
      await fetch(`http://localhost:3001/matches/${id}/commentary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ over, ball, eventType, description }),
      });
      setDescription('');
    } catch (error) {
      console.error('Error adding commentary:', error);
    }
  };

  if (!match) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Match #{match.matchId}</h1>
      <h2>{match.team1} vs {match.team2}</h2>
      <p>Status: {match.status}</p>

      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc' }}>
        <h3>Add Commentary</h3>
        <input
          type="number"
          placeholder="Over"
          value={over}
          onChange={(e) => setOver(parseInt(e.target.value))}
          style={{ margin: '5px', padding: '8px', width: '80px' }}
        />
        <input
          type="number"
          placeholder="Ball"
          value={ball}
          onChange={(e) => setBall(parseInt(e.target.value))}
          style={{ margin: '5px', padding: '8px', width: '80px' }}
        />
        <select
          value={eventType}
          onChange={(e) => setEventType(e.target.value)}
          style={{ margin: '5px', padding: '8px' }}
        >
          <option value="run">Run</option>
          <option value="wicket">Wicket</option>
          <option value="wide">Wide</option>
          <option value="no-ball">No Ball</option>
          <option value="boundary">Boundary</option>
          <option value="six">Six</option>
        </select>
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ margin: '5px', padding: '8px', width: '200px' }}
        />
        <button onClick={addCommentary} style={{ margin: '5px', padding: '8px 16px' }}>
          Add Commentary
        </button>
      </div>

      <h3>Commentary</h3>
      <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px' }}>
        {match.commentary.length === 0 ? (
          <p>No commentary yet</p>
        ) : (
          match.commentary.map((comment, index) => (
            <div key={index} style={{ 
              marginBottom: '10px', 
              padding: '10px', 
              backgroundColor: '#f5f5f5',
              borderLeft: '3px solid #007bff'
            }}>
              <strong>Over {comment.over}.{comment.ball}</strong> - {comment.eventType}
              {comment.description && <p>{comment.description}</p>}
              <small>{new Date(comment.timestamp).toLocaleTimeString()}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}