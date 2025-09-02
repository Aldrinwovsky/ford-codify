import React, { useState } from 'react';
import './App.css';

function App() {
  const [legacyCode, setLegacyCode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/modernize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code: legacyCode }),
      });
      
      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>🚀 Legacy Code Modernizer</h1>
        <p>Modernize seu código legado com IA</p>
      </header>
      
      <main>
        <form onSubmit={handleSubmit}>
          <textarea
            placeholder="Cole seu código legado aqui..."
            value={legacyCode}
            onChange={(e) => setLegacyCode(e.target.value)}
            rows="15"
            cols="80"
          />
          <br />
          <button type="submit" disabled={loading}>
            {loading ? 'Analisando...' : 'Modernizar Código'}
          </button>
        </form>
        
        {result && (
          <div className="result">
            <h2>Resultado da Análise:</h2>
            <pre>{result}</pre>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;