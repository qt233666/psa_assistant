function ChatbotHome({ onStartSolutionWorkflow, onStartBiddingWorkflow, onSelectOption }) {
  try {
    const [inputValue, setInputValue] = React.useState('');
    const inputRef = React.useRef(null);

    const handleOptionClick = (option) => {
      console.log('Selected option:', option);
      
      if (option === 'solution') {
        setInputValue('帮我生成解决方案');
      } else if (option === 'tender') {
        setInputValue('我需要制作一份标书');
      } else if (option === 'pricing') {
        setInputValue('请为我提供智能报价服务');
      }
    };

    const handleFinalSubmit = () => {
      const trimmedInput = inputValue.trim();
      if (trimmedInput) {
        if (trimmedInput === '帮我生成解决方案') {
          if (onStartSolutionWorkflow) {
            onStartSolutionWorkflow();
          }
        } else if (trimmedInput === '我需要制作一份标书') {
          if (onStartBiddingWorkflow) {
            onStartBiddingWorkflow();
          }
        } else if (trimmedInput === '请为我提供智能报价服务') {
          if (onSelectOption) {
            onSelectOption('pricing', trimmedInput);
          }
        } else {
          if (onSelectOption) {
            onSelectOption('custom', trimmedInput);
          }
        }
      }
    };

    const renderInput = () => {
      return React.createElement('div', {
        className: 'relative'
      },
        React.createElement('input', {
          ref: inputRef,
          type: 'text',
          value: inputValue,
          onChange: (e) => setInputValue(e.target.value),
          onKeyPress: (e) => e.key === 'Enter' && handleFinalSubmit(),
          className: 'w-full h-20 px-6 pr-16 text-lg border-2 border-gray-200 rounded-3xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-center text-gray-700 bg-white placeholder-gray-400',
          placeholder: '请分配一个任务，或简述你的需求...',
        }),
        React.createElement('button', {
          onClick: handleFinalSubmit,
          className: 'absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-transparent hover:bg-blue-50 text-blue-600 rounded-full flex items-center justify-center transition-all'
        }, 
          React.createElement('div', {
            className: 'icon-send text-lg'
          })
        )
      );
    };

    const getSuggestionCardClass = () => {
      return 'group bg-white border border-gray-200 rounded-lg p-6 text-left hover:border-blue-300 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2';
    };

    return React.createElement('div', {
      className: 'min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex justify-center py-20 overflow-y-auto',
    },
      React.createElement('div', {
        className: 'w-full max-w-4xl mx-auto text-center'
      },
        React.createElement('div', {
          className: 'mb-16'
        },
          React.createElement('h1', {
            className: 'text-5xl font-bold text-gray-900 mb-6'
          }, '售前智能助手'),
          React.createElement('p', {
            className: 'text-xl font-medium text-gray-600'
          }, '智能生成商业文档与专业方案')
        ),

        React.createElement('div', {
          className: 'mb-16'
        },
          renderInput()
        ),

        React.createElement('div', {
          className: 'grid grid-cols-1 md:grid-cols-3 gap-6'
        },
          React.createElement('button', {
            onClick: () => handleOptionClick('solution'),
            className: getSuggestionCardClass()
          },
            React.createElement('div', {
              className: 'flex flex-col items-start space-y-3 h-full'
            },
              React.createElement('div', {
                className: 'flex justify-between items-start w-full'
              },
                React.createElement('span', {
                  className: 'text-gray-900 font-semibold text-lg'
                }, '生成解决方案'),
                React.createElement('div', {
                  className: 'icon-arrow-up-right text-gray-400 text-lg transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
                })
              ),
              React.createElement('p', {
                className: 'text-gray-600 text-sm text-left leading-relaxed'
              }, '根据您的需求和客户背景，生成专业的商业解决方案文档')
            )
          ),
          
          React.createElement('button', {
            onClick: () => handleOptionClick('tender'),
            className: getSuggestionCardClass()
          },
            React.createElement('div', {
              className: 'flex flex-col items-start space-y-3 h-full'
            },
              React.createElement('div', {
                className: 'flex justify-between items-start w-full'
              },
                React.createElement('span', {
                  className: 'text-gray-900 font-semibold text-lg'
                }, '辅助标书制作'),
                React.createElement('div', {
                  className: 'icon-arrow-up-right text-gray-400 text-lg transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
                })
              ),
              React.createElement('p', {
                className: 'text-gray-600 text-sm text-left leading-relaxed'
              }, '上传招标文件，智能生成对应的技术标书和投标方案')
            )
          ),
          
          React.createElement('button', {
            onClick: () => handleOptionClick('pricing'),
            className: getSuggestionCardClass()
          },
            React.createElement('div', {
              className: 'flex flex-col items-start space-y-3 h-full'
            },
              React.createElement('div', {
                className: 'flex justify-between items-start w-full'
              },
                React.createElement('span', {
                  className: 'text-gray-900 font-semibold text-lg'
                }, '智能报价'),
                React.createElement('div', {
                  className: 'icon-arrow-up-right text-gray-400 text-lg transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1'
                })
              ),
              React.createElement('p', {
                className: 'text-gray-600 text-sm text-left leading-relaxed'
              }, '基于项目需求和市场数据，提供精准的项目报价建议')
            )
          )
        )
      )
    );
  } catch (error) {
    console.error('ChatbotHome component error:', error);
    return null;
  }
}



