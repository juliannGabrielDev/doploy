<script lang="ts">
import { COPY, type Locale } from "$lib/i18n";

let locale = $state<Locale>("en");
const t = $derived(COPY[locale]);

$effect(() => {
  document.documentElement.lang = locale;
});

function toggleLocale() {
  locale = locale === "en" ? "es" : "en";
}
</script>

<main class="min-h-screen flex flex-col items-center justify-center px-6 py-12">
  <div class="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
    <div class="flex items-center justify-between gap-4">
      <span
        data-testid="status-badge"
        class="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300"
      >
        {t.badge}
      </span>

      <button
        type="button"
        data-testid="language-toggle"
        onclick={toggleLocale}
        aria-label={t.toggleAriaLabel}
        class="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
      >
        {t.toggleLabel}
      </button>
    </div>

    <h1 class="mt-6 text-3xl font-bold tracking-tight text-white">{t.title}</h1>
    <p class="mt-2 text-base text-slate-300" data-testid="subtitle">{t.subtitle}</p>

    <section class="mt-8 rounded-xl border border-slate-800 bg-slate-950/60 p-5">
      <h2 class="text-sm font-semibold text-slate-200" data-testid="status-title">
        {t.statusTitle}
      </h2>
      <p class="mt-1.5 text-sm leading-relaxed text-slate-400" data-testid="status-body">
        {t.statusBody}
      </p>
    </section>
  </div>
</main>
