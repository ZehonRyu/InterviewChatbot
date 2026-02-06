# 知识库功能使用说明

## 功能概述

知识库功能允许您从 `problem` 文件夹中的题目文件中选择面试题目，无需手动输入。系统会自动解析题目文件，并提供分类、搜索、筛选等功能。

## 支持的题目分类

目前支持以下分类：
- **Kafka**：消息队列相关题目
- **Redis**：缓存数据库相关题目
- **大模型**：大语言模型、RAG、LangChain等相关题目

## 题目文件格式

题目文件位于 `problem/` 目录下，格式为 `.txt` 文件。每个题目以数字编号开头，格式如下：

```
1. 题目问题？

题目答案内容...
```

## API 接口

### 1. 获取所有题目
```
GET /api/knowledge/questions
```

参数：
- `category` (可选)：按分类筛选，如 `?category=Redis`
- `search` (可选)：搜索关键词，如 `?search=持久化`

响应：
```json
{
  "success": true,
  "data": [
    {
      "id": "ml9s3eu19aj7bwqccf8",
      "category": "Redis",
      "question": "Redis 主从复制的实现原理是什么？",
      "answer": "Redis 主从复制通过数据同步实现...",
      "hasAnswer": true,
      "createdAt": "2026-02-06T..."
    }
  ],
  "total": 46
}
```

### 2. 获取分类列表
```
GET /api/knowledge/questions/categories
```

响应：
```json
{
  "success": true,
  "data": ["Kafka", "Redis", "大模型"]
}
```

### 3. 获取随机题目
```
GET /api/knowledge/questions/random
```

参数：
- `category` (可选)：指定分类，如 `?category=Kafka`

### 4. 获取指定题目
```
GET /api/knowledge/questions/:id
```

### 5. 重新加载知识库
```
POST /api/knowledge/reload
```

当 `problem/` 目录下的题目文件更新后，调用此接口重新加载。

## 前端使用

### 1. 打开面试设置页面

访问 http://localhost:3000，进入面试设置页面。

### 2. 选择"知识库选择"标签

点击"知识库选择"标签页，系统会显示所有可用题目。

### 3. 筛选和搜索题目

- **按分类筛选**：使用下拉菜单选择分类（Kafka、Redis、大模型）
- **搜索题目**：在搜索框中输入关键词，实时搜索题目

### 4. 选择题目

点击任意题目卡片，题目会自动填充到表单中。

### 5. 填写其他信息

- 应聘职位
- 个人简历

### 6. 开始面试

点击"开始面试"按钮，系统将使用选定的题目开始面试。

## 添加新题目

### 方法一：添加到现有文件

1. 打开 `problem/` 目录下的对应 `.txt` 文件
2. 按照格式添加新题目
3. 保存文件
4. 在前端点击"重新加载"按钮

### 方法二：创建新文件

1. 在 `problem/` 目录下创建新的 `.txt` 文件
2. 按照格式添加题目
3. 文件名应包含分类信息，如 `mongodb题目.txt`
4. 保存文件
5. 在前端点击"重新加载"按钮

## 题目格式示例

```
1. Redis 的持久化机制有哪些？

RDB（Redis Database）：定时生成内存快照，保存为二进制文件。恢复速度快，但可能丢失最后一次快照之后的数据。

AOF（Append Only File）：记录每次写操作命令，以追加方式写入文件。数据丢失少，但文件体积大，恢复速度慢。

可以同时开启两种持久化方式，Redis重启时会优先加载AOF文件。

2. Redis 为什么这么快？

基于内存操作：数据存储在内存中，读写速度快。

单线程模型：避免上下文切换和竞争条件，保证了原子性操作。

高效的数据结构：如跳表、哈希表、压缩列表等，优化了数据存储和访问。

I/O多路复用：使用epoll、kqueue等机制，实现高并发连接处理。
```

## 注意事项

1. **题目编号**：每个题目必须以数字开头，格式为 `数字. 空格 题目`
2. **答案内容**：答案从题目的下一行开始，可以包含多行
3. **分类识别**：系统根据文件名自动识别分类，建议文件名包含分类关键词
4. **重新加载**：修改题目文件后，需要点击"重新加载"按钮才能生效
5. **缓存机制**：首次加载后会缓存到 `backend/data/questions.json`，提高加载速度

## 常见问题

### Q: 如何添加新的题目分类？

A: 创建新的 `.txt` 文件，文件名包含新的分类名称即可。例如 `elasticsearch题目.txt`。

### Q: 题目没有正确解析怎么办？

A: 检查题目格式是否正确，确保每个题目以数字开头，题目和答案之间有空行。

### Q: 如何删除题目？

A: 直接编辑对应的 `.txt` 文件，删除不需要的题目，然后点击"重新加载"按钮。

### Q: 知识库数据存储在哪里？

A: 解析后的题目数据存储在 `backend/data/questions.json` 文件中。

### Q: 如何批量导入题目？

A: 将题目整理成标准格式，保存到 `problem/` 目录下的 `.txt` 文件中，然后点击"重新加载"按钮。

## 技术实现

### 后端

- **题目解析器**：`backend/src/services/questionParser.js`
- **知识库服务**：`backend/src/services/knowledgeBaseService.js`
- **API 路由**：`backend/src/routes/knowledgeBase.js`

### 前端

- **API 封装**：`frontend/src/services/api.js`
- **知识库选择器**：`frontend/src/components/KnowledgeBaseSelector.js`
- **面试设置页面**：`frontend/src/components/InterviewSetup.js`
