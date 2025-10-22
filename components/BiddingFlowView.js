function BiddingFlowView({ onBackToHome, projectList }) {
  try {
    const [workflowStep, setWorkflowStep] = React.useState('upload_prompt');
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
    const [showDocument, setShowDocument] = React.useState(false);
    const [canvasView, setCanvasView] = React.useState(null); // 'original' | 'summary' | null
    const [editingMode, setEditingMode] = React.useState(false); // Step 4激活
    const [data, setData] = React.useState({
      fileName: "投标文件大纲",
      originalContent: `第一章  比选公告
1.项目概况与比选内容
1.1项目概况：园区综合弱电管理平台研发项目，本项目预估金额XXXX元人民币（不含税）。
1.2比选内容：园区综合弱电管理平台研发项目，比选内容：数字底座（物联中台、数据底座）、大屏决策中心（园区数据可视化、可视化视觉特效）、运营管理中心（运营驾驶舱、智慧会议、绿色低碳、基础管理）、用户服务中心的软件开发。
1.3本项目不划分包件。
★1.4项目设置最高参选限价（不含税价）。最高参选限价为XXXX元。参选人报价高于最高参选限价的，其参选将被否决。
★1.5服务期：自合同签订之日起一年。
★2.参选人资格要求
2.1参选人基本资格要求
2.1.1参选人应为中华人民共和国境内法律上和财务上独立的法人或依法登记注册的其他组织，合法运作并独立于比选人和比选代理机构。参选人应具有良好的银行资信和商业信誉。须提供有效的营业执照正本或副本复印件。法人下属不具备法人资格的分支机构参与参选的，应提供所属法人针对本项目或覆盖本项目的经营事项的有效授权。
2.1.2参选人的法定代表人或负责人为同一人或者存在控股、管理关系的不同参选人，不得参加同一包件参选或者未划分包件的同一比选项目参选。
2.1.3本次比选不接受联合体参选。
2.1.4参选人应能够开具增值税专用发票，并承诺中选后向比选人开具增值税专用发票。
2.2参选人不得存在下列情形之一
（1）为比选人不具有独立法人资格的附属机构（单位）；
（2）被依法暂停或取消投标/参选资格的；
（3）被责令停产停业、暂扣或者吊销许可证、暂扣或者吊销执照； 
（4）进入清算程序，或被宣告破产，或其他丧失履约能力的情形； 
（5）在最近三年内（自2020年12月26日起）被相关行业主管部门或司法机关认定骗取中标/中选、严重违约、重大工程质量或者安全问题的；
（6）在最近五年内（自2018年12月26日起）被判处单位行贿罪，且行贿行为与采购活动相关的（以"中国裁判文书网"的生效判决为准）；
（7）在最近五年内（自2018年12月26日起）被判处合同诈骗罪的（以"中国裁判文书网"的生效判决为准）；
（8）被最高人民法院在"信用中国"网站（www.creditchina.gov.cn）或各级信用信息共享平台中列入失信被执行人名单，已执行完毕或不再执行的除外；
（9）为本比选项目提供过设计、编制技术规范和其他文件的咨询服务；
（10）为本工程项目的相关监理人，或者与本工程项目的相关监理人存在隶属关系或者其他利害关系；
（11）为本比选项目的代建人；
（12）为本比选项目的比选代理机构；
（13）与本比选项目的监理人或代建人或比选代理机构同为一个法定代表人；
（14）与本比选项目的监理人或代建人或比选代理机构存在控股或参股关系；
（15）被工商行政管理机关在国家企业信用信息公示系统中列入严重违法失信企业名单的；
（16）被判定为供应商分级结果不合格的；
（17）被纳入中国通信企业协会发布的电信和互联网行业网络安全风险警示企业名单，相关惩戒措施为供应商部分产品（或全部产品）在一定时期内不能参加竞争性采购，且本项目的采购内容（划分标包或标段的以标包、标段内容为准）涉及惩戒产品，本项目参选（应答）截止时间在惩戒期间内的。
（18）法律法规、比选文件限定的其他情形。
参选人是代理商的，本条所指的参选人也包括其所代理的制造商；联合体参选的，联合体成员均不得存在上述任一情形。
注：参选人须提供不存在以上情形的承诺书，请参照第六章参选文件格式。
2.3法律法规规定的其他要求。
3.资格审查方法
本项目采用资格后审，资格审查标准和内容见比选文件第三章"评选办法"，凡未通过资格后审的参选人，其参选将被否决。
4.比选文件的获取
4.1比选文件获取时间：凡符合资格要求的参选人,请参选人于2023年 12月 22日8时30分至2023年 12月25 日17时00分（北京时间，下同）通过以下方式购买比选文件。
4.2 购买文件渠道：网上购买。
（1）潜在参选人在神采E易平台（ https://www.ccs-ibidding.com/cms/index.htm）进行注册并登录； 
（2）点击"投标管理-购买文件"菜单进入购买文件页面进行支付，支持微信、支付宝扫码付款，付款后不需要审核即可下载文件；
4.3比选文件每套售价300 元（叁佰元），售后不退。
4.4如需领取纸质文件请联系：zhangyun_1.sh@chinaccs.cn
5.参选文件的递交
5.1 纸质文件递交：递交纸质参选文件截止时间（即参选截止时间，下同）为2023年12月 27日9时00分，参选文件递交地点：XXXX。
5.1.1参选人可以以邮寄、快递方式递交纸质参选文件，若采用此方式，请预留充足的邮寄、快递时间。比选代理人员接收参选文件时，将以拍照或视频形式检查密封情况，做好记录，并反馈参选人。比选代理人员均会妥善保管邮寄、快递凭证。
5.1.2参选人也可以自行将参选文件送达指定地点楼下后通知比选代理人员前往自取，确保无接触递交参选文件。
5.2本项目唱价将于上述同一时间、地点进行。本项目将采用线上会议远程唱价，唱价当日，比选代理人员将运用天翼云会议程序（请关注微信公众号：天翼云会议，自行下载APP，并注册账号）开启专用会议，比选代理人员将于唱价当日联系参选人进入线上唱价会议。参选人应当在参选文件递交前确认远程会议接入账号，该账号作为后期唱价时会议系统接入的参选人的唯一账号。唱价会议采用视频语音口头承诺方式，完成确认。确认无误后结束唱价会议，纸质唱价记录不再进行签字确认。
5.3 出现以下情形之一时，比选代理机构不予接收参选文件：
5.3.1 逾期送达或者未送达指定地点的；
5.3.2 未按照比选文件要求密封的；
5.3.3 未按照比选公告要求获得本项目比选文件的。
6.发布公告的媒介
本比选公告在中国电信阳光采购网（ https://caigou.chinatelecom.com.cn/ctsc-portal/ctscPortal）、中国招标投标公共服务平台（http://www.cebpubservice.com/）上发布，其他媒介转载无效。 
中选结果公示将在中国电信阳光采购网（ https://caigou.chinatelecom.com.cn/ctsc-portal/ctscPortal）、中国招标投标公共服务平台（http://www.cebpubservice.com/）上发布。 
除上述外，我公司不在其他任何网站、论坛等媒介上发布任何采购信息，其他任何媒介上转载的、以我公司为采购主体的采购信息均为非法转载，均为无效。
7.联系及异议接收方式
7.1联系方式
比选人：XXXX
比选人地址：XXXX
比选代理机构：XXXX
联系人（业务）：XXX
联系电话： XXXX
邮编：XXXX
开户银行：XXXX 
银行账号：XXXX
传真：XXXX
7.2异议接收方式
异议接收邮箱：XXXXX`,



      summaryContent: `### 基本信息 
| 关键信息 | 详情 | 
| :--- | :--- | 
| 项目名称 | 园区综合弱电管理平台研发项目 | 
| 招标单位 | XXXX有限公司 | 
| 项目编号 | （XXXX） | 
| 项目份额分配 | 中标人数量 1 家，份额比例 100% | 
| 项目预算/最高限价 | XXXX元（不含税价），报价高于此限价将被否决 | 
| 提交投标文件截止时间 | 2023年12月27日9时00分 | 
| 开标时间 | 2023年12月27日9时00分 | 
| 开标地点 | XXXX（以纸质文件递交地点为准） | 
| 参选有效期 | 90天 | 
| 保证金 | 20,000元 (形式包括银行保函、电汇等) | 
| 文件份数 | 正本1份，副本1份，电子版1份（U盘） | 
| 封装要求 | 外层包封；内层单独密封"参选一览表"并加盖骑缝章；电子版单独封装 | 
| 签字/盖章要求 | 逐页加盖公章并由法定代表人/授权代理人手签；技术文件需加盖骑缝章或逐页盖章 | 

### 供应商资格要求 
| 类别 | 要求 | 
| :--- | :--- | 
| 基本资格 | 独立法人或依法注册的其他组织；不接受联合体投标；能开具增值税专用发票 | 
| 利益冲突 | 法定代表人/负责人为同一人或存在控股管理关系的不同单位不得同时投标 | 
| 禁止情形 | (原文列举22项) 包括：被暂停/取消投标资格、破产清算、近三年骗取中标/重大质量问题、近五年涉及单位行贿罪/合同诈骗罪、被列入失信被执行人名单等 | 

### 废标条款 
| 类别 | 详情 | 
| :--- | :--- | 
| 资格后审不合格 | 未提供有效营业执照；存在控股管理关系冲突；未按要求开具发票能力等 | 
| 实质性条款不满足 | 标注"★"的条款未响应；非实质性条款偏离超过10项 | 
| 报价相关 | 报价高于最高限价；算术错误修正后拒绝确认；被认定低于成本价且无法合理解释 | 

### 应答所需提交文件 (部分) 
- 参选函（含报价确认） 
- 法定代表人身份证明及授权书 
- 承诺书（含廉洁承诺、无关联关系承诺） 
- 资格审查文件（营业执照等） 
- 业绩证明（近3年同类项目合同） 
- 技术偏离表 
- 网络信息安全承诺书 
- 参选一览表（单独密封） 

### 核心承诺要求 
- 未经书面同意，不转包/分包 
- 提供7×24小时故障响应（修复时间≤24小时） 
- 数据安全：按层级授权管理，支持密码策略 
- 源代码及知识产权归属甲方 
- 配合网络安全审查，禁止非法获取用户数据 
- 履行保密义务（至合同终止后5年） 

---

## 评分要求 

### 评分标准概述 
本项目采用综合评估法，总分100分。综合得分 = 商务部分 + 技术部分 + 服务部分 + 价格部分。 
**评分内容分值构成（总分100分）** 
| 评审内容 | 分值 | 
| :--- | :--- | 
| 商务部分 | 5分 | 
| 技术部分 | 50分 | 
| 服务部分 | 5分 | 
| 价格部分 | 40分 | 

*综合得分相同的，处理原则：价格得分高者优先 > 商务得分高者优先 > 技术得分高者优先 > 服务得分高者优先 > 评委无记名投票。* 

---

### 详细评分标准 

**商务部分评分标准 (5分)** 
| 评审因素 | 评审标准 | 配分 | 
| :--- | :--- | :--- | 
| 企业资质 | 1. CMMI认证三级得2分，五级得3分；<br>2. 国家高新技术企业认定得2分；<br>(需提供证书复印件) | 5 | 

**技术部分评分标准 (50分)** 
| 评审因素 | 评审标准 | 配分 | 
| :--- | :--- | :--- | 
| 软件设计方案 | (含数字底座、大屏决策中心、运营管理中心、用户服务中心) 全面性和合理程度：<br> - 优：[4, 5]分 <br> - 中：[2, 4)分 <br> - 差：[0, 2)分 | 5 | 
| 物模型自建能力 | (支持定义设备属性，通过厂家、类型、型号唯一标识设备) 全面性和合理程度：<br> - 优：[4, 5]分 <br> - 中：[2, 4)分 <br> - 差：[0, 2)分 | 5 | 
| 页面组态能力 | (支持SVG/HTML，定制化三维显示和电子地图) 全面性和合理程度：<br> - 优：[4, 5]分 <br> - 中：[2, 4)分 <br> - 差：[0, 2)分 | 5 | 
| 可视化视觉特效 | (游戏级渲染引擎，实时渲染科技感楼宇，支持道路流光、设备告警等) 全面性和合理程度：<br> - 优：[4, 5]分 <br> - 中：[2, 4]分 <br> - 差：[0, 2]分 | 5 | 
| 设备物联能力 | (提供自有接口库系统对接口驱动进行管理) <br> - 无法提供截图：0分 <br> - 接口驱动 > 50个：3分 <br> - 接口驱动 > 100个：5分 | 5 | 
| 数据安全能力 | (支持层级授权、角色授权、多粒度权限控制、密码安全策略) <br> - 提供截图证明满足：3分 <br> - 不满足：0分 | 3 | 
| 系统架构设计 | (采用分层+分布式微服务架构，具解耦性、开放性、易运维性) <br> - 提供系统架构设计图满足：5分 <br> - 不满足：0分 | 5 | 
| 项目实施方案 | 方案合理性及针对性：<br> - 优：[4, 5]分 <br> - 中：[2, 4)分 <br> - 差：[0, 2)分 | 5 | 
| 项目负责人 | 具备相关行业功能5年及以上资质 <br> (需提供证书及近3个月社保证明) | 3 | 
| 项目案例业绩 | (2020.1.1起相关软件开发项目合同) <br> - 5项及以上：5分 <br> - 3项及以上：3分 <br> - 2项及以上：1分 | 5 | 
| 知识产权 | 拥有物联平台相关软著或专利：2分 <br> 拥有可视化相关软著或专利：2分 | 4 | 

**价格部分评分标准 (40分)** 
| 评审因素 | 评审标准 | 
| :--- | :--- | 
| 报价评分 | (有效报价≤5家) 平均价=基准价(40分)。每高于基准价5%扣2分，每低于基准价5%扣1分 (最多扣20分)。<br> (有效报价>5家) 去除最高和最低报价后取平均价=基准价(40分)。扣分规则同上。 | 

---

## 招标需求 

### 项目需求概述 
- **项目名称：** 园区综合弱电管理平台研发项目 
- **预估金额：** XXXX元人民币（不含税） 
- **比选内容：** 数字底座（物联中台、数据底座）、大屏决策中心（园区数据可视化、可视化视觉特效）、运营管理中心（运营驾驶舱、智慧会议、绿色低碳、基础管理）、用户服务中心（小程序）的软件开发。 
- **服务期：** 自合同签订之日起一年。 

### 服务项 (及详细服务需求) 
*我已将原文中重复的"详细服务需求"部分合并至此* 
| 序号 | 一级模块 | 二级模块 | 功能描述 (摘要) | 数量 | 单位 | 
| :--- | :--- | :--- | :--- | :--- | :--- | 
| 1 | 数字底座 | 物联中台 | 1. 对接非机房区域子系统(安防、消防、梯控等)；<br> 2. 对接机房区域子系统(动环、空调、门禁等)；<br> 3. 对接服务机器人；<br> 4. 提供北向应用调用接口；<br> 5. 具备告警、日志管理。 | 1 | 项 | 
| | | 数据底座 | 1. 汇聚设备资产、能源、告警等应用数据；<br> 2. 汇聚空间、客户、账户等主数据；<br> 3. 提供API数据调用服务。 | 1 | 项 | 
| 2 | 大屏决策中心 | 园区数据可视化 | 1. 3D可视化展示，监控业务和资产；<br> 2. 数字化展示能效、人效、车效、事效等指标；<br> 3. 物业综合数据可视化(人车出入、告警等)；<br> 4. 资产数据可视化(设备状态、台账、远程控制)；<br> 5. 能效分析可视化；<br> 6. 异常告警/故障可视化 (联动三维场景)。 | 1 | 项 | 
| | | 可视化视觉特效 | 1. 建立L3级别模型(大场景、土建、机电、智能化)；<br> 2. 支持视觉特效(道路流光、设备告警)、昼夜/四季/天气切换、多人称漫游。 | 1 | 项 | 
| 3 | 运营管理中心 | 运营驾驶舱 | 1. 电子地图呈现运营态势(设备、客流、能耗等)；<br> 2. 子系统运维(拓扑图、状态可视化)；<br> 3. 异常告警/故障可视化 (联动地图/拓扑图)；<br> 4. 告警处理(误报消警、转工单)。 | 1 | 项 | 
| | | 智慧会议 | 1. 会议室管理(增删改、审批配置)；<br> 2. 会议室预约(联动门禁：人脸、二维码、刷卡)；<br> 3. 会议室智控(光感联动照明、插座)。 | 1 | 项 | 
| | | 绿色低碳 | 1. 能耗管理(水电汽采集、历史数据、PUE/WUE)；<br> 2. 碳排管理(碳排放分析、定额管理、碳报告)；<br> 3. 节能管理(联动照明、空调、插座)；<br> 4. 绿电管理(监测光伏设备)；<br> 5. 用能异常诊断分析(相似日算法、总支偏差)；<br> 6. 基于神经网络算法训练节能模型(用能/碳排预测)；<br> 7. 低碳宣传(电子屏导览、低碳竞赛积分)。 | 1 | 项 | 
| | | 基础管理 | 1. 通讯录管理(多级组织架构、对接第三方办公)；<br> 2. 设备及资产管理(空间设备概览、全生命周期台账、实时参数监测)；<br> 3. 客户档案(维护园区机房客户信息、员工信息)。 | 1 | 项 | 
| 4 | 用户服务中心 (小程序) | 基础管理 | 用户权限、账号登录、个人中心、消息通知。 | 1 | 项 | 
| | | 访客预约 | 内部邀约/代约模式；短信/微信通知；同步员工日程。 | 1 | 项 | 
| | | 会议室预约 | 查看会议室占用情况；在线预定；消息推送。 | 1 | 项 | 
| | | 园区管家 | 基于知识库提供设备报修、保养、告警中心等服务。 | 1 | 项 | 
| 5 | 实施 | 数据联调 | 含软件部署、系统调试、数据联调等。 | 1 | 项 | 

### 网络与信息安全有关要求 
参选人提供的产品需确保比选人的网络与信息安全，若存在安全风险造成实际损失的，所产生一切费用由参选人承担。 

---

## 4. 实质性条款 (带★) 
4.1 ★ 必须为中国境内独立法人或依法注册的其他组织，提供有效营业执照。 
4.2 ★ 法定代表人/负责人为同一人或存在控股、管理关系的不同参选人，不得同时参加。 
4.3 ★ 不接受联合体参选。 
4.4 ★ 能够开具增值税专用发票。 
4.5 ★ 报价不得高于最高参选限价XXXX元（不含税价）。 
4.6 ★ 服务期：自合同签订之日起一年。 
4.7 ★ 比选文件中标识"★"的条款，均为实质性条款，不满足则否决。 
4.8 ★ 参选报价为总价。 
4.9 ★ 不含税报价最多保留2位小数。 
4.10 ★ 应税类型为：现代服务、生活服务、销售无形资产等；小规模纳税人。 
4.11 ★ 参选有效期：90天。 
4.12 ★ 必须递交参选保证金：20000元。 
4.13 ★ 保证金形式(银行保函、电汇等)必须从参选人账户转出。 
4.14 ★ 不允许备选参选方案。 
4.15 ★ 纸质文件正本1份，副本1份(双面打印)，电子版1份（U盘）。 
4.16 ★ 纸质文件需A4胶装或平装，不可活页。 
4.17 ★ 所有参选文件应增加外层包封。 
4.18 ★ 唱价时需确定监督人。 
4.19 ★ 评选委员会人数：5人。 
4.20 ★ 中选人数量：1个。 
4.21 ★ 履约保证金：【不收取履约保证金】。 
4.22 ★ 试图影响评选将被否决。`,
      outlineContent: `# 商务标
## 1. 企业资质文件
  1.1 营业执照
  1.2 质量管理体系认证证书
  1.3 国家高新技术企业证书
  1.4 企业信用等级证书AAA

## 2. 软件著作权
  2.1 XXIOC智慧运营平台V1.0
  2.2 XXBuilding X智慧建筑运营管理平台V2.0

## 3. 过往业绩与案例
  3.1 中信和业设备设施智能运维平台（中信京城大厦）
  3.2 杭州运河网谷智慧园区项目
  3.3 海口新海港项目地块五项目（又名：海口免税城）

## 4. 项目团队
  4.1 项目经理资质：PMP认证证书
  4.2 核心人员学历与经验证明

# 技术标
## 1. 数字底座
  1.1 物联中台
    1.1.1 物模型管理
    1.1.2 产品管理
    1.1.3 子系统管理
    1.1.4 设备管理
    1.1.5 设备群组管理
    1.1.6 数据采集与监测
    1.1.7 边缘网关
    1.1.8 对外接口与开放能力
  1.2 数据底座
    1.2.1 项目空间管理
    1.2.2 数据汇聚与集成
    1.2.3 数据处理服务
    1.2.4 主数据管理
    1.2.5 数据存储方案
    1.2.6 平台对外接口设计

## 2. 大屏决策中心
  2.1 园区数据可视化
    2.1.1 管理驾驶舱（能效、人效、车效、事效等）
    2.1.2 物业综合数据可视化（人车出入、各类告警）
    2.1.3 资产数据可视化
    2.1.4 能效分析可视化
    2.1.5 告警可视化与处理
  2.2 可视化视觉特效
    2.2.1 BIM建模（大场景、土建、机电、智能化）
    2.2.2 视觉特效（基础特效、天气切换、场景漫游）

## 3. 运营管理中心
  3.1 运营驾驶舱
    3.1.1 运营态势综合展示
    3.1.2 子系统运维视图
    3.1.3 告警中心与处理流程
  3.2 智慧会议
    3.2.1 会议室管理
    3.2.2 会议预约与审批
    3.2.3 会议智控
    3.2.4 会议统计
  3.3 绿色低碳
    3.3.1 能耗管理（监测、分析、定额、告警、配置）
    3.3.2 碳排管理（碳排放管理、碳资产管理）
    3.3.3 节能管理（运行模式、联动控制）
    3.3.4 绿电管理
    3.3.5 用能异常诊断分析
    3.3.6 低碳宣传
  3.4 基础管理
    3.4.1 空间与项目管理
    3.4.2 通讯录与客户档案管理
    3.4.3 设备及资产管理
    3.4.4 用户权限管理
    3.4.5 消息中心
    3.4.6 日志管理

## 4. 用户服务中心（小程序）
  4.1 基础管理
    4.1.1 账号登录与权限
    4.1.2 个人中心
    4.1.3 消息通知
  4.2 访客预约
    4.2.1 员工发起邀请
    4.2.2 访客自助预约与审批
  4.3 会议室预约
    4.3.1 会议室状态查看与预定
  4.4 园区管家
    4.4.1 工单管理（报事报修）
    4.4.2 设备保养管理
    4.4.3 巡检管理
    4.4.4 设备台账
    4.4.5 告警中心`
    });
    
    const [messages, setMessages] = React.useState([]);
    const [confirmedCards, setConfirmedCards] = React.useState(new Set());
    const conversationRef = React.useRef(null);

    React.useEffect(() => {
      runWorkflowStep();
    }, [workflowStep]);

    React.useEffect(() => {
      if (conversationRef.current) {
        conversationRef.current.scrollTop = conversationRef.current.scrollHeight;
      }
    }, [messages]);

    const addMessage = (type, content) => {
      const aiThinkingTime = Math.random() * 500 + 300;
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type, 
          content, 
          id: Date.now() + Math.random() 
        }]);
      }, type === 'status' ? aiThinkingTime : 0);
    };

    const addCard = (cardData) => {
      setMessages(prev => [...prev, { 
        type: 'card', 
        content: cardData, 
        id: Date.now() + Math.random() 
      }]);
    };

    const runWorkflowStep = () => {
      switch (workflowStep) {
        case 'upload_prompt':
          addMessage('guidance', '您好，我是您的技术标书生成助手。请上传您的招标文件，我将为您生成一份专业的解决方案。');
          setTimeout(() => addCard({
            type: 'upload',
            title: '第一步：文件上传',
            id: 'card-upload'
          }), 200);
          break;
        case 'file_analysis':
          addMessage('status', `[状态] 已收到文件 "${data.fileName}"，正在解析并分析文件内容...`);
          setTimeout(() => {
            addMessage('guidance', '文件解析完成！我已为您分析了招标文件的核心需求，并提取了关键评分项。请查看分析结果。');
            addCard({
              type: 'file_analysis',
              title: '第二步：文件解析结果展示',
              id: 'card-file-analysis'
            });
            // Step 2后自动折叠侧边栏，显示右侧画布
            setSidebarCollapsed(true);
            setShowDocument(true); // 确保显示右侧画布
            setCanvasView('summary');
            // 不自动进入下一步，等待用户确认
          }, 1500);
          break;
        case 'outline_settings':
          addMessage('guidance', '现在请设置大纲生成参数，包括篇幅选择、标书类型等。');
          addCard({
            type: 'outline_settings',
            title: '第三步：大纲生成设置',
            id: 'card-outline-settings'
          });
          break;
        case 'outline_review':
          addMessage('status', '[状态] 正在根据您的设置生成大纲预览...');
          setTimeout(() => {
            addMessage('guidance', '大纲预览已生成！请审阅并修改大纲内容，确认后即可生成标书正文。');
            addCard({
              type: 'outline',
              title: '第四步：大纲预览与修订',
              id: 'card-outline-review'
            });
          }, 2000);
          break;
        case 'final_editing':
          addMessage('status', '[状态] 正在生成标书正文，请稍候...');
          setTimeout(() => {
            setEditingMode(true);
            setShowDocument(true);
            addMessage('guidance', '标书正文已生成！您现在可以在右侧编辑器中审阅和修改内容。');
          }, 2000);
          break;
      }
    };

    const handleFileUploaded = (cardId) => {
      setConfirmedCards(prev => new Set([...prev, cardId]));
      setData(prev => ({...prev, fileName: "智慧园区综合弱电项目招标文件.docx"}));
      setWorkflowStep('file_analysis');
    };

    const handleFileAnalysisConfirm = (cardId) => {
      setConfirmedCards(prev => new Set([...prev, cardId]));
      setWorkflowStep('outline_settings');
    };

    const handleOutlineSettingsConfirm = (cardId) => {
      setConfirmedCards(prev => new Set([...prev, cardId]));
      setWorkflowStep('outline_review');
    };

    const handleOutlineConfirm = (cardId, outlineContent) => {
      setConfirmedCards(prev => new Set([...prev, cardId]));
      setData(prev => ({...prev, outlineContent}));
      setWorkflowStep('final_editing');
    };

    return (
      <div className="h-full flex" data-name="bidding-flow" data-file="components/BiddingFlowView.js">
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          currentProject="智慧园区综合弱电项目标书"
          onBackToHome={onBackToHome}
          projects={projectList}
          showNewTaskButton={false}
          onExpandSidebar={() => setSidebarCollapsed(false)}
        />
        
        <main className={`${
          editingMode 
            ? 'w-full md:w-1/3' 
            : (workflowStep === 'file_analysis' || workflowStep === 'outline_settings' || workflowStep === 'outline_review')
              ? 'w-full md:w-3/5'  // 步骤2和3：中间区域占60%
              : sidebarCollapsed 
                ? 'main-content-split' 
                : 'w-4/5'
        } h-full flex flex-col bg-gray-50 transition-all duration-500 ease-in-out`}>

          <div ref={conversationRef} className={`flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar ${editingMode ? 'text-sm' : ''}`}>
            {editingMode ? (
              // 编辑模式：简化显示历史记录
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200 shadow-sm">
                  <h3 className="text-sm font-semibold text-blue-800 mb-3 flex items-center">
                    <span className="mr-2">📋</span>
                    工作流程记录
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center space-x-3 p-2 bg-white rounded border border-green-100">
                      <span className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></span>
                      <span className="text-green-700 font-medium">✓ 文件上传完成</span>
                    </div>
                    <div className="flex items-center space-x-3 p-2 bg-white rounded border border-green-100">
                      <span className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></span>
                      <span className="text-green-700 font-medium">✓ 文件解析完成</span>
                    </div>
                    <div className="flex items-center space-x-3 p-2 bg-white rounded border border-green-100">
                      <span className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></span>
                      <span className="text-green-700 font-medium">✓ 大纲设置完成</span>
                    </div>
                    <div className="flex items-center space-x-3 p-2 bg-white rounded border border-green-100">
                      <span className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></span>
                      <span className="text-green-700 font-medium">✓ 大纲确认完成</span>
                    </div>
                    <div className="flex items-center space-x-3 p-2 bg-blue-50 rounded border border-blue-200">
                      <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 animate-pulse"></span>
                      <span className="text-blue-700 font-medium">→ 正在编辑标书正文</span>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 text-center">
                  <button 
                    onClick={() => setEditingMode(false)}
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    查看完整对话记录
                  </button>
                </div>
              </div>
            ) : (
              // 正常模式：显示完整对话
              messages.map((message) => (
                <BiddingMessage 
                  key={message.id}
                  message={message}
                  data={data}
                  confirmedCards={confirmedCards}
                  onFileUploaded={handleFileUploaded}
                  onFileAnalysisConfirm={handleFileAnalysisConfirm}
                  onOutlineSettingsConfirm={handleOutlineSettingsConfirm}
                  onOutlineConfirm={handleOutlineConfirm}
                />
              ))
            )}
          </div>
          
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="relative">
              <input 
                type="text"
                className="w-full p-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="您可以随时输入补充信息..."
                disabled
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-not-allowed" aria-label="发送">
                <div className="icon-send text-lg"></div>
              </button>
            </div>
          </div>
        </main>

        {showDocument && !editingMode && (
          <aside className={`${
            (workflowStep === 'file_analysis' || workflowStep === 'outline_settings' || workflowStep === 'outline_review')
              ? 'w-full md:w-2/5'  // 步骤2和3：右侧画布占40%
              : 'w-full md:w-2/3'  // 其他步骤：右侧画布占67%
          } h-full bg-white border-l border-gray-200 flex flex-col overflow-hidden transition-all duration-500 ease-in-out slide-in-right`}>
            <CanvasPanel 
              originalContent={data.originalContent}
              summaryContent={data.summaryContent}
            />
          </aside>
        )}

        {showDocument && editingMode && (
          <aside className="w-full md:w-2/3 h-full bg-white border-l border-gray-200 flex flex-col overflow-hidden transition-all duration-500 ease-in-out slide-in-right">
            <BiddingDocumentView data={data} />
          </aside>
        )}
      </div>
    );
  } catch (error) {
    console.error('BiddingFlowView component error:', error);
    return null;
  }
}
