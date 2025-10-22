class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">出现了一些问题</h1>
            <p className="text-gray-600 mb-4">抱歉，发生了意外错误。</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              重新加载页面
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    // Simple React state for view management - supporting three views
    const [currentView, setCurrentView] = React.useState('home');
    
    // Sidebar visibility state
    const [isSidebarVisible, setIsSidebarVisible] = React.useState(true);
    
    // Project list state
    const [projectList, setProjectList] = React.useState([
      { name: '华润水泥BI项目', isActive: false },
      { name: 'XX集团财报系统', isActive: false }
    ]);
    
    // Application state management
    const [appState, setAppState] = React.useState({
      workflowStep: 'start',
      data: {
        reportTarget: null,
        reportStage: null,
        reportTitle: '鑫达钢铁统一数据分析平台解决方案',
        focusPoint: '成本效益',
        userPersona: '领导层与一线操作人员',
        businessContext: '多业务系统(MES, ERP等), 需统一数据平台',
        painPoints: '数据分散、实时性差、开发任务重',
        funcNeeds: '多数据库支持, 实时同步, T+1更新'
      }
    });

    const updateAppState = (updates) => {
      setAppState(prev => ({
        ...prev,
        ...updates,
        data: updates.data ? { ...prev.data, ...updates.data } : prev.data
      }));
    };

    // Function to add a new project to the list
    const addProject = (projectName) => {
      setProjectList(prev => {
        // Check if project already exists
        const exists = prev.some(project => project.name === projectName);
        if (exists) {
          // Update existing project to be active
          return prev.map(project => ({
            ...project,
            isActive: project.name === projectName
          }));
        } else {
          // Add new project at the top and make it active
          const newProject = { name: projectName, isActive: true };
          const updatedList = prev.map(project => ({ ...project, isActive: false }));
          return [newProject, ...updatedList];
        }
      });
    };

    // Data state for solution workflow
    const [solutionData, setSolutionData] = React.useState('');

    // Navigation functions for direct workflow access
    const navigateToWorkflow = () => {
      // Add the solution project to the list
      addProject('鑫达钢铁数据方案');
      setCurrentView('workflow');
    };

    const navigateToBidding = () => {
      // Add the bidding project to the list
      addProject('智慧园区综合弱电项目标书');
      setCurrentView('bidding');
    };

    const navigateToHome = () => {
      setCurrentView('home');
    };

    // Render different components based on current view
    const renderCurrentView = () => {
      switch (currentView) {
        case 'home':
          return React.createElement('div', {
            className: `h-screen w-full bg-gray-50 flex transition-all duration-300`,
            'data-name': "app-home-layout"
          },
            // Sidebar
            isSidebarVisible && React.createElement('div', {
              className: 'w-1/5 h-full'
            },
              React.createElement(Sidebar, {
                isCollapsed: false,
                currentProject: null,
                projects: projectList,
                onBackToHome: navigateToHome,
                showNewTaskButton: true
              })
            ),
            // Main content area
            React.createElement('div', {
              className: `${isSidebarVisible ? 'w-4/5' : 'w-full'} h-full transition-all duration-300`
            },
              React.createElement(ChatbotHome, { 
                onStartSolutionWorkflow: navigateToWorkflow,
                onStartBiddingWorkflow: navigateToBidding
              })
            )
          );
        case 'workflow':
          return React.createElement(CockpitView, { 
            appState: appState, 
            updateAppState: updateAppState,
            initialData: solutionData,
            onBackToHome: navigateToHome,
            projectList: projectList
          });
        case 'bidding':
          return React.createElement(BiddingFlowView, {
            onBackToHome: navigateToHome,
            projectList: projectList
          });
        default:
          return React.createElement('div', {
            className: `h-screen w-full bg-gray-50 flex transition-all duration-300`,
            'data-name': "app-home-layout"
          },
            // Sidebar
            isSidebarVisible && React.createElement('div', {
              className: 'w-1/5 h-full'
            },
              React.createElement(Sidebar, {
                isCollapsed: false,
                currentProject: null,
                projects: projectList,
                onBackToHome: navigateToHome,
                showNewTaskButton: true
              })
            ),
            // Main content area
            React.createElement('div', {
              className: `${isSidebarVisible ? 'w-4/5' : 'w-full'} h-full transition-all duration-300`
            },
              React.createElement(ChatbotHome, { 
                onStartSolutionWorkflow: navigateToWorkflow,
                onStartBiddingWorkflow: navigateToBidding
              })
            )
          );
      }
    };

    return React.createElement('div', { 
      className: "h-screen w-full",
      'data-name': "app", 
      'data-file': "app.js" 
    }, renderCurrentView());

  } catch (error) {
    console.error('App component error:', error);
    return React.createElement('div', {
      className: "p-4 text-red-600"
    }, 'Error: ' + error.message);
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
