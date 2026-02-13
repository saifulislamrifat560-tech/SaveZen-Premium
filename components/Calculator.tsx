import React, { useState } from 'react';
import { Delete, Calculator as CalcIcon, History } from 'lucide-react';

export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0'); // Visual display (Main number)
  const [expression, setExpression] = useState(''); // Math logic
  const [historyDisplay, setHistoryDisplay] = useState(''); // Visual history (small top text)
  const [lastWasResult, setLastWasResult] = useState(false);

  const isOperator = (char: string) => ['+', '-', '*', '/'].includes(char);

  const formatNumber = (numStr: string) => {
    if (numStr === 'Error') return 'Error';
    if (!numStr) return '';
    // Format with commas for better readability, handle decimals
    const parts = numStr.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join('.');
  };

  const updateDisplay = (newDisplay: string, newExpr: string, newHist: string) => {
    setDisplay(newDisplay);
    setExpression(newExpr);
    setHistoryDisplay(newHist);
  };

  const handleNumber = (num: string) => {
    if (lastWasResult) {
      if (num === '.') {
        updateDisplay('0.', '0.', '0');
      } else {
        updateDisplay(num, num, '');
      }
      setLastWasResult(false);
      return;
    }

    // Decimal Validation
    if (num === '.') {
       const segments = expression.split(/[\+\-\*\/]/);
       const currentSegment = segments[segments.length - 1];
       if (currentSegment.includes('.')) return;
    }

    if (display === '0' || display === 'Error') {
      if (num === '.') {
        updateDisplay('0.', expression + '0.', historyDisplay);
      } else {
        updateDisplay(num, expression === '0' ? num : expression + num, historyDisplay);
      }
    } else {
      // If adding to a number after an operator, clear the main display visually but keep expression
      const lastChar = expression.slice(-1);
      if (isOperator(lastChar)) {
         setDisplay(num);
         setExpression(expression + num);
      } else {
         setDisplay(display + num);
         setExpression(expression + num);
      }
    }
  };

  const handleOperator = (op: string, visualOp: string) => {
    if (display === 'Error') return;
    
    if (lastWasResult) {
      setLastWasResult(false);
      setHistoryDisplay(display + ' ' + visualOp);
      setExpression(display + op);
      return;
    }

    if (!expression) {
        if (op === '-') {
            updateDisplay('-', '-', '-');
        }
        return;
    }

    const lastChar = expression.slice(-1);
    if (isOperator(lastChar)) {
      // Replace operator
      setExpression(prev => prev.slice(0, -1) + op);
      setHistoryDisplay(prev => prev.slice(0, -2) + ' ' + visualOp);
    } else {
      setExpression(prev => prev + op);
      setHistoryDisplay(expression + ' ' + visualOp);
      setDisplay(''); // Clear main display for next number
    }
  };

  const handlePercent = () => {
     if (display === 'Error' || !display) return;
     try {
       const currentVal = parseFloat(display.replace(/,/g, ''));
       const percentVal = currentVal / 100;
       
       // If in the middle of an expression (e.g. 50 + 10%)
       // This simple logic just treats the current number as %
       const newExpr = expression.slice(0, -display.length) + percentVal;
       
       setDisplay(String(percentVal));
       setExpression(newExpr);
     } catch (e) {
       updateDisplay('Error', '', '');
     }
  };

  const handleClear = () => {
    updateDisplay('0', '', '');
    setLastWasResult(false);
  };

  const handleDelete = () => {
    if (display === 'Error' || lastWasResult) {
      handleClear();
      return;
    }
    
    if (display.length > 1) {
       const newDisp = display.slice(0, -1);
       setDisplay(newDisp);
       setExpression(prev => prev.slice(0, -1));
    } else {
       setDisplay('0');
       setExpression(prev => prev.slice(0, -1)); // This might need logic adjustment depending on use case
       if (expression.length <= 1) setExpression('');
    }
  };

  const handleCalculate = () => {
    try {
      if (!expression) return;
      if (/\/0(?![0-9])/.test(expression)) throw new Error("Division by Zero");

      // eslint-disable-next-line no-new-func
      const result = new Function('return ' + expression)();
      
      if (!isFinite(result) || isNaN(result)) {
        updateDisplay('Error', '', '');
        setLastWasResult(true);
        return;
      }

      // Format result to max 8 decimals to avoid floating point weirdness
      const formattedResult = parseFloat(result.toFixed(8)).toString();
      
      setHistoryDisplay(historyDisplay + ' ' + display + ' =');
      setDisplay(formattedResult);
      setExpression(formattedResult);
      setLastWasResult(true);
    } catch (error) {
      updateDisplay('Error', '', '');
      setLastWasResult(true);
    }
  };

  const buttons = [
    { label: 'C', type: 'clear', action: handleClear },
    { label: <Delete size={20} />, type: 'func', action: handleDelete },
    { label: '%', type: 'func', action: handlePercent },
    { label: '÷', type: 'op', action: () => handleOperator('/', '÷') },
    
    { label: '7', type: 'num', action: () => handleNumber('7') },
    { label: '8', type: 'num', action: () => handleNumber('8') },
    { label: '9', type: 'num', action: () => handleNumber('9') },
    { label: '×', type: 'op', action: () => handleOperator('*', '×') },
    
    { label: '4', type: 'num', action: () => handleNumber('4') },
    { label: '5', type: 'num', action: () => handleNumber('5') },
    { label: '6', type: 'num', action: () => handleNumber('6') },
    { label: '-', type: 'op', action: () => handleOperator('-', '-') },
    
    { label: '1', type: 'num', action: () => handleNumber('1') },
    { label: '2', type: 'num', action: () => handleNumber('2') },
    { label: '3', type: 'num', action: () => handleNumber('3') },
    { label: '+', type: 'op', action: () => handleOperator('+', '+') },
    
    { label: '00', type: 'num', action: () => handleNumber('00') },
    { label: '0', type: 'num', action: () => handleNumber('0') },
    { label: '.', type: 'num', action: () => handleNumber('.') },
    { label: '=', type: 'equal', action: handleCalculate },
  ];

  const getBtnClass = (type: string) => {
    const base = "h-16 w-full rounded-2xl text-xl font-medium transition-all duration-200 active:scale-90 flex items-center justify-center shadow-lg backdrop-blur-md";
    switch (type) {
      case 'clear': return `${base} bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20`;
      case 'func': return `${base} bg-slate-700/40 text-cyan-200 border border-white/5 hover:bg-slate-700/60`;
      case 'op': return `${base} bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/30 text-2xl pb-1`;
      case 'equal': return `${base} bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-cyan-500/30 hover:shadow-cyan-500/50 border border-white/20`;
      default: return `${base} bg-white/5 text-slate-100 border border-white/5 hover:bg-white/10 text-2xl font-light`;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)] pb-10">
       
       {/* Header */}
       <div className="flex items-center gap-3 mb-6 w-full max-w-sm px-2 animate-fade-in-down">
         <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg shadow-indigo-500/20 text-white">
            <CalcIcon size={24} />
         </div>
         <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">ক্যালকুলেটর</h2>
            <p className="text-gray-400 text-sm">হিসাব-নিকাশ করুন সহজে</p>
         </div>
       </div>

       {/* Main Body */}
       <div className="w-full max-w-sm glass-card rounded-[2.5rem] p-6 shadow-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl">
          
          {/* Display Screen */}
          <div className="mb-6 relative">
            <div className="bg-black/40 rounded-3xl p-6 text-right shadow-inner border border-white/5 h-36 flex flex-col justify-end overflow-hidden">
                {/* History Expression */}
                <div className="text-gray-400 text-sm font-mono h-6 flex items-center justify-end gap-2 opacity-70 overflow-hidden whitespace-nowrap">
                   {historyDisplay && <History size={12} />}
                   {historyDisplay}
                </div>
                
                {/* Main Number */}
                <div className="text-5xl font-light text-white tracking-tight overflow-x-auto scrollbar-none whitespace-nowrap mt-1">
                    {display || '0'}
                </div>
            </div>
            
            {/* Glossy Reflection overlay */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent rounded-t-3xl pointer-events-none"></div>
          </div>

          {/* Keypad */}
          <div className="grid grid-cols-4 gap-3">
             {buttons.map((btn, idx) => (
                <button
                  key={idx}
                  onClick={btn.action}
                  className={getBtnClass(btn.type)}
                >
                  {btn.label}
                </button>
             ))}
          </div>
       </div>
    </div>
  );
};