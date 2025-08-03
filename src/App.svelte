<script>
  import { onMount } from 'svelte';
  import Header from './components/Header.svelte';
  import DesktopIcon from './components/DesktopIcon.svelte';
  import Window from './components/Window.svelte';
  import Taskbar from './components/Taskbar.svelte';
  
  import About from './components/About.svelte';
  import Skills from './components/Skills.svelte';
  import Portfolio from './components/Portfolio.svelte';
  import Contact from './components/Contact.svelte';

  // Tambahkan properti x dan y untuk menyimpan posisi terakhir jendela
  let windows = {
    about: { id: 'about', title: 'About Me', component: About, hidden: true, minimized: false, key: Math.random(), x: null, y: null },
    skills: { id: 'skills', title: 'Skills', component: Skills, hidden: true, minimized: false, key: Math.random(), x: null, y: null },
    portfolio: { id: 'portfolio', title: 'Portfolio', component: Portfolio, hidden: true, minimized: false, key: Math.random(), x: null, y: null },
    contact: { id: 'contact', title: 'Contact Me', component: Contact, hidden: true, minimized: false, key: Math.random(), x: null, y: null },
  };

  let loading = true;
  let bootText = '';
  const bootSequence = ['> BOOTING PROGRAM...','> Initializing memory... OK','> Loading UI assets... DONE','> Establishing network connection... SECURE','> Preparing portfolio... WELCOME, USER.'];

  onMount(() => {
    // Logika untuk animasi teks booting
    let lineIndex = 0;
    let charIndex = 0;
    function typeBootText() {
      if (lineIndex < bootSequence.length) {
        if (charIndex < bootSequence[lineIndex].length) {
          bootText += bootSequence[lineIndex].charAt(charIndex);
          charIndex++;
          setTimeout(typeBootText, 30);
        } else {
          bootText += '\n';
          lineIndex++;
          charIndex = 0;
          setTimeout(typeBootText, 250);
        }
      } else {
        setTimeout(() => { loading = false; }, 700);
      }
    }
    typeBootText();

    // Inisialisasi EmailJS menggunakan environment variable
    const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const emailjs = window.emailjs;

    if (emailjs && emailjsPublicKey) {
      emailjs.init({ publicKey: emailjsPublicKey });
      console.log("EmailJS initialized successfully.");
    } else {
      console.error("EmailJS Public Key is not defined. Make sure to create a .env file.");
    }
  });

  function showWindow(id) {
    if (windows[id]) {
      windows[id] = {
        ...windows[id],
        hidden: false,
        minimized: false,
        key: Math.random()
      };
    }
  }

  function handleMinimize(id) {
    if (windows[id]) {
      windows[id].minimized = true;
    }
  }

  function handleClose(id, lastPos) {
    if (windows[id]) {
      windows[id].hidden = true;
      windows[id].minimized = false;
      // Simpan posisi terakhir saat jendela ditutup
      windows[id].x = lastPos.x;
      windows[id].y = lastPos.y;
    }
  }

  function handlePositionUpdate(id, newPos) {
      if (windows[id]) {
          windows[id].x = newPos.x;
          windows[id].y = newPos.y;
      }
  }
</script>

<main>
  {#if loading}
    <div id="loading-screen">
      <pre id="boot-text">{bootText}<span></span></pre>
    </div>
  {/if}

  <Header on:navigate={(e) => showWindow(e.detail)} />

  <div id="desktop-container">
    <DesktopIcon on:click={() => showWindow('about')}>
      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <p>About Me</p>
    </DesktopIcon>
    <DesktopIcon on:click={() => showWindow('skills')}>
       <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
       <p>Skills</p>
    </DesktopIcon>
    <DesktopIcon on:click={() => showWindow('portfolio')}>
      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
      <p>Portfolio</p>
    </DesktopIcon>
    <DesktopIcon on:click={() => showWindow('contact')}>
       <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
       <p>Contact</p>
    </DesktopIcon>
  </div>

  {#each Object.entries(windows) as [id, window]}
    {#if !window.hidden && !window.minimized}
      {#key window.key}
        <Window
          title={window.title}
          initialX={window.x}
          initialY={window.y}
          on:minimize={() => handleMinimize(id)}
          on:close={(e) => handleClose(id, e.detail)}
          on:updatepos={(e) => handlePositionUpdate(id, e.detail)}
        >
          <svelte:component this={window.component} />
        </Window>
      {/key}
    {/if}
  {/each}

  <Taskbar {windows} on:show={(e) => showWindow(e.detail)} />
</main>

<style>
  #boot-text span::after {
    content: '█';
    animation: blink 1s step-end infinite;
  }
  @keyframes blink {
    from, to { color: transparent; }
    50% { color: #00FF00; }
  }
</style>
