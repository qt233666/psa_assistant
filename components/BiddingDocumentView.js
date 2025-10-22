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

function BiddingDocumentView({ data }) {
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
      <div className="flex flex-col h-full" data-name="bidding-document" data-file="components/BiddingDocumentView.js">
        {/* 头部区域 */}
        <div className="p-8 pb-0">
          <div className="flex justify-between items-center mb-6 pb-4 border-b">
            <h1 className="text-2xl font-bold text-gray-900">智慧园区综合弱电项目技术标书</h1>
            <div className="flex items-center space-x-3">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                <div className="icon-download text-lg"></div>
                <span>下载标书</span>
              </button>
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
<div className="prose max-w-none text-gray-800 space-y-10">
        {/* Business Proposal Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 border-b-2 border-blue-500 pb-2 mb-6">卷一：商务标</h2>

          <h3 className="text-xl font-bold mt-8 mb-4">1. 企业资质文件</h3>
          <p className="text-base leading-relaxed">
            本章节旨在全面、清晰地展示我方作为项目投标人的综合实力、合规性与信誉度。我们深知，一个高标准、高起点的智慧园区项目，其背后必须有一个资质齐全、管理规范、信誉卓著的企业作为支撑。
          </p>

          <h4 className="text-lg font-semibold mt-6 mb-2">1.1 营业执照</h4>
          <p className="text-base leading-relaxed">
            本公司持有经国家市场监督管理部门正式核准颁发的《营业执照》，证明我司是依法注册成立的独立法人实体，具备完全的民事权利能力和民事行为能力，能够独立承担经济责任和法律义务，为双方的合作提供了最根本的法律保障。
          </p>
          
          <h4 className="text-lg font-semibold mt-6 mb-2">1.2 质量管理体系认证证书</h4>
          <p className="text-base leading-relaxed">
            我司已通过ISO9001质量管理体系认证。在本项目的实施过程中，我们将严格遵循该体系要求，对需求分析、方案设计、编码测试、部署上线、运维支持等每一个环节进行精细化管控，确保每一个交付成果都符合预定的高质量标准。
          </p>

          <h4 className="text-lg font-semibold mt-6 mb-2">1.3 国家高新技术企业证书</h4>
          <p className="text-base leading-relaxed">
            我司被认定为“国家高新技术企业”，此项国家级荣誉证明我司在智慧园区、物联网、大数据等领域掌握了核心关键技术，拥有强大的技术研发实力和持续创新能力。
          </p>

          <h4 className="text-lg font-semibold mt-6 mb-2">1.4 企业信用等级证书AAA</h4>
          <p className="text-base leading-relaxed">
            经国内权威信用评级机构的综合评估，我司荣获“企业信用等级证书AAA”级认证。这是企业信用评级的最高等级，代表我司具有卓越的履约能力、稳健的财务状况和良好的商业信誉。
          </p>

          <h3 className="text-xl font-bold mt-8 mb-4">2. 软件著作权</h3>
          <h4 className="text-lg font-semibold mt-6 mb-2">2.1 XXIOC智慧运营平台V1.0</h4>
          <p className="text-base leading-relaxed">
            XXIOC智慧运营平台是我司倾力打造的新一代园区级智能运营中心解决方案，它以BIM/GIS技术为空间基底，构建集“监、管、控、服”于一体的综合性管理驾驶舱，为管理者提供全局态势感知、智能决策支持和高效协同指挥的能力。
          </p>
          <h4 className="text-lg font-semibold mt-6 mb-2">2.2 XXBuilding X智慧建筑运营管理平台V2.0</h4>
          <p className="text-base leading-relaxed">
            XXBuilding X智慧建筑运营管理平台针对单体建筑或建筑群精细化运营管理而设计，提供资产管理、工单管理、巡检保养、能耗分析等功能模块，旨在全面提升建筑的运营效率、降低运维成本、优化用户体验。
          </p>

          <h3 className="text-xl font-bold mt-8 mb-4">3. 过往业绩与案例</h3>
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="text-lg font-semibold mb-2">3.1 中信和业设备设施智能运维平台（中信京城大厦）</h4>
              <p className="text-base leading-relaxed">为地标性超甲级写字楼定制了设备设施智能运维平台，通过统一物联中台，将楼内各大关键子系统统一接入，实现了设备全生命周期的透明化管理和工单闭环管理，显著降低了设备故障率和运维成本。</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="text-lg font-semibold mb-2">3.2 杭州运河网谷智慧园区项目</h4>
              <p className="text-base leading-relaxed">提供了以“XXIOC智慧运营平台”为核心的整体智慧园区解决方案，建设了统一IOC决策中心、便捷用户服务中心和绿色低碳运营中心，助力运河网谷获评“浙江省智慧园区示范项目”。</p>
            </div>
             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="text-lg font-semibold mb-2">3.3 海口新海港项目地块五项目（海口免税城）</h4>
              <p className="text-base leading-relaxed">为全球最大单体免税店提供了融合BIM+GIS技术的智慧商业综合体解决方案，构建了全域数字孪生体，实现了客流与环境的联动调控及关键设备预测性维护，有力保障了其卓越运营。</p>
            </div>
          </div>

          <h3 className="text-xl font-bold mt-8 mb-4">4. 项目团队</h3>
          <h4 className="text-lg font-semibold mt-6 mb-2">4.1 项目经理资质：PMP认证证书</h4>
          <p className="text-base leading-relaxed">
            项目经理持有全球公认最具权威性的PMP®认证。我们将运用PMP的科学方法论，为本项目制定详尽的项目管理计划，进行高效的过程控制、卓越的沟通协调和主动的风险管理。
          </p>
          <h4 className="text-lg font-semibold mt-6 mb-2">4.2 核心人员学历与经验证明</h4>
          <p className="text-base leading-relaxed">
            核心团队成员均拥有深厚的理论功底和丰富的实战经验，专业背景与本项目需求高度匹配，能够覆盖从底层物联对接到上层应用开发的全技术栈。核心成员均参与过多个大型智慧园区项目，团队稳定，协作顺畅。
          </p>
        </div>

        {/* Technical Proposal Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 border-b-2 border-blue-500 pb-2 mb-6">卷二：技术标</h2>
          
          <h3 className="text-xl font-bold mt-8 mb-4">1. 数字底座</h3>
          
          <h4 className="text-lg font-semibold mt-6 mb-2">1.1 物联中台</h4>
          <p className="text-base leading-relaxed mb-4">边缘节点采用IoT平台软件系统，实现边缘与各子系统、边缘与云端协同能力。IoT平台是软硬件一体化工业级IoT操作系统，致力于将复杂多样的智能化设备通信协议经过数据清洗整合，设备点位模型化，事件订阅配置器，转换输出成标准易用的协议，包含HTTP、MQTT等。通过IoT平台开放标准接口，实现与智能化设备通讯，从而降低智能化设备对接门槛，提升智能化设备通讯协议开发效率。</p>
          
          <h5 className="text-base font-semibold mt-5 mb-3">1.1.1 物模型管理</h5>
          <p className="text-base leading-relaxed">IoT平台应支持采用统一的数据模型对设备进行管理，实现实体设备到虚拟设备的转换，从而能够摆脱实体设备的框架限制，更好地为数据输出做好准备。设备模型应包括属性名称、数据类型、属性类型等基础信息。IoT平台应支持对设备模型进行新增、编辑和删除，并支持基于名称等查询条件的组合查询和模糊查询。</p>
          <p className="text-base leading-relaxed mt-3">我司拥有丰富的物模型自建能力，能够通过厂家、设备类型和设备型号，唯一标识一款设备，便于平台识别。我们的物模型涵盖了超过50个种类。主要的物模型种类如下：</p>
          <ul className="list-disc list-inside space-y-1 pl-4 text-base leading-relaxed">
            <li>设备模型, 传感器模型, 执行器模型, 照明设备模型, 家电模型... (共41+类)</li>
          </ul>
<div className="my-6 text-center">
              <img 
                src="https://app.trickle.so/storage/public/images/usr_15cb1c9630000001/f1c729e9-cf1a-4a67-be68-2c0691754a65.png" 
                alt="IoT平台架构图" 
                className="max-w-full h-auto rounded-lg shadow-sm border border-gray-200"
              />
              <p className="text-xs text-gray-500 mt-2">IoT平台系统架构示意图</p>
            </div>

          <h5 className="text-base font-semibold mt-5 mb-3">1.1.2 产品管理</h5>
          <p className="text-base leading-relaxed">平台支持对接入的设备进行产品化管理，在新增设备时，可定义其产品类型，包含直连设备、子系统、虚拟设备。每个产品可关联其唯一的“产品属性”，并与视频、资产进行关联，形成结构化的产品定义，便于同类型设备的统一管理与维护。</p>
          
          {/* ... Other sections will follow the same pattern ... */}

          <h5 className="text-base font-semibold mt-5 mb-3">1.1.4 设备管理</h5>
          <p className="text-base leading-relaxed">对接入IoT平台的物联网设备与智能化子系统设备进行管理，能够对其分类、品牌、型号等信息进行配置与台账式管理，帮助用户理清家底、从庞杂的设备系统当中解脱出来。</p>
          <div className="ml-4 mt-4 space-y-3 text-base">
            <div><p><strong className="font-semibold">设备分类:</strong> 能够对设备按照所属类别分多个层级进行管理。</p></div>
            <div><p><strong className="font-semibold">设备品牌:</strong> 支持新增、编辑和删除品牌信息。</p></div>
            <div><p><strong className="font-semibold">设备型号:</strong> 可与设备品牌进行关联，形成完整的设备厂商信息的管理体系。</p></div>
            <div><p><strong className="font-semibold">设备详细信息:</strong> 支持新增、编辑与删除设备名称、编号、安装地址等，并支持通过Excel模板批量导入。</p></div>
          </div>

          <h4 className="text-lg font-semibold mt-6 mb-2">1.2 数据底座</h4>
          <ul className="list-disc list-inside space-y-2 pl-4 text-base leading-relaxed">
            <li>园区机房和非机房区域的设备资产、能源、记录和告警等应用数据等汇聚；</li>
            <li>园区空间、客户、账户和组织机构等主数据的汇聚；</li>
            <li>提供数据给予上层应用使用，支持API方式提供数据调用服务。</li>
          </ul>

          <h3 className="text-xl font-bold mt-8 mb-4">2. 大屏决策中心</h3>
          <p className="text-base leading-relaxed">通过三维可视化大屏，整合园区安防、交通、能耗、环境、资产等宏观运营态势，为管理者提供了"一屏观全域，一键管全局"的决策支持能力。</p>
          <div className="my-8 text-center bg-gray-50 p-4 rounded-lg">
            <div className="max-w-full h-auto rounded-lg shadow-md border border-gray-200 mx-auto bg-gray-200 flex items-center justify-center" style={{height: "400px"}}>
              <p className="text-gray-500">智慧园区态势总览示意图</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">示例：智慧园区态势总览</p>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4">3. 运营管理中心</h3>
          <p className="text-base leading-relaxed">提供资产管理、工单管理、巡检保养、环境监测、能耗分析、智慧会议等一整套标准化的管理工具，旨在全面提升建筑的运营效率、降低运维成本。</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4">4. 用户服务中心（小程序）</h3>
          <p className="text-base leading-relaxed">通过统一的园区小程序，为企业员工提供无感通行、访客邀请、会议室预定、物业报修、活动报名等一站式服务，极大地提升了园区生活的便捷性和体验感。</p>
          <div className="my-8 text-center bg-gray-50 p-4 rounded-lg">
            <div className="max-w-xs h-auto rounded-lg shadow-md border border-gray-200 mx-auto bg-gray-200 flex items-center justify-center" style={{height: "300px", width: "200px"}}>
              <p className="text-gray-500">用户服务中心小程序界面</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">示例：用户服务中心小程序</p>
          </div>

            </div>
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
    console.error('BiddingDocumentView component error:', error);
    return null;
  }
}

