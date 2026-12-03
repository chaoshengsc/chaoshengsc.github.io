// 离线缓存：首次打开时把题库和插图存进本机；之后有网先取新版，断网用缓存
const VERSION = "ec5f1a44a51a";
const CACHE = "vla-" + VERSION;
const SCOPE = new URL("./", self.location).pathname;
const FILES = ["./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./idata-assets/figures/00_technology_lineage.png", "./idata-assets/figures/01_pi0_framework_fig3.png", "./idata-assets/figures/02_fast_tokenization_fig4.png", "./idata-assets/figures/03_hirobot_hierarchy_fig2.png", "./idata-assets/figures/04_pi05_training_fig3.png", "./idata-assets/figures/05_knowledge_insulation_fig1.png", "./idata-assets/figures/06_rtc_inpainting_fig3.png", "./idata-assets/figures/07_pi06_architecture_fig1.png", "./idata-assets/figures/08_recap_overview_fig1.png", "./idata-assets/figures/09_recap_results_fig7_8.png", "./idata-assets/figures/10_rtc_training_fig1.png", "./idata-assets/figures/11_human_robot_emergence_fig1.png", "./idata-assets/figures/12_human_robot_results_fig7_8.png", "./idata-assets/figures/13_mem_system_fig2.png", "./idata-assets/figures/14_mem_adaptation_fig7.png", "./idata-assets/figures/15_rl_token_overview_fig1.png", "./idata-assets/figures/16_rl_token_results_fig4_6.png", "./idata-assets/figures/17_pi07_architecture_fig2.png", "./idata-assets/figures/18_pi07_prompt_fig3.png", "./idata-assets/figures/19_pi07_cross_embodiment_fig12_13.png", "./idata-assets/figures/P01_finetuning_fig11.png", "./idata-assets/figures/P02_reconstruction_fig12.png", "./idata-assets/figures/P02_scaling_page10.png", "./idata-assets/figures/P02_tokenizer_comparison_fig6.png", "./idata-assets/figures/P02_universal_tokenizer_fig8.png", "./idata-assets/figures/P04_attention_fig18.png", "./idata-assets/figures/P04_fig7b_average_task_progress.png", "./idata-assets/figures/P04_hierarchy_fig13.png", "./idata-assets/figures/P04_locations_fig8_9.png", "./idata-assets/figures/P04_pertask_fig16.png", "./idata-assets/figures/P04_pertask_fig17.png", "./idata-assets/figures/P04_recipe_fig10_11_12.png", "./idata-assets/figures/P05_baselines_fig4_5.png", "./idata-assets/figures/P05_generalization_fig7_8.png", "./idata-assets/figures/P05_gradient_eq5_6.png", "./idata-assets/figures/P05_mobile_table1.png", "./idata-assets/figures/P05_scaling_fig6.png", "./idata-assets/figures/P05_state_fig10.png", "./idata-assets/figures/P06-p23.png", "./idata-assets/figures/P06-p25.png", "./idata-assets/figures/P06-p5.png", "./idata-assets/figures/P06-p7.png", "./idata-assets/figures/P06-p8.png", "./idata-assets/figures/P09-p2.png", "./idata-assets/figures/P09-p3.png", "./idata-assets/figures/P10_fig8_egg_transfer.png", "./idata-assets/figures/P12-p4.png", "./idata-assets/figures/P12-p8.png", "./idata-assets/figures/P12-p9.png", "./idata-assets/figures/P13_fig13_strategy_transfer.png", "./idata-assets/figures/finetuning-v110-experiment-design.png", "./idata-assets/figures/finetuning-v110-inference-seed-comparison.png", "./idata-assets/figures/p08_iterations_fig9_12.png", "./idata-assets/figures/p08_value_fig4.png", "./idata-assets/figures/p13_attention_fig19.png", "./idata-assets/figures/p13_scaling_fig18.png", "./idata-coverage.html", "./idata-interview.html", "./index.html", "./manifest.webmanifest", "./ml-basics.html"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("vla-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
  const isPage = req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/");
  if (isPage) {
    e.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(url.pathname, copy)); }
          return res;
        })
        .catch(() => caches.match(url.pathname).then((r) => r || caches.match(SCOPE + "idata-interview.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
