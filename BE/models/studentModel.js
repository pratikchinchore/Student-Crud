const pool = require("../config/db");

const createStudent = async (data) => {
  const query = `
        INSERT INTO students
        (first_name,last_name,email,age)
        VALUES($1,$2,$3,$4)
        RETURNING *
    `;

  const values = [data.first_name, data.last_name, data.email, data.age];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const getStudents = async (limit, offset, search) => {
  const query = `
        SELECT *
        FROM students
        WHERE
            first_name ILIKE $1
            OR last_name ILIKE $1
            OR email ILIKE $1
        ORDER BY id DESC
        LIMIT $2 OFFSET $3
    `;

  const result = await pool.query(query, [`%${search}%`, limit, offset]);

  return result.rows;
};

const getTotalStudents = async (search) => {
  const result = await pool.query(
    `
        SELECT COUNT(*)
        FROM students
        WHERE
            first_name ILIKE $1
            OR last_name ILIKE $1
            OR email ILIKE $1
        `,
    [`%${search}%`],
  );

  return result.rows[0].count;
};

const getStudentById = async (id) => {
  const query = `
        SELECT
            s.id,
            s.first_name,
            s.last_name,
            s.email,
            s.age,
            s.created_at,
            m.subject,
            m.marks
        FROM students s
        LEFT JOIN marks m
        ON s.id = m.student_id
        WHERE s.id = $1
    `;

  const result = await pool.query(query, [id]);

  return result.rows;
};
const updateStudent = async (id, data) => {
  const query = `
        UPDATE students
        SET first_name=$1,
            last_name=$2,
            email=$3,
            age=$4
        WHERE id=$5
        RETURNING *
    `;

  const values = [data.first_name, data.last_name, data.email, data.age, id];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const deleteStudent = async (id) => {
  await pool.query("DELETE FROM students WHERE id=$1", [id]);
};

const addMarks = async (studentId, data) => {
  const query = `
        INSERT INTO marks
        (student_id, subject, marks)
        VALUES($1,$2,$3)
        RETURNING *
    `;

  const values = [studentId, data.subject, data.marks];

  const result = await pool.query(query, values);

  return result.rows[0];
};

module.exports = {
  createStudent,
  getStudents,
  getTotalStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  addMarks,
};
