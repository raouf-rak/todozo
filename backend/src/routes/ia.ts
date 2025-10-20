import { Router, Request, Response } from 'express';

const router = Router();

// POST /api/ia/suggest-tasks
router.post('/suggest-tasks', async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // TODO: Integrate with Anthropic API
    // For now, return mock response
    res.json({ 
      message: 'AI task suggestion - to be implemented',
      prompt,
      suggestions: [
        { title: 'Example task 1', description: 'This is a mock suggestion' },
        { title: 'Example task 2', description: 'This is another mock suggestion' }
      ]
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get AI suggestions' });
  }
});

// POST /api/ia/create-task (v2 feature)
router.post('/create-task', async (req: Request, res: Response) => {
  try {
    // TODO: Implement AI-powered task creation
    res.status(201).json({ 
      message: 'AI create task - to be implemented (v2)',
      data: null 
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task via AI' });
  }
});

export default router;

