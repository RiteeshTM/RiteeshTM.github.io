<template>
  <header class="nav">
    <div class="nav-inner">
      <a href="#top" class="brand">{{ name }}</a>
      <nav class="links">
        <a v-for="s in sections" :key="s.id" :href="`#${s.id}`">{{ s.label }}</a>
      </nav>
    </div>
  </header>
</template>

<script setup>
defineProps({
  name: { type: String, required: true },
  sections: { type: Array, required: true },
})
</script>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: saturate(180%) blur(8px);
  border-bottom: 1px solid var(--rule);
}
.nav-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 3rem;
}
.brand {
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--heading);
  white-space: nowrap;
}
.links {
  display: flex;
  gap: 2rem;
  overflow-x: auto;
  scrollbar-width: none;
}
.links a {
  color: var(--muted);
  font-size: 1.05rem;
  white-space: nowrap;
}
.brand:hover,
.links a:hover {
  color: var(--text);
  text-decoration: none;
}

@media (max-width: 720px) {
  .nav-inner { flex-direction: column; align-items: flex-start; gap: 0.6rem; padding: 0.9rem 1.25rem; }
  .links { gap: 1.25rem; width: 100%; }
  .links a { font-size: 0.95rem; }
}
</style>
