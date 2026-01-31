<script lang="ts">
    import { Calculator as CalculatorLogic } from "../lib/caclulator";
    import Display from "./Display.svelte";
    import Keypad from "./Keypad.svelte";

    let calculator = new CalculatorLogic();
    let operation = "";
    let result = "0";

    function handleCopy() {
        navigator.clipboard.writeText(calculator.getActive());
        result = "copied!";
        setTimeout(() => { 
            result = calculator.getActive(); 
        }, 1000);
    }

    function handleInput(digit: string) {
        result = calculator.input(digit);
    }

    function handleOperation(op: string) {
        result = calculator.setOperation(op);
        // Track operation for visual feedback on binary operations
        const binaryOps = ["×", "-", "+", "÷"];
        operation = binaryOps.includes(op) ? op : "";
    }

    function handleClear() {
        result = calculator.clear();
    }

    function handleClearAll() {
        result = calculator.clearAll();
        operation = "";
    }

    function handleCalculate() {
        result = calculator.calculate();
        operation = "";
    }
</script>

<div class="calculator">
    <Display value={result} onCopy={handleCopy} />
    <Keypad 
        currentOperation={operation}
        onInput={handleInput}
        onOperation={handleOperation}
        onClear={handleClear}
        onClearAll={handleClearAll}
        onCalculate={handleCalculate}
    />
</div>

<style>
    .calculator {
        border: 4px solid #5e5e5e;
        max-width: 350px;
        margin: 0 auto;
        border-radius: 30px;
        padding: 1.8rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        user-select: none;
        -moz-user-select: none;
        -webkit-user-select: none;
        -ms-user-select: none;
    }
</style>
