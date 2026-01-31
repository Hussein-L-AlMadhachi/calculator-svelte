<script lang="ts">
    export let value: string = "0";
    export let onCopy: () => void = () => {};
</script>

<div class="display" on:click={onCopy} role="button" tabindex="0" on:keydown={(e) => e.key === 'Enter' && onCopy()}>
    {value}
</div>

<style>
    .display {
        display: flex;
        justify-content: space-around;
        cursor: pointer;
        border: 2px solid #5e5e5e;
        width: 100%;
        margin: 0 auto;
        border-radius: 20px;
        font-size: 2.5rem;
        overflow-x: auto;
        text-align: center;
        margin-bottom: 20px;
        min-height: 3.5rem;
        align-items: center;
    }
</style>
