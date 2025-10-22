const WorkflowState = {
  // Workflow steps
  STEPS: {
    START: 'start',
    CLARIFICATION_BACKGROUND: 'clarification_background',
    CLARIFICATION_NEEDS: 'clarification_needs',
    CLARIFICATION_REPORTING_1: 'clarification_reporting_1',
    CLARIFICATION_REPORTING_2: 'clarification_reporting_2',
    FINAL_CONFIRMATION_FORM: 'final_confirmation_form',
    OUTLINE_REVIEW: 'outline_review',
    DOCUMENT_GENERATION: 'document_generation'
  },

  // Default data structure
  getDefaultData: () => ({
    reportTarget: null,
    reportStage: null,
    reportTitle: '鑫达钢铁统一数据分析平台解决方案',
    focusPoint: '成本效益',
    userPersona: '领导层与一线操作人员',
    businessContext: '多业务系统(MES, ERP等), 需统一数据平台',
    painPoints: '数据分散、实时性差、开发任务重',
    funcNeeds: '多数据库支持, 实时同步, T+1更新'
  }),

  // Validation helpers
  isValidStep: (step) => {
    return Object.values(WorkflowState.STEPS).includes(step);
  },

  getNextStep: (currentStep) => {
    const stepOrder = Object.values(WorkflowState.STEPS);
    const currentIndex = stepOrder.indexOf(currentStep);
    return currentIndex < stepOrder.length - 1 ? stepOrder[currentIndex + 1] : null;
  }
};

// Export for use in components
window.WorkflowState = WorkflowState;