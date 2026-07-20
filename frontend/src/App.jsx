import { useEffect, useState } from "react";

function App() {
  const [topics, setTopics] = useState([]);
  const [newTopic, setNewTopic] = useState("");
  const [error, setError] = useState("");

  async function fetchTopics() {
    const response = await fetch("http://127.0.0.1:5001/api/topics");
    const data = await response.json();
    setTopics(data);
  }

  useEffect(() => {
    fetchTopics();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (newTopic.trim() == "") {
      return;
    }

    const response = await fetch("http://127.0.0.1:5001/api/topics", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newTopic,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error);
      return;
    }

    await fetchTopics();
    setNewTopic("");
  }

  return (
    <>
      <h1>Study Topic Tracker 2 - Using SQLite</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="topic">New Topic</label>
        <input
          type="text"
          id="topic"
          value={newTopic}
          onChange={(event) => setNewTopic(event.target.value)}
        />
        <button type="submit" disabled={newTopic.trim() == ""}>
          Add Topic
        </button>
      </form>
      {error && <p>{error}</p>}

      <ul>
        {topics.map((topic) => (
          <li key={topic.id}>{topic.name}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
