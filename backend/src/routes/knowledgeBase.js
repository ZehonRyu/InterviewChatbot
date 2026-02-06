const express = require('express');
const router = express.Router();
const knowledgeBaseService = require('../services/knowledgeBaseService');

router.get('/questions', async (req, res) => {
  try {
    await knowledgeBaseService.initialize();
    
    const { category, search } = req.query;
    
    let questions = knowledgeBaseService.getAllQuestions();
    
    if (category) {
      questions = knowledgeBaseService.getQuestionsByCategory(category);
    }
    
    if (search) {
      questions = knowledgeBaseService.searchQuestions(search);
    }
    
    res.json({
      success: true,
      data: questions,
      total: questions.length
    });
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

router.get('/questions/categories', async (req, res) => {
  try {
    await knowledgeBaseService.initialize();
    
    const categories = knowledgeBaseService.getCategories();
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

router.get('/questions/random', async (req, res) => {
  try {
    await knowledgeBaseService.initialize();
    
    const { category } = req.query;
    const question = knowledgeBaseService.getRandomQuestion(category);
    
    if (!question) {
      return res.status(404).json({
        success: false,
        error: 'No questions found'
      });
    }
    
    res.json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Get random question error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

router.get('/questions/:id', async (req, res) => {
  try {
    await knowledgeBaseService.initialize();
    
    const question = knowledgeBaseService.getQuestionById(req.params.id);
    
    if (!question) {
      return res.status(404).json({
        success: false,
        error: 'Question not found'
      });
    }
    
    res.json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Get question by id error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

router.post('/reload', async (req, res) => {
  try {
    const questions = await knowledgeBaseService.reload();
    
    res.json({
      success: true,
      message: 'Knowledge base reloaded successfully',
      total: questions.length
    });
  } catch (error) {
    console.error('Reload knowledge base error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

module.exports = router;
