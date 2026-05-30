import React from 'react';
import './style.css';

import React, { useState, useEffect } from 'react';

const randomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export default function App() {
  const [numbers, setNumbers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [target, setTarget] = useState(0);
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gameOver, setGameOver] = useState(false);
  const [level, setLevel] = useState(1);

  useEffect(() => {
    startGame();
  }, []);

  useEffect(() => {
    if (gameOver) return;

    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      setMessage('⏰ Tiempo terminado');
      setGameOver(true);
    }
  }, [timeLeft, gameOver]);

  const startGame = () => {
    const newNumbers = Array.from({ length: 9 }, () => randomNumber(1, 20));

    const a = randomNumber(0, 8);
    const b = randomNumber(0, 8);

    const newTarget = newNumbers[a] + newNumbers[b];

    setNumbers(newNumbers);
    setTarget(newTarget);
    setSelected([]);
    setMessage('');
    setTimeLeft(20);
    setGameOver(false);
  };

  const handleClick = (num, index) => {
    if (gameOver) return;

    let newSelected;

    if (selected.find((item) => item.index === index)) {
      newSelected = selected.filter((item) => item.index !== index);
    } else {
      newSelected = [...selected, { num, index }];
    }

    setSelected(newSelected);

    const sum = newSelected.reduce((acc, item) => acc + item.num, 0);

    if (sum === target) {
      setMessage('✅ Correcto');
      setScore((prev) => prev + 100);
      setLevel((prev) => prev + 1);

      setTimeout(() => {
        startGame();
      }, 1000);
    } else if (sum > target) {
      setMessage('❌ Muy alto');
    } else {
      setMessage('');
    }
  };

  const currentSum = selected.reduce((acc, item) => acc + item.num, 0);

  const progressWidth = (timeLeft / 20) * 100;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #3b82f6, #7c3aed)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        fontFamily: 'Arial',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: 'white',
          borderRadius: 30,
          padding: 25,
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            color: '#2563eb',
            marginBottom: 10,
          }}
        >
          ✨ Suma Mágica
        </h1>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 15,
            fontWeight: 'bold',
          }}
        >
          <span>⭐ {score}</span>
          <span>🏆 Nivel {level}</span>
        </div>

        <div
          style={{
            background: '#e5e7eb',
            height: 12,
            borderRadius: 20,
            overflow: 'hidden',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: `${progressWidth}%`,
              height: '100%',
              background: 'linear-gradient(to right, #22c55e, #84cc16)',
              transition: '0.5s',
            }}
          />
        </div>

        <div
          style={{
            textAlign: 'center',
            marginBottom: 20,
          }}
        >
          <p style={{ color: '#6b7280' }}>Número Mágico</p>

          <h2
            style={{
              fontSize: 42,
              color: '#7c3aed',
              margin: 0,
            }}
          >
            {target}
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
          }}
        >
          {numbers.map((num, index) => {
            const active = selected.find((item) => item.index === index);

            return (
              <button
                key={index}
                onClick={() => handleClick(num, index)}
                style={{
                  height: 85,
                  borderRadius: 20,
                  border: 'none',
                  fontSize: 28,
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: '0.2s',
                  transform: active ? 'scale(1.05)' : 'scale(1)',
                  background: active
                    ? 'linear-gradient(135deg,#10b981,#059669)'
                    : '#f3f4f6',
                  color: active ? 'white' : '#111827',
                  boxShadow: active
                    ? '0 5px 15px rgba(16,185,129,0.4)'
                    : '0 3px 8px rgba(0,0,0,0.1)',
                }}
              >
                {num}
              </button>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 25,
            textAlign: 'center',
          }}
        >
          <p
            style={{
              color: '#6b7280',
              marginBottom: 5,
            }}
          >
            Suma Actual
          </p>

          <h2
            style={{
              color: '#2563eb',
              fontSize: 38,
              margin: 0,
            }}
          >
            {currentSum}
          </h2>

          <p
            style={{
              marginTop: 15,
              fontWeight: 'bold',
              color: message.includes('Correcto') ? '#16a34a' : '#dc2626',
            }}
          >
            {message}
          </p>
        </div>

        <button
          onClick={startGame}
          style={{
            width: '100%',
            marginTop: 20,
            padding: 16,
            border: 'none',
            borderRadius: 18,
            background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
            color: 'white',
            fontSize: 18,
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 5px 15px rgba(37,99,235,0.4)',
          }}
        >
          🔄 Nuevo Juego
        </button>
      </div>
    </div>
  );
}
