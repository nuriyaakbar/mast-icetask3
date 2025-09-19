import React, { useState } from "react";

const movies = [
  "Lady Bird (2017)",
  "Spider-Man: Into the Spider-Verse (2018)",
  "Goodfellas(1990)",
  "Karate Kid:Legends",
  "Eternals (2021)",
];

const App: React.FC = () => {
  const [age, setAge] = useState<string>("");
  const [ageError, setAgeError] = useState<string>("");
  const [step, setStep] = useState<number>(1);
  const [movieChoice, setMovieChoice] = useState<string>("");
  const [movieError, setMovieError] = useState<string>("");
  const [selectedMovie, setSelectedMovie] = useState<string>("");

  const handleAgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAgeError("");
    const numAge = Number(age);

    if (!age || isNaN(numAge)) {
      setAgeError("Please enter a valid age.");
      return;
    }
    if (numAge < 0) {
      setAgeError("Age cannot be negative.");
      return;
    }
    if (numAge < 18) {
      setAgeError("You must be at least 18 years old.");
      return;
    }
    if (numAge <= 21) {
      setAgeError("You must be over 21 to proceed to the movie selection.");
      return;
    }
    setStep(2);
  };

  const handleMovieSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMovieError("");
    const choice = Number(movieChoice);

    if (!movieChoice || isNaN(choice)) {
      setMovieError("Please enter a valid number.");
      return;
    }
    if (choice < 1 || choice > movies.length) {
      setMovieError(`Please choose a number between 1 and ${movies.length}.`);
      return;
    }
    setSelectedMovie(movies[choice - 1]);
  };

  // Inline styles for a simple, clean look
  const containerStyle: React.CSSProperties = {
    maxWidth: 400,
    margin: "40px auto",
    fontFamily: "Segoe UI, Arial, sans-serif",
    background: "#f4f8fb",
    borderRadius: 10,
    boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
    padding: 28,
    textAlign: "center",
  };

  const inputStyle: React.CSSProperties = {
    marginLeft: 10,
    padding: "6px 10px",
    border: "1px solid #bbb",
    borderRadius: 4,
    fontSize: "1rem",
  };

  const buttonStyle: React.CSSProperties = {
    marginTop: 16,
    padding: "8px 18px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    fontSize: "1rem",
    cursor: "pointer",
  };

  const errorStyle: React.CSSProperties = {
    color: "#d32f2f",
    marginTop: 10,
    fontSize: "0.97rem",
  };

  const movieListStyle: React.CSSProperties = {
    textAlign: "left",
    margin: "0 auto 16px auto",
    display: "inline-block",
    paddingLeft: 20,
  };

  const successStyle: React.CSSProperties = {
    marginTop: 24,
    padding: 18,
    background: "#e3fcec",
    color: "#256029",
    borderRadius: 6,
    fontWeight: "bold",
    fontSize: "1.1rem",
    border: "1px solid #b7ebc6",
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: "#1976d2" }}>Movie Selection App</h2>
      {step === 1 && (
        <form onSubmit={handleAgeSubmit}>
          <label>
            Enter your age:
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min="0"
              style={inputStyle}
            />
          </label>
          <br />
          <button type="submit" style={buttonStyle}>Submit</button>
          {ageError && <div style={errorStyle}>{ageError}</div>}
        </form>
      )}

      {step === 2 && (
        <div>
          {!selectedMovie ? (
            <form onSubmit={handleMovieSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <strong style={{ marginBottom: 10 }}>Choose a movie to watch:</strong>
              <ol style={movieListStyle}>
                {movies.map((movie, idx) => (
                  <li key={movie} style={{ marginBottom: 4 }}>{movie}</li>
                ))}
              </ol>
              <div style={{ marginBottom: 10, width: "100%", textAlign: "left" }}>
                <label>
                  Enter a number (1-{movies.length}):
                  <input
                    type="number"
                    value={movieChoice}
                    onChange={(e) => setMovieChoice(e.target.value)}
                    min="1"
                    max={movies.length}
                    style={inputStyle}
                  />
                </label>
              </div>
              <button type="submit" style={buttonStyle}>Select</button>
              {movieError && <div style={errorStyle}>{movieError}</div>}
            </form>
          ) : (
            <div style={successStyle}>
              Enjoy your movie: <span style={{ color: "#1976d2" }}>{selectedMovie}</span>!
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
