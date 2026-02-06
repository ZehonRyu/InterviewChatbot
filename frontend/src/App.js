import React, { useState } from 'react';
import { Layout, message } from 'antd';
import InterviewSetup from './components/InterviewSetup';
import InterviewSession from './components/InterviewSession';
import { interviewAPI } from './services/api';

const { Content } = Layout;

function App() {
  const [session, setSession] = useState(null);

  const handleStartInterview = async (values) => {
    try {
      const result = await interviewAPI.startInterview({
        resume: values.resume,
        jobTitle: values.jobTitle,
        question: values.question,
        hasAnswer: values.hasAnswer !== undefined ? values.hasAnswer : true
      });

      setSession({
        sessionId: result.sessionId,
        initialQuestion: result.question,
        jobTitle: values.jobTitle,
        question: values.question
      });

      message.success('面试已开始，请认真回答问题');
    } catch (error) {
      message.error('启动面试失败：' + (error.response?.data?.error || error.message));
      console.error('Start interview error:', error);
    }
  };

  const handleEndInterview = () => {
    setSession(null);
  };

  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Content style={{ padding: '20px 0' }}>
        {session ? (
          <InterviewSession
            sessionId={session.sessionId}
            initialQuestion={session.initialQuestion}
            jobTitle={session.jobTitle}
            question={session.question}
            onEnd={handleEndInterview}
          />
        ) : (
          <InterviewSetup onStart={handleStartInterview} />
        )}
      </Content>
    </Layout>
  );
}

export default App;
