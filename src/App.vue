<template>
  <SiteNav :name="profile.name" :sections="sections" />

  <main id="top" class="page">
    <!-- Intro -->
    <section class="intro">
      <h1 class="name">{{ profile.name }}</h1>
      <p class="tagline">{{ profile.tagline }}</p>

      <div class="intro-body">
        <div class="bio">
          <p>
            I am a B.Tech student in Computer Science and Engineering at
            <a href="https://www.amrita.edu/" target="_blank" rel="noopener">Amrita Vishwa Vidyapeetham</a>,
            Coimbatore, and I am concurrently pursuing a BS in Data Science and Applications at
            <a href="https://study.iitm.ac.in/ds/" target="_blank" rel="noopener">IIT Madras</a>.
          </p>
          <p>
            I like building systems end to end, from backend services and infrastructure to the ML models that run
            on them. Recently I have worked on a
            <a href="https://github.com/RiteeshTM/Federated-Decentralized-Social-Networking-Platform" target="_blank" rel="noopener">federated social network</a>
            that interoperates with Mastodon, an
            <a href="https://github.com/RiteeshTM/canary" target="_blank" rel="noopener">AST-based API breaking-change detector</a>,
            and an
            <a href="https://github.com/RiteeshTM/SentraGrade" target="_blank" rel="noopener">explainable out-of-distribution detection</a>
            pipeline for produce grading.
          </p>
          <p>
            I won 1st place at the NIT Tiruchirappalli Ideathon (AI for All Track) in February 2026.
          </p>
        </div>

        <figure class="photo">
          <img :src="profile.photo" :alt="profile.name" />
        </figure>
      </div>

      <p class="interests">
        I am interested in <strong>Backend &amp; Distributed Systems</strong>, <strong>Machine Learning (ML)</strong>,
        and <strong>LLM Applications</strong>. Right now, I am especially interested in RAG, multi-agent
        orchestration, and reliable ML evaluation.
      </p>

      <p class="link-row">
        <template v-for="(l, i) in contactLinks" :key="l.label">
          <span v-if="i" class="sep">|</span>
          <a :href="l.href" :target="l.href.startsWith('http') ? '_blank' : null" rel="noopener">{{ l.label }}</a>
        </template>
      </p>
    </section>

    <PageSection id="news" title="News">
      <p class="scroll-hint">scroll ↓</p>
      <ul class="news">
        <li v-for="(n, i) in news" :key="i"><strong>{{ n.date }}</strong>: <span v-html="n.html" /></li>
      </ul>
    </PageSection>

    <PageSection id="projects" title="Projects">
      <p>
        You can find more of my work on my
        <a :href="profile.github" target="_blank" rel="noopener">GitHub profile</a>.
      </p>
      <article v-for="p in projects" :key="p.title" class="entry">
        <h3>{{ p.title }}</h3>
        <p class="meta"><em>{{ p.stack }}</em>. {{ p.period }}.</p>
        <ul class="points">
          <li v-for="(pt, i) in p.points" :key="i">{{ pt }}</li>
        </ul>
        <p v-if="p.links?.length" class="entry-links">
          <template v-for="(l, i) in p.links" :key="l.href">
            <span v-if="i" class="sep">|</span>
            <a :href="l.href" target="_blank" rel="noopener">{{ l.label }}</a>
          </template>
        </p>
      </article>
    </PageSection>

    <PageSection id="achievements" title="Achievements">
      <article v-for="a in achievements" :key="a.title" class="entry">
        <p class="label">{{ a.date }} · {{ a.org }}</p>
        <h3>{{ a.title }}</h3>
        <p class="meta">{{ a.desc }}</p>
      </article>
    </PageSection>

    <PageSection id="education" title="Education">
      <article v-for="e in education" :key="e.degree" class="entry">
        <div class="entry-head">
          <h3>{{ e.institution }}</h3>
          <span class="date">{{ e.period }}</span>
        </div>
        <div class="entry-head">
          <p class="meta"><em>{{ e.degree }}</em></p>
          <span class="date"><em>{{ e.score }}</em></span>
        </div>
      </article>
    </PageSection>

    <PageSection id="skills" title="Skills">
      <ul class="plain-list">
        <li v-for="s in skills" :key="s.label"><strong>{{ s.label }}</strong>: {{ s.items }}</li>
      </ul>
    </PageSection>

    <PageSection id="certifications" title="Certifications">
      <ul class="plain-list">
        <li v-for="c in certifications" :key="c.title">
          <strong>{{ c.date }}</strong>:
          <a :href="c.href" target="_blank" rel="noopener">{{ c.title }}</a>, {{ c.issuer }}.
        </li>
      </ul>
    </PageSection>
  </main>

  <footer class="footer">
    <p>
      Follow: <a :href="profile.github" target="_blank" rel="noopener">GitHub</a> ·
      <a :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
    </p>
    <p>© {{ year }} {{ profile.name }}</p>
  </footer>
</template>

<script setup>
import SiteNav from './components/SiteNav.vue'
import PageSection from './components/PageSection.vue'
import { profile, news, projects, achievements, education, skills, certifications } from './data.js'

const sections = [
  { id: 'news', label: 'News' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
]

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
]

const year = new Date().getFullYear()
</script>

<style scoped>
.page {
  max-width: 1020px;
  margin: 0 auto;
  padding: 4rem 1.5rem 2rem;
}

/* Intro */
.name {
  margin: 0;
  font-size: 2.3rem;
  font-weight: 700;
  color: var(--heading);
}
.tagline {
  margin: 0.4rem 0 2rem;
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--muted);
}
.intro-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 2.75rem;
  align-items: start;
}
.bio p:first-child { margin-top: 0; }
.photo {
  margin: 0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  aspect-ratio: 4 / 4.4;
}
.photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 60%;
  display: block;
}
.interests { margin-top: 1.75rem; }
.link-row {
  margin-top: 2rem;
  text-align: center;
  font-size: 1.1rem;
}
.sep {
  margin: 0 0.6rem;
  color: #c7ccd1;
}

/* News: fixed-height scroll box */
.scroll-hint {
  margin: -0.75rem 0 0.5rem;
  text-align: right;
  font-size: 0.95rem;
  color: #9aa1a9;
}
.news {
  max-height: 22rem;
  overflow-y: auto;
  margin: 0;
  padding: 0 0.5rem 0 1.4rem;
  -webkit-mask-image: linear-gradient(to bottom, #000 85%, transparent);
  mask-image: linear-gradient(to bottom, #000 85%, transparent);
}
.news li { margin: 0.6rem 0; }
.news li:last-child { margin-bottom: 3rem; }

/* Entries */
.entry {
  padding: 1.4rem 0;
  border-bottom: 1px solid var(--rule);
}
.entry:last-child { border-bottom: none; }
.entry h3 {
  margin: 0 0 0.35rem;
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--heading);
}
.entry-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}
.entry-head h3 { margin-bottom: 0.1rem; }
.date {
  color: var(--muted);
  white-space: nowrap;
}
.label {
  margin: 0 0 0.2rem;
  color: var(--muted);
  font-size: 1rem;
}
.meta { margin: 0.15rem 0; }
.points {
  margin: 0.4rem 0 0;
  padding-left: 1.25rem;
}
.points li { margin: 0.3rem 0; }
.entry-links { margin: 0.5rem 0 0; }

.plain-list {
  margin: 0;
  padding-left: 1.25rem;
}
.plain-list li { margin: 0.7rem 0; }

.footer {
  max-width: 1020px;
  margin: 3rem auto 0;
  padding: 2rem 1.5rem 3rem;
  border-top: 1px solid var(--rule);
  color: var(--muted);
  font-size: 0.9rem;
  text-align: center;
}
.footer p { margin: 0.25rem 0; }

@media (max-width: 760px) {
  .page { padding-top: 2.5rem; }
  .name { font-size: 1.9rem; }
  .intro-body { grid-template-columns: 1fr; gap: 1.5rem; }
  .photo { order: -1; max-width: 300px; }
  .entry-head { flex-direction: column; gap: 0; }
}
</style>
