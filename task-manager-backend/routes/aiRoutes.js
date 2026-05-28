const express = require('express');
const router = express.Router();

router.post('/suggest-tasks', async (req, res) => {
  try {
    const { task } = req.body;

    if (!task) {
      return res.status(400).json({
        error: 'Task is required',
      });
    }

    // Mock AI-generated subtasks
    const subtasks = [
      `Research requirements for ${task}`,
      `Create UI design for ${task}`,
      `Develop frontend features`,
      `Build backend API`,
      `Connect MongoDB database`,
      `Test the application`,
      `Deploy the project`,
    ];

    res.json({
      result: subtasks.join('\n'),
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'AI generation failed',
    });
  }
});

module.exports = router;