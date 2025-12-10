import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

export default function SingleEpisode() {
  const { id } = useParams();
  const [episode, setEpisode] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://rickandmortyapi.com/api/episode/${id}`)
      .then((resp) => {
        setEpisode(resp.data);
      })
      .catch((err) => {
        console.log(err);
        if (err.status === 404) {
          navigate("/episodes");
        }
      });
  }, [id]);

  return (
    <>
      {episode !== null && (
        <div>
          <h1>{episode.name}</h1>
          <p>Data episodio:{episode.air_date}</p>
          <p>Episodio:{episode.episode}</p>
        </div>
      )}
    </>
  );
}
