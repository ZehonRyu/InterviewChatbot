const questionParser = require('../services/questionParser');
const path = require('path');

class KnowledgeBaseService {
  constructor() {
    this.questions = [];
    this.problemDir = path.join(__dirname, '../../../problem');
    this.dataFile = path.join(__dirname, '../../data/questions.json');
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) {
      return this.questions;
    }

    try {
      const existingQuestions = questionParser.loadQuestions(this.dataFile);
      
      if (existingQuestions.length > 0) {
        this.questions = existingQuestions;
        console.log(`Loaded ${this.questions.length} questions from cache`);
      } else {
        await this.loadFromFiles();
      }
      
      this.initialized = true;
      return this.questions;
    } catch (error) {
      console.error('Error initializing knowledge base:', error.message);
      return [];
    }
  }

  async loadFromFiles() {
    try {
      const questions = questionParser.parseDirectory(this.problemDir);
      
      this.questions = questions;
      
      const dataDir = path.dirname(this.dataFile);
      if (!require('fs').existsSync(dataDir)) {
        require('fs').mkdirSync(dataDir, { recursive: true });
      }
      
      questionParser.saveQuestions(this.questions, this.dataFile);
      
      console.log(`Loaded ${this.questions.length} questions from problem directory`);
      return this.questions;
    } catch (error) {
      console.error('Error loading questions from files:', error.message);
      return [];
    }
  }

  async reload() {
    this.initialized = false;
    return await this.initialize();
  }

  getAllQuestions() {
    return this.questions;
  }

  getQuestionsByCategory(category) {
    return this.questions.filter(q => q.category === category);
  }

  getQuestionById(id) {
    return this.questions.find(q => q.id === id);
  }

  searchQuestions(keyword) {
    const lowerKeyword = keyword.toLowerCase();
    return this.questions.filter(q => 
      q.question.toLowerCase().includes(lowerKeyword) ||
      q.category.toLowerCase().includes(lowerKeyword)
    );
  }

  getCategories() {
    const categories = new Set(this.questions.map(q => q.category));
    return Array.from(categories);
  }

  getRandomQuestion(category = null) {
    let filteredQuestions = category 
      ? this.getQuestionsByCategory(category)
      : this.questions;
    
    if (filteredQuestions.length === 0) {
      return null;
    }
    
    const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
    return filteredQuestions[randomIndex];
  }

  selectQuestionForInterview(resume, jobTitle) {
    const resumeLower = resume.toLowerCase();
    const jobTitleLower = jobTitle.toLowerCase();

    const categoryKeywords = {
      'Kafka': ['kafka', '消息队列', 'mq', '消息中间件', 'stream'],
      'Redis': ['redis', '缓存', 'cache', 'nosql'],
      '大模型': ['大模型', 'llm', 'gpt', 'ai', '人工智能', '机器学习', 'nlp', 'langchain', 'rag', 'embedding']
    };

    let matchedCategories = [];

    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      for (const keyword of keywords) {
        if (resumeLower.includes(keyword) || jobTitleLower.includes(keyword)) {
          if (!matchedCategories.includes(category)) {
            matchedCategories.push(category);
          }
          break;
        }
      }
    }

    if (matchedCategories.length > 0) {
      const randomCategory = matchedCategories[Math.floor(Math.random() * matchedCategories.length)];
      console.log(`Matched categories: ${matchedCategories.join(', ')}, selected: ${randomCategory}`);
      return this.getRandomQuestion(randomCategory);
    }

    console.log('No matching category found, selecting random question');
    return this.getRandomQuestion();
  }
}

module.exports = new KnowledgeBaseService();
