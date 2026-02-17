const Problem = require("../models/Problem");

// ================= CREATE PROBLEM =================
exports.createProblem = async (req, res) => {
  try {
    const { title, difficulty, topic, link } = req.body;

    if (!title || !difficulty) {
      return res.status(400).json({ message: "Title and difficulty are required" });
    }

    const problem = await Problem.create({
      user: req.user._id,   // 🔥 Link to logged-in user
      title,
      difficulty,
      topic,
      link
    });

    res.status(201).json(problem);

  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};


// ================= GET PROBLEMS =================
exports.getProblems = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const filter = { user: req.user._id }; // 🔥 Only current user's problems

    if (req.query.difficulty) {
      filter.difficulty = req.query.difficulty;
    }

    const problems = await Problem.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Problem.countDocuments(filter);

    res.json({
      total,
      page,
      pages: Math.ceil(total / limit),
      problems
    });

  } catch (error) {
    console.error("GET ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};


// ================= UPDATE PROBLEM =================
exports.updateProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    // 🔥 Prevent editing others' problems
    if (problem.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    problem.isSolved = req.body.isSolved ?? problem.isSolved;

    const updated = await problem.save();

    res.json(updated);

  } catch (error) {
    console.error("UPDATE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};


// ================= DELETE PROBLEM =================
exports.deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    // 🔥 Prevent deleting others' problems
    if (problem.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await problem.deleteOne();

    res.json({ message: "Problem deleted successfully" });

  } catch (error) {
    console.error("DELETE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};
