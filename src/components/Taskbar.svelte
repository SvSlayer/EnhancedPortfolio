<script lang="ts">
  import { onMount, createEventDispatcher } from 'svelte';
  import type { WindowState } from '../types';

  export let windows: { [key: string]: WindowState };
  const dispatch = createEventDispatcher<{show: string}>();

  let currentTime = '';
  onMount(() => {
    const updateClock = () => {
      currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  });
</script>

<div class="taskbar">
    <button class="start-button">Start</button>
    <div class="taskbar-separator"></div>
    <div id="minimized-windows-container">
        {#each Object.values(windows) as window}
            {#if window.minimized}
                <button class="minimized-tab" on:click={() => dispatch('show', window.id)}>
                     <span class="minimized-tab-text">{window.title}</span>
                </button>
            {/if}
        {/each}
    </div>
    <div class="taskbar-time">{currentTime}</div>
</div>