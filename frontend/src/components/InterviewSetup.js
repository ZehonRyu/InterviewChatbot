import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, Space, Alert, Tabs } from 'antd';
import { UserOutlined, FileTextOutlined, ThunderboltOutlined, BookOutlined } from '@ant-design/icons';
import KnowledgeBaseSelector from './KnowledgeBaseSelector';

const { Title, Text, Paragraph } = Typography;

const InterviewSetup = ({ onStart }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [inputMode, setInputMode] = useState('auto');
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const submitData = {
        ...values,
        autoSelectQuestion: inputMode === 'auto'
      };
      await onStart(submitData);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectQuestion = (question) => {
    setSelectedQuestion(question);
    form.setFieldsValue({
      question: question.question,
      hasAnswer: question.hasAnswer ? '有标准答案' : '无标准答案'
    });
  };

  const handleModeChange = (mode) => {
    setInputMode(mode);
    setSelectedQuestion(null);
    form.setFieldsValue({ question: '', hasAnswer: '' });
  };

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 20px' }}>
      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <Title level={2}>模拟面试AI系统</Title>
            <Text type="secondary">严厉的技术面试官，助你查漏补缺</Text>
          </div>

          <Alert
            message="使用说明"
            description={
              <div>
                <Paragraph style={{ marginBottom: 8 }}>
                  <strong>智能出题模式（推荐）</strong>：系统会根据您的简历和职位，自动从题库中选择最合适的题目进行面试。
                </Paragraph>
                <Paragraph style={{ marginBottom: 0 }}>
                  <strong>手动选择模式</strong>：您可以手动选择或输入题目。
                </Paragraph>
              </div>
            }
            type="info"
            showIcon
          />

          <Tabs
            activeKey={inputMode}
            onChange={handleModeChange}
            items={[
              {
                key: 'auto',
                label: (
                  <span>
                    <ThunderboltOutlined />
                    智能出题
                  </span>
                ),
                children: (
                  <div>
                    <Alert
                      message="智能出题"
                      description="系统将根据您的简历内容和应聘职位，自动从题库中选择最相关的技术题目进行面试。"
                      type="success"
                      showIcon
                      style={{ marginBottom: 24 }}
                    />

                    <Form
                      form={form}
                      layout="vertical"
                      onFinish={handleSubmit}
                    >
                      <Form.Item
                        label="应聘职位"
                        name="jobTitle"
                        rules={[{ required: true, message: '请输入应聘职位' }]}
                      >
                        <Input 
                          prefix={<UserOutlined />} 
                          placeholder="例如：前端开发工程师、Java后端开发工程师、AI算法工程师" 
                          size="large"
                        />
                      </Form.Item>

                      <Form.Item
                        label="个人简历"
                        name="resume"
                        rules={[{ required: true, message: '请输入个人简历' }]}
                      >
                        <Input.TextArea
                          prefix={<FileTextOutlined />}
                          placeholder="请粘贴您的简历内容，包括技能栈、项目经验、工作年限等核心信息。系统会根据这些信息智能选择最合适的面试题目。"
                          rows={10}
                          showCount
                          maxLength={5000}
                        />
                      </Form.Item>

                      <Form.Item>
                        <Button 
                          type="primary" 
                          htmlType="submit" 
                          size="large" 
                          loading={loading}
                          block
                          icon={<ThunderboltOutlined />}
                        >
                          开始智能面试
                        </Button>
                      </Form.Item>
                    </Form>

                    <div style={{ marginTop: 16, padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
                      <Text strong>支持的题目分类：</Text>
                      <div style={{ marginTop: 8, display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {['Kafka', 'Redis', '大模型'].map(tag => (
                          <span key={tag} style={{
                            padding: '4px 12px',
                            background: '#e6f7ff',
                            color: '#1890ff',
                            borderRadius: '4px',
                            fontSize: '12px'
                          }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Text type="secondary" style={{ fontSize: '12px', display: 'block', marginTop: 8 }}>
                        系统会根据您的简历自动匹配相关分类的题目
                      </Text>
                    </div>
                  </div>
                )
              },
              {
                key: 'manual',
                label: (
                  <span>
                    <BookOutlined />
                    手动选择
                  </span>
                ),
                children: (
                  <div>
                    <Form
                      form={form}
                      layout="vertical"
                      onFinish={handleSubmit}
                    >
                      <Form.Item
                        label="应聘职位"
                        name="jobTitle"
                        rules={[{ required: true, message: '请输入应聘职位' }]}
                      >
                        <Input 
                          prefix={<UserOutlined />} 
                          placeholder="例如：前端开发工程师、Java后端开发工程师" 
                          size="large"
                        />
                      </Form.Item>

                      <Form.Item
                        label="个人简历"
                        name="resume"
                        rules={[{ required: true, message: '请输入个人简历' }]}
                      >
                        <Input.TextArea
                          prefix={<FileTextOutlined />}
                          placeholder="请粘贴您的简历内容，包括技能栈、项目经验、工作年限等核心信息..."
                          rows={6}
                          showCount
                          maxLength={5000}
                        />
                      </Form.Item>
                    </Form>

                    <div style={{ marginBottom: 16 }}>
                      <Text strong>从知识库选择题目：</Text>
                    </div>

                    <KnowledgeBaseSelector onSelectQuestion={handleSelectQuestion} />

                    {selectedQuestion && (
                      <div style={{ marginTop: 16 }}>
                        <Alert
                          message="已选择题目"
                          description={selectedQuestion.question}
                          type="success"
                          showIcon
                          action={
                            <Button size="small" onClick={() => setSelectedQuestion(null)}>
                              取消选择
                            </Button>
                          }
                        />
                        <div style={{ marginTop: 16 }}>
                          <Button 
                            type="primary" 
                            size="large" 
                            loading={loading}
                            block
                            onClick={() => form.submit()}
                          >
                            开始面试
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              }
            ]}
          />
        </Space>
      </Card>
    </div>
  );
};

export default InterviewSetup;
