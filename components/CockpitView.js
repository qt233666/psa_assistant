function CockpitView({ appState, updateAppState, onBackToHome, projectList }) {
  try {
    // Ensure appState and updateAppState are available
    if (!appState || !updateAppState) {
      console.error('CockpitView: Missing required props');
      return <div>Loading...</div>;
    }
    
    console.log('CockpitView initialized with appState:', appState);
    const [messages, setMessages] = React.useState([]);
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
    const [showDocument, setShowDocument] = React.useState(false);
    const [userInput, setUserInput] = React.useState('');
    const conversationRef = React.useRef(null);

    React.useEffect(() => {
      // Initialize workflow with data input step
      if (appState.workflowStep === 'start') {
        updateAppState({ workflowStep: 'data_input' });
      } else {
        runWorkflowStep();
      }
    }, [appState.workflowStep]);

    React.useEffect(() => {
      if (conversationRef.current) {
        conversationRef.current.scrollTop = conversationRef.current.scrollHeight;
      }
    }, [messages]);

    const addMessage = (type, content) => {
      setMessages(prev => [...prev, { type, content, id: Date.now() + Math.random() }]);
    };

    const addCard = (cardData) => {
      setMessages(prev => [...prev, { type: 'card', content: cardData, id: Date.now() + Math.random() }]);
    };

    const runWorkflowStep = () => {
      setTimeout(() => {
        switch (appState.workflowStep) {
          case 'data_input':
            addMessage('guidance', '请将您的原始笔记、会议记录或需求文档粘贴在下方的输入框中，或添加相关文件，然后点击"开启方案生成"。');
            setTimeout(() => addCard({ 
              type: 'data_input', 
              title: '第一步：数据输入',
              id: 'card-data-input'
            }), 200);
            break;
          case 'clarification_background':
            addMessage('guidance', '根据您提供的原始记录，我为您提炼了以下客户背景摘要，<b>以确保我们对项目的基本信息达成共识。</b>');
            setTimeout(() => addCard({ 
              type: 'background_confirm', 
              title: '第二步：客户背景确认',
              id: 'card-bg-confirm'
            }), 200);
            break;
          case 'clarification_needs':
            addMessage('guidance', '背景信息已确认。现在，我需要将您笔记中零散的需求和技术细节，<b>整合成一份结构化的\'需求调研简报\'，这将是我们后续方案设计的核心依据</b>。');
            setTimeout(() => addMessage('guidance', '以下是我的提炼，请您审阅并修正，<b>确保每一个细节都准确无误</b>。'), 200);
            setTimeout(() => addCard({ 
              type: 'needs_brief', 
              title: '第三步：需求调研简报',
              id: 'card-needs-brief'
            }), 400);
            break;
          case 'clarification_reporting_1':
            addMessage('guidance', '简报已确认。最后，<b>为了让最终生成的方案在汇报时更具说服力</b>，我需要了解本次汇报的具体目标。<b>这些信息将直接决定方案的叙事角度和内容侧重点</b>。');
            setTimeout(() => addCard({ 
              type: 'reporting_1', 
              title: '第四步：汇报信息确认',
              id: 'card-report-1'
            }), 200);
            break;
          case 'clarification_reporting_2':
            addCard({ 
              type: 'reporting_2', 
              title: '第四步：汇报信息确认',
              id: 'card-report-2'
            });
            break;
          case 'final_confirmation_form':
            addMessage('guidance', '非常好！根据我们的讨论，我整理了一份完整的"方案背景"清单，请您最终核对、修改并确认。');
            setTimeout(() => addCard({ 
              type: 'final_form', 
              title: '方案背景核对',
              id: 'card-final-form'
            }), 200);
            break;
          case 'outline_review':
            addMessage('status', '[状态] 正在解析已确认的11项背景信息...');
            setTimeout(() => addMessage('status', '[状态] 正在从知识库中匹配最佳方案结构...'), 1200);
            setTimeout(() => addMessage('status', '[状态] 已为您生成方案大纲初稿，请审阅。'), 2400);
            setTimeout(() => addCard({ 
              type: 'outline', 
              title: '方案大纲预览',
              id: 'card-outline'
            }), 2600);
            break;
        }
      }, 100);
    };

    const handleInteraction = (action, value, cardId) => {
      // Mark card as confirmed
      setMessages(prev => prev.map(msg => 
        msg.content?.id === cardId 
          ? { ...msg, content: { ...msg.content, confirmed: true } }
          : msg
      ));

      switch (action) {
        case 'start_analysis':
          updateAppState({ workflowStep: 'clarification_background' });
          break;
        case 'confirm_background':
          updateAppState({ workflowStep: 'clarification_needs' });
          break;
        case 'confirm_needs':
          updateAppState({ workflowStep: 'clarification_reporting_1' });
          break;
        case 'select_report_target':
          updateAppState({ 
            data: { ...appState.data, reportTarget: value },
            workflowStep: 'clarification_reporting_2'
          });
          addMessage('guidance', `好的，已将 <b>汇报对象</b> 确认为 <b>${value}</b>。`);
          break;
        case 'select_report_stage':
          updateAppState({ 
            data: { ...appState.data, reportStage: value },
            workflowStep: 'final_confirmation_form'
          });
          addMessage('guidance', `收到。<b>汇报阶段</b> 已设定为 <b>${value}</b>。`);
          break;
        case 'confirm_final_form':
          updateAppState({ workflowStep: 'outline_review' });
          break;
        case 'confirm_outline':
          addMessage('status', '方案生成中...');
          setTimeout(() => {
            setSidebarCollapsed(true);
            setShowDocument(true);
          }, 2000);
          break;
      }
    };

    const handleChatInput = () => {
      if (!userInput.trim()) return;
      addMessage('log', `用户输入："${userInput}"`);
      setUserInput('');
      setTimeout(() => addMessage('guidance', `收到您的反馈："${userInput}"。我已记录该信息。`), 600);
    };

    return (
      <div id="cockpit-view" className="h-full flex" data-name="cockpit" data-file="components/CockpitView.js">
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          currentProject="鑫达钢铁数据方案" 
          onBackToHome={onBackToHome}
          projects={projectList}
          showNewTaskButton={false}
          onExpandSidebar={() => setSidebarCollapsed(false)}
        />
        
        <main className={`${sidebarCollapsed ? 'main-content-split' : 'main-content-full'} h-full flex flex-col bg-gray-50 transition-all duration-500 ease-in-out`}>
          <div ref={conversationRef} className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar" style={{ maxHeight: 'calc(100vh - 120px)' }}>
            {/* 返回按钮 */}
            <div className="flex justify-start mb-6">
              <button
                onClick={onBackToHome}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span className="text-sm font-medium">返回</span>
              </button>
            </div>

            {messages.map((message) => (
              <MessageBubble 
                key={message.id} 
                message={message} 
                appState={appState}
                onInteraction={handleInteraction}
              />
            ))}
          </div>
          
          <div className="p-4 bg-white border-t border-gray-200 sticky bottom-0 z-10">
            <div className="relative">
              <input 
                type="text" 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatInput()}
                className="w-full p-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                placeholder="您可以随时输入补充信息..."
              />
              <button 
                onClick={handleChatInput}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-800" 
                aria-label="发送"
              >
                <div className="icon-send text-lg"></div>
              </button>
            </div>
          </div>
        </main>

        {showDocument && (
          <aside className="flex-basis-66.5 h-full bg-white border-l border-gray-200 flex flex-col overflow-hidden transition-all duration-500 ease-in-out slide-in-right">
            <DocumentView appState={appState} />
          </aside>
        )}
      </div>
    );
  } catch (error) {
    console.error('CockpitView component error:', error);
    return null;
  }
}