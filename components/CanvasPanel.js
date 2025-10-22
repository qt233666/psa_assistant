function CanvasPanel({ originalContent, summaryContent }) {
  const [activeTab, setActiveTab] = React.useState('summary');

  // 简单的Markdown表格渲染器
  const renderMarkdownTable = (text) => {
    if (!text) return '';
    
    // 分割文本为行
    const lines = text.split('\n');
    const result = [];
    let inTable = false;
    let isHeader = false;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      // 检查是否是表格行
      if (line.includes('|') && !line.startsWith('```')) {
        const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);
        
        // 检查是否是表头分隔符
        if (cells.length > 0 && cells.every(cell => /^:?-+:?$/.test(cell))) {
          // 这是表头分隔符，标记下一行是表头
          isHeader = true;
          continue;
        }
        
        // 如果这是表格的第一行，添加表格开始标签
        if (!inTable) {
          result.push('<table>');
          inTable = true;
        }
        
        // 添加表格行
        result.push('<tr>');
        cells.forEach(cell => {
          if (isHeader) {
            result.push(`<th>${cell}</th>`);
          } else {
            result.push(`<td>${cell}</td>`);
          }
        });
        result.push('</tr>');
        
        // 重置isHeader标志
        isHeader = false;
      } else {
        // 如果之前在表格中，现在不是了，关闭表格
        if (inTable) {
          result.push('</table>');
          inTable = false;
        }
        
        // 处理标题
        if (line.startsWith('###')) {
          result.push(`<h3>${line.substring(3).trim()}</h3>`);
        } else if (line.startsWith('##')) {
          result.push(`<h2>${line.substring(2).trim()}</h2>`);
        } else if (line.startsWith('#')) {
          result.push(`<h1>${line.substring(1).trim()}</h1>`);
        } else if (line.startsWith('-')) {
          result.push(`<li>${line.substring(1).trim()}</li>`);
        } else if (line.trim() === '') {
          result.push('<br/>');
        } else {
          result.push(`<p>${line}</p>`);
        }
      }
    }
    
    // 如果文本结束时还在表格中，关闭表格
    if (inTable) {
      result.push('</table>');
    }
    
    return result.join('');
  };

  return (
    <div className="h-full flex flex-col bg-white border-l border-gray-200" data-name="canvas-panel">
      {/* 标签页导航 */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('original')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'original'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          📄 招标文件原文
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'summary'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          📋 招标文件总结
        </button>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'original' ? (
          <div className="prose max-w-none">
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">招标文件原文</h3>
              <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                {originalContent || '暂无原文内容'}
              </div>
            </div>
          </div>
        ) : (
          <div className="prose max-w-none">
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">招标文件总结</h3>
              <div 
                className="text-sm text-gray-600 leading-relaxed markdown-content"
                dangerouslySetInnerHTML={{ __html: renderMarkdownTable(summaryContent || '暂无总结内容') }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
