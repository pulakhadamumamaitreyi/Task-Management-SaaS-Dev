const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

// GET tasks
router.get("/", auth, async (req, res) => {
  const tasks = await Task.findAll({ where: { UserId: req.user.id } });
  res.json(tasks);
});

// CREATE task
router.post("/", auth, async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    UserId: req.user.id,
  });
  res.json(task);
});

// UPDATE task
router.put("/:id", auth, async (req, res) => {
  const task = await Task.findOne({
    where: { id: req.params.id, UserId: req.user.id },
  });

  if (!task) return res.status(404).json({ msg: "Not found" });

  task.status = "Completed";
  await task.save();

  res.json(task);
});

// DELETE task
router.delete("/:id", auth, async (req, res) => {
  await Task.destroy({
    where: { id: req.params.id, UserId: req.user.id },
  });

  res.json({ msg: "Deleted" });
});

module.exports = router;
