import '@/entrypoints/sidepanel/sidepanel.css';
import Sidepanel from '@/entrypoints/sidepanel/Sidepanel.svelte';
import { mount } from 'svelte';

const app = mount(Sidepanel, { target: document.getElementById('main')! });

if (import.meta.env.DEV) void import('./dev').then(({ install }) => install());

export default app;
