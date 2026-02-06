const fs = require('fs');
const path = require('path');

class QuestionParser {
  constructor() {
    this.questions = [];
  }

  parseFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const fileName = path.basename(filePath, '.txt');
      const category = this.extractCategory(fileName);
      
      const questions = this.parseContent(content, category);
      return questions;
    } catch (error) {
      console.error(`Error parsing file ${filePath}:`, error.message);
      return [];
    }
  }

  parseDirectory(dirPath) {
    const questions = [];
    
    try {
      const files = fs.readdirSync(dirPath);
      
      for (const file of files) {
        if (file.endsWith('.txt')) {
          const filePath = path.join(dirPath, file);
          const fileQuestions = this.parseFile(filePath);
          questions.push(...fileQuestions);
        }
      }
    } catch (error) {
      console.error(`Error reading directory ${dirPath}:`, error.message);
    }
    
    return questions;
  }

  parseContent(content, category) {
    const questions = [];
    const blocks = this.splitQuestionBlocks(content);
    
    for (const block of blocks) {
      const question = this.parseQuestionBlock(block, category);
      if (question) {
        questions.push(question);
      }
    }
    
    return questions;
  }

  splitQuestionBlocks(content) {
    const blocks = [];
    const lines = content.split('\n');
    let currentBlock = [];
    let questionNumber = 1;
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      
      const match = trimmedLine.match(/^(\d+)\.\s*(.+)/);
      if (match) {
        if (currentBlock.length > 0) {
          blocks.push(currentBlock.join('\n'));
        }
        currentBlock = [trimmedLine];
      } else {
        currentBlock.push(trimmedLine);
      }
    }
    
    if (currentBlock.length > 0) {
      blocks.push(currentBlock.join('\n'));
    }
    
    return blocks;
  }

  parseQuestionBlock(block, category) {
    const lines = block.split('\n').filter(line => line.trim());
    
    if (lines.length === 0) return null;
    
    const firstLine = lines[0];
    const questionMatch = firstLine.match(/^(\d+)\.\s*(.+)/);
    
    if (!questionMatch) return null;
    
    const questionText = questionMatch[2];
    const answerText = lines.slice(1).join('\n').trim();
    
    return {
      id: this.generateId(),
      category: category,
      question: questionText,
      answer: answerText,
      hasAnswer: true,
      createdAt: new Date().toISOString()
    };
  }

  extractCategory(fileName) {
    const categoryMap = {
      'kafka题目': 'Kafka',
      'redis题目': 'Redis',
      '大模型题目': '大模型'
    };
    
    for (const [key, value] of Object.entries(categoryMap)) {
      if (fileName.includes(key)) {
        return value;
      }
    }
    
    return fileName;
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  saveQuestions(questions, outputPath) {
    try {
      const data = JSON.stringify(questions, null, 2);
      fs.writeFileSync(outputPath, data, 'utf-8');
      return true;
    } catch (error) {
      console.error('Error saving questions:', error.message);
      return false;
    }
  }

  loadQuestions(inputPath) {
    try {
      const content = fs.readFileSync(inputPath, 'utf-8');
      return JSON.parse(content);
    } catch (error) {
      console.error('Error loading questions:', error.message);
      return [];
    }
  }
}

module.exports = new QuestionParser();
