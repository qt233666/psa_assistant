function BiddingMessage({ message, data, confirmedCards, onFileUploaded, onOutlineSettingsConfirm, onOutlineConfirm, onFileAnalysisConfirm }) {
  try {
    if (message.type === 'card') {
      return <BiddingCard 
        cardData={message.content} 
        data={data}
        confirmedCards={confirmedCards}
        onFileUploaded={onFileUploaded}
        onOutlineSettingsConfirm={onOutlineSettingsConfirm}
        onOutlineConfirm={onOutlineConfirm}
        onFileAnalysisConfirm={onFileAnalysisConfirm}
      />;
    }

    let className = 'content-bubble max-w-3xl';
    let content = message.content;

    if (message.type === 'guidance') {
      className += ' guidance-message';
      content = `<p class="text-gray-800 leading-relaxed">${message.content}</p>`;
    } else if (message.type === 'status') {
      content = `<p class="text-sm text-gray-500 italic">${message.content}</p>`;
    }

    return (
      <div className={className} dangerouslySetInnerHTML={{ __html: content }} />
    );
  } catch (error) {
    console.error('BiddingMessage component error:', error);
    return null;
  }
}

function BiddingCard({ cardData, data, confirmedCards, onFileUploaded, onOutlineSettingsConfirm, onOutlineConfirm, onFileAnalysisConfirm }) {
  try {
    const isConfirmed = confirmedCards.has(cardData.id);
    const textareaRef = React.useRef(null);
    const [outlineSettings, setOutlineSettings] = React.useState({
      length: 'standard',
      type: 'complete',
      basis: ''
    });

    const renderCardContent = () => {
      switch (cardData.type) {
        case 'upload':
          if (isConfirmed) {
            return (
              <div className="flex items-center justify-center bg-green-50 border-2 border-dashed border-green-200 p-6 rounded-lg text-center">
                <div className="text-green-700">
                  <div className="icon-check-circle text-2xl"></div>
                  <p className="mt-2 font-semibold">{data.fileName}</p>
                  <p className="text-sm">上传成功</p>
                </div>
              </div>
            );
          }
          return (
            <div 
              onClick={() => onFileUploaded(cardData.id)}
              className="flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 p-10 rounded-lg text-center cursor-pointer transition-colors"
            >
              <div className="text-gray-500">
                <div className="icon-cloud-upload text-3xl"></div>
                <p className="mt-4 font-semibold">点击此处上传文件</p>
                <p className="text-sm mt-1">支持 .docx, .pdf, .txt 格式</p>
              </div>
            </div>
          );

        case 'outline':
          return (
            <textarea 
              ref={textareaRef}
              className={`w-full min-h-96 mt-1 p-4 border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow text-sm leading-7 resize-none ${
                isConfirmed ? 'bg-gray-50' : 'bg-white'
              }`}
              defaultValue={data.outlineContent}
              disabled={isConfirmed}
              style={{height: 'auto'}}
              onInput={(e) => {
                e.target.style.height = 'auto';
                e.target.style.height = e.target.scrollHeight + 'px';
              }}
            />
          );

        case 'file_analysis':
          const [analysisStep, setAnalysisStep] = React.useState(-1); // 初始状态为-1，表示还没有开始任何步骤
          const [showAllScoringItems, setShowAllScoringItems] = React.useState(false);
          const [showAnalysisResults, setShowAnalysisResults] = React.useState(false); // 控制是否显示分析结果

          React.useEffect(() => {
            // 模拟AI分析步骤动画 - 顺序执行
            let currentStep = 0;
            
            // 开始第一个步骤
            const startFirstStep = setTimeout(() => {
              setAnalysisStep(0);
            }, 500);
            
            // 顺序执行每个步骤
            const interval = setInterval(() => {
              if (currentStep < 4) { // 0-4是5个步骤
                currentStep++;
                setAnalysisStep(currentStep);
              } else {
                clearInterval(interval);
                // 所有步骤完成后，显示分析结果
                setTimeout(() => {
                  setShowAnalysisResults(true);
                }, 500);
              }
            }, 800);

            return () => {
              clearTimeout(startFirstStep);
              clearInterval(interval);
            };
          }, []);

          const analysisSteps = [
            { text: '正在阅读招标文件...', icon: '📖' },
            { text: '分析项目需求...', icon: '🔍' },
            { text: '理解预算范围...', icon: '💰' },
            { text: '提取评分项...', icon: '📊' },
            { text: '生成需求理解概况...', icon: '📝' }
          ];

          const scoringItems = [
            { item: '技术方案完整性', score: 35, description: '技术架构、功能模块、技术选型等' },
            { item: '项目经验与案例', score: 25, description: '类似项目经验、成功案例、团队能力' },
            { item: '实施计划与进度', score: 20, description: '项目计划、里程碑、风险控制' },
            { item: '售后服务保障', score: 15, description: '维护服务、技术支持、培训计划' },
            { item: '价格合理性', score: 5, description: '报价合理性、性价比分析' }
          ];

          return (
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-gray-800">AI分析过程与核心洞察</h4>
              
              {/* 分析步骤动画 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="space-y-4">
                  {analysisSteps.map((step, index) => {
                    // 只有当前步骤或已完成的步骤才显示
                    if (index > analysisStep) return null;
                    
                    return (
                      <div 
                        key={index}
                        className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-700 ${
                          index < analysisStep 
                            ? 'bg-blue-50 border border-blue-200 shadow-sm' 
                            : 'bg-blue-100 border border-blue-300 shadow-sm'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-500 ${
                          index < analysisStep 
                            ? 'bg-blue-500 text-white scale-110' 
                            : 'bg-blue-400 text-white scale-110'
                        }`}>
                          {index < analysisStep ? '✓' : index + 1}
                        </div>
                        <span className={`text-sm transition-all duration-500 ${
                          index < analysisStep ? 'text-blue-700 font-medium' : 'text-blue-800 font-medium'
                        }`}>
                          {step.icon} {step.text}
                        </span>
                        {index === analysisStep && (
                          <div className="ml-auto">
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-500 border-t-transparent"></div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 需求理解概况 - 只有在所有步骤完成后才显示 */}
              {showAnalysisResults && (
                <div className="animate-fadeIn">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h5 className="text-sm font-semibold text-blue-800 mb-2">需求理解概况</h5>
                    <p className="text-sm text-blue-700 leading-relaxed">
                      本项目为智慧园区综合弱电系统建设，主要包含安防监控、楼宇自控、网络通信、会议系统等子系统。
                      预算范围约500-800万元，建设周期6-8个月。重点关注系统集成能力、技术先进性、项目经验等评分项。
                    </p>
                  </div>

                  {/* 评分项核心列表 */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4 mt-4">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="text-sm font-semibold text-gray-800">评分项核心列表</h5>
                      <button 
                        onClick={() => setShowAllScoringItems(!showAllScoringItems)}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {showAllScoringItems ? '收起' : '查看全部'}
                      </button>
                    </div>
                    <div className="space-y-2">
                      {(showAllScoringItems ? scoringItems : scoringItems.slice(0, 3)).map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div className="flex-1">
                            <span className="text-sm font-medium text-gray-800">{item.item}</span>
                            <span className="text-xs text-gray-500 ml-2">({item.description})</span>
                          </div>
                          <span className="text-sm font-bold text-blue-600">{item.score}分</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );

        case 'outline_settings':
          return (
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-gray-800">大纲生成设置</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 篇幅选择 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">篇幅选择</label>
                  <div className="space-y-2">
                    {[
                      { value: 'concise', label: '简洁版', desc: '核心内容，约100-500页' },
                      { value: 'standard', label: '标准版', desc: '完整内容，约500-1000页' },
                      { value: 'detailed', label: '详尽版', desc: '详细内容，约1000-1500页' }
                    ].map((option) => (
                      <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="length"
                          value={option.value}
                          checked={outlineSettings.length === option.value}
                          onChange={(e) => setOutlineSettings(prev => ({ ...prev, length: e.target.value }))}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <span className="text-sm font-medium text-gray-800">{option.label}</span>
                          <p className="text-xs text-gray-500">{option.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 标书类型 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">标书类型</label>
                  <div className="space-y-2">
                    {[
                      { value: 'technical', label: '技术标', desc: '重点技术方案和实施' },
                      { value: 'business', label: '商务标', desc: '重点资质和报价' },
                      { value: 'complete', label: '完整标书', desc: '技术+商务综合' }
                    ].map((option) => (
                      <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="type"
                          value={option.value}
                          checked={outlineSettings.type === option.value}
                          onChange={(e) => setOutlineSettings(prev => ({ ...prev, type: e.target.value }))}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <span className="text-sm font-medium text-gray-800">{option.label}</span>
                          <p className="text-xs text-gray-500">{option.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* 大纲生成依据 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">大纲生成依据（可选）</label>
                <textarea
                  value={outlineSettings.basis}
                  onChange={(e) => setOutlineSettings(prev => ({ ...prev, basis: e.target.value }))}
                  placeholder="请补充任何特殊要求或重点关注的方面..."
                  className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={3}
                />
              </div>
            </div>
          );

        default:
          return <p>未知卡片类型</p>;
      }
    };

    const renderButtons = () => {
      if (isConfirmed) return null;

      switch (cardData.type) {
        case 'outline':
          return (
            <button 
              onClick={() => {
                const content = textareaRef.current?.value || data.outlineContent;
                onOutlineConfirm(cardData.id, content);
              }}
              className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              确认大纲，生成标书正文
            </button>
          );
        case 'file_analysis':
          return (
            <button 
              onClick={() => {
                if (onFileAnalysisConfirm) {
                  onFileAnalysisConfirm(cardData.id);
                }
              }}
              className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              确认分析结果，继续下一步
            </button>
          );
        case 'outline_settings':
          return (
            <button 
              onClick={() => {
                console.log('大纲设置:', outlineSettings);
                // 模拟生成大纲预览
                setTimeout(() => {
                  // 触发下一步
                  if (onOutlineSettingsConfirm) {
                    onOutlineSettingsConfirm(cardData.id);
                  }
                }, 1000);
              }}
              className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              AI生成大纲预览
            </button>
          );
        default:
          return null;
      }
    };

    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 content-bubble max-w-3xl">
        <div className="font-bold text-gray-900 text-lg flex items-center">
          {cardData.title}
          {isConfirmed && (
            <span className="ml-2 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              已确认
            </span>
          )}
        </div>
        <div className="mt-4">
          {renderCardContent()}
        </div>
        <div className="mt-6 flex justify-start">
          {renderButtons()}
        </div>
      </div>
    );
  } catch (error) {
    console.error('BiddingCard component error:', error);
    return null;
  }
}