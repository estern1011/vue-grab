<script setup lang="ts">
const keys = useKeyLabels()
</script>

<template>
  <section class="py-20">
    <div class="mx-auto max-w-2xl px-6">
      <h2 class="mb-12 text-center text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">Get started</h2>
      <div class="flex flex-col gap-8">
        <SiteInstallStep :step="1" title="Clone & build">
          <div class="flex flex-col gap-1 rounded-lg border border-white/[0.06] bg-card px-4 py-3">
            <code class="font-mono text-[13px] text-foreground">git clone https://github.com/estern1011/vue-grab.git</code>
            <code class="font-mono text-[13px] text-foreground">cd vue-grab &amp;&amp; npm install &amp;&amp; npm run build</code>
          </div>
        </SiteInstallStep>

        <SiteInstallStep :step="2" title="Load in Chrome">
          <p class="text-sm leading-relaxed text-dim">
            Go to <code class="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-primary">chrome://extensions</code>
            &rarr; Enable Developer Mode &rarr; Load Unpacked &rarr; Select the
            <code class="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-primary">dist/</code> folder
          </p>
        </SiteInstallStep>

        <SiteInstallStep :step="3" title="Grab & go">
          <p class="text-sm leading-relaxed text-dim">
            Navigate to any Vue app, press
            <kbd class="rounded border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-xs text-foreground">{{ keys.toggle }}</kbd>
            or click the extension icon, and start clicking components.
          </p>
        </SiteInstallStep>
      </div>
    </div>
  </section>
</template>
