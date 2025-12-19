import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function Book_UpDateForm() {
  const url = "http://localhost:5000/";
  const params = useParams();
  const navigate = useNavigate();

  const [state, setState] = useState({
    booktitle: "",
    author: "",
    formate: "",
    Topic: "",
    PubYear: 1990,
  });

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    axios
      .get(url + "getbook/" + params.id)
      .then((res) => {
        setState({
          booktitle: res.data.booktitle || "",
          author: res.data.author || "",
          formate: res.data.formate || "",
          Topic: res.data.Topic || "",
          PubYear: res.data.PubYear || 1990,
        });
        setLoaded(true);
      })
      .catch((err) => {
        console.log(err);
        alert("Could not load book. Check the ID and backend.");
      });
  }, [params.id]);

  const handleChange = (e) => {
    const value = e.target.value;
    setState({
      ...state,
      [e.target.name]: value,
    });
  };

  const OnSubmit = (e) => {
    e.preventDefault();

    const bookdata = {
      booktitle: state.booktitle,
      PubYear: state.PubYear,
      author: state.author,
      Topic: state.Topic,
      formate: state.formate,
    };

    axios
      .post(url + "updatebook/" + params.id, bookdata)
      .then((res) => {
        alert("Book updated successfully!");
        navigate("/DisplayBooksF1");
      })
      .catch((err) => {
        console.log(err);
        alert("Update failed. Check backend console.");
      });
  };

  if (!loaded) return <h4>Loading book data...</h4>;

  return (
    <div style={{ marginTop: 10 }}>
      <h3>Update Book</h3>

      <form onSubmit={OnSubmit} method="Post">
        <div className="form-group">
          <label>Book Title: </label>
          <input
            className="form-control"
            type="text"
            name="booktitle"
            value={state.booktitle}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Book Author: </label>
          <input
            className="form-control"
            type="text"
            name="author"
            value={state.author}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Pick Book topic: </label>
          <select
            className="form-control"
            name="Topic"
            value={state.Topic}
            onChange={handleChange}
          >
            <option value="">-- Select Topic --</option>
            <option value="Computer Science">CS</option>
            <option value="Programming">Programming</option>
            <option value="Data Science">Data Science</option>
            <option value="AI">AI</option>
            <option value="Engineering">Engineering</option>
          </select>
        </div>

        <div className="form-group">
          <label>Formate: </label>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="formate"
              value="Hard Copy"
              checked={state.formate === "Hard Copy"}
              onChange={handleChange}
            />
            <label className="form-check-label">Hard Copy</label>
          </div>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="formate"
              value="Electronic Copy"
              checked={state.formate === "Electronic Copy"}
              onChange={handleChange}
            />
            <label className="form-check-label">Electronic Copy</label>
          </div>
        </div>

        <div className="form-group mt-2">
          <label>
            Publication Year (1980 to 2025): <b>{state.PubYear}</b>
          </label>
          <input
            className="form-control"
            type="range"
            name="PubYear"
            min="1980"
            max="2025"
            value={state.PubYear}
            onChange={handleChange}
          />
        </div>

        <div className="form-group mt-3">
          <center>
            <input type="submit" value="Update" className="btn btn-primary" />
          </center>
        </div>
      </form>
    </div>
  );
}
