import { useState, useRef, useEffect } from 'react';
import './App.css';
import { generateLearningContent, evaluateAnswer, defaultAIConfig, type AIConfig } from './aiService';
import type { ChatMessage, AILearningProgress, AppView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('topic-input');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState<AILearningProgress | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const saveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('ai_api_key', apiKey.trim());
      setShowSettings(false);
    }
  };

  const loadApiKey = () => {
    return localStorage.getItem('ai_api_key') || '';
  };

  const startLearning = async (topic: string) => {
    setIsLoading(true);

    const savedKey = loadApiKey();
    const config: AIConfig = {
      ...defaultAIConfig,
      apiKey: savedKey
    };

    // 初始化学习进度
    const sessionId = Date.now().toString();
    setProgress({
      sessionId,
      topic,
      currentLevel: 0,
      answers: [],
      correctCount: 0,
      totalCount: 0
    });

    // 欢迎消息
    setMessages([
      {
        id: '1',
        type: 'system',
        content: `🎓 欢迎开始学习"${topic}"！\n\n我将作为你的AI导师，用苏格拉底式提问法帮助你掌握知识。\n\n学习流程：\n1. 我会给你讲解一个概念\n2. 你回答我的问题来检验理解\n3. 根据你的回答调整难度\n\n准备好了吗？让我们开始！`,
        timestamp: Date.now()
      }
    ]);

    setCurrentView('learning');

    // 获取第一阶段学习内容
    try {
      const result = await generateLearningContent(topic, 0, [], config);

      setMessages(prev => [
        ...prev,
        {
          id: '2',
          type: 'ai',
          content: result.content,
          timestamp: Date.now()
        }
      ]);

      // 添加问题
      if (result.questions.length > 0) {
        const question = result.questions[0];
        setMessages(prev => [
          ...prev,
          {
            id: '3',
            type: 'quiz',
            content: question.question,
            options: question.options,
            correctIndex: question.answer,
            isOpenEnded: !question.options,
            timestamp: Date.now()
          }
        ]);
      }
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: '2',
          type: 'system',
          content: '抱歉，生成学习内容时出错。请检查API Key设置后重试。',
          timestamp: Date.now()
        }
      ]);
    }

    setIsLoading(false);
  };

  const handleSend = async () => {
    if (!inputValue.trim() || !progress) return;

    const userAnswer = inputValue.trim();
    const savedKey = loadApiKey();

    // 添加用户消息
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: userAnswer,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // 获取最后一个AI问题
    const lastMessages = [...messages, userMessage];
    const aiQuestion = lastMessages
      .slice()
      .reverse()
      .find(m => m.type === 'quiz');

    // 更新进度
    const newAnswers = [...progress.answers, userAnswer];
    setProgress(prev => prev ? { ...prev, answers: newAnswers } : null);

    // 如果有AI问题，评估回答
    if (aiQuestion && savedKey) {
      const config: AIConfig = {
        ...defaultAIConfig,
        apiKey: savedKey
      };

      try {
        const result = await evaluateAnswer(
          progress.topic,
          aiQuestion.content,
          userAnswer,
          config
        );

        // 添加反馈
        const feedbackMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: result.feedback,
          timestamp: Date.now()
        };
        setMessages(prev => [...prev, feedbackMessage]);

        // 更新进度
        setProgress(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            currentLevel: result.nextLevel,
            answers: newAnswers,
            correctCount: result.isCorrect ? prev.correctCount + 1 : prev.correctCount,
            totalCount: prev.totalCount + 1
          };
        });

        // 获取下一阶段学习内容
        setTimeout(async () => {
          const newResult = await generateLearningContent(
            progress.topic,
            result.nextLevel,
            newAnswers,
            config
          );

          setMessages(prev => [
            ...prev,
            {
              id: Date.now().toString(),
              type: 'ai',
              content: newResult.content,
              timestamp: Date.now()
            }
          ]);

          // 添加新问题
          if (newResult.questions.length > 0) {
            const question = newResult.questions[0];
            setMessages(prev => [
              ...prev,
              {
                id: (Date.now() + 1).toString(),
                type: 'quiz',
                content: question.question,
                options: question.options,
                correctIndex: question.answer,
                isOpenEnded: !question.options,
                timestamp: Date.now()
              }
            ]);
          }
        }, 500);
      } catch (error) {
        console.error('评估失败:', error);
      }
    } else {
      // 没有API Key时的简单处理
      setIsLoading(false);
    }

    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuizAnswer = async (answer: string) => {
    if (isLoading || !progress) return;
    handleSendMessage(answer);
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || !progress) return;

    const savedKey = loadApiKey();
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const newAnswers = [...progress.answers, content.trim()];
    setProgress(prev => prev ? { ...prev, answers: newAnswers } : null);

    if (savedKey) {
      const config: AIConfig = {
        ...defaultAIConfig,
        apiKey: savedKey
      };

      // 获取下一阶段学习内容
      const result = await generateLearningContent(
        progress.topic,
        progress.currentLevel,
        newAnswers,
        config
      );

      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'ai',
          content: result.content,
          timestamp: Date.now()
        }
      ]);

      if (result.questions.length > 0) {
        const question = result.questions[0];
        setMessages(prev => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            type: 'quiz',
            content: question.question,
            options: question.options,
            correctIndex: question.answer,
            isOpenEnded: !question.options,
            timestamp: Date.now()
          }
        ]);
      }
    }

    setIsLoading(false);
  };

  const backToTopicInput = () => {
    setCurrentView('topic-input');
    setMessages([]);
    setProgress(null);
  };

  // 主题输入界面
  if (currentView === 'topic-input') {
    const [topic, setTopic] = useState('');

    return (
      <div className="app-container">
        <header className="header">
          <h1>AI学习导师</h1>
          <p className="subtitle">输入你想学习的内容，AI会动态生成学习内容</p>
        </header>

        <main className="topic-input-container">
          <div className="feature-list">
            <div className="feature-item">
              <span className="feature-icon">📚</span>
              <span>个性化学习内容</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎯</span>
              <span>苏格拉底式提问</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>智能难度调整</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🏆</span>
              <span>掌握学习法</span>
            </div>
          </div>

          <div className="input-group">
            <input
              type="text"
              className="topic-input"
              placeholder="输入你想学习的内容，例如：Python编程、经济学、心理学..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && topic.trim()) {
                  startLearning(topic.trim());
                }
              }}
            />
            <button
              className="start-btn"
              onClick={() => topic.trim() && startLearning(topic.trim())}
              disabled={!topic.trim()}
            >
              开始学习
            </button>
          </div>

          <button
            className="settings-btn"
            onClick={() => setShowSettings(!showSettings)}
          >
            {showSettings ? '收起设置' : '⚙️ API设置'}
          </button>

          {showSettings && (
            <div className="settings-panel">
              <p>配置AI API Key（可选，不配置也能使用基础功能）</p>
              <input
                type="password"
                className="api-key-input"
                placeholder="输入你的API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
              <button className="save-btn" onClick={saveApiKey}>
                保存
              </button>
              <p className="settings-hint">
                推荐使用硅基流动(https://siliconflow.cn)，免费额度大
              </p>
            </div>
          )}
        </main>
      </div>
    );
  }

  // 学习界面
  return (
    <div className="app-container learning-view">
      <header className="learning-header">
        <button className="back-btn" onClick={backToTopicInput}>
          ← 新主题
        </button>
        <div className="learning-info">
          <h2>{progress?.topic}</h2>
          {progress && (
            <span className="progress-info">
              水平: {progress.currentLevel} | 正确: {progress.correctCount}/{progress.totalCount}
            </span>
          )}
        </div>
      </header>

      <main className="chat-container">
        <div className="messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message ${msg.type}`}>
              {msg.type === 'system' && (
                <div className="message-content system-content">{msg.content}</div>
              )}
              {msg.type === 'ai' && (
                <div className="message-content ai-content">{msg.content}</div>
              )}
              {msg.type === 'user' && (
                <div className="message-content user-content">{msg.content}</div>
              )}
              {msg.type === 'quiz' && (
                <div className="message-content quiz-content">
                  <div className="quiz-question">{msg.content}</div>
                  {msg.options && msg.options.length > 0 ? (
                    <div className="quiz-options">
                      {msg.options.map((option, idx) => (
                        <button
                          key={idx}
                          className="quiz-option"
                          onClick={() => handleQuizAnswer(option)}
                          disabled={isLoading}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="open-ended-hint">
                      <input
                        type="text"
                        className="answer-input"
                        placeholder="在下方输入你的回答..."
                        onKeyPress={handleKeyPress}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="message ai">
              <div className="message-content ai-content loading">
                <span className="loading-dots">思考中<span>.</span><span>.</span><span>.</span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="input-container">
        <input
          type="text"
          className="message-input"
          placeholder="输入你的回答..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={!inputValue.trim() || isLoading}
        >
          发送
        </button>
      </footer>
    </div>
  );
}

export default App;