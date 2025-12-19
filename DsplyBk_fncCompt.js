import React, { useEffect, useState } from "react";
import axios from "axios";
import DisplayData from "./DisplayData";

export default function FncDisplayBooks() {
  const url = "http://localhost:5000/";

  const [Books, setBooks] = useState([]);

  useEffect(() => {
    axios
      .get(url + "allbooks")
      .then((res) => {
        setBooks(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("Cannot fetch books. Is backend running on port 5000?");
      });
  }, []);

  return (
    <div>
      <h3>Book List</h3>
      <DisplayData Books={Books} />
    </div>
  );
}
