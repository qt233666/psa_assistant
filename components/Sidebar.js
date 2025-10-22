function Sidebar({ isCollapsed, currentProject, projects, onBackToHome, showNewTaskButton = false, onExpandSidebar }) {
  try {
    const defaultProjects = [
      { name: '华润水泥BI项目', isActive: false },
      { name: 'XX集团财报系统', isActive: false }
    ];

    const projectList = projects || defaultProjects.map(project => ({
      ...project,
      isActive: project.name === currentProject
    }));

    return (
      <aside 
        className={`${isCollapsed ? 'sidebar-collapsed' : 'sidebar-expanded'} h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-500 ease-in-out`}
        data-name="sidebar" 
        data-file="components/Sidebar.js"
      >
        {isCollapsed ? (
          // 折叠状态：只显示汉堡菜单图标，垂直顶部对齐
          <div className="flex flex-col items-center pt-4" style={{ alignItems: 'flex-start' }}>
            <button 
              onClick={() => {
                if (onExpandSidebar) onExpandSidebar();
              }}
              className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105 ml-3"
              title="展开菜单"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        ) : (
          // 展开状态
          <>
            {/* 顶部区域：新建任务按钮 */}
            <div className="p-4 border-b border-gray-200">
              <button 
                onClick={() => {
                  if (onBackToHome) onBackToHome();
                }}
                className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl flex items-center justify-between hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <i className="fas fa-plus text-white text-xs"></i>
                  </div>
                  <span className="text-gray-700 font-medium">新建任务</span>
                </div>
                <div className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-500 font-mono">K</div>
              </button>
            </div>

            {/* 项目列表区域 */}
            <div className="px-6 mt-6">
              {/* 项目列表标签 */}
              <div className="mb-3">
                <span className="text-xs text-gray-400 font-medium">项目列表</span>
              </div>
              
              {/* 项目列表内容 */}
              <nav className="space-y-2">
                {projectList.map((project, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className={`block px-3 py-2 rounded-lg transition-colors duration-200 ${
                      project.isActive 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span className={`text-sm ${
                      project.isActive ? 'font-semibold' : 'font-medium'
                    }`}>
                      {project.name}
                    </span>
                  </a>
                ))}
              </nav>
            </div>
          </>
        )}
      </aside>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}

