# 模拟面试AI系统 - 后端

## 功能说明

后端服务提供面试相关的API接口，包括：
- 开始面试：接收简历、职位、题目信息，初始化面试会话
- 处理回答：接收应聘者回答，生成递进式追问或最终答案
- 查询会话：获取面试会话状态

## 技术栈

- Node.js + Express
- OpenAI API
- CORS支持

## 安装依赖

```bash
npm install
```

## 配置环境变量

复制 `.env.example` 为 `.env`，并配置：
```
PORT=3001
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
```

## 启动服务

开发模式：
```bash
npm run dev
```

生产模式：
```bash
npm start
```

## API接口

### 1. 开始面试
```
POST /api/interview/start
```

请求体：
```json
{
  "resume": "应聘者简历内容",
  "jobTitle": "职位名称",
  "question": "面试题目",
  "hasAnswer": true
}
```

响应：
```json
{
  "sessionId": "1234567890",
  "question": "第一个问题",
  "isFirstQuestion": true
}
```

### 2. 提交回答
```
POST /api/interview/answer
```

请求体：
```json
{
  "sessionId": "1234567890",
  "answer": "应聘者回答"
}
```

响应（继续追问）：
```json
{
  "question": "追问问题",
  "isFinal": false,
  "questionCount": 1
}
```

响应（结束面试）：
```json
{
  "isFinal": true,
  "finalAnswer": "标准答案/参考思路"
}
```

### 3. 查询会话
```
GET /api/interview/session/:sessionId
```

## 核心逻辑

1. **面试官角色扮演**：通过系统Prompt定义严厉、专业的面试官形象
2. **递进式追问**：基于"基础概念→原理机制→实际场景→优化方案→踩坑经验→同类技术对比"的逻辑链
3. **答案生成**：根据题目类型（有/无标准答案）生成不同的输出格式
