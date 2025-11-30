const pool = require("../db/db");

const createTodo = async (name) => {
  const result = await pool.query(
    "INSERT INTO todos (name) VALUES ($1) RETURNING name",[name]
  );
  return result.rows[0]
};

const getTodo = async () => {
  const result = await pool.query(
    "SELECT * FROM todos"
  );
  return result.rows
};

const deleteTodo = async (id) => {
  const result = await pool.query("DELETE FROM todos WHERE id = $1 RETURNING *", [id]);
  return result.rows[0]

}


module.exports = { createTodo ,getTodo,deleteTodo}