<script lang="ts">
    export let label: string;
    export let isOperation: boolean = false;
    export let isActive: boolean = false;
    export let onClick: () => void = () => {};
</script>

<button 
    class:op-button={isOperation} 
    class:active-operation={isActive}
    on:click={onClick}
>
    {label}
</button>

<style>
    button {
        padding: 1rem 0.5rem;
        border-radius: 10px;
        border: none;
        cursor: pointer;
        background-color: #f0efed;
        color: #5e5e5e;
        font-size: 1.25rem;
        font-weight: bold;
        transition: background-color 0.3s ease;
        border: #4e4e4e solid 1px;
    }

    button:hover {
        background-color: #4e4e4e;
        color: #f0efed;
    }

    .op-button {
        background-color: #4e4e4e;
        color: #f0efed;
    }

    .op-button:hover {
        background-color: #ffc95e;
        color: #4e4e4e;
    }

    .active-operation {
        background-color: #ffc95e;
        color: #4e4e4e;
    }
</style>
