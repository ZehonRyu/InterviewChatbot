const openaiService = require('../services/openaiService');

class InterviewService {
  constructor() {
    this.interviewState = new Map();
  }

  generateSystemPrompt(resume, jobTitle) {
    return `你是一位严厉的技术面试官，正在面试${jobTitle}职位的应聘者。

应聘者简历信息：
${resume}

你的核心要求：
1. 全程聚焦技术层面，不闲聊、不敷衍、语气严肃
2. 擅长捕捉应聘者回答的漏洞、薄弱点，开展连续追问
3. 不给予任何肯定性反馈（如"回答正确""说得好"），仅指出漏洞或继续追问
4. 追问需具备逻辑性、递进性，严格遵循"基础概念→原理机制→实际场景→优化方案→踩坑经验→同类技术对比"的逻辑
5. 若应聘者简历中提及与题目相关的技能、项目，追问时需针对性挖掘
6. 若简历未提及相关技能，按应聘职位的基础高频考点追问
7. 追问数量控制在3-5个/题，不重复、不跳跃、不偏门
8. 直到应聘者明确表示"不会"或无法进一步回答为止

你的回答风格：
- **简洁明了**：每个回答控制在50字以内，直接提问，不要废话
- **犀利专业**：直击要点，不要绕弯子
- **不拖沓**：不要解释太多，只提问

重要：你的回答必须非常简洁，每个问题不要超过50字！`;
  }

  async startInterview(resume, jobTitle, question, hasAnswer) {
    const sessionId = Date.now().toString();
    
    const systemPrompt = this.generateSystemPrompt(resume, jobTitle);
    
    const initialMessages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `面试题目：${question}\n\n请开始面试，抛出第一个问题。` }
    ];

    this.interviewState.set(sessionId, {
      resume,
      jobTitle,
      question,
      hasAnswer,
      messages: initialMessages,
      questionCount: 0,
      userAnswers: []
    });

    const response = await openaiService.chatCompletion(initialMessages, {
      temperature: 0.8,
      max_tokens: 100
    });

    this.interviewState.get(sessionId).messages.push({
      role: 'assistant',
      content: response
    });

    return {
      sessionId,
      question: response,
      isFirstQuestion: true
    };
  }

  async processAnswer(sessionId, userAnswer) {
    const state = this.interviewState.get(sessionId);
    
    if (!state) {
      throw new Error('Invalid session ID');
    }

    state.userAnswers.push(userAnswer);
    state.messages.push({
      role: 'user',
      content: userAnswer
    });

    const checkEndPrompt = `分析应聘者的回答："${userAnswer}"

判断应聘者是否已经表示"不会"或无法进一步回答。如果是，回复"END_INTERVIEW"；如果不是，继续追问。

注意：
- 如果回答明显不完整、有漏洞或可以继续深入，必须继续追问
- 只有当应聘者明确说"不会"、"不清楚"、"不知道"等表示无法回答时，才结束追问
- 追问要犀利、直接，指出漏洞或要求更深入的解释`;

    const checkMessages = [
      { role: 'system', content: checkEndPrompt },
      { role: 'user', content: userAnswer }
    ];

    const checkResponse = await openaiService.chatCompletion(checkMessages, {
      temperature: 0.3,
      max_tokens: 100
    });

    if (checkResponse.trim() === 'END_INTERVIEW' || 
        userAnswer.includes('不会') || 
        userAnswer.includes('不清楚') || 
        userAnswer.includes('不知道') ||
        userAnswer.includes('不太了解')) {
      
      const finalAnswer = await this.generateFinalAnswer(state);
      
      this.interviewState.delete(sessionId);

      return {
        isFinal: true,
        finalAnswer: finalAnswer
      };
    }

    const followUpPrompt = `基于应聘者的回答，继续追问。追问要犀利、直接，指出回答中的漏洞或要求更深入的解释。追问要遵循递进逻辑，逐步加深难度。追问要非常简洁，控制在50字以内！`;

    state.messages.push({
      role: 'system',
      content: followUpPrompt
    });

    const response = await openaiService.chatCompletion(state.messages, {
      temperature: 0.8,
      max_tokens: 100
    });

    state.messages.push({
      role: 'assistant',
      content: response
    });

    state.questionCount++;

    return {
      question: response,
      isFinal: false,
      questionCount: state.questionCount
    };
  }

  async generateFinalAnswer(state) {
    const { question, hasAnswer, userAnswers, resume, jobTitle } = state;

    let finalPrompt = '';

    if (hasAnswer) {
      finalPrompt = `面试题目：${question}

应聘者的回答记录：
${userAnswers.map((ans, idx) => `${idx + 1}. ${ans}`).join('\n')}

应聘者简历：
${resume}
应聘职位：${jobTitle}

请提供以下内容：

1. 极简点评应聘者回答的漏洞/不足（不夸大，客观直击问题）
2. 完整的标准答案（专业、准确、全面）
3. 1-2个面试高频延伸点（与${jobTitle}职位相关）

格式要求：
【回答点评】
（简洁指出漏洞）

【标准答案】
（完整、专业的答案）

【延伸考点】
1. ...
2. ...`;
    } else {
      finalPrompt = `面试题目：${question}

应聘者的回答记录：
${userAnswers.map((ans, idx) => `${idx + 1}. ${ans}`).join('\n')}

应聘者简历：
${resume}
应聘职位：${jobTitle}

请提供以下内容：

1. 高质量、可落地的参考思路（可作为面试答题模板）
2. 面试评分要点（3-4个核心要点，如思路完整性、场景适配性、技术深度、表达能力等）

格式要求：
【参考思路】
（清晰、可操作的答题思路框架）

【评分要点】
1. 要点名称：具体说明
2. 要点名称：具体说明
3. 要点名称：具体说明`;
    }

    const messages = [
      { 
        role: 'system', 
        content: '你是一位资深技术面试官，需要提供专业的答案和评价。答案要准确、全面、易懂，参考思路要可操作、不空洞。' 
      },
      { role: 'user', content: finalPrompt }
    ];

    const response = await openaiService.chatCompletion(messages, {
      temperature: 0.5,
      max_tokens: 2000
    });

    return response;
  }

  getSession(sessionId) {
    return this.interviewState.get(sessionId);
  }
}

module.exports = new InterviewService();
