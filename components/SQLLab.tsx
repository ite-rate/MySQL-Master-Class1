import React, { useState, useEffect } from 'react';
import { Terminal, Play } from 'lucide-react';

interface SQLLabProps {
  initialCode?: string;
}

const SQLLab: React.FC<SQLLabProps> = ({ initialCode = '' }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunnning, setIsRunning] = useState(false);

  useEffect(() => {
    setCode(initialCode);
    setOutput(null);
  }, [initialCode]);

  const handleRun = () => {
    setIsRunning(true);
    setOutput(null);
    
    // Simulate network delay
    setTimeout(() => {
      setIsRunning(false);
      if (code.toLowerCase().includes('call') || code.toLowerCase().includes('select')) {
        if(code.includes('p3')) {
            setOutput(`+--------+
| result |
+--------+
| 不及格 |
+--------+
1 row in set (0.00 sec)

Query OK, 0 rows affected (0.00 sec)`);
        } else if (code.includes('p4')) {
            setOutput(`Query OK, 0 rows affected (0.00 sec)

+---------+
| @result |
+---------+
| 及格    |
+---------+
1 row in set (0.00 sec)`);
        } else if (code.includes('p_sum') || code.includes('p9')) {
            setOutput(`+-------+
| total |
+-------+
|    55 |
+-------+
1 row in set (0.01 sec)

Query OK, 0 rows affected`);
        } else if (code.includes('show engine innodb status')) {
             setOutput(`*************************** 1. row ***************************
Type: InnoDB
Name: 
Status: 
=====================================
2025-11-04 23:09:00 0x1234 INNODB MONITOR OUTPUT
=====================================
Per second averages calculated from the last 1 seconds
...
----------------------
BUFFER POOL AND MEMORY
----------------------
Total large memory allocated 137428992
Dictionary memory allocated 435677
Buffer pool size   8191
Free buffers       7024
Database pages     1160
Old database pages 448
Modified db pages  0
...
------------
TRANSACTIONS
------------
Trx id counter 2048
Purge done for trx's n:o < 2046 undo n:o < 0 state: running
History list length 6
LIST OF TRANSACTIONS FOR EACH SESSION:
---TRANSACTION 421987366583064, not started
0 lock struct(s), heap size 1136, 0 row lock(s)
...`);
        } else {
            setOutput(`Query OK, 1 row affected (0.02 sec)
Matches: 1  Changed: 1  Warnings: 0`);
        }
      } else {
        setOutput('Query OK, 0 rows affected (0.01 sec)');
      }
    }, 600);
  };

  return (
    <div className="mt-6 bg-slate-900 rounded-lg overflow-hidden border border-slate-700 shadow-2xl">
      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-2 text-slate-300">
          <Terminal size={16} />
          <span className="text-sm font-mono font-bold">Interactive SQL Lab</span>
        </div>
        <button 
          onClick={handleRun}
          disabled={isRunnning}
          className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1.5 rounded transition-colors disabled:opacity-50"
        >
          <Play size={12} />
          {isRunnning ? 'Running...' : 'Run'}
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 h-64">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="bg-slate-900 text-slate-100 p-4 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-blue-500/50 w-full h-full"
          spellCheck={false}
        />
        <div className="bg-black text-green-400 p-4 font-mono text-sm overflow-y-auto border-t lg:border-t-0 lg:border-l border-slate-700 h-full">
           {output ? (
             <pre className="whitespace-pre-wrap">{output}</pre>
           ) : (
             <div className="text-slate-600 italic">Waiting for execution... Click Run to simulate MySQL output.</div>
           )}
        </div>
      </div>
    </div>
  );
};

export default SQLLab;