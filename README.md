# 模拟面试AI系统

## 项目简介

模拟面试AI系统是一个帮助应聘者进行技术面试备考的智能系统。系统扮演"严厉的技术面试官"，基于应聘者的简历和面试题目开展连续技术追问，最终给出标准答案/参考思路，助力应聘者查漏补缺、提升面试能力。

### 项目目的

- **模拟真实面试**：通过AI扮演严厉的面试官，让应聘者体验真实面试场景
- **智能出题**：根据简历内容自动从题库中选择最相关的技术题目
- **递进式追问**：按照"基础概念→原理机制→实际场景→优化方案→踩坑经验→同类技术对比"的逻辑进行追问
- **查漏补缺**：通过标准答案/参考思路，帮助应聘者发现知识盲区
- **提升能力**：通过反复练习，提高技术面试应对能力

## 核心功能

### 1. 智能出题系统 ⭐
- 根据简历内容和应聘职位，自动从题库中选择最相关的题目
- 支持多种技术分类：Kafka、Redis、大模型
- 智能关键词匹配，精准定位技术栈
- 无需手动选择题目，一键开始面试

### 2. 面试官角色扮演
- 模拟严厉的技术面试官
- 全程聚焦技术层面提问
- 不闲聊、不敷衍、语气严肃
- 擅长捕捉回答漏洞、开展连续追问
- 不给予肯定性反馈，仅指出漏洞或继续追问

### 3. 递进式技术追问
- 严格遵循"基础概念→原理机制→实际场景→优化方案→踩坑经验→同类技术对比"的逻辑
- 结合简历中的技能、项目开展针对性提问
- 追问数量控制在3-5个/题
- 不重复、不跳跃、不偏门

### 4. 标准答案/参考思路输出
- **有标准答案的题目**：极简点评 + 完整标准答案 + 延伸考点
- **无标准答案的题目**：高质量参考思路 + 面试评分要点

### 5. 知识库管理
- 100道高质量面试题目
- 支持分类筛选和关键词搜索
- 支持手动选择题目
- 支持重新加载题库

## 技术架构

### 后端
- Node.js + Express
- 通义千问 qwen-flash 模型
- RESTful API设计
- 智能题目匹配算法

### 前端
- React 18
- Ant Design 5
- Axios
- 响应式设计

## 快速开始

### 环境要求
- Node.js >= 16
- npm >= 8
- 通义千问 API Key

### 1. 配置后端

```bash
cd backend
npm install
```

编辑 `.env` 文件，配置 API Key：
```
PORT=3004
OPENAI_API_KEY=your_qwen_api_key_here
OPENAI_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1
MODEL_NAME=qwen-flash
```

### 2. 配置前端

```bash
cd frontend
npm install
```

### 3. 启动服务

**方式一：使用启动脚本（推荐）**

```bash
# 终端1：启动后端
start-backend.bat

# 终端2：启动前端
start-frontend.bat
```

**方式二：手动启动**

```bash
# 终端1：启动后端
cd backend
node src/server.js

# 终端2：启动前端
cd frontend
npm start
```

### 4. 访问应用

打开浏览器访问：**http://localhost:3000**

## 使用流程

### 方式一：智能出题（推荐）⭐

#### 步骤1：填写基本信息
- 输入应聘职位（如：Java后端开发工程师、AI算法工程师）
- 粘贴个人简历（包含技能栈、项目经验、工作年限等）

#### 步骤2：开始智能面试
- 点击"开始智能面试"按钮
- 系统自动分析简历内容
- 系统自动匹配相关技术分类
- 系统自动选择最合适的题目
- 开始面试！

#### 步骤3：回答问题
- 认真回答面试官的问题
- 尽可能详细

#### 步骤4：持续对话
- 面试官根据回答进行递进式追问
- 直到您表示"不会"或无法继续回答

#### 步骤5：查看结果
- 系统给出标准答案/参考思路
- 查看点评和延伸考点
- 开始新的面试

### 方式二：手动选择题目

#### 步骤1：填写基本信息
- 输入应聘职位
- 粘贴个人简历

#### 步骤2：选择题目
- 切换到"手动选择"标签页
- 按分类筛选题目（Kafka、Redis、大模型）
- 搜索关键词
- 点击选择题目

#### 步骤3：开始面试
- 点击"开始面试"按钮
- 后续流程同智能出题模式

## 智能匹配规则

系统会根据简历中的关键词自动匹配题目分类：

| 分类 | 匹配关键词 |
|------|-----------|
| **Kafka** | kafka、消息队列、mq、消息中间件、stream |
| **Redis** | redis、缓存、cache、nosql |
| **大模型** | 大模型、llm、gpt、ai、人工智能、机器学习、nlp、langchain、rag、embedding |

### 示例

**简历内容**：
```
姓名：张三
工作年限：3年
技能栈：Java、Redis、Kafka、Spring Boot
项目经验：电商订单系统开发
```

**应聘职位**：Java后端开发工程师

**系统行为**：
- 检测到关键词：Java、Redis、Kafka
- 匹配分类：Redis、Kafka
- 自动选择：从 Redis 或 Kafka 分类中随机选择一道题目

## 题库统计

| 分类 | 题目数量 | 内容范围 |
|------|-----------|---------|
| **Kafka** | 20道 | 基本概念、架构设计、消息可靠性、性能优化、集群部署 |
| **Redis** | 46道 | 数据结构、持久化、主从复制、集群、分布式锁、缓存策略 |
| **大模型** | 34道 | RAG原理、LangChain、Embedding、提示工程、Agent开发 |
| **总计** | **100道** | 覆盖主流技术栈 |

## 项目结构

```
InterviewChatbot/
├── backend/                      # 后端服务
│   ├── src/
│   │   ├── server.js            # 服务器入口
│   │   ├── routes/
│   │   │   ├── interview.js    # 面试API路由
│   │   │   └── knowledgeBase.js # 知识库API路由
│   │   └── services/
│   │       ├── interviewService.js    # 面试核心逻辑
│   │       ├── openaiService.js      # AI服务封装
│   │       ├── knowledgeBaseService.js # 知识库管理
│   │       └── questionParser.js     # 题目解析器
│   ├── data/
│   │   └── questions.json     # 缓存的题目数据
│   ├── package.json
│   └── .env                # 环境变量配置
├── frontend/                     # 前端应用
│   ├── src/
│   │   ├── components/
│   │   │   ├── InterviewSetup.js        # 面试设置页面
│   │   │   ├── InterviewSession.js      # 面试对话页面
│   │   │   └── KnowledgeBaseSelector.js # 知识库选择器
│   │   ├── services/
│   │   │   └── api.js         # API调用封装
│   │   ├── App.js              # 主应用
│   │   └── index.js           # 入口文件
│   ├── public/
│   └── package.json
├── problem/                      # 题目文件目录
│   ├── kafka题目.txt           # Kafka题目
│   ├── redis题目.txt           # Redis题目
│   └── 大模型题目.txt          # 大模型题目
├── README.md                     # 项目说明
├── AUTO_QUESTION.md             # 智能出题说明
├── KNOWLEDGE_BASE.md           # 知识库说明
├── EXAMPLES.md                 # 使用示例
├── start-backend.bat            # 后端启动脚本
└── start-frontend.bat           # 前端启动脚本
```

## API接口

### 开始面试（智能出题）
```
POST /api/interview/start
Content-Type: application/json

{
  "resume": "简历内容...",
  "jobTitle": "Java后端开发工程师",
  "autoSelectQuestion": true
}
```

### 开始面试（手动选择）
```
POST /api/interview/start
Content-Type: application/json

{
  "resume": "简历内容...",
  "jobTitle": "Java后端开发工程师",
  "question": "Redis 的持久化机制有哪些？",
  "hasAnswer": true
}
```

### 提交回答
```
POST /api/interview/answer
Content-Type: application/json

{
  "sessionId": "会话ID",
  "answer": "应聘者回答"
}
```

### 查询会话
```
GET /api/interview/session/:sessionId
```

### 知识库接口

#### 获取所有题目
```
GET /api/knowledge/questions?category=Redis&search=持久化
```

#### 获取分类列表
```
GET /api/knowledge/questions/categories
```

#### 获取随机题目
```
GET /api/knowledge/questions/random?category=Kafka
```

#### 重新加载知识库
```
POST /api/knowledge/reload
```

## 核心特性

- ✅ 智能出题：根据简历自动选择最相关的题目
- ✅ 严厉专业的面试官形象
- ✅ 递进式追问逻辑
- ✅ 结合简历的针对性提问
- ✅ 支持有/无标准答案两类题目
- ✅ 实时对话交互
- ✅ 专业的答案输出
- ✅ 清晰的界面设计
- ✅ 100道高质量面试题目
- ✅ 支持多种技术分类

## 使用建议

1. **完善简历信息**：简历越详细，智能匹配越准确
2. **真实模拟**：认真回答每个问题，不要敷衍
3. **记录笔记**：面试结束后，记录不懂的知识点
4. **多次练习**：多练习不同题目，全面提升
5. **结合答案**：看完标准答案后，反思自己的不足
6. **循序渐进**：从基础题目开始，逐步提高难度

## 常见问题

### Q: 如何获取通义千问 API Key？

A: 访问阿里云官网（https://dashscope.aliyun.com/），注册账号后获取 API Key。

### Q: 智能出题和手动选择有什么区别？

A: 智能出题会根据简历自动选择题目，更贴近真实面试；手动选择可以指定特定题目，适合针对性练习。

### Q: 系统如何选择题目？

A: 系统会分析简历内容，提取关键词，匹配到对应的题目分类，然后从匹配的分类中随机选择一道题目。

### Q: 如果简历中没有匹配的关键词怎么办？

A: 如果没有匹配到任何分类，系统会从所有题目中随机选择一道。

### Q: 可以指定练习某个分类的题目吗？

A: 可以！切换到"手动选择"标签页，可以按分类筛选题目。

### Q: 如何添加新的题目？

A: 在 `problem/` 目录下添加 `.txt` 文件，按照标准格式添加题目，然后点击"重新加载"按钮。

### Q: 面试官会给出肯定性反馈吗？

A: 不会。面试官扮演严厉的角色，不会说"回答正确"或"说得好"，只会指出漏洞或继续追问。

### Q: 追问会一直进行吗？

A: 不会。追问数量控制在3-5个/题，当您表示"不会"或无法继续回答时，面试结束。

### Q: 系统支持哪些技术分类？

A: 目前支持 Kafka、Redis、大模型三个分类，共100道题目。可以通过添加题目文件扩展更多分类。

## 注意事项

1. 需要配置有效的通义千问 API Key
2. 面试官不会给予肯定性反馈
3. 追问会逐步加深难度
4. 建议真实模拟面试场景
5. 系统仅用于备考练习，非真实面试
6. 智能出题依赖简历内容，建议填写详细

## 文档索引

- [README.md](file:///E:/Project/InterviewChatbot/README.md) - 项目说明（本文件）
- [AUTO_QUESTION.md](file:///E:/Project/InterviewChatbot/AUTO_QUESTION.md) - 智能出题详细说明
- [KNOWLEDGE_BASE.md](file:///E:/Project/InterviewChatbot/KNOWLEDGE_BASE.md) - 知识库管理说明
- [EXAMPLES.md](file:///E:/Project/InterviewChatbot/EXAMPLES.md) - 使用示例

## 许可证

MIT License
