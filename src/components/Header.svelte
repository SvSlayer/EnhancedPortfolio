<script lang="ts">
  import { onMount, createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher<{navigate: string}>();

  let energyWidth = 80;
  let creativityWidth = 75;
  let brainWidth = 50;

  onMount(() => {
    const animateProgressBars = () => {
      energyWidth = Math.floor(Math.random() * 101);
      creativityWidth = Math.floor(Math.random() * 101);
      brainWidth = Math.floor(Math.random() * 101);
    };
    const interval = setInterval(animateProgressBars, 3000);
    return () => clearInterval(interval);
  });
</script>

<header class="main-header window-frame">
    <div class="window-title-bar">
        <span>Atha's Portofolio</span>
    </div>
    <nav>
        <a href="#about" on:click|preventDefault={() => dispatch('navigate', 'about')}>About Me</a>
        <a href="#skills" on:click|preventDefault={() => dispatch('navigate', 'skills')}>Skills</a>
        <a href="#portfolio" on:click|preventDefault={() => dispatch('navigate', 'portfolio')}>Portfolio</a>
        <a href="#contact" on:click|preventDefault={() => dispatch('navigate', 'contact')}>Contact</a>
    </nav>
    <div class="progress-bars-section">
        <div class="progress-item">
            <span>Energy:</span>
            <div class="progress-bar-container">
                <div class="progress-bar energy-bar" style="width: {energyWidth}%"></div>
            </div>
        </div>
        <div class="progress-item">
            <span>Creativity:</span>
            <div class="progress-bar-container">
                <div class="progress-bar creativity-bar" style="width: {creativityWidth}%"></div>
            </div>
        </div>
        <div class="progress-item">
            <span>Brain:</span>
            <div class="progress-bar-container">
                <div class="progress-bar brain-bar" style="width: {brainWidth}%"></div>
            </div>
        </div>
    </div>
</header>