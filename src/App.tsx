import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// 1. Import directly from the .mjs file
// @ts-ignore
import * as KotlinModule from './generated/shared.mjs';

function App() {
  const [count, setCount] = useState(0)
  const [wasmInitialized, setWasmInitialized] = useState(false);
  const [wasmCounter, setWasmCounter] = useState('0');

  useEffect(() => {
    async function initializeWasm() {
      try {
        console.log("Raw Module:", KotlinModule);

        // 2. ROBUST EXTRACTOR
        // In .mjs production builds, the library is often attached to 'default' 
        // or just available as exported constants.
        const lib = (KotlinModule as any).default || KotlinModule;
        
        // 3. Check for the initializer
        // Note: In some .mjs builds, the function might be named 'instantiate' instead of '_initialize'
        if (typeof lib._initialize === 'function') {
            await lib._initialize();
        } else if (typeof lib.default?._initialize === 'function') {
             await lib.default._initialize();
        } else {
             console.log("Skipping _initialize (might be auto-initialized in .mjs)");
        }

        setWasmInitialized(true);

        // 4. Call your function
        // Check both direct exports and nested library exports
        const getCounterFn = lib.getCounter || lib.default?.getCounter || (KotlinModule as any).getCounter;
        
        if (getCounterFn) {
            setWasmCounter(getCounterFn());
        } else {
            console.error("getCounter function not found in exports");
        }

      } catch (e) {
        console.error("WASM Error:", e);
      }
    }
    initializeWasm();
  }, []);

  const handleIncrementWasm = () => {
    if (wasmInitialized) {
      const lib = (KotlinModule as any).default || KotlinModule;
      const incFn = lib.incrementCounter || lib.default?.incrementCounter || (KotlinModule as any).incrementCounter;
      if (incFn) {
          setWasmCounter(incFn());
      }
    }
  };

  return (
    // ... your JSX ...
    <div className="card">
        <button onClick={handleIncrementWasm} disabled={!wasmInitialized}>
          WASM count is {wasmCounter}
        </button>
    </div>
  );
}

export default App;