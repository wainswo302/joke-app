import React, { useState, useEffect } from 'react'
import './App.css'

const App = () => {
  const [joke, setJoke] = useState(null)
  const [loading, setLoading] = useState(false)
  const [jokeCount, setJokeCount] = useState(0)
  const [savedJokes, setSavedJokes] = useState([])

  const fetchJoke = async () => {
    setLoading(true)
    const response = await fetch('https://official-joke-api.appspot.com/random_joke')
    const data = await response.json()
    setJoke(data)
    setJokeCount(prev => prev + 1)
    setLoading(false)
  }

  const saveJoke = () => {
    if (joke && !savedJokes.some(j => j.id === joke.id)) {
      setSavedJokes(prev => [...prev, joke])
    }
  }
  useEffect(() => {
    fetchJoke()
  }, [])

  return (
    <div className="app">
      <h1>Joke App</h1>
      <button onClick={fetchJoke}>Get a Joke</button>
      <p className="counter">Jokes generated this session: <strong>{jokeCount}</strong></p>
      {loading && <p>Loading...</p>}
      {joke && !loading && (
        <div className="joke-card">
          <p className="setup">{joke.setup}</p>
          <p className="punchline">{joke.punchline}</p>
          <button className="save-btn" onClick={saveJoke}>Save Joke</button>
        </div>
      )}
      {savedJokes.length > 0 && (
        <div className="saved-section">
          <h2>Saved Jokes</h2>
          {savedJokes.map(j => (
            <div key={j.id} className="joke-card saved-card">
              <p className="setup">{j.setup}</p>
              <p className="punchline">{j.punchline}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
