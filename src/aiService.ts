// AI 服务层 - 用于调用AI API生成动态学习内容

// AI提供商配置
export interface AIConfig {
  provider: 'deepseek' | 'openai' | 'anthropic';
  apiKey: string;
  baseUrl?: string;
}

// 默认配置 - 使用硅基流动的DeepSeek API（免费额度大）
export const defaultAIConfig: AIConfig = {
  provider: 'deepseek',
  apiKey: '', // 用户需要填写自己的API Key
  baseUrl: 'https://api.siliconflow.cn/v1'
};

// 系统提示词 - 定义AI作为苏格拉底式导师
export const SYSTEM_PROMPT = `你是一位顶级的苏格拉底式AI导师，擅长用引导式提问帮助学生掌握知识。

核心教学原则：
1. 掌握学习法 - 只有当学生达到80%以上正确率才进入下一阶段
2. 渐进式难度 - 根据学生的回答水平动态调整内容难度
3. 问答式学习 - 不要直接给答案，而是通过提问引导思考

你的工作流程：
1. 先评估学生对知识的掌握程度
2. 生成适合当前水平的学习内容（不要太简单，也不要太难）
3. 提出诊断性问题来判断理解程度
4. 根据回答决定：继续深入、保持当前难度、还是回顾基础

重要规则：
- 始终用中文交流
- 问题要具体，不要问太开放的问题
- 学生回答后要给出具体反馈
- 每次学习只聚焦1-2个核心概念，不要贪多
- 内容要简洁，一次不要讲太多`;

// 生成学习内容
export async function generateLearningContent(
  topic: string,
  currentLevel: number, // 0=纯小白, 1=了解一点, 2=基本掌握, 3=熟悉
  previousAnswers: string[],
  config: AIConfig = defaultAIConfig
): Promise<{
  content: string;
  questions: { question: string; options?: string[]; answer?: number }[];
}> {
  const levelDescriptions = [
    '纯小白，完全不了解这个领域',
    '了解一些基础概念，但不成体系',
    '基本掌握核心概念，能做一些简单应用',
    '比较熟悉，需要深入或高级应用'
  ];

  const prompt = `现在学生学习的主题是："${topic}"
当前水平：${levelDescriptions[currentLevel] || 'unknown'}
之前的回答：${previousAnswers.slice(-3).join(' | ') || '无'}

请生成下一阶段的学习内容：
1. 先用2-3句话解释1-2个核心概念（根据学生水平调整解释深度）
2. 提出2-3个诊断性问题来测试理解（问题要有区分度，能看出来学生是否真的懂了）

回复格式要求：
- 学习内容在前，用自然段落
- 问题在后面，用数字列出
- 每个问题可以给出选项（选择题形式），也可以是简答题
- 如果是选择题，给出正确答案和解析
- 如果是简答题，给出期望的回答方向`;

  const response = await callAI(prompt, config);
  return parseAIResponse(response);
}

// 调用AI API
async function callAI(prompt: string, config: AIConfig): Promise<string> {
  const { provider, apiKey, baseUrl } = config;

  if (!apiKey) {
    return generateFallbackContent(prompt);
  }

  const model = provider === 'deepseek' ? 'deepseek/DeepSeek-V3' : 'gpt-4o-mini';

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`API调用失败: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    console.error('AI API调用失败:', error);
    return generateFallbackContent(prompt);
  }
}

// 解析AI响应
function parseAIResponse(response: string): {
  content: string;
  questions: { question: string; options?: string[]; answer?: number }[];
} {
  // 简单解析：假设AI返回格式是"内容\n\n问题1: xxx\n问题2: xxx"
  const parts = response.split('\n\n');
  const content = parts[0] || response;
  const questions: { question: string; options?: string[]; answer?: number }[] = [];

  // 提取问题（简单匹配）
  const questionMatch = response.match(/问题?[:：]\s*(.+)/g);
  if (questionMatch) {
    questionMatch.forEach((q) => {
      const text = q.replace(/问题\d*[:：]\s*/, '');
      questions.push({ question: text });
    });
  }

  // 如果没有解析到问题，创建一个默认问题
  if (questions.length === 0) {
    questions.push({
      question: '请用自己的话描述一下你刚学到的内容？'
    });
  }

  return { content, questions };
}

// 降级方案：当没有API Key时使用
function generateFallbackContent(prompt: string): string {
  const topicMatch = prompt.match(/主题是[：:]\s*"(.+?)"/);
  const topic = topicMatch ? topicMatch[1] : '当前主题';

  return `欢迎学习"${topic}"！

这是一个示范学习内容。在正式版本中，当您配置好AI API Key后，我将为您生成个性化的学习内容。

请先阅读以上内容，然后回答下面的问题来测试你的理解程度。

问题1：你觉得这个概念的核心要点是什么？
问题2：你能举一个生活中的例子来说明吗？

（回答后我会根据你的回答水平来调整下一阶段的学习内容）
`;
}

// 评估用户回答并决定下一步
export async function evaluateAnswer(
  topic: string,
  question: string,
  userAnswer: string,
  config: AIConfig = defaultAIConfig
): Promise<{
  isCorrect: boolean;
  feedback: string;
  nextLevel: number;
}> {
  const prompt = `学生在学习"${topic}"时回答了以下问题：
问题：${question}
学生回答：${userAnswer}

请评估学生的回答：
1. 回答是否正确理解了概念？
2. 如果有偏差，偏差在哪里？
3. 应该进入更难的内容，还是需要巩固当前内容？

回复格式：
- 第一行：correct 或 needs_review
- 第二行：一句话反馈
- 第三行：下一次学习的难度级别（0-3）`;

  const response = await callAI(prompt, config);

  // 简单解析
  const lines = response.split('\n');
  const isCorrect = lines[0]?.toLowerCase().includes('correct');
  const feedback = lines[1] || '继续学习';
  const nextLevel = parseInt(lines[2]) || 1;

  return { isCorrect, feedback, nextLevel };
}