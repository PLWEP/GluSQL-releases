(() => {
  const REPO = "PLWEP/GluSQL-releases";
  const RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=10`;
  const POLICY_URL = "./release-policy.json";

  const I18N = {
    en: {
      skip: "Skip to content",
      navOverview: "Overview",
      navCapabilities: "Capabilities",
      navDownloads: "Downloads",
      navEnterprise: "Enterprise IT",
      navCta: "Download",
      heroEyebrow: "OPEN-SOURCE · .NET 10 WPF · WINDOWS X64",
      heroTitle: "Native Oracle & PL/SQL workbench built for speed and safety.",
      heroSub: "Run isolated per-tab Oracle sessions, inspect RAC locks, query local files with DuckDB, and expose authorized read-only schemas to AI clients via native GluSql.exe --mcp.",
      ctaInstaller: "Download Installer",
      ctaPortable: "Portable ZIP",
      heroMeta: "Windows 10/11 (x64) · Self-contained binary · Signed release manifest & SBOM",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      tabSql: "SQL Workbench",
      tabRac: "RAC Sessions",
      tabMcp: "MCP Hub",
      sideConn: "Connections",
      statusText: "Isolated Tab Sessions · Zero Cross-Tab Impersonation Leaks",
      capHeading: "Built for daily Oracle & Enterprise ERP engineering",
      capSub: "Focused desktop ergonomics without JVM bloat or hidden background state.",
      flagTitle: "Dedicated Multi-Session SQL & PL/SQL Workbench",
      flagDesc: "Each SQL window owns an isolated Oracle physical session. Run session impersonation, test uncommitted transactions, stream large result sets, and recover open tabs after unexpected shutdowns.",
      spec1: "Per-tab physical session isolation",
      spec2: "PL/SQL & CASE/DECODE beautifier",
      spec3: "ROWID-verified live grid editing",
      spec4: "Streaming CSV & XLSX export",
      cap1Title: "Native Headless MCP Server",
      cap1Desc: "Built directly into the executable with sub-60ms cold start and zero Node.js dependency. Includes strict MCP read-only enforcement, an activity log inspector, and a one-click AI auto-setup prompt.",
      cap2Title: "Oracle RAC, EBR & Enterprise Policy",
      cap2Desc: "Inspect multi-node RAC sessions and cross-node killers, connect with mTLS wallets, external Kerberos auth, or EBR editions, and lock down Read-Only, Proxy, Mirror, and MCP rules via Windows GPO.",
      cap3Title: "Offline FTS5 Search & Local DuckDB",
      cap3Desc: "Search cached Oracle object definitions offline with FTS5 and run cross-database or CSV/Excel joins locally in DuckDB without moving data off your workstation.",
      dlHeading: "Downloads & Version History",
      dlSub: "Always synced with official GitHub Releases and the active support policy.",
      latestLoading: "Fetching latest release metadata from GitHub...",
      dlExe: "Installer (.exe)",
      dlZip: "Portable (.zip)",
      dlAll: "All Releases",
      colVer: "Version",
      colStatus: "Support Status",
      colDate: "Published",
      colDownloads: "Artifacts",
      entHeading: "Enterprise IT & Silent Deployment",
      entSub: "Deploy per-user without Local Admin or machine-wide via Intune and SCCM. Enforce security guardrails directly during installation or via GPO.",
      ent1: "Per-user or /ALLUSERS silent install",
      ent2: "Optional PATH & MCP server toggle",
      ent3: "HKLM GPO & ProgramData JSON policy",
      ent4: "Clean uninstall with /PURGEDATA",
      entCmdTitle: "Silent Intune / SCCM Deployment",
      footerCopy: "GluSql Open Source — Native Oracle & PL/SQL IDE for Windows."
    },
    id: {
      skip: "Lanjut ke konten",
      navOverview: "Ringkasan",
      navCapabilities: "Kemampuan",
      navDownloads: "Unduhan",
      navEnterprise: "Enterprise IT",
      navCta: "Unduh",
      heroEyebrow: "OPEN-SOURCE · .NET 10 WPF · WINDOWS X64",
      heroTitle: "Workbench Oracle & PL/SQL native yang cepat dan aman.",
      heroSub: "Jalankan sesi Oracle terisolasi per tab, pantau lock RAC, query file lokal dengan DuckDB, dan hubungkan skema read-only ke klien AI lewat GluSql.exe --mcp.",
      ctaInstaller: "Unduh Installer",
      ctaPortable: "ZIP Portabel",
      heroMeta: "Windows 10/11 (x64) · Binary mandiri · Manifest rilis bertanda tangan & SBOM",
      copyBtn: "Salin",
      copiedBtn: "Tersalin",
      tabSql: "SQL Workbench",
      tabRac: "Sesi RAC",
      tabMcp: "Hub MCP",
      sideConn: "Koneksi",
      statusText: "Sesi Terisolasi per Tab · Bebas Kebocoran Impersonasi Lintas Tab",
      capHeading: "Dirancang untuk pekerjaan harian Oracle & ERP Enterprise",
      capSub: "Ergonomi desktop yang ringkas tanpa beban JVM atau proses latar tersembunyi.",
      flagTitle: "Workbench SQL & PL/SQL Multi-Sesi Terisolasi",
      flagDesc: "Setiap SQL Window memegang sesi fisik Oracle terpisah. Jalankan impersonasi sesi, uji transaksi sebelum commit, stream hasil jutaan baris, dan pulihkan tab otomatis saat crash.",
      spec1: "Isolasi sesi fisik per tab",
      spec2: "Beautifier PL/SQL & CASE/DECODE",
      spec3: "Edit grid terverifikasi ROWID",
      spec4: "Ekspor streaming CSV & XLSX",
      cap1Title: "Server MCP Native Headless",
      cap1Desc: "Tertanam langsung di dalam GluSql.exe dengan cold-start di bawah 60 ms tanpa Node.js. Dilengkapi guard read-only khusus MCP, log aktivitas, dan prompt auto-pasang AI.",
      cap2Title: "Oracle RAC, EBR & Kebijakan Enterprise",
      cap2Desc: "Pantau sesi RAC multi-node, hubungkan lewat wallet mTLS, Kerberos, atau edisi EBR, serta kunci mode Read-Only, Proxy, Mirror, dan MCP melalui Windows GPO.",
      cap3Title: "Pencarian Offline FTS5 & DuckDB Lokal",
      cap3Desc: "Cari definisi objek Oracle secara offline dengan FTS5 dan gabungkan hasil lintas database atau file CSV/Excel di DuckDB tanpa mengirim data keluar perangkat.",
      dlHeading: "Unduhan & Riwayat Versi",
      dlSub: "Selalu sinkron dengan GitHub Releases resmi dan kebijakan dukungan aktif.",
      latestLoading: "Memuat metadata rilis terbaru dari GitHub...",
      dlExe: "Installer (.exe)",
      dlZip: "Portabel (.zip)",
      dlAll: "Semua Rilis",
      colVer: "Versi",
      colStatus: "Status Dukungan",
      colDate: "Tanggal Rilis",
      colDownloads: "Berkas",
      entHeading: "Enterprise IT & Deployment Silent",
      entSub: "Deploy per-user tanpa hak Admin atau per-mesin lewat Intune dan SCCM. Terapkan kontrol keamanan langsung saat instalasi atau lewat GPO.",
      ent1: "Install per-user atau silent /ALLUSERS",
      ent2: "Opsi tambah PATH & aktifkan MCP",
      ent3: "Kebijakan HKLM GPO & ProgramData JSON",
      ent4: "Uninstall bersih dengan /PURGEDATA",
      entCmdTitle: "Deployment Silent Intune / SCCM",
      footerCopy: "GluSql Open Source — IDE Oracle & PL/SQL Native untuk Windows."
    }
  };

  let currentLang = localStorage.getItem("glusql_lang") === "id" ? "id" : "en";
  let currentTheme = localStorage.getItem("glusql_theme") === "dark" ? "dark" : "light";

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("glusql_theme", currentTheme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = currentTheme === "dark" ? "Light" : "Dark";
  }

  function applyLang(lang) {
    currentLang = lang === "id" ? "id" : "en";
    document.documentElement.setAttribute("lang", currentLang);
    localStorage.setItem("glusql_lang", currentLang);

    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.textContent = dict[key];
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = currentLang === "en" ? "ID" : "EN";
  }

  function compareSemver(a, b) {
    const pa = String(a).replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b).replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  }

  function resolveSupportStatus(tag, policy, isFirst) {
    const ver = tag.replace(/^v/i, "");
    if (isFirst || (policy?.latestVersion && compareSemver(ver, policy.latestVersion) >= 0)) {
      return { label: "Latest", cls: "st-latest" };
    }
    if (policy?.blockedVersions?.includes(ver)) {
      return { label: "Blocked", cls: "st-eos" };
    }
    if (policy?.minSupportedVersion && compareSemver(ver, policy.minSupportedVersion) < 0) {
      return { label: "End of Support", cls: "st-eos" };
    }
    if (policy?.deprecatedBelow && compareSemver(ver, policy.deprecatedBelow) < 0) {
      return { label: "Deprecated", cls: "st-deprecated" };
    }
    return { label: "Supported", cls: "st-supported" };
  }

  function formatMb(bytes) {
    if (!bytes || bytes <= 0) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  async function hydrateReleases() {
    let policy = null;
    try {
      const pRes = await fetch(POLICY_URL, { cache: "no-store" });
      if (pRes.ok) policy = await pRes.json();
    } catch {}

    try {
      const rRes = await fetch(RELEASES_API, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!rRes.ok) throw new Error("GitHub API rate-limited");
      const releases = await rRes.json();
      if (!Array.isArray(releases) || releases.length === 0) return;

      const latest = releases.find((r) => !r.draft && !r.prerelease) || releases[0];
      const latestTag = latest.tag_name || "v1.18.0";
      const assets = Array.isArray(latest.assets) ? latest.assets : [];
      const exeAsset = assets.find((a) => a.name.endsWith("-win-x64.exe"));
      const zipAsset = assets.find((a) => a.name.endsWith("-win-x64.zip"));

      const navVer = document.getElementById("nav-version");
      const heroVer = document.getElementById("hero-installer-ver");
      const heroExe = document.getElementById("hero-installer-btn");
      const heroZip = document.getElementById("hero-zip-btn");
      const latestTitle = document.getElementById("latest-title");
      const latestMeta = document.getElementById("latest-meta");
      const dlExe = document.getElementById("dl-exe-btn");
      const dlZip = document.getElementById("dl-zip-btn");
      const dlNotes = document.getElementById("dl-notes-btn");
      const intuneCmd = document.getElementById("intune-cmd");

      if (navVer) navVer.textContent = latestTag;
      if (heroVer) heroVer.textContent = latestTag;
      if (latestTitle) latestTitle.textContent = `GluSql ${latestTag}`;

      const published = (latest.published_at || "").slice(0, 10);
      const sizeText = exeAsset ? ` · ${formatMb(exeAsset.size)}` : "";
      if (latestMeta) {
        latestMeta.removeAttribute("data-i18n");
        latestMeta.textContent = `${published}${sizeText} · Windows x64`;
      }

      if (exeAsset) {
        if (heroExe) heroExe.href = exeAsset.browser_download_url;
        if (dlExe) dlExe.href = exeAsset.browser_download_url;
        if (intuneCmd) {
          intuneCmd.textContent = intuneCmd.textContent.replace(/GluSql-Setup-v[^ ]+-win-x64\.exe/, exeAsset.name);
        }
      }
      if (zipAsset) {
        if (heroZip) heroZip.href = zipAsset.browser_download_url;
        if (dlZip) dlZip.href = zipAsset.browser_download_url;
      }
      if (dlNotes && latest.html_url) dlNotes.href = latest.html_url;

      const tbody = document.getElementById("releases-tbody");
      if (!tbody) return;
      tbody.innerHTML = "";

      releases.filter((r) => !r.draft).slice(0, 8).forEach((rel, idx) => {
        const tag = rel.tag_name || rel.name;
        const st = resolveSupportStatus(tag, policy, idx === 0);
        const relAssets = Array.isArray(rel.assets) ? rel.assets : [];
        const relExe = relAssets.find((a) => a.name.endsWith("-win-x64.exe"));
        const relZip = relAssets.find((a) => a.name.endsWith("-win-x64.zip"));
        const relSbom = relAssets.find((a) => a.name.endsWith(".cdx.json"));

        const tr = document.createElement("tr");

        const tdVer = document.createElement("td");
        tdVer.className = "mono";
        const strong = document.createElement("strong");
        strong.textContent = tag;
        tdVer.appendChild(strong);

        const tdStatus = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = `status-badge ${st.cls}`;
        badge.textContent = st.label;
        tdStatus.appendChild(badge);

        const tdDate = document.createElement("td");
        tdDate.textContent = (rel.published_at || "").slice(0, 10);

        const tdLinks = document.createElement("td");
        const wrap = document.createElement("div");
        wrap.className = "dl-links";

        if (relExe) {
          const a = document.createElement("a");
          a.href = relExe.browser_download_url;
          a.textContent = `Setup .exe (${formatMb(relExe.size)})`;
          wrap.appendChild(a);
        }
        if (relZip) {
          const a = document.createElement("a");
          a.href = relZip.browser_download_url;
          a.textContent = `Portable .zip (${formatMb(relZip.size)})`;
          wrap.appendChild(a);
        }
        if (relSbom) {
          const a = document.createElement("a");
          a.href = relSbom.browser_download_url;
          a.textContent = "SBOM";
          wrap.appendChild(a);
        }
        const relPage = document.createElement("a");
        relPage.href = rel.html_url;
        relPage.target = "_blank";
        relPage.rel = "noopener noreferrer";
        relPage.textContent = "Notes";
        wrap.appendChild(relPage);

        tdLinks.appendChild(wrap);
        tr.append(tdVer, tdStatus, tdDate, tdLinks);
        tbody.appendChild(tr);
      });
    } catch {
      const latestMeta = document.getElementById("latest-meta");
      if (latestMeta) {
        latestMeta.removeAttribute("data-i18n");
        latestMeta.textContent = "v1.18.0 · Windows x64 (GitHub Releases)";
      }
    }
  }

  function setupMotion() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const stage = document.getElementById("preview-stage");
    if (!stage) return;

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 500);
          const offset = Math.round((y / 500) * 16);
          stage.style.setProperty("--parallax-y", `${offset}px`);
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  function setupInteractions() {
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      applyLang(currentLang === "en" ? "id" : "en");
    });

    document.querySelectorAll("[data-preview-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const target = tabBtn.getAttribute("data-preview-tab");
        document.querySelectorAll("[data-preview-tab]").forEach((b) => {
          const active = b.getAttribute("data-preview-tab") === target;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        document.querySelectorAll("[data-preview-panel]").forEach((panel) => {
          panel.classList.toggle("active", panel.getAttribute("data-preview-panel") === target);
        });
      });
    });

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-copy");
        const src = id ? document.getElementById(id) : null;
        if (!src) return;
        try {
          await navigator.clipboard.writeText(src.textContent.trim());
          btn.textContent = I18N[currentLang].copiedBtn;
          setTimeout(() => {
            btn.textContent = I18N[currentLang].copyBtn;
          }, 1400);
        } catch {}
      });
    });
  }

  applyTheme(currentTheme);
  applyLang(currentLang);
  setupInteractions();
  setupMotion();
  hydrateReleases();
})();
