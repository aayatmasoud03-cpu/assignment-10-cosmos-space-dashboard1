"use strict";

const apiFolders = [
  {
    id: "nasa-apod",
    name: "NASA APOD API",
    description: "NASA Astronomy Picture of the Day API. The app uses this to display daily space images/videos in the 'Today in Space' section with a custom date picker.",
    baseUrl: "https://api.nasa.gov/",
    endpoints: [
      {
        id: "apod-today",
        method: "GET",
        title: "Get Today's APOD (Astronomy Picture of the Day)",
        url: "https://nasa.gov",
        desc: "Fetches NASA's Astronomy Picture of the Day for today. Returns an image or video URL with title, explanation, and copyright information.",
        params: [
          {
            key: "api_key",
            value: "YOUR_API_KEY_HERE",
            desc: "Your NASA API key (use DEMO_KEY for testing)"
          }
        ]
      },
      {
        id: "apod-date",
        method: "GET",
        title: "Get APOD (Astronomy Picture of the Day) by Date",
        url: "https://nasa.gov",
        desc: "Fetches NASA's Astronomy Picture of the Day for a specific date selected from the custom date picker. Must be between 1995-06-16 and today.",
        params: [
          {
            key: "api_key",
            value: "YOUR_API_KEY_HERE",
            desc: "Your NASA API key"
          },
          {
            key: "date",
            value: "2025-12-17",
            desc: "Date in YYYY-MM-DD format (between 1995-06-16 and today)"
          }
        ]
      }
    ]
  },
  {
    id: "solar-system",
    name: "Solar System OpenData",
    description: "The Solar System OpenData API provides detailed astronomical data for all 8 planets including orbital characteristics, mass, diameter, and moons.",
    baseUrl: "",
    endpoints: [
      {
        id: "get-planets",
        method: "GET",
        title: "Get All Planets",
        url: "https://vercel.app",
        desc: "Fetches all planets in our solar system from the proxy server. Filter the response by isPlanet === true and use the data to populate the planet detail cards and comparison table.",
        params: []
      }
    ]
  },
  {
    id: "spacedevs",
    name: "SpaceDevs Launches API",
    description: "Real-time tracking of upcoming space missions, rockets, and launch service providers.",
    baseUrl: "https://thespacedevs.com",
    endpoints: [
      {
        id: "get-launches",
        method: "GET",
        title: "Get Upcoming Launches",
        url: "https://thespacedevs.com",
        desc: "Fetches the next 10 upcoming space launches with rocket details, mission descriptions, launch pads, and status.",
        params: [
          {
            key: "limit",
            value: "10",
            desc: "Number of upcoming launches to return"
          }
        ]
      }
    ]
  }
];

const postmanBtn = document.querySelector(".postman-btn");
const postmanModal = document.getElementById("postman-modal");
const pmClose = document.getElementById("pm-close");
const pmEmail = document.getElementById("pm-email");
const pmPass = document.getElementById("pm-pass");
const pmError = document.getElementById("pm-error");
const pmVerifyState = document.getElementById("pm-verify-state");
const pmSuccessState = document.getElementById("pm-success-state");
const pmSigninBtn = document.getElementById("pm-signin-btn");

postmanBtn.addEventListener("click", () => {
  postmanModal.classList.add("active");
  pmError.classList.remove("show");
  pmVerifyState.classList.remove("pm-hidden");
  pmSuccessState.classList.add("pm-hidden");
  setTimeout(() => {
    pmVerifyState.classList.add("pm-hidden");
    pmSuccessState.classList.remove("pm-hidden");
  }, 1200);
});

pmClose.addEventListener("click", () => {
  postmanModal.classList.remove("active");
});

pmSigninBtn.addEventListener("click", () => {
  if (!pmEmail.value.trim() || !pmPass.value.trim()) {
    pmError.classList.add("show");
    return;
  }
  pmError.classList.remove("show");
  pmSuccessState.classList.add("pm-hidden");
  pmVerifyState.classList.remove("pm-hidden");
  setTimeout(() => {
    pmVerifyState.classList.add("pm-hidden");
    pmSuccessState.classList.remove("pm-hidden");
  }, 1000);
});


let currentLang = "curl";
let currentEnv = "none";

const sidebarTree = document.getElementById("sidebar-tree");
const endpointsContainer = document.getElementById("endpoints-container");
const docContent = document.getElementById("doc-content");

const resolveUrl = (url) => {
  if (currentEnv === "prod") {
    return url.replace("YOUR_API_KEY_HERE", "DEMO_KEY");
  }
  return url;
};

const buildCodeHTML = (url, lang) => {
  if (lang === "js") {
    return `<span class="curl-cmd">fetch</span>(<span class="curl-url">"${url}"</span>)\n  .<span class="curl-cmd">then</span>(res => res.<span class="curl-cmd">json</span>())\n  .<span class="curl-cmd">then</span>(data => console.<span class="curl-cmd">log</span>(data));`;
  }
  return `<span class="curl-cmd">curl</span> <span class="curl-flag">--location</span> <span class="curl-url">'${url}'</span>`;
};

const renderApp = () => {
  const langLabel = currentLang === "js" ? "JavaScript" : "cURL";

  sidebarTree.innerHTML = apiFolders.map((folder) => `
    <div class="folder-group">
      <div class="folder-header" data-toggle="${folder.id}">
        <span class="arrow">⌄</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
        <span>${folder.name}</span>
      </div>
      <div class="folder-items" id="tree-${folder.id}">
        ${folder.endpoints.map((ep) => `
          <div class="endpoint-link" data-scroll="${ep.id}">
            <span class="method-tag">${ep.method}</span>
            <span>${ep.title}</span>
          </div>`).join("")}
      </div>
    </div>`).join("");

  endpointsContainer.innerHTML = apiFolders.map((folder) => `
    <div id="${folder.id}" class="folder-section">
      <div class="folder-intro">
        <div class="folder-title">${folder.name}</div>
        <div class="desc-text" style="margin-bottom:${folder.baseUrl ? "8px" : "28px"}">${folder.description}</div>
        ${folder.baseUrl ? `<div class="folder-link" data-open="${folder.baseUrl}">${folder.baseUrl}</div>` : ""}
      </div>

      ${folder.endpoints.map((ep) => {
        const activeUrl = resolveUrl(ep.url);
        const rawSnippet = currentLang === "js"
          ? `fetch("${activeUrl}").then(res => res.json()).then(data => console.log(data));`
          : `curl --location '${activeUrl}'`;

        return `
        <div id="${ep.id}" class="endpoint-block">
          <div class="endpoint-left">
            <div class="ep-heading"><span class="ep-method">${ep.method}</span> <span>${ep.title}</span></div>
            <div class="url-bar">
              <span>${activeUrl}</span>
              <div class="copy-btn" data-copy="${activeUrl}">Copy</div>
            </div>
            <div class="desc-text" style="margin-bottom:14px">${ep.desc}</div>
            ${ep.params.length ? `
              <div class="params-title">PARAMS</div>
              ${ep.params.map((p) => `
                <div class="param-row">
                  <div class="param-key">${p.key}</div>
                  <div>
                    <div class="param-val">${p.key === "api_key" && currentEnv === "prod" ? "DEMO_KEY" : p.value}</div>
                    <div class="param-desc">${p.desc}</div>
                  </div>
                </div>`).join("")}
            ` : ""}
          </div>

          <div class="example-panel">
            <div class="ex-header">
              <div class="ex-title">Example Request</div>
              <div class="ex-dropdown">${ep.title.slice(0, 22)}... ⌄</div>
            </div>

            <div class="code-card">
              <div class="code-card-top">
                <div class="lang-badge">${langLabel}</div>
                <div class="dark-copy-btn" data-copy="${rawSnippet}">Copy</div>
              </div>
              <div class="code-body">${buildCodeHTML(activeUrl, currentLang)}</div>
            </div>

            <div class="ex-header" style="margin-bottom:10px">
              <div class="ex-title">Example Response</div>
            </div>
            <div class="resp-tabs">
              <div class="resp-tab active">Body</div>
              <div class="resp-tab">Headers (0)</div>
            </div>
            <div class="no-resp-box">
              <div class="no-resp-title">No response body</div>
              <div class="no-resp-sub">This request doesn't return any response body</div>
            </div>
          </div>
        </div>`;
      }).join("")}
    </div>`).join("");
};

document.querySelectorAll(".custom-dropdown").forEach((dropdown) => {
  const trigger = dropdown.querySelector(".dropdown-trigger");
  const selectedText = dropdown.querySelector(".selected-text");
  const options = dropdown.querySelectorAll(".dropdown-option");

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".custom-dropdown").forEach((d) => {
      if (d !== dropdown) d.classList.remove("open");
    });
    dropdown.classList.toggle("open");
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      options.forEach((o) => o.classList.remove("active"));
      opt.classList.add("active");
      selectedText.textContent = opt.textContent;
      dropdown.classList.remove("open");

      const val = opt.dataset.val;
      if (dropdown.id === "layout-dropdown") {
        docContent.className = `main-doc ${val === "double" ? "double-col" : "single-col"}`;
      } else if (dropdown.id === "lang-dropdown") {
        currentLang = val;
        renderApp();
      } else if (dropdown.id === "env-dropdown") {
        currentEnv = val;
        renderApp();
      }
    });
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".custom-dropdown").forEach((d) => d.classList.remove("open"));
});

document.querySelector(".nav-intro").addEventListener("click", () => {
  document.getElementById("intro").scrollIntoView({ behavior: "smooth" });
});

sidebarTree.addEventListener("click", (e) => {
  const header = e.target.closest(".folder-header");
  if (header) {
    document.getElementById(`tree-${header.dataset.toggle}`).classList.toggle("collapsed");
    return;
  }

  const link = e.target.closest(".endpoint-link");
  if (link) {
    const target = document.getElementById(link.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }
});

endpointsContainer.addEventListener("click", (e) => {
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    navigator.clipboard.writeText(copyBtn.dataset.copy);
    const oldText = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = oldText;
    }, 1400);
    return;
  }

  const link = e.target.closest("[data-open]");
  if (link) {
    window.open(link.dataset.open, "_blank");
  }
});

document.getElementById("theme-toggle").addEventListener("click", () => {

document.body.classList.toggle("dark");
});
renderApp();
