<script lang="ts">
    import Button from "./Button.svelte";

    export let currentOperation: string = "";
    export let onInput: (digit: string) => void;
    export let onOperation: (op: string) => void;
    export let onClear: () => void;
    export let onClearAll: () => void;
    export let onCalculate: () => void;

    // Button configuration for clean, maintainable layout
    type ButtonConfig = {
        label: string;
        displayLabel?: string;
        type: 'digit' | 'operation' | 'action';
        action?: string;
    };

    const buttons: ButtonConfig[] = [
        { label: "±", type: "operation" },
        { label: "√", type: "operation" },
        { label: "C", type: "action", action: "clear" },
        { label: "AC", type: "action", action: "clearAll" },
        { label: "7", type: "digit" },
        { label: "8", type: "digit" },
        { label: "9", type: "digit" },
        { label: "×", type: "operation" },
        { label: "6", type: "digit" },
        { label: "5", type: "digit" },
        { label: "4", type: "digit" },
        { label: "-", displayLabel: "−", type: "operation" },
        { label: "3", type: "digit" },
        { label: "2", type: "digit" },
        { label: "1", type: "digit" },
        { label: "+", type: "operation" },
        { label: "0", type: "digit" },
        { label: ".", type: "digit" },
        { label: "÷", type: "operation" },
        { label: "=", type: "action", action: "calculate" },
    ];

    function handleClick(btn: ButtonConfig) {
        switch (btn.type) {
            case 'digit':
                onInput(btn.label);
                break;
            case 'operation':
                onOperation(btn.label);
                break;
            case 'action':
                if (btn.action === 'clear') onClear();
                else if (btn.action === 'clearAll') onClearAll();
                else if (btn.action === 'calculate') onCalculate();
                break;
        }
    }

    // Binary operations that should show active state
    const binaryOps = ["×", "-", "+", "÷"];

    function isOperationButton(btn: ButtonConfig): boolean {
        return btn.type === 'operation' || btn.action === 'clear' || btn.action === 'clearAll' || btn.action === 'calculate';
    }
</script>

<div class="keypad">
    {#each buttons as btn}
        <Button 
            label={btn.displayLabel || btn.label}
            isOperation={isOperationButton(btn)}
            isActive={btn.type === 'operation' && binaryOps.includes(btn.label) && currentOperation === btn.label}
            onClick={() => handleClick(btn)}
        />
    {/each}
</div>

<style>
    .keypad {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1rem;
    }
</style>
