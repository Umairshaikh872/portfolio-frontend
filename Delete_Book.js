import React from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function DeleteBook() {
  const url = "http://localhost:5000/";
  const params = useParams();
  const navigate = useNavigate();

  const deleteNow = () => {
    axios
      .post(url + "deleteBook/" + params.id)
      .then((res) => {
        alert("Book deleted successfully!");
        navigate("/DisplayBooksF1");
      })
      .catch((err) => {
        console.log(err);
        alert("Delete failed. Check backend console.");
      });
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Delete Book</h3>
      <p>
        Are you sure you want to delete book with ID:
        <br />
        <b>{params.id}</b>
      </p>

      <button className="btn btn-danger" onClick={deleteNow}>
        Confirm Delete
      </button>

      <button
        className="btn btn-secondary"
        style={{ marginLeft: 10 }}
        onClick={() => navigate("/DisplayBooksF1")}
      >
        Cancel
      </button>
    </div>
  );
}
