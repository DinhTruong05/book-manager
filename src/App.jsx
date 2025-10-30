import React, { useState } from "react";
import { Formik } from "formik";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  // 1️⃣ Khai báo state
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({});
  const [indexSelected, setIndexSelected] = useState(-1);

  // 2️⃣ Hàm cập nhật giá trị nhập
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  // 3️⃣ Hàm kiểm tra lỗi (Formik gọi tự động)
  const handleValidate = (values) => {
    const errors = {};
    if (!values.title) {
      errors.title = "Required";
    }
    if (!values.number) {
      errors.number = "Required";
    }
    return errors;
  };

  // 4️⃣ Chọn 1 quyển để sửa
  const handleSelect = (book, index) => {
    setForm(book);
    setIndexSelected(index);
  };

  // 5️⃣ Xóa 1 quyển theo index
  const handleDelete = (index) => {
    const newBooks = JSON.parse(JSON.stringify(books));
    newBooks.splice(index, 1);
    setBooks(newBooks);
  };

  // 6️⃣ Thêm hoặc cập nhật sách
  const handleSubmit = () => {
    const newBooks = JSON.parse(JSON.stringify(books));

    if (indexSelected > -1) {
      newBooks.splice(indexSelected, 1, form);
    } else {
      newBooks.push(form);
    }

    setBooks(newBooks);
    setForm({});
    setIndexSelected(-1);
  };

  // 7️⃣ JSX giao diện
  return (
    <div className="App">
      <h1> Book Manager</h1>

      <Formik
        initialValues={form}
        validate={handleValidate}
        enableReinitialize
        onSubmit={handleSubmit}
      >
        {({ handleSubmit, errors }) => (
          <form onSubmit={handleSubmit} className="book-form">
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={form.title || ""}
                onChange={handleChange}
              />
              {errors.title && <p className="error">{errors.title}</p>}
            </div>

            <div className="form-group">
              <label>Number</label>
              <input
                type="number"
                name="number"
                value={form.number || ""}
                onChange={handleChange}
              />
              {errors.number && <p className="error">{errors.number}</p>}
            </div>

            <button className="btn btn-primary" type="submit">
              {indexSelected > -1 ? "Update" : "Add"}
            </button>
          </form>
        )}
      </Formik>

      <h2>Danh sách sách</h2>
      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan="4" align="center">
                Chưa có sách nào
              </td>
            </tr>
          ) : (
            books.map((book, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{book.title}</td>
                <td>{book.number}</td>
                <td>
                  <button onClick={() => handleSelect(book, index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
