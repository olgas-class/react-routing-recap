import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Episodes() {
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    axios.get("https://rickandmortyapi.com/api/episode").then((resp) => {
      setEpisodes(resp.data.results);
    });
  }, []);

  return (
    <section>
      <h2>Episodi</h2>
      <ul>
        {episodes.map((episode) => (
          <li key={episode.id}>
            <Link to={`/episodes/${episode.id}`}>{episode.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
