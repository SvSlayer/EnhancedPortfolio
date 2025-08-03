<script>
  import { createEventDispatcher, onMount } from 'svelte';

  export let title;
  // Menerima posisi awal dari komponen induk
  export let initialX = null;
  export let initialY = null;

  const dispatch = createEventDispatcher();

  let windowElement;
  let lastPosition = { x: initialX, y: initialY };

  function bringToFront() {
    if (!windowElement) return;
    const zIndexes = Array.from(document.querySelectorAll('.window-frame:not(.main-header)'))
                            .filter(el => el !== windowElement)
                            .map(el => parseInt(el.style.zIndex) || 10);
    const maxZ = Math.max(10, ...zIndexes);
    windowElement.style.zIndex = `${maxZ + 1}`;
  }

  onMount(() => {
    if (windowElement) {
      // Posisikan jendela: di bawah header jika belum pernah dibuka, atau di posisi terakhir
      if (initialX === null || initialY === null) {
        // --- PERUBAHAN DIMULAI DI SINI ---
        const header = document.querySelector('.main-header');
        // Dapatkan tinggi header, atau gunakan nilai default jika tidak ditemukan
        const headerHeight = header ? header.offsetHeight : 150; 
        const topMargin = 20; // Jarak dari bawah header

        const windowWidth = windowElement.offsetWidth;
        
        // Posisikan di tengah secara horizontal
        windowElement.style.left = `${window.innerWidth / 2 - windowWidth / 2}px`;
        // Posisikan tepat di bawah header
        windowElement.style.top = `${headerHeight + topMargin}px`;
        // --- PERUBAHAN SELESAI ---
      } else {
        // Kembalikan ke posisi terakhir jika sudah ada
        windowElement.style.left = `${initialX}px`;
        windowElement.style.top = `${initialY}px`;
      }
      lastPosition = { x: parseFloat(windowElement.style.left), y: parseFloat(windowElement.style.top) };

      // Jalankan animasi pembuka
      windowElement.classList.add('is-opening');
      const timer = setTimeout(() => {
        windowElement.classList.remove('is-opening');
      }, 500);

      bringToFront();
      
      return () => clearTimeout(timer);
    }
  });

  function draggable(node) {
    const titleBar = node.querySelector('.window-title-bar');
    if (!titleBar) return;

    let isDragging = false;
    let offsetX = 0, offsetY = 0;

    node.addEventListener('mousedown', bringToFront, true);

    const onMouseDown = (e) => {
        isDragging = true;
        offsetX = e.clientX - node.getBoundingClientRect().left;
        offsetY = e.clientY - node.getBoundingClientRect().top;
        node.classList.add('is-dragging');
    };

    const onMouseMove = (e) => {
        if (!isDragging) return;
        let newX = e.clientX - offsetX;
        let newY = e.clientY - offsetY;
        
        const maxW = window.innerWidth - node.offsetWidth;
        const maxH = window.innerHeight - node.offsetHeight;
        newX = Math.max(0, Math.min(newX, maxW));
        newY = Math.max(0, Math.min(newY, maxH));
        
        node.style.left = `${newX}px`;
        node.style.top = `${newY}px`;
    };

    const onMouseUp = () => {
        if (isDragging) {
            isDragging = false;
            node.classList.remove('is-dragging');
            // Simpan dan kirim posisi baru setelah selesai digeser
            lastPosition = { x: parseFloat(node.style.left), y: parseFloat(node.style.top) };
            dispatch('updatepos', lastPosition);
        }
    };

    titleBar.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);

    return {
        destroy() {
            node.removeEventListener('mousedown', bringToFront, true);
            titleBar.removeEventListener('mousedown', onMouseDown);
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }
    };
  }
</script>

<section class="window-frame" use:draggable bind:this={windowElement}>
    <div class="window-title-bar">
        <span>{title}</span>
        <div class="controls">
            <button class="minimize-btn" on:click={() => dispatch('minimize')}>_</button>
            <!-- Kirim posisi terakhir saat tombol close ditekan -->
            <button class="close-btn" on:click={() => dispatch('close', lastPosition)}>X</button>
        </div>
    </div>
    <div class="window-content-inner">
        <slot></slot>
    </div>
</section>

<style>
    /* svelte-ignore css_unused_selector */
    .is-dragging {
        user-select: none;
        -webkit-user-select: none;
    }
</style>
