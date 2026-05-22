import React, { useEffect, useState } from "react";

import API from "../services/api";
import Swal from "sweetalert2";
import StudentDetails from "./StudentDetails";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");

  const [total, setTotal] = useState(0);

  const [editData, setEditData] = useState({
    id: "",
    first_name: "",
    last_name: "",
    email: "",
    age: "",
  });

  const [showEdit, setShowEdit] = useState(false);

  const limit = 5;

  const fetchStudents = async () => {
    try {
      const response = await API.get(
        `/students?page=${page}&limit=${limit}&search=${search}`,
      );

      setStudents(response.data.data);

      setTotal(response.data.total);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, search]);

  const deleteStudent = async (id) => {
    try {
      await API.delete(`/students/${id}`);

      Swal.fire("Deleted", "Student deleted successfully", "success");

      fetchStudents();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const openEditModal = (student) => {
    setEditData({
      id: student.id,
      first_name: student.first_name,
      last_name: student.last_name,
      email: student.email,
      age: student.age,
    });

    setShowEdit(true);
  };

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const updateStudent = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/students/${editData.id}`, editData);

      Swal.fire("Success", "Student updated successfully", "success");

      setShowEdit(false);

      fetchStudents();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  return (
    <div className="mt-4">
      <input
        type="text"
        placeholder="Search Student"
        className="form-control mb-3"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Marks</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>

              <td>
                {student.first_name} {student.last_name}
              </td>

              <td>{student.email}</td>

              <td>{student.age}</td>
              <td>
                <button
                  className="btn btn-info btn-sm"
                  onClick={() =>
                    setSelectedStudent(
                      selectedStudent === student.id ? null : student.id,
                    )
                  }
                >
                  {selectedStudent === student.id ? "Hide Marks" : "View Marks"}
                </button>
              </td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => openEditModal(student)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedStudent && <StudentDetails studentId={selectedStudent} />}

      <div className="d-flex gap-2">
        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <button
          className="btn btn-secondary"
          disabled={page * limit >= total}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>

      {showEdit && (
        <div
          className="modal d-block"
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Student</h5>

                <button
                  className="btn-close"
                  onClick={() => setShowEdit(false)}
                ></button>
              </div>

              <div className="modal-body">
                <form onSubmit={updateStudent}>
                  <div className="mb-3">
                    <input
                      type="text"
                      name="first_name"
                      className="form-control"
                      placeholder="First Name"
                      value={editData.first_name}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="last_name"
                      className="form-control"
                      placeholder="Last Name"
                      value={editData.last_name}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email"
                      value={editData.email}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="number"
                      name="age"
                      className="form-control"
                      placeholder="Age"
                      value={editData.age}
                      onChange={handleEditChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Update Student
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentList;
