import type { SvelteComponent } from 'svelte';

export type WindowState = {
  id: string;
  title: string;
  component: new (...args: any) => SvelteComponent;
  hidden: boolean;
  minimized: boolean;
  key: number;
};