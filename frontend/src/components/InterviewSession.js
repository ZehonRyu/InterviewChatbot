import React, { useState, useRef, useEffect } from 'react';
import { Card, Input, Button, Space, Typography, message, Tag, Divider } from 'antd';
import { SendOutlined, RobotOutlined, UserOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { Title, Text, Paragraph } = Typography;

const InterviewSession = ({ sessionId, initialQuestion, jobTitle, question, onEnd }) => {
  const [messages, setMessages] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const [finalAnswer, setFinalAnswer] = useState(null);
  const [isEnded, setIsEnded] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (initialQuestion) {
      setMessages([{
        role: 'interviewer',
        content: initialQuestion,
        timestamp: new Date()
      }]);
    }
  }, [initialQuestion]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!currentInput.trim()) {
      message.warning('请输入您的回答');
      return;
    }

    const userMessage = {
      role: 'user',
      content: currentInput,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentInput('');
    setLoading(true);

    try {
      const { interviewAPI } = await import('../services/api');
      const response = await interviewAPI.submitAnswer({
        sessionId,
        answer: currentInput
      });

      if (response.isFinal) {
        setFinalAnswer(response.finalAnswer);
        setIsEnded(true);
        setMessages(prev => [...prev, {
          role: 'interviewer',
          content: '面试结束，以下是标准答案/参考思路：',
          timestamp: new Date()
        }]);
      } else {
        setQuestionCount(response.questionCount || questionCount + 1);
        setMessages(prev => [...prev, {
          role: 'interviewer',
          content: response.question,
          timestamp: new Date()
        }]);
      }
    } catch (error) {
      message.error('提交回答失败，请重试');
      console.error('Submit answer error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const renderFinalAnswer = () => {
    if (!finalAnswer) return null;

    const sections = finalAnswer.split(/【(.*?)】/).filter(s => s.trim());
    
    return (
      <Card 
        title={<Space><CheckCircleOutlined style={{ color: '#52c41a' }} /><span>面试结果</span></Space>}
        style={{ marginTop: 20 }}
      >
        {sections.map((section, index) => {
          if (index % 2 === 0) {
            return (
              <div key={index} style={{ marginBottom: 16 }}>
                <Title level={5}>{section}</Title>
              </div>
            );
          } else {
            return (
              <Paragraph key={index} style={{ marginLeft: 16, marginBottom: 16 }}>
                {section.trim()}
              </Paragraph>
            );
          }
        })}
        <Button type="primary" onClick={onEnd} block style={{ marginTop: 20 }}>
          开始新的面试
        </Button>
      </Card>
    );
  };

  return (
    <div style={{ maxWidth: 900, margin: '20px auto', padding: '0 20px' }}>
      <Card>
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              <Title level={4} style={{ margin: 0 }}>面试进行中</Title>
              <Tag color="blue">{jobTitle}</Tag>
            </Space>
            {questionCount > 0 && (
              <Tag color="orange">已提问 {questionCount} 次</Tag>
            )}
          </div>

          <div style={{ 
            maxHeight: '500px', 
            overflowY: 'auto', 
            padding: '16px',
            backgroundColor: '#fafafa',
            borderRadius: '8px',
            border: '1px solid #f0f0f0'
          }}>
            {messages.map((msg, index) => (
              <div key={index} style={{ marginBottom: 16 }}>
                <div style={{ marginBottom: 8 }}>
                  <Space>
                    {msg.role === 'interviewer' ? (
                      <Tag icon={<RobotOutlined />} color="red">面试官</Tag>
                    ) : (
                      <Tag icon={<UserOutlined />} color="blue">应聘者</Tag>
                    )}
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {msg.timestamp.toLocaleTimeString()}
                    </Text>
                  </Space>
                </div>
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  backgroundColor: msg.role === 'interviewer' ? '#fff1f0' : '#e6f7ff',
                  borderLeft: `4px solid ${msg.role === 'interviewer' ? '#ff4d4f' : '#1890ff'}`
                }}>
                  <Text>{msg.content}</Text>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {!isEnded && (
            <Space.Compact style={{ width: '100%' }}>
              <TextArea
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="请输入您的回答（按 Enter 发送，Shift + Enter 换行）..."
                rows={3}
                disabled={loading}
              />
              <Button 
                type="primary" 
                icon={<SendOutlined />} 
                onClick={handleSubmit}
                loading={loading}
                style={{ height: 'auto' }}
              >
                发送
              </Button>
            </Space.Compact>
          )}

          <Divider />

          <div>
            <Text strong>当前题目：</Text>
            <Paragraph style={{ marginTop: 8, color: '#666' }}>{question}</Paragraph>
          </div>
        </Space>
      </Card>

      {renderFinalAnswer()}
    </div>
  );
};

export default InterviewSession;
