const { validationResult } = require("express-validator");
const { createTodo, getTodo , deleteTodo} = require("../models/todoModel");

const create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name } = req.body;
    console.log('Request Body:', req.body);
    const newTodo = await createTodo(name);
    res.status(201).json({message: newTodo});
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Create Error"});
  }
};

const update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params
    const { name } = req.body;
    const newTodo = await createTodo(name);
    res.status(201).json({message: newTodo});
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Create Error"});
  }
};

const findTodo = async (req, res) => {
  try {
    const todos = await getTodo();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Error" ,error});
  }
};

const deleteTodos = async (req,res) => {
    try {
        const {id} = req.params
        
        const result = await deleteTodo(id)
        
        if(!result) {
            return res.status(500).json({message: "error"})
        }
        res.status(200).json({message: "Deleted ok"})
    } catch (error) {
        console.log(error)
    }
}

module.exports = { create, findTodo, deleteTodos };
