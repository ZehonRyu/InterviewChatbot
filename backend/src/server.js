require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const interviewRoutes = require('./routes/interview');
const knowledgeBaseRoutes = require('./routes/knowledgeBase');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/interview', interviewRoutes);
app.use('/api/knowledge', knowledgeBaseRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Interview Chatbot Backend is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
