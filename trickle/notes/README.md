# 解决方案助手原型项目

## 项目概述

解决方案助手是一个智能化的商业方案生成工具，通过结构化的对话流程，引导用户提供业务需求信息，并自动生成专业的解决方案文档。

## 主要功能

- **动态侧边栏系统**: 智能的上下文感知侧边栏，支持根据用户操作自动显隐
- **项目管理中心**: 集成项目列表和新建任务功能的统一管理界面
- **动态交互中心**: ChatbotHome组件支持智能UI变形，根据用户选择提供不同的交互体验
- **专注模式**: 在特定工作流程中自动隐藏侧边栏，提供全屏沉浸式体验
- **统一拖拽区**: 重新设计的文件上传体验，包含等待上传和文件展示两种状态
- **精美文件卡片**: 深色背景、彩色图标的高质感文件展示，支持移除操作
- **无缝数据流**: 从意图选择到数据输入再到工作流启动的一站式体验
- **投标文件生成**: BiddingFlowView组件支持完整的四步标书生成流程
- **知识库模拟**: 智能检索相关资质文件和技术模板
- **文档审阅**: 右侧滑出式文档预览，包含下载功能
- **交互式工作流**: 结构化的对话流程，引导用户完成方案生成
- **多功能选项**: 支持解决方案生成、标书制作辅助、智能报价等核心功能
- **动态内容生成**: 基于用户输入生成个性化方案内容
- **组件化开发**: 模块化的组件架构，便于维护和扩展
- **响应式设计**: 支持桌面和移动设备访问

## 用户导航流程

### 解决方案生成流程
1. **ChatbotHome** (带侧边栏) - 动态交互中心，显示项目管理侧边栏
2. **专注模式** (全屏) - 用户选择"生成解决方案"后侧边栏自动隐藏，UI转换为全屏数据输入模式
3. **返回模式** (带侧边栏) - 用户点击返回或开启方案时，侧边栏重新显示
4. **CockpitView** (带侧边栏) - 工作流程页面，接收输入数据并引导用户完成方案生成

### 投标文件生成流程
1. **ChatbotHome** (带侧边栏) - 动态交互中心，显示项目管理侧边栏
2. **BiddingFlowView** (带侧边栏) - 投标工作流程页面，包含四步骤：文件上传 → 大纲预览 → 知识库调用 → 最终文档审阅

## 技术架构

- **前端框架**: React 18
- **导航管理**: React State-based Navigation (无URL路由)
- **布局系统**: 动态双栏布局，支持侧边栏上下文感知显隐
- **状态管理**: 顶层侧边栏可见性状态控制
- **样式框架**: TailwindCSS
- **图标库**: Lucide Icons + Font Awesome
- **字体**: Inter (Google Fonts)
- **应用结构**: 单页面应用(SPA)

## 当前开发模式

**应用集成模式**: 当前处于完整应用集成状态，所有组件协同工作，支持完整的用户工作流程。

### 应用集成模式特点
- 完整的路由和页面跳转功能
- 所有组件协同工作
- 支持完整的工作流程
- 真实的用户交互体验

## 文件结构

```
├── index.html              # 主入口页面
├── app.js                  # 主应用组件
├── components/
│   ├── Sidebar.js              # 侧边栏组件
│   ├── ChatbotHome.js          # 动态交互中心主入口组件
│   ├── CockpitView.js          # 工作流程页面组件
│   ├── WorkflowCards.js        # 工作流程卡片组件
│   ├── BiddingFlowView.js      # 投标工作流程页面组件
│   ├── BiddingCards.js         # 投标工作流程卡片组件
│   └── BiddingDocumentView.js  # 标书文档审阅组件
├── utils/
│   └── workflowState.js    # 工作流状态管理工具
└── trickle/
    ├── notes/
    │   └── README.md       # 项目文档
    └── rules/
        └── rule_for_readme_maintenance.md
```

## 架构升级历程

1. **初始架构**: 基于状态切换的视图管理
2. **MPA尝试**: 临时切换到多页面应用架构以解决路由问题
3. **SPA重建**: 使用React Router DOM UMD版本成功重建单页面应用
4. **组件隔离**: 临时进入组件隔离开发模式，专注于Sidebar组件开发
5. **应用集成**: 退出组件隔离模式，恢复完整的单页面应用架构
6. **动态布局**: 实现智能侧边栏系统，支持上下文感知的显隐控制

## CDN依赖

- React 18: `https://resource.trickle.so/vendor_lib/unpkg/react@18/umd/react.production.min.js`
- React DOM 18: `https://resource.trickle.so/vendor_lib/unpkg/react-dom@18/umd/react-dom.production.min.js`
- Babel Standalone: `https://resource.trickle.so/vendor_lib/unpkg/@babel/standalone/babel.min.js`
- TailwindCSS: `https://cdn.tailwindcss.com`
- Lucide Icons: `https://resource.trickle.so/vendor_lib/unpkg/lucide-static@0.516.0/font/lucide.css`
- Font Awesome: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css`
- Google Fonts (Inter): `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`

## CDN依赖

- React 18: `https://resource.trickle.so/vendor_lib/unpkg/react@18/umd/react.production.min.js`
- React DOM 18: `https://resource.trickle.so/vendor_lib/unpkg/react-dom@18/umd/react-dom.production.min.js`
- React Router 6.30.1: `https://unpkg.com/react-router@6.30.1/dist/umd/react-router.production.min.js`
- Remix Router 1.21.0: `https://unpkg.com/@remix-run/router@1.21.0/dist/router.umd.min.js`
- React Router DOM 6.30.1: `https://unpkg.com/react-router-dom@6.30.1/dist/umd/react-router-dom.production.min.js`
