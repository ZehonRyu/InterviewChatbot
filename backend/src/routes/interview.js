const express = require('express');
const router = express.Router();
const interviewService = require('../services/interviewService');
const knowledgeBaseService = require('../services/knowledgeBaseService');

router.post('/start', async (req, res) => {
  try {
    const { resume, jobTitle, question, hasAnswer, autoSelectQuestion } = req.body;

    if (!resume || !jobTitle) {
      return res.status(400).json({
        error: 'Missing required fields: resume, jobTitle'
      });
    }

    let selectedQuestion = question;
    let selectedHasAnswer = hasAnswer;

    if (!selectedQuestion || autoSelectQuestion) {
      await knowledgeBaseService.initialize();
      const autoQuestion = knowledgeBaseService.selectQuestionForInterview(resume, jobTitle);
      
      if (autoQuestion) {
        selectedQuestion = autoQuestion.question;
        selectedHasAnswer = autoQuestion.hasAnswer;
      } else {
        return res.status(404).json({
          error: 'No matching question found in knowledge base'
        });
      }
    }

    const result = await interviewService.startInterview(
      resume,
      jobTitle,
      selectedQuestion,
      selectedHasAnswer !== undefined ? selectedHasAnswer : true
    );

    res.json(result);
  } catch (error) {
    console.error('Start interview error:', error);
    res.status(500).json({ error: error.message });
  }
});

router.post('/answer', async (req, res) => {
  try {
    const { sessionId, answer } = req.body;

    if (!sessionId || !answer) {
      return res.status(400).json({
        error: 'Missing required fields: sessionId, answer'
      });
    }

    const result = await interviewService.processAnswer(sessionId, answer);

    res.json(result);
  } catch (error) {
    console.error('Process answer error:', error);
    res.status(500).json({ error: error.message });
  }
});

router.get('/session/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = interviewService.getSession(sessionId);

    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json({
      sessionId,
      jobTitle: session.jobTitle,
      question: state.question,
      questionCount: session.questionCount,
      hasAnswer: session.hasAnswer
    });
  } catch (error) {
    console.error('Get session error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
