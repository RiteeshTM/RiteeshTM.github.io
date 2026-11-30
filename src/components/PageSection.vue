<template>
  <section :id="id" class="section">
    <h2 class="section-title"><span>{{ title }}</span></h2>
    <slot />
  </section>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<style scoped>
.section {
  margin-top: 3.5rem;
  scroll-margin-top: 5.5rem;
}
.section-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0 0 1.5rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--rule);
  font-size: 1.85rem;
  font-weight: 700;
  color: var(--heading);
}
.section-title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, #c9d1cc, transparent);
}
</style>
