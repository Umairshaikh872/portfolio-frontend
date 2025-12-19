import React from "react";
import { Link } from "react-router-dom";

function Showbooks(props) {
  const books = props.Books;

  if (!books || books.length === 0) {
    return (
      <tr>
        <td colSpan="7">No Data Returned</td>
      </tr>
    );
  }

  return (
    <>
      {books.map((book) => (
        <tr key={book._id}>
          <td>{book.booktitle}</td>
          <td>{book.PubYear}</td>
          <td>{book.author}</td>
          <td>{book.Topic}</td>
          <td>{book.formate}</td>
          <td>
            <Link to={`/edit/${book._id}`}>Edit</Link>
          </td>
          <td>
            <Link to={`/Delete/${book._id}`}>Delete</Link>
          </td>
        </tr>
      ))}
    </>
  );
}

export default function DisplayData(props) {
  return (
    <div>
      <table className="table table-striped" style={{ marginTop: 20 }}>
        <thead className="thead-light">
          <tr>
            <th>Book Title</th>
            <th>Pub Year</th>
            <th>Author</th>
            <th>Subject</th>
            <th>Formate</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          <Showbooks Books={props.Books} />
        </tbody>
      </table>
    </div>
  );
}
