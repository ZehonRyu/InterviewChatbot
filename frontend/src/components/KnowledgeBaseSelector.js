import React, { useState, useEffect } from 'react';
import { Card, List, Tag, Input, Select, Button, Space, Typography, Empty, Spin, message, Divider } from 'antd';
import { SearchOutlined, ReloadOutlined, BookOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const KnowledgeBaseSelector = ({ onSelectQuestion }) => {
  const [questions, setQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filteredQuestions, setFilteredQuestions] = useState([]);

  useEffect(() => {
    loadKnowledgeBase();
  }, []);

  useEffect(() => {
    filterQuestions();
  }, [questions, selectedCategory, searchKeyword]);

  const loadKnowledgeBase = async () => {
    setLoading(true);
    try {
      const { knowledgeAPI } = await import('../services/api');
      
      const [questionsRes, categoriesRes] = await Promise.all([
        knowledgeAPI.getQuestions(),
        knowledgeAPI.getCategories()
      ]);

      if (questionsRes.success) {
        setQuestions(questionsRes.data);
      }
      if (categoriesRes.success) {
        setCategories(categoriesRes.data);
      }
    } catch (error) {
      message.error('加载知识库失败：' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterQuestions = () => {
    let filtered = [...questions];

    if (selectedCategory) {
      filtered = filtered.filter(q => q.category === selectedCategory);
    }

    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(q => 
        q.question.toLowerCase().includes(keyword) ||
        q.category.toLowerCase().includes(keyword)
      );
    }

    setFilteredQuestions(filtered);
  };

  const handleReload = async () => {
    setLoading(true);
    try {
      const { knowledgeAPI } = await import('../services/api');
      const result = await knowledgeAPI.reloadKnowledgeBase();
      
      if (result.success) {
        message.success(`知识库已重新加载，共 ${result.total} 道题目`);
        await loadKnowledgeBase();
      }
    } catch (error) {
      message.error('重新加载知识库失败：' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuestionSelect = (question) => {
    if (onSelectQuestion) {
      onSelectQuestion(question);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Kafka': 'blue',
      'Redis': 'red',
      '大模型': 'green'
    };
    return colors[category] || 'default';
  };

  return (
    <div style={{ maxWidth: 900, margin: '20px auto', padding: '0 20px' }}>
      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              <BookOutlined style={{ fontSize: 24, color: '#1890ff' }} />
              <Title level={3} style={{ margin: 0 }}>知识库题目</Title>
            </Space>
            <Button 
              icon={<ReloadOutlined />} 
              onClick={handleReload}
              loading={loading}
            >
              重新加载
            </Button>
          </div>

          <Space style={{ width: '100%' }} wrap>
            <Select
              placeholder="选择分类"
              style={{ width: 200 }}
              allowClear
              onChange={setSelectedCategory}
              value={selectedCategory}
            >
              {categories.map(category => (
                <Option key={category} value={category}>
                  {category}
                </Option>
              ))}
            </Select>

            <Search
              placeholder="搜索题目"
              allowClear
              style={{ width: 300 }}
              onSearch={setSearchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              prefix={<SearchOutlined />}
            />
          </Space>

          <Divider />

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <Spin size="large" />
            </div>
          ) : filteredQuestions.length === 0 ? (
            <Empty description="暂无题目" />
          ) : (
            <List
              dataSource={filteredQuestions}
              renderItem={(item, index) => (
                <List.Item
                  key={item.id}
                  style={{ 
                    cursor: 'pointer',
                    padding: '16px',
                    borderRadius: '8px',
                    transition: 'all 0.3s',
                    border: '1px solid #f0f0f0',
                    marginBottom: '12px'
                  }}
                  onClick={() => handleQuestionSelect(item)}
                  hoverable
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f5f5f5';
                    e.currentTarget.style.borderColor = '#1890ff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = '#f0f0f0';
                  }}
                >
                  <List.Item.Meta
                    avatar={
                      <div style={{ 
                        width: 40, 
                        height: 40, 
                        borderRadius: '50%', 
                        background: '#1890ff', 
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold'
                      }}>
                        {index + 1}
                      </div>
                    }
                    title={
                      <Space>
                        <Text strong>{item.question}</Text>
                        <Tag color={getCategoryColor(item.category)}>
                          {item.category}
                        </Tag>
                      </Space>
                    }
                    description={
                      <Text type="secondary" ellipsis={{ tooltip: item.answer }}>
                        {item.answer.substring(0, 100)}...
                      </Text>
                    }
                  />
                </List.Item>
              )}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total) => `共 ${total} 道题目`
              }}
            />
          )}
        </Space>
      </Card>
    </div>
  );
};

export default KnowledgeBaseSelector;
