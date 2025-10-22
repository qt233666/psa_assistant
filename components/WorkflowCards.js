// GammaContentView组件 - 用于通过fetch API加载Gamma内容
function GammaContentView({ url }) {
  const [content, setContent] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchGammaContent = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // 使用代理服务器获取内容
        const response = await fetch(`http://localhost:8080/?url=${encodeURIComponent(url)}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
          throw new Error(data.error);
        }
        
        setContent(data.content);
      } catch (err) {
        console.error('Error fetching Gamma content:', err);
        setError(err.message || '获取内容失败');
      } finally {
        setLoading(false);
      }
    };

    if (url) {
      fetchGammaContent();
    }
  }, [url]);

  if (loading) {
    return (
      <div className="h-full bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">正在加载演示文稿...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
        <div className="text-center p-8 max-w-md">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">加载失败</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="space-y-2 text-sm text-gray-500">
            <p>可能的原因：</p>
            <ul className="list-disc list-inside text-left">
              <li>代理服务器未启动</li>
              <li>网络连接问题</li>
              <li>Gamma.app访问限制</li>
            </ul>
          </div>
          <div className="mt-6 space-y-2">
            <button 
              onClick={() => window.open(url, '_blank')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg mr-2"
            >
              在新标签页中打开
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
            >
              重试
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-lg overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b flex justify-between items-center">
        <span className="text-sm text-gray-600">演示文稿</span>
        <button 
          onClick={() => window.open(url, '_blank')}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          在新标签页中打开
        </button>
      </div>
      <div 
        className="h-full overflow-auto p-4"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}

function MessageBubble({ message, appState, onInteraction }) {
  try {
    if (message.type === 'card') {
      return <WorkflowCard cardData={message.content} appState={appState} onInteraction={onInteraction} />;
    }

    let className = 'content-bubble max-w-2xl';
    let content = message.content;

    if (message.type === 'guidance') {
      content = `<p class="text-gray-700">${message.content}</p>`;
    } else if (message.type === 'status') {
      content = `<p class="text-sm text-gray-500 italic">${message.content}</p>`;
    } else if (message.type === 'log') {
      content = `<p class="text-right text-sm text-blue-600">${message.content}</p>`;
    }

    return (
      <div className={className} dangerouslySetInnerHTML={{ __html: content }} />
    );
  } catch (error) {
    console.error('MessageBubble component error:', error);
    return null;
  }
}

function WorkflowCard({ cardData, appState, onInteraction }) {
  try {
  const renderCardContent = () => {
    switch (cardData.type) {
      case 'data_input':
        const [uploadedFiles, setUploadedFiles] = React.useState([]);
        const textareaRef = React.useRef(null);
        
        const MOCK_FILE_POOL = [
          { name: '项目需求文档_v3.docx', type: 'docx' },
          { name: '客户会议纪要.pdf', type: 'pdf' },
          { name: '相关竞品分析.xlsx', type: 'xlsx' }
        ];

        const handleAddFile = () => {
          if (uploadedFiles.length < MOCK_FILE_POOL.length) {
            const nextFile = MOCK_FILE_POOL[uploadedFiles.length];
            setUploadedFiles(prev => [...prev, nextFile]);
          }
        };

        const handleRemoveFile = (indexToRemove) => {
          setUploadedFiles(prev => prev.filter((_, index) => index !== indexToRemove));
        };

        const getFileIcon = (type) => {
          switch (type) {
            case 'docx':
              return { icon: '📄', bgColor: 'bg-blue-100', textColor: 'text-blue-700' };
            case 'pdf':
              return { icon: '📕', bgColor: 'bg-red-100', textColor: 'text-red-700' };
            case 'xlsx':
              return { icon: '📊', bgColor: 'bg-green-100', textColor: 'text-green-700' };
            default:
              return { icon: '📄', bgColor: 'bg-gray-100', textColor: 'text-gray-700' };
          }
        };

        return (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <textarea 
              ref={textareaRef}
              className="w-full h-64 p-6 border-0 resize-none focus:outline-none text-left text-base text-gray-700 leading-relaxed bg-transparent"
              spellCheck={false}
              placeholder="请在此处粘贴您的需求文档、会议记录或原始笔记..."
              defaultValue={`# 业务系统与数据源
- 1. MES (主要, Oracle)
- 2. ERP (主要, Oracle)
- 3. 电商 (Oracle)
- 4. 设备管理 (主要, Oracle)
- 5. OA (SQLserver)
(其余已停用或暂用不到的系统已省略)

# 数据体量
- 总量: < 100GB (自2019年10月至今)
- 日增量估算: ~270M/天
- 核心系统表数量: MES(~3000), ERP(~5000)

# 核心需求
- 实时性: 底层人员操作需秒级响应，领导层级接受T+1。
- 数据同步: 接受基于时间戳的同步方式。
- 应用层: 希望数据在底层处理好复杂SQL，前端仅做简单展示。
- 性能: 前端表单需支持千万行级别的数据量。`}
            />
            {uploadedFiles.length > 0 && (
              <div className="border-t border-gray-100 px-6 py-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-gray-600">
                    已添加文件 ({uploadedFiles.length})
                  </h4>
                  {uploadedFiles.length < MOCK_FILE_POOL.length && (
                    <button onClick={handleAddFile} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                      + 继续添加
                    </button>
                  )}
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {uploadedFiles.map((file, index) => {
                    const fileIcon = getFileIcon(file.type);
                    return (
                      <div key={index} className="bg-slate-800 rounded-lg p-4 min-w-52 flex items-center space-x-3 shadow-sm">
                        <div className={`w-10 h-10 ${fileIcon.bgColor} rounded-lg flex items-center justify-center`}>
                          <span className={`text-lg ${fileIcon.textColor}`}>{fileIcon.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-semibold text-sm truncate">{file.name}</p>
                          <p className="text-gray-300 text-xs uppercase tracking-wide">{file.type}</p>
                        </div>
                        <button 
                          onClick={() => handleRemoveFile(index)}
                          className="w-6 h-6 bg-gray-600 hover:bg-red-600 rounded-full flex items-center justify-center text-white text-xs transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
              <button onClick={handleAddFile} className="inline-flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
                <div className="icon-paperclip text-lg"></div>
                <span>添加文件</span>
              </button>
            </div>
          </div>
        );

      case 'background_confirm':
          return (
            <>
              <div className="bg-gray-50 p-3 rounded-md border text-sm">
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li><b>客户名称:</b> 鑫达钢铁</li>
                  <li><b>所在行业:</b> 钢铁制造业</li>
                  <li><b>客户类型:</b> 民营</li>
                </ul>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                请确认这个背景信息是否正确？<b>如果准确，我们将进入第二步的需求调研。</b>
              </p>
            </>
          );
        
        case 'needs_brief':
          return (
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-gray-700">数据源与体量</h4>
                <textarea className="w-full h-20 mt-1 p-2 border rounded bg-gray-50 text-gray-800 resize-none" 
                  defaultValue="核心系统：MES, ERP, 设备管理等5个Oracle库, 及OA (SQL Server)。&#10;数据总量：小于 100GB (自2019年10月起)。&#10;日增量预估：约 270MB/天。" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-700">核心技术需求</h4>
                <textarea className="w-full h-20 mt-1 p-2 border rounded bg-gray-50 text-gray-800 resize-none"
                  defaultValue="实时性要求：底层人员需秒级响应，领导层级接受T+1。&#10;同步方式：可通过时间戳实现实时数据同步。&#10;性能要求：前端查询需支持千万行级别的表单。" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-700">业务应用需求</h4>
                <textarea className="w-full h-16 mt-1 p-2 border rounded bg-gray-50 text-gray-800 resize-none"
                  defaultValue="数据处理：希望数据在底层处理好（复杂SQL），前端仅做简单展示或查询。" />
              </div>
            </div>
          );

        case 'reporting_1':
          return (
            <>
              <p className="font-semibold text-gray-800 text-sm">汇报对象</p>
              <p className="text-gray-600 mt-1 text-sm">主要是面向哪些角色？ (如: 业务方、技术人员、领导层)</p>
            </>
          );

        case 'reporting_2':
          return (
            <>
              <p className="font-semibold text-gray-800 text-sm">汇报阶段</p>
              <p className="text-gray-600 mt-1 text-sm">目前属于哪个阶段？ (如: 前期探索、中期评估、后期决策)</p>
            </>
          );

        case 'final_form':
          return (
            <>
              <p className="text-sm text-gray-600 -mt-2 mb-4">Agent已为您提炼核心背景信息，请核对并补充细节。</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div><label className="block text-gray-500 font-medium">客户名称</label><p className="mt-1 font-semibold text-gray-800">鑫达钢铁</p></div>
                <div><label className="block text-gray-500 font-medium">所在行业</label><p className="mt-1 font-semibold text-gray-800">钢铁制造业</p></div>
                <div><label className="block text-gray-500 font-medium">客户类型</label><p className="mt-1 font-semibold text-gray-800">民营</p></div>
                <div><label className="block text-gray-500 font-medium">业务背景</label><p className="mt-1 font-semibold text-gray-800">{appState.data.businessContext}</p></div>
                <div><label className="block text-gray-500 font-medium">功能需求</label><p className="mt-1 font-semibold text-gray-800">{appState.data.funcNeeds}</p></div>
                <div><label className="block text-gray-500 font-medium">汇报对象</label><p className="mt-1 font-semibold text-gray-800">{appState.data.reportTarget}</p></div>
                <div><label className="block text-gray-500 font-medium">汇报阶段</label><p className="mt-1 font-semibold text-gray-800">{appState.data.reportStage}</p></div>
                <div className="md:col-span-2"><label className="block text-gray-500 font-medium">报告标题</label><input className="w-full bg-gray-50 border border-gray-300 rounded mt-1 p-2 text-gray-800" defaultValue={appState.data.reportTitle} /></div>
                <div><label className="block text-gray-500 font-medium">用户画像 <span className="text-blue-600 text-xs font-semibold">(AI建议)</span></label><input className="w-full bg-gray-50 border border-gray-300 rounded mt-1 p-2 text-gray-800" defaultValue={appState.data.userPersona} /></div>
                <div><label className="block text-gray-500 font-medium">当前痛点 <span className="text-blue-600 text-xs font-semibold">(AI建议)</span></label><input className="w-full bg-gray-50 border border-gray-300 rounded mt-1 p-2 text-gray-800" defaultValue={appState.data.painPoints} /></div>
                <div><label className="block text-gray-500 font-medium">汇报对象关注点 <span className="text-blue-600 text-xs font-semibold">(AI建议)</span></label><input className="w-full bg-gray-50 border border-gray-300 rounded mt-1 p-2 text-gray-800" defaultValue={appState.data.focusPoint} /></div>
              </div>
            </>
          );

        case 'outline':
          return (
            <div className="space-y-4 text-sm" style={{ height: 'auto', overflowY: 'visible' }}>
              <div>
                <h4 className="font-bold text-gray-800"># 封面：鑫达钢铁统一数据分析平台解决方案</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面展示方案标题、汇报对象和日期等基本信息</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800"># 目录页</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面列出文档的六个主要章节</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800"># 1. 公司介绍</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面介绍帆软的发展历程和行业地位</p>
                <ul className="mt-1 pl-6 text-gray-600 list-disc">
                  <li>1.1 帆软公司概况</li>
                  <li>1.2 BI市场领导地位</li>
                  <li>1.3 服务客户群体</li>
                  <li>1.4 技术实力认证</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-800"># 2. 建设背景介绍</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面分析钢铁行业数字化转型的背景和趋势</p>
                <ul className="mt-1 pl-6 text-gray-600 list-disc">
                  <li>2.1 钢铁制造业数字化转型需求</li>
                  <li>2.2 鑫达钢铁业务系统现状</li>
                  <li>2.3 数据分散管理痛点</li>
                  <li>2.4 实时数据分析需求</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-800"># 3. 产品定位</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面说明基于时间戳的实时数据同步机制</p>
                <ul className="mt-1 pl-6 text-gray-600 list-disc">
                  <li>3.1 FineReport产品介绍</li>
                  <li>3.2 FineBI产品介绍</li>
                  <li>3.3 多数据库支持能力</li>
                  <li>3.4 实时数据处理技术</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-800"># 4. 项目方案</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面说明数据更新频率和响应时间保障</p>
                <ul className="mt-1 pl-6 text-gray-600 list-disc">
                  <li>4.1 统一数据分析平台架构</li>
                  <li>4.2 数据整合处理方案</li>
                  <li>4.3 前端简化操作设计</li>
                  <li>4.4 T+1数据更新机制</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-800"># 5. 价值总结</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面展示项目的投资回报周期和长期价值</p>
                <ul className="mt-1 pl-6 text-gray-600 list-disc">
                  <li>5.1 成本效益分析</li>
                  <li>5.2 管理效率提升</li>
                  <li>5.3 数据价值挖掘</li>
                  <li>5.4 投资回报预期</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-800"># 6. 案例展示</h4>
                <p className="text-xs text-gray-500 italic pl-2 border-l-2 border-gray-200 ml-1">该页面包含制造业客户成功案例等内容</p>
                <ul className="mt-1 pl-6 text-gray-600 list-disc">
                  <li>6.1 制造业客户成功案例</li>
                  <li>6.2 多系统整合实施经验</li>
                  <li>6.3 实时数据处理案例</li>
                </ul>
              </div>
            </div>
          );
        default:
          return <p>未知卡片类型</p>;
      }
    };

    const renderButtons = () => {
      if (cardData.confirmed) return null;

      switch (cardData.type) {
        case 'data_input':
          return (
            <button 
              onClick={() => onInteraction('start_analysis', null, cardData.id)}
              className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700"
            >
              开启方案生成
            </button>
          );
        case 'background_confirm':
          return (
            <button 
              onClick={() => onInteraction('confirm_background', null, cardData.id)}
              className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700"
            >
              确认
            </button>
          );
        case 'needs_brief':
          return (
            <button 
              onClick={() => onInteraction('confirm_needs', null, cardData.id)}
              className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700"
            >
              继续
            </button>
          );
        case 'reporting_1':
          return (
            <div className="flex justify-start flex-wrap">
              {['业务方', '技术/IT方', '高层领导'].map(opt => (
                <button 
                  key={opt}
                  onClick={() => onInteraction('select_report_target', opt, cardData.id)}
                  className="option-button mt-2 mr-2 bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm"
                >
                  {opt}
                </button>
              ))}
            </div>
          );
        case 'reporting_2':
          return (
            <div className="flex justify-start flex-wrap">
              {['前期(概念引导)', '中期(定制方案)', '后期(最终投标)'].map(opt => (
                <button 
                  key={opt}
                  onClick={() => onInteraction('select_report_stage', opt, cardData.id)}
                  className="option-button mt-2 mr-2 bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm"
                >
                  {opt}
                </button>
              ))}
            </div>
          );
        case 'final_form':
          return (
            <button 
              onClick={() => onInteraction('confirm_final_form', null, cardData.id)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
            >
              生成大纲
            </button>
          );
        case 'outline':
          return (
            <button 
              onClick={() => onInteraction('confirm_outline', null, cardData.id)}
              className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700"
            >
              生成文档
            </button>
          );
        default:
          return null;
      }
    };

    return (
      <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 content-bubble max-w-4xl">
        <div className="font-bold text-gray-800 flex items-center">
          {cardData.title}
          {cardData.confirmed && (
            <span className="ml-2 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              已确认
            </span>
          )}
        </div>
        <div className="mt-3">
          {renderCardContent()}
        </div>
        <div className="mt-4 flex justify-start border-t pt-3">
          {renderButtons()}
        </div>
      </div>
    );
  } catch (error) {
    console.error('WorkflowCard component error:', error);
    return null;
  }
}

function DocumentView({ appState }) {
  try {
    const [activeTab, setActiveTab] = React.useState('document');
    const [showPresentation, setShowPresentation] = React.useState(false);
    const [isGeneratingPresentation, setIsGeneratingPresentation] = React.useState(false);

    const handleGeneratePresentation = () => {
      setIsGeneratingPresentation(true);
      // 模拟加载状态
      setTimeout(() => {
        setIsGeneratingPresentation(false);
        setShowPresentation(true);
        setActiveTab('presentation');
      }, 2000);
    };

    return (
      <div className="flex flex-col h-full" data-name="document" data-file="components/WorkflowCards.js">
        {/* 头部区域 */}
        <div className="p-8 pb-0">
          <div className="flex justify-between items-center mb-6 pb-4 border-b">
            <h1 className="text-2xl font-bold text-gray-900">{appState.data.reportTitle}</h1>
            <div className="flex items-center space-x-3">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                <div className="icon-download text-lg"></div>
                <span>下载方案</span>
              </button>
              {!showPresentation && (
                <button 
                  onClick={handleGeneratePresentation}
                  disabled={isGeneratingPresentation}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                >
                  {isGeneratingPresentation ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>生成中...</span>
                    </>
                  ) : (
                    <>
                      <span>✨</span>
                      <span>生成演示文稿</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* 标签页导航 - 只在演示文稿可用时显示 */}
          {showPresentation && (
            <div className="flex border-b border-gray-200 mb-6">
              <button
                onClick={() => setActiveTab('document')}
                className={`flex items-center space-x-2 px-4 py-2 border-b-2 transition-colors ${
                  activeTab === 'document'
                    ? 'border-blue-500 text-blue-600 font-semibold'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <span>📄</span>
                <span>文档</span>
              </button>
              <button
                onClick={() => setActiveTab('presentation')}
                className={`flex items-center space-x-2 px-4 py-2 border-b-2 transition-colors ${
                  activeTab === 'presentation'
                    ? 'border-purple-500 text-purple-600 font-semibold'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <span>🖼️</span>
                <span>演示文稿</span>
              </button>
            </div>
          )}
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'document' ? (
            <div className="px-8 pb-8 overflow-y-auto no-scrollbar h-full">
              <div className="prose max-w-none text-gray-800">
          
          <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">1. 公司介绍</h2>
          <h3 className="text-lg font-bold mt-4">1.1 帆软公司概况</h3>
          <p>帆软软件有限公司成立于2006年，是国内领先的商业智能和数据分析解决方案提供商。18年来，帆软不断创新发展，已成为中国商业智能市场占有率第一的厂商。</p>
          
          <h3 className="text-lg font-bold mt-4">1.2 BI市场领导地位</h3>
          <p>根据IDC数据显示,帆软BI市场份额多年稳居行业第一,持续引领中国商业智能市场发展。</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">2. 建设背景介绍</h2>
          <h3 className="text-lg font-bold mt-4">2.1 钢铁制造业数字化转型需求</h3>
          <p>随着工业4.0的推进，钢铁行业面临着前所未有的数字化转型压力与机遇。企业需要通过数据驱动决策，提升运营效率，降低生产成本。</p>
          
          <h3 className="text-lg font-bold mt-4">2.2 鑫达钢铁业务系统现状</h3>
          <p>鑫达钢铁目前拥有MES、ERP、电商、设备管理、OA等多个核心业务系统，各系统独立运行，数据分散，形成了信息孤岛。</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">3. 产品定位</h2>
          <p>帆软产品具备强大的异构数据源整合能力，完美支持Oracle、SQL Server等多种主流数据库的连接与数据处理。</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">4. 项目方案</h2>
          <p>我们建议构建统一的数据基座，通过ETL将分散数据整合入仓，统一数据标准和口径；利用低代码开发模式降低运维复杂度。</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">5. 价值总结</h2>
          <p>通过统一平台建设，预计可降低IT运维成本20%，并通过数据分析驱动的精益生产，提升生产效率5%，为企业带来显著的经济效益。</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">6. 案例展示</h2>
          <p>我们已在钢铁行业积累丰富经验，助力宝钢股份构建生产运营数据分析平台，降低成本5.6%；协助鞍钢集团实现全流程数据可视化，提升决策效率30%。</p>
              </div>
            </div>
          ) : (
            // 演示文稿标签页内容
            <div className="h-full p-8">
              <GammaContentView url="https://gamma.app/docs/vakgng6pex58imr" />
            </div>
          )}

        </div>
      </div>
    );
  } catch (error) {
    console.error('DocumentView component error:', error);
    return null;
  }
}
