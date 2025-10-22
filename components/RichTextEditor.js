function RichTextEditor({ content, onChange, placeholder = "请输入内容..." }) {
  const editorRef = React.useRef(null);
  const [isFocused, setIsFocused] = React.useState(false);

  React.useEffect(() => {
    if (editorRef.current && content !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = content;
    }
  }, [content]);

  const handleInput = () => {
    const newContent = editorRef.current.innerHTML;
    if (onChange) {
      onChange(newContent);
    }
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current.focus();
    handleInput();
  };

  const ToolbarButton = ({ command, value, icon, title, children }) => (
    <button
      onClick={() => execCommand(command, value)}
      title={title}
      className="p-2 hover:bg-gray-100 rounded transition-colors"
    >
      {children || icon}
    </button>
  );

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      {/* 工具栏 */}
      <div className="bg-gray-50 border-b border-gray-200 p-2 flex items-center space-x-1 flex-wrap">
        <ToolbarButton command="formatBlock" value="h1" title="标题1">
          <span className="text-sm font-bold">H1</span>
        </ToolbarButton>
        <ToolbarButton command="formatBlock" value="h2" title="标题2">
          <span className="text-sm font-bold">H2</span>
        </ToolbarButton>
        <ToolbarButton command="formatBlock" value="h3" title="标题3">
          <span className="text-sm font-bold">H3</span>
        </ToolbarButton>
        
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <ToolbarButton command="bold" title="加粗">
          <span className="font-bold">B</span>
        </ToolbarButton>
        <ToolbarButton command="italic" title="斜体">
          <span className="italic">I</span>
        </ToolbarButton>
        <ToolbarButton command="underline" title="下划线">
          <span className="underline">U</span>
        </ToolbarButton>
        
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <ToolbarButton command="insertUnorderedList" title="无序列表">
          <span>•</span>
        </ToolbarButton>
        <ToolbarButton command="insertOrderedList" title="有序列表">
          <span>1.</span>
        </ToolbarButton>
        
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <ToolbarButton command="justifyLeft" title="左对齐">
          <span>⬅</span>
        </ToolbarButton>
        <ToolbarButton command="justifyCenter" title="居中">
          <span>↔</span>
        </ToolbarButton>
        <ToolbarButton command="justifyRight" title="右对齐">
          <span>➡</span>
        </ToolbarButton>
        
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        
        <ToolbarButton command="undo" title="撤销">
          <span>↶</span>
        </ToolbarButton>
        <ToolbarButton command="redo" title="重做">
          <span>↷</span>
        </ToolbarButton>
      </div>

      {/* 编辑器 */}
      <div
        ref={editorRef}
        contentEditable
        className={`min-h-96 p-4 focus:outline-none ${
          isFocused ? 'bg-white' : 'bg-white'
        }`}
        onInput={handleInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        dangerouslySetInnerHTML={{ __html: content }}
        style={{ 
          minHeight: '400px',
          lineHeight: '1.6',
          fontSize: '14px'
        }}
      />
    </div>
  );
}
