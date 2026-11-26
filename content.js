"use strict";

// HackerTube icon paths, copied from public/index.html so the extension matches the app.
const HT_ICONS = {
  "play": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M7.436 3.495c.337.073.668.257.979.397l1.495.701a68 68 0 0 1 8.355 4.823l1.354.945c.544.392 1.131.755 1.205 1.486c.02.195.001.395-.057.583c-.176.567-.686.867-1.141 1.195l-.842.594a68 68 0 0 1-5.43 3.374a65 65 0 0 1-4.508 2.309c-.473.219-1.158.614-1.687.626a1.47 1.47 0 0 1-.766-.196c-.721-.417-.734-1.125-.809-1.864l-.095-1.032a67 67 0 0 1-.047-10.27l.142-1.642c.085-.833.133-1.649 1.05-1.977a1.47 1.47 0 0 1 .802-.052\"/>"
  },
  "pause": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M9.229 3.026c.466.109.745.514.771.974v16c-.033.568-.432.967-1 1H7l-.229-.026C6.305 20.865 6.026 20.46 6 20V4c.033-.568.432-.967 1-1h2Zm8 0c.466.109.745.514.771.974v16c-.033.568-.432.967-1 1h-2l-.229-.026c-.466-.109-.745-.514-.771-.974V4c.033-.568.432-.967 1-1h2Z\"/>"
  },
  "rewind-back-10": {
    "viewBox": "0 0 24 24",
    "body": '<path fill="currentColor" d="M7.163 2.663c1.425-.709 2.918-1.12 4.512-1.184c1.942-.077 3.886.445 5.57 1.397c1.352.764 2.501 1.858 3.39 3.124a10.1 10.1 0 0 1 1.392 2.851c1.516 4.981-.726 10.194-5.37 12.536c-5.214 2.629-11.51.368-14.087-4.801a10.2 10.2 0 0 1-1.041-3.849c-.028-.437-.086-.92.095-1.337c.497-1.145 2.116-1.209 2.701-.107c.215.405.165.825.199 1.268q.043.56.171 1.107a7.56 7.56 0 0 0 4.015 5.047c4.332 2.11 9.549-.391 10.608-5.091c1.293-5.737-4.283-10.702-9.839-8.712a7.55 7.55 0 0 0-2.927 1.912c-.407.429-.695.882-1.319.982a1.5 1.5 0 0 1-1.276-.397c-.352-.337-.48-.783-.453-1.258l.506-4.325c.042-.244.081-.398.212-.612C4.77.323 6.09.269 6.709 1.112c.316.43.357 1.067.454 1.551M7 10.991c-1.15-.021-1.892-1.238-1.291-2.254c.131-.223.255-.332.459-.485l1.5-1c.576-.341 1.282-.341 1.807.108c.344.294.501.697.525 1.14v7c-.039.695-.463 1.302-1.166 1.462c-.979.224-1.78-.506-1.834-1.462Zm7.055 5.978a3.5 3.5 0 0 1-1.946-.916c-.714-.662-1.085-1.589-1.109-2.553v-3c.049-1.964 1.614-3.576 3.621-3.495c.736.03 1.458.283 2.037.742c.85.675 1.315 1.675 1.342 2.753v3c-.053 2.112-1.819 3.727-3.945 3.469m.362-6.957c-.28.07-.404.269-.417.548v2.88c.014.291.178.555.5.555s.486-.264.5-.555v-2.88c-.014-.297-.232-.636-.583-.548"/>'
  },
  "rewind-forward-10": {
    "viewBox": "0 0 24 24",
    "body": '<path fill="currentColor" d="M16.837 2.663c.097-.484.138-1.121.454-1.551c.619-.844 1.939-.789 2.487.102c.131.214.17.368.212.612l.506 4.325c.027.475-.101.921-.453 1.258a1.5 1.5 0 0 1-1.276.397c-.624-.1-.912-.553-1.319-.982a7.55 7.55 0 0 0-2.927-1.912c-5.556-1.99-11.132 2.975-9.839 8.712c1.059 4.7 6.276 7.201 10.608 5.091a7.56 7.56 0 0 0 4.015-5.047q.127-.547.171-1.107c.034-.443-.016-.863.199-1.268c.585-1.102 2.204-1.038 2.701.107c.181.417.123.9.095 1.337a10.2 10.2 0 0 1-1.041 3.849c-2.577 5.169-8.873 7.43-14.087 4.801c-4.644-2.342-6.886-7.555-5.37-12.536c.307-1.01.785-1.988 1.392-2.851c.889-1.266 2.038-2.36 3.39-3.124c1.684-.952 3.628-1.474 5.57-1.397c1.594.064 3.087.475 4.512 1.184M7 10.991c-1.15-.021-1.892-1.238-1.291-2.254c.131-.223.255-.332.459-.485l1.5-1c.576-.341 1.282-.341 1.807.108c.344.294.501.697.525 1.14v7c-.039.695-.463 1.302-1.166 1.462c-.979.224-1.78-.506-1.834-1.462Zm7.055 5.978a3.5 3.5 0 0 1-1.946-.916c-.714-.662-1.085-1.589-1.109-2.553v-3c.049-1.964 1.614-3.576 3.621-3.495c.736.03 1.458.283 2.037.742c.85.675 1.315 1.675 1.342 2.753v3c-.053 2.112-1.819 3.727-3.945 3.469m.362-6.957c-.28.07-.404.269-.417.548v2.88c.014.291.178.555.5.555s.486-.264.5-.555v-2.88c-.014-.297-.232-.636-.583-.548"/>'
  },
  "skip-next": {
    "viewBox": "0 0 24 24",
    "body": '<path fill="currentColor" d="M5.167 4.721c.307.066.61.233.893.36l1.437.676a57 57 0 0 1 6.665 3.848l1.303.907c.662.477 1.332.936 1.041 1.876c-.159.516-.622.789-1.034 1.087l-.805.567a57 57 0 0 1-4.545 2.812a54 54 0 0 1-3.652 1.869c-.432.199-1.069.565-1.553.575a1.34 1.34 0 0 1-1.292-.917c-.056-.175-.073-.387-.093-.566L3.4 16.442a56 56 0 0 1 0-8.894l.09-.986c.078-.755.122-1.495.953-1.792c.231-.083.483-.101.724-.049m14.063.305c.465.108.744.513.77.973v12c-.032.568-.431.967-1 1h-1c-.568-.032-.967-.431-1-1v-12c.033-.568.432-.967 1-1h1Z"/>'
  },
  "volume": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M6.68 15.999H4c-.43-.017-.83-.129-1.181-.386-.526-.385-.793-.973-.819-1.614v-4c.046-1.146.854-1.954 2-2h2.68l6.581-4.7c.258-.165.538-.246.844-.187.534.103.868.554.895 1.081v15.612c-.016.305-.113.58-.339.795-.395.375-.956.384-1.4.1Zm12.592-9.435c.565.16 1.333 1.204 1.636 1.679a7.06 7.06 0 0 1 .321 6.953 7 7 0 0 1-1.105 1.573c-.296.317-.606.676-1.07.701-.718.039-1.252-.707-.981-1.375.124-.304.413-.498.626-.731A5.03 5.03 0 0 0 20 11.999c0-1.063-.343-2.11-.974-2.966l-.327-.398c-.274-.301-.614-.517-.685-.944-.119-.71.564-1.322 1.258-1.127m-2 2.237c.303.085.524.322.726.55 1.319 1.494 1.319 3.803 0 5.296-.257.291-.536.565-.944.587a1.005 1.005 0 0 1-1.053-.944c-.032-.596.484-.849.744-1.313a2 2 0 0 0 0-1.956c-.152-.27-.391-.437-.565-.685a1.01 1.01 0 0 1 .247-1.393c.243-.17.559-.223.845-.142\"/>"
  },
  "volume-mute": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M6.68 15.999H4c-.43-.017-.83-.129-1.181-.386-.526-.385-.793-.973-.819-1.614v-4c.046-1.146.854-1.954 2-2h2.68l6.581-4.7c.258-.165.538-.246.844-.187.534.103.868.554.895 1.081v15.612c-.016.305-.113.58-.339.795-.395.375-.956.384-1.4.1Zm13.734-4 1.415 1.414c.133.152.209.256.26.454.22.837-.708 1.554-1.462 1.124l-.213-.163L19 13.413l-1.414 1.415-.213.163c-.754.429-1.681-.288-1.461-1.124.051-.198.127-.302.26-.454l1.413-1.414-1.413-1.414-.163-.213c-.43-.753.287-1.681 1.124-1.462.197.052.301.128.453.261L19 10.584l1.414-1.413c.152-.133.256-.209.454-.26.836-.22 1.553.707 1.124 1.461l-.163.213Z\"/>"
  },
  "settings": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M15.181 2.537c.473.083 1.105.412 1.526.637q.61.326 1.169.733c.441.32.874.631 1.021 1.179c.091.337.021.662.025 1.005c.008.579.149 1.154.439 1.658a3.4 3.4 0 0 0 1.217 1.21c.522.31.978.438 1.206 1.064c.11.301.162.918.179 1.106l.037.87c0 .507-.049 1.22-.148 1.72a1.53 1.53 0 0 1-.673 1.004c-.316.204-.662.33-.965.562a3.3 3.3 0 0 0-.853.964a3.4 3.4 0 0 0-.439 1.658c-.004.343.066.668-.025 1.005a1.5 1.5 0 0 1-.26.529c-.183.235-.561.504-.761.65c-.738.537-1.571 1.01-2.439 1.301c-.811.272-1.126-.076-1.78-.443a3.4 3.4 0 0 0-1.657-.45c-.582 0-1.151.166-1.657.45c-.654.367-.969.715-1.78.443c-.868-.291-1.701-.764-2.439-1.301c-.2-.145-.578-.415-.761-.65a1.5 1.5 0 0 1-.26-.529c-.091-.337-.021-.662-.025-1.005a3.4 3.4 0 0 0-.439-1.658a3.4 3.4 0 0 0-1.217-1.209c-.642-.381-1.109-.486-1.275-1.321C2.049 13.22 2 12.505 2 11.999s.049-1.221.147-1.72c.083-.415.317-.773.674-1.003c.317-.204.662-.33.965-.563c.343-.263.636-.589.853-.964c.29-.504.431-1.079.439-1.658c.005-.452-.082-.854.126-1.278c.259-.527 1.016-.994 1.491-1.292q.588-.369 1.221-.653c.356-.159.751-.353 1.156-.352c.518 0 .843.293 1.271.533a3.35 3.35 0 0 0 2.088.421a3.5 3.5 0 0 0 1.226-.421c.529-.296.867-.627 1.524-.512m-3.588 6.489a3 3 0 0 0-1.714.852c-2.018 2.017-.295 5.475 2.528 5.094a3 3 0 0 0 1.714-.852c2.018-2.017.295-5.475-2.528-5.094\"/>"
  },
  "fullscreen": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M18.5 18.5V16c.039-.695.463-1.302 1.166-1.462.33-.076.68-.036.985.111.536.258.817.774.849 1.351v3c-.04 1.407-1.093 2.46-2.5 2.5h-3c-.255-.014-.418-.036-.651-.149-1.124-.541-1.124-2.161 0-2.702.233-.113.396-.135.651-.149Zm-13 0H8c.255.014.418.036.651.149 1.124.541 1.124 2.161 0 2.702-.233.113-.396.135-.651.149H5c-1.407-.04-2.46-1.093-2.5-2.5v-3c.032-.577.313-1.093.849-1.351.305-.147.655-.187.985-.111.703.16 1.127.767 1.166 1.462Zm13-13H16c-.695-.039-1.302-.463-1.462-1.166-.076-.33-.036-.68.111-.985.258-.536.774-.817 1.351-.849h3c1.407.04 2.46 1.093 2.5 2.5v3c-.014.255-.036.418-.149.651-.541 1.124-2.161 1.124-2.702 0-.113-.233-.135-.396-.149-.651Zm-13 0V8c-.039.695-.463 1.302-1.166 1.462-.33.076-.68.036-.985-.111C2.813 9.093 2.532 8.577 2.5 8V5C2.54 3.593 3.593 2.54 5 2.5h3c.255.014.418.036.651.149 1.124.541 1.124 2.161 0 2.702-.233.113-.396.135-.651.149Z\"/>"
  },
  "fullscreen-exit": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M17.5 17.5V20c-.039.695-.463 1.302-1.166 1.462-.33.076-.68.036-.985-.111-.536-.258-.817-.774-.849-1.351v-3c.04-1.407 1.093-2.46 2.5-2.5h3c.255.014.418.036.651.149 1.124.541 1.124 2.161 0 2.702-.233.113-.396.135-.651.149Zm-11 0H4c-.255-.014-.418-.036-.651-.149-1.124-.541-1.124-2.161 0-2.702.233-.113.396-.135.651-.149h3c1.407.04 2.46 1.093 2.5 2.5v3c-.032.577-.313 1.093-.849 1.351a1.5 1.5 0 0 1-.985.111c-.703-.16-1.127-.767-1.166-1.462Zm11-11H20c.695.039 1.302.463 1.462 1.166.076.33.036.68-.111.985-.258.536-.774.817-1.351.849h-3c-1.407-.04-2.46-1.093-2.5-2.5V4c.014-.255.036-.418.149-.651.541-1.124 2.161-1.124 2.702 0 .113.233.135.396.149.651Zm-11 0V4c.014-.255.036-.418.149-.651.541-1.124 2.161-1.124 2.702 0 .113.233.135.396.149.651v3C9.46 8.407 8.407 9.46 7 9.5H4c-.577-.032-1.093-.313-1.351-.849a1.5 1.5 0 0 1-.111-.985C2.698 6.963 3.305 6.539 4 6.5Z\"/>"
  },
  "check": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M9.171 15.365L19.424 5.112c.703-.635 1.769-.588 2.314.235c.403.609.281 1.363-.192 1.886L10.232 18.547c-.17.154-.283.243-.496.33c-.574.233-1.178.074-1.625-.33L2.454 12.89c-.474-.524-.595-1.277-.192-1.886c.544-.823 1.611-.87 2.313-.235Z\"/>"
  },
  "arrowRight": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"m16.035 10.5l-3.096-3.096c-.553-.62-.612-1.509 0-2.121a1.5 1.5 0 0 1 1.859-.21l.263.21l5.656 5.656c.308.345.483.759.43 1.229c-.039.351-.198.634-.43.893l-5.656 5.657l-.263.209a1.505 1.505 0 0 1-1.859-.209c-.612-.613-.553-1.502 0-2.122l3.096-3.096H4c-.83-.047-1.5-.634-1.5-1.5s.67-1.453 1.5-1.5Z\"/>"
  },
  "refresh": {
    "viewBox": "0 0 24 24",
    "body": "<path fill=\"currentColor\" d=\"M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35Z\"/>"
  },
  "cinema": {
    "viewBox": "0 0 24 24",
    "body": '<path fill="currentColor" d="M19.407 3.027C20.931 3.233 21.95 4.498 22 6v12c-.027.801-.305 1.548-.879 2.121c-.573.574-1.32.852-2.121.879H5c-.801-.027-1.548-.305-2.121-.879c-.574-.573-.852-1.32-.879-2.121V6c.057-1.708 1.292-2.943 3-3h14Zm-8.865 8.572c-.865.159-.963.873-1.015 1.599L9.481 14.5l.046 1.303c.018.257.021.543.099.791c.156.497.641.842 1.161.827c.671-.019 3.449-1.641 3.887-2.165a1.19 1.19 0 0 0 0-1.513c-.254-.303-.664-.523-.99-.733a19 19 0 0 0-1.938-1.092c-.234-.114-.487-.257-.744-.312a1.2 1.2 0 0 0-.46-.007M18 8h2V6c-.035-.615-.413-.932-1-1Zm-4-3l-1 3h3l1-3ZM9 5L8 8h3l1-3ZM4 8h2l1-3H5c-.307.018-.583.129-.78.375A1.04 1.04 0 0 0 4 6Z"/>'
  },
  "pip": {
    "viewBox": "0 0 24 24",
    "body": '<path fill="currentColor" d="M20.324 12.026c.984.16 1.637 1.005 1.676 1.974v4c-.022.535-.202 1.03-.586 1.414s-.879.564-1.414.586h-5c-.535-.022-1.03-.202-1.414-.586S13.022 18.535 13 18v-4c.046-1.146.854-1.954 2-2h5ZM15 14v4h5v-4Zm6-4h-7c-1.708.057-2.943 1.292-3 3v6H4a2 2 0 0 1-.632-.102C2.535 18.622 2.034 17.856 2 17V6c.022-.535.202-1.03.586-1.414S3.465 4.022 4 4h15c1.146.046 1.954.854 2 2ZM6.088 9.502c-.329 0-.714-.051-1.026.102c-.732.358-.732 1.438 0 1.796a1 1 0 0 0 .44.102h3a1.04 1.04 0 0 0 .625-.22c.246-.197.357-.473.375-.78v-3a1 1 0 0 0-.102-.44c-.358-.732-1.438-.732-1.796 0c-.153.312-.102.697-.102 1.026L5.587 6.173c-.152-.133-.256-.209-.453-.26a1.01 1.01 0 0 0-1.254.967c0 .278.114.502.293.707Z"/>'
  }
};

// The episode page owns the next-episode and anime data; the player iframe asks for it.
if (location.hostname.endsWith("anime3rb.com")) {
  // The episode page knows which episode comes next; the player iframe asks for it.
  const nextLink = () => {
    const next = document.querySelector(".video-list a.active")?.nextElementSibling;
    return next && next.tagName === "A" ? next : null;
  };

  // AniSkip needs a MyAnimeList id; AniList maps the page title to one, then it is cached.
  const parts = location.pathname.split("/").filter(Boolean);
  const slug = parts[1] || "";
  const episode = Number(parts[2]) || 0;
  let mal = null;
  const malId = async () => {
    const cached = Number(localStorage.getItem(`ht-mal:${slug}`) || 0);
    if (cached) return cached;
    // The heading can be Arabic-only; the slug is the site's English title, so try both.
    const heading = (document.querySelector("h1")?.textContent || "").split("الحلقة")[0].split("بترجمة")[0].trim();
    const candidates = [...new Set([heading, slug.replace(/-/g, " ")])].filter(Boolean);
    let id = 0;
    for (const name of candidates) {
      const res = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: "query($s:String){Media(search:$s,type:ANIME){idMal}}", variables: { s: name } }),
      });
      id = (await res.json())?.data?.Media?.idMal || 0;
      if (id) break;
    }
    if (id) localStorage.setItem(`ht-mal:${slug}`, String(id));
    return id;
  };
  malId().catch(() => 0);

  // The player asks the page to auto-advance five seconds after the end; the Next pill handles that.
  window.addEventListener("message", (event) => {
    if (event.data?.event === "playNext") event.stopImmediatePropagation();
  }, true);

  // Keys typed while the page (not the player iframe) has focus never reach the player.
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    if (![" ", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const frame = document.querySelector("iframe[src*='vid3rb']");
    if (!frame?.contentWindow) return;
    event.preventDefault();
    frame.contentWindow.postMessage({ event: "ht:key", key: event.key }, "*");
  });

  window.addEventListener("message", (event) => {
    const data = event.data;
    if (!data || !event.source) return;
    if (data.event === "ht:next") {
      const next = nextLink();
      if (next) {
        const label = next.querySelector(".video-data span");
        const text = label ? label.textContent.trim() : "";
        event.source.postMessage({ event: "ht:next", href: next.href, title: text, number: (text.match(/\d+/) || [""])[0] }, "*");
      }
    } else if (data.event === "ht:goto-next") {
      const next = nextLink();
      if (next) next.click();
    } else if (data.event === "ht:anime") {
      const source = event.source;
      (async () => {
        mal = mal || (await malId().catch(() => 0));
        source.postMessage({ event: "ht:anime", malId: mal, episode }, "*");
      })();
    }
  });
}

// Replaces the Anime3rb video.js chrome with HackerTube's custom player controls.
(() => {
  if (location.hostname.endsWith("anime3rb.com")) return;

  const icon = (name) => {
    const glyph = HT_ICONS[name];
    if (!glyph) return "";
    const style = glyph.style ? ` style="${glyph.style}"` : "";
    return `<svg viewBox="${glyph.viewBox}" aria-hidden="true"${style}>${glyph.body}</svg>`;
  };

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const total = Math.floor(seconds);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = String(total % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
  };

  const QUALITY = '.vjs-menu-button[aria-label="Quality"]';

  function markup() {
    return `<div class="ht-controls" data-ht-controls>
      <div class="ht-next-row" dir="ltr">
        <div class="ht-skip-pills">
          <button class="ht-next-btn ht-skip-btn" type="button" data-ht-skip hidden aria-label="تخطي" title="تخطي">${icon("skip-next")}<span data-ht-skip-label>Skip</span></button>
        </div>
        <button class="ht-next-btn" type="button" data-ht-next hidden><span class="ht-next-thumb" hidden><i></i></span>${icon("skip-next")}<span data-ht-next-label>Next</span></button>
      </div>
      <div class="ht-seek-wrap" dir="ltr">
        <input class="ht-seek" type="range" min="0" max="0" step="0.1" value="0" dir="ltr" aria-label="التقدّم">
        <div class="ht-chapters" data-ht-chapters aria-hidden="true"><i></i></div>
        <div class="ht-preview" data-ht-preview hidden>
          <div class="ht-preview-img" data-ht-preview-img></div>
          <span class="ht-preview-time" data-ht-preview-time>0:00</span>
        </div>
        <span class="ht-now" data-ht-now hidden>0:00</span>
      </div>
      <div class="ht-row" dir="ltr">
        <button class="ht-btn" type="button" data-ht-action="toggle" aria-label="تشغيل" title="تشغيل">${icon("play")}</button>
        <button class="ht-btn" type="button" data-ht-action="back10" aria-label="إرجاع 10 ثوانٍ" title="إرجاع 10 ثوانٍ">${icon("rewind-back-10")}</button>
        <button class="ht-btn" type="button" data-ht-action="forward10" aria-label="تقديم 10 ثوانٍ" title="تقديم 10 ثوانٍ">${icon("rewind-forward-10")}</button>
        <div class="ht-volume-wrap">
          <button class="ht-btn" type="button" data-ht-action="mute" aria-label="كتم الصوت" title="كتم الصوت" aria-pressed="false">${icon("volume")}</button>
          <input class="ht-volume" type="range" min="0" max="100" step="1" value="100" dir="ltr" aria-label="مستوى الصوت">
        </div>
        <span class="ht-time" data-ht-time dir="ltr">0:00 / 0:00</span>
        <span class="ht-spacer"></span>
        <button class="ht-btn" type="button" data-ht-action="cinema" aria-label="عرض سينمائي" title="عرض سينمائي">${icon("cinema")}</button>
        <button class="ht-btn" type="button" data-ht-action="pip" aria-label="صورة داخل صورة" title="صورة داخل صورة">${icon("pip")}</button>
        <div class="ht-settings" data-ht-settings-root>
          <button class="ht-btn ht-gear" type="button" data-ht-settings aria-haspopup="dialog" aria-expanded="false" aria-label="إعدادات المشغّل" title="إعدادات المشغّل">${icon("settings")}</button>
          <div class="ht-panel" role="dialog" aria-label="إعدادات المشغّل">
            <div class="ht-panel-label">Quality</div>
            <div class="ht-quality-list"></div>
          </div>
        </div>
        <button class="ht-btn" type="button" data-ht-action="fullscreen" aria-label="ملء الشاشة" title="ملء الشاشة" aria-pressed="false">${icon("fullscreen")}</button>
      </div>
    </div>
    <button class="ht-center" type="button" data-ht-action="toggle" aria-label="تشغيل" title="تشغيل">${icon("play")}</button>
    <div class="ht-spinner" aria-hidden="true"></div>`;
  }

  function addControls(player) {
    if (player.querySelector("[data-ht-controls]")) return true;
    const video = player.querySelector("video");
    if (!video) return false;

    player.insertAdjacentHTML("beforeend", markup());
    player.classList.add("ht-skin", "ht-player");

    const seek = player.querySelector(".ht-seek");
    const volume = player.querySelector(".ht-volume");
    const time = player.querySelector("[data-ht-time]");
    const chapter = player.querySelector("[data-ht-chapters] i");
    const toggleButtons = player.querySelectorAll('[data-ht-action="toggle"], .ht-center');
    const muteButton = player.querySelector('[data-ht-action="mute"]');
    const fullscreenButton = player.querySelector('[data-ht-action="fullscreen"]');
    const settings = player.querySelector("[data-ht-settings-root]");
    const gear = player.querySelector("[data-ht-settings]");
    const qualityList = player.querySelector(".ht-quality-list");
    const skipButton = player.querySelector("[data-ht-skip]");
    const skipRanges = [];
    let contentEnd = 0;
    let thumbReady = false;
    let askedAnime = false;
    const seekWrap = player.querySelector(".ht-seek-wrap");
    const preview = player.querySelector("[data-ht-preview]");
    const previewImg = player.querySelector("[data-ht-preview-img]");
    const previewTime = player.querySelector("[data-ht-preview-time]");
    const nowChip = player.querySelector("[data-ht-now]");
    let cues = [];
    const current = () => (Number.isFinite(video.duration) ? video.duration : 0);

    const setButton = (button, state) => {
      const label = state === "playing" ? "إيقاف مؤقت" : state === "ended" ? "إعادة التشغيل" : "تشغيل";
      button.innerHTML = icon(state === "playing" ? "pause" : state === "ended" ? "refresh" : "play");
      button.setAttribute("aria-label", label);
      button.title = label;
    };

    const paint = () => {
      const duration = current();
      const played = duration ? (video.currentTime / duration) * 100 : 0;
      const buffered = duration && video.buffered.length
        ? (video.buffered.end(video.buffered.length - 1) / duration) * 100
        : played;
      chapter.style.background = `linear-gradient(to right, #2563eb 0 ${played}%, rgba(255, 255, 255, .4) ${played}% ${buffered}%, rgba(255, 255, 255, .18) ${buffered}% 100%)`;
      seek.max = String(duration || 0);
      if (document.activeElement !== seek) seek.value = String(video.currentTime || 0);
      time.textContent = `${formatTime(video.currentTime)} / ${formatTime(duration)}`;
      // The next-episode preview (or name card) starts where the ending stops; many episodes have
      // no ending data, so the last 20s stand in for that preview.
      // shortcut: 20s is an assumption; a longer preview tail shows the pill a little early.
      const endAt = contentEnd && contentEnd < duration - 3 ? contentEnd : Math.max(0, duration - 20);
      // Nothing useful before the file has a duration; otherwise the pill shows while loading.
      const ready = video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 30;
      nextButton.hidden = !ready || !nextInfo || (!video.ended && video.currentTime < endAt);
      // The thumbnail comes from the site's own sprite sheet of this video, so hovering shows a
      // real frame near the next-episode preview instead of the poster from the episode list.
      if (!nextButton.hidden && !thumbReady && cues.length && duration > 30) {
        const at = Math.min(duration - 1, endAt + 3);
        const cue = cues.find((entry) => at >= entry.start && at < entry.end) || cues[cues.length - 1];
        const box = nextButton.querySelector(".ht-next-thumb");
        const inner = box.firstElementChild;
        const w = nextButton.clientWidth - 4;
        const h = nextButton.clientHeight - 4;
        const scale = Math.max(w / cue.w, h / cue.h);
        inner.style.width = `${cue.w}px`;
        inner.style.height = `${cue.h}px`;
        inner.style.backgroundImage = `url("${cue.file}")`;
        inner.style.backgroundPosition = `-${cue.x}px -${cue.y}px`;
        inner.style.transform = `translate(${(w - cue.w * scale) / 2}px, ${(h - cue.h * scale) / 2}px) scale(${scale})`;
        box.hidden = false;
        thumbReady = true;
      }
      skipButton.hidden = !skipRanges.some((range) => video.currentTime >= range.start && video.currentTime < range.end);
      if (!nowChip.hidden) {
        const width = seekWrap.clientWidth || 1;
        nowChip.textContent = formatTime(video.currentTime);
        nowChip.style.left = `${Math.min(Math.max((duration ? video.currentTime / duration : 0) * width, 20), width - 20)}px`;
      }
    };

    const syncVolume = () => {
      const level = video.muted ? 0 : video.volume;
      volume.value = String(Math.round(level * 100));
      volume.style.setProperty("--ht-progress", `${volume.value}%`);
      muteButton.innerHTML = icon(level ? "volume" : "volume-mute");
      muteButton.setAttribute("aria-pressed", String(video.muted));
      muteButton.setAttribute("aria-label", video.muted ? "إلغاء كتم الصوت" : "كتم الصوت");
      muteButton.title = muteButton.getAttribute("aria-label");
    };

    const syncPlay = () => {
      player.classList.toggle("is-playing", !video.paused && !video.ended);
      player.classList.toggle("is-buffering", video.readyState < 3 && !video.paused);
      toggleButtons.forEach((button) => setButton(button, video.ended ? "ended" : video.paused ? "paused" : "playing"));
    };

    // The site's own quality menu is hidden with the rest of the bar; mirror its choices here
    // and drive it by clicking the original items.
    const qualityItems = () => [...document.querySelectorAll(`${QUALITY} .vjs-menu-item`)];
    const qualityLabel = (item) => (item.querySelector(".vjs-menu-item-text")?.textContent || item.textContent).trim();
    let autoQuality = false;

    const syncQuality = () => {
      const items = qualityItems();
      const selected = items.findIndex((item) => item.classList.contains("vjs-selected"));
      if (!items.length) {
        if (!qualityList.children.length) qualityList.innerHTML = '<span class="ht-panel-empty">لا توجد خيارات جودة بعد</span>';
        return;
      }
      const signature = items.map((item) => qualityLabel(item)).join("|");
      if (qualityList.dataset.signature !== signature) {
        qualityList.dataset.signature = signature;
        qualityList.innerHTML = items.map((item, index) => `<button class="ht-option${/premium/i.test(qualityLabel(item)) ? " is-premium" : ""}" type="button" data-ht-quality="${index}" aria-pressed="false">${qualityLabel(item)}${icon("check")}</button>`).join("");
      }
      [...qualityList.children].forEach((button, index) => {
        const on = index === selected;
        button.classList.toggle("is-selected", on);
        button.setAttribute("aria-pressed", String(on));
      });
      // The site always starts at 480p; move to the best normal quality once the list exists.
      if (!autoQuality) {
        const candidates = items
          .map((item) => ({ item, height: Number((qualityLabel(item).match(/\d+/) || [0])[0]) }))
          .filter((entry) => entry.height && !/premium/i.test(qualityLabel(entry.item)))
          .sort((a, b) => b.height - a.height);
        autoQuality = true;
        if (candidates.length && !candidates[0].item.classList.contains("vjs-selected")) candidates[0].item.click();
      }
    };

    // Clicking a mirrored row triggers the site player's own quality switch.
    qualityList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-ht-quality]");
      if (!button) return;
      qualityItems()[Number(button.dataset.htQuality)]?.click();
      setTimeout(syncQuality, 300);
    });

    const toggle = () => {
      if (video.ended) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    toggleButtons.forEach((button) => button.addEventListener("click", toggle));
    player.querySelector('[data-ht-action="back10"]').addEventListener("click", () => {
      video.currentTime = Math.max(0, video.currentTime - 10);
    });
    player.querySelector('[data-ht-action="forward10"]').addEventListener("click", () => {
      video.currentTime = Math.min(current() || video.currentTime + 10, video.currentTime + 10);
    });

    muteButton.addEventListener("click", () => {
      video.muted = !video.muted;
      if (!video.muted && video.volume === 0) video.volume = 0.6;
    });
    volume.addEventListener("input", () => {
      video.volume = Number(volume.value) / 100;
      video.muted = video.volume === 0;
    });

    seek.addEventListener("input", () => {
      video.currentTime = Number(seek.value);
      paint();
    });

    gear.addEventListener("click", () => {
      const open = !settings.classList.contains("open");
      settings.classList.toggle("open", open);
      gear.setAttribute("aria-expanded", String(open));
      if (open) syncQuality();
    });

    const syncFullscreen = () => {
      const on = Boolean(document.fullscreenElement);
      if (on) wake();
      else player.classList.remove("ht-hide");
      fullscreenButton.innerHTML = icon(on ? "fullscreen-exit" : "fullscreen");
      fullscreenButton.setAttribute("aria-pressed", String(on));
      const label = on ? "الخروج من ملء الشاشة" : "ملء الشاشة";
      fullscreenButton.setAttribute("aria-label", label);
      fullscreenButton.title = label;
    };
    document.addEventListener("fullscreenchange", syncFullscreen);

    // Cinema mode and PiP belong to the site's own player; drive its controls instead of copying them.
    // Both use what the site already has: cinema posts the same message its player sends, and
    // picture-in-picture is the browser API the site's own button calls.
    player.querySelector('[data-ht-action="cinema"]').addEventListener("click", () => {
      window.parent.postMessage({ event: "cinemaMode" }, "*");
    });
    player.querySelector('[data-ht-action="pip"]').addEventListener("click", async () => {
      try {
        if (document.pictureInPictureElement) await document.exitPictureInPicture();
        else await video.requestPictureInPicture();
      } catch { /* picture-in-picture unavailable */ }
    });

    fullscreenButton.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else player.requestFullscreen().catch(() => {});
    });

    document.addEventListener("click", (event) => {
      if (!settings.contains(event.target)) {
        settings.classList.remove("open");
        gear.setAttribute("aria-expanded", "false");
      }
    });

    // Click / double-click on the video itself stay with video.js (toggle, fullscreen).
    ["waiting", "stalled"].forEach((name) => video.addEventListener(name, () => player.classList.add("is-buffering")));
    ["playing", "canplay"].forEach((name) => video.addEventListener(name, () => player.classList.remove("is-buffering")));
    const events = ["loadedmetadata", "durationchange", "timeupdate", "progress", "play", "pause", "volumechange", "ended", "waiting", "playing", "canplay"];
    events.forEach((name) => video.addEventListener(name, () => {
      paint();
      syncPlay();
      syncVolume();
    }));

    // The site fills its quality menu after playback starts.
    const qualityObserver = new MutationObserver(syncQuality);
    qualityObserver.observe(player, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

    // A next-episode button shows up in the last five seconds, like Crunchyroll.
    const nextButton = player.querySelector("[data-ht-next]");
    const nextLabel = player.querySelector("[data-ht-next-label]");
    let nextInfo = null;
    const askAnime = () => {
      if (askedAnime || !Number.isFinite(video.duration) || video.duration < 30) return;
      askedAnime = true;
      window.parent.postMessage({ event: "ht:anime" }, "*");
    };
    const loadSkips = async ({ malId, episode }) => {
      if (!malId || !episode) return;
      const length = Math.round(video.duration || 0);
      if (!length) return;
      // AniSkip matches submissions by episode length; a couple of seconds off can mean no data.
      let data = null;
      for (const size of [length, length - 2, length + 2]) {
        try {
          const res = await fetch(`https://api.aniskip.com/v2/skip-times/${malId}/${episode}?types[]=op&types[]=ed&types[]=recap&types[]=mixed-op&types[]=mixed-ed&episodeLength=${size}`);
          const json = await res.json();
          if (json?.found && json.results?.length) {
            data = json;
            break;
          }
        } catch { /* try the next length */ }
      }
      if (!data) return;
      // An ending can be marked through the next-episode preview, so each one is capped at a song.
      const ending = data.results
        .filter((result) => result.skipType === "ed" || result.skipType === "mixed-ed")
        .map((result) => ({ start: result.interval.startTime, end: Math.min(result.interval.endTime, result.interval.startTime + 90) }))
        .filter((range) => range.end > range.start + 5 && range.start < length);
      if (ending.length) {
        // Two endings disagreeing means one of them swallowed the preview; take the earlier.
        const ends = ending.map((range) => Math.min(length, range.end)).sort((a, b) => a - b);
        const end = ends[Math.floor((ends.length - 1) / 2)];
        // An ending that runs into the file end says nothing about where the preview starts.
        contentEnd = end < length - 3 ? end : 0;
      }
      const merged = [];
      data.results
        .map((result) => ({ start: Math.max(0, result.interval.startTime), end: Math.min(length, result.interval.endTime) }))
        .filter((range) => range.end > range.start)
        .sort((a, b) => a.start - b.start)
        .forEach((range) => {
          const last = merged[merged.length - 1];
          if (last && range.start <= last.end) last.end = Math.max(last.end, range.end);
          else merged.push({ ...range });
        });
      skipRanges.length = 0;
      skipRanges.push(...merged);
      paint();
    };
    window.addEventListener("message", (event) => {
      const data = event.data;
      if (data?.event === "ht:next" && data.href) {
        nextInfo = data;
        nextLabel.textContent = data.number ? `Next ${data.number}` : "Next";
        nextButton.title = data.title ? `Next: ${data.title}` : "Next";
        nextButton.setAttribute("aria-label", nextButton.title);
      } else if (data?.event === "ht:anime") {
        loadSkips(data);
      } else if (data?.event === "ht:key") {
        // Keys pressed while the page (not the iframe) has focus.
        if (data.key === " ") toggle();
        else if (data.key === "ArrowLeft") video.currentTime = Math.max(0, video.currentTime - 5);
        else if (data.key === "ArrowRight") video.currentTime = Math.min(current() || video.currentTime + 5, video.currentTime + 5);
      }
    });
    window.parent.postMessage({ event: "ht:next" }, "*");
    nextButton.addEventListener("click", () => window.parent.postMessage({ event: "ht:goto-next" }, "*"));
    skipButton.addEventListener("click", () => {
      const range = skipRanges.find((item) => video.currentTime >= item.start && video.currentTime < item.end);
      if (!range) return;
      video.currentTime = range.end;
      paint();
    });
    video.addEventListener("loadedmetadata", askAnime, { once: true });
    if (video.readyState >= 1) askAnime();

    // Hover preview: the site ships a VTT of sprite thumbnails next to the poster.
    // video.js paints the poster as a background on .vjs-poster, so the attribute is empty.
    const posterUrl = () => {
      const raw = video.poster || video.getAttribute("poster") || player.querySelector(".vjs-poster")?.style.backgroundImage || "";
      const match = raw.match(/url\(["']?([^"')]+)["']?\)/);
      return (match ? match[1] : raw) || "";
    };
    let cueLoading = false;
    const loadCues = async () => {
      const poster = posterUrl();
      if (cues.length || cueLoading || !poster) return;
      cueLoading = true;
      try {
        const res = await fetch(poster.replace(/\/[^/]+$/, "/thumbnails.vtt"));
        if (!res.ok) return;
        const base = poster.replace(/\/[^/]+$/, "/");
        cues = (await res.text()).split(/\r?\n\r?\n/).map((block) => {
          const [times, ref] = block.trim().split(/\r?\n/);
          const [file, xywh] = (ref || "").split("#xywh=");
          if (!times || !file || !xywh) return null;
          const [start, end] = times.split(" --> ").map((value) => {
            const [h, m, s] = value.split(":");
            return Number(h) * 3600 + Number(m) * 60 + Number(s);
          });
          const [x, y, w, h] = xywh.split(",").map(Number);
          return { start, end, file: base + file, x, y, w, h };
        }).filter(Boolean);
        player.dataset.htCues = String(cues.length);
      } catch { /* no thumbnail sheet */ } finally {
        cueLoading = false;
      }
    };

    const hover = (event) => {
      loadCues();
      const rect = seekWrap.getBoundingClientRect();
      const width = rect.width || 1;
      const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / width));
      const duration = current();
      const time = ratio * duration;
      const cue = cues.find((entry) => time >= entry.start && time < entry.end);
      preview.hidden = !cue;
      if (cue) {
        previewImg.style.width = `${cue.w}px`;
        previewImg.style.height = `${cue.h}px`;
        previewImg.style.backgroundImage = `url("${cue.file}")`;
        previewImg.style.backgroundPosition = `-${cue.x}px -${cue.y}px`;
        previewTime.textContent = formatTime(time);
        preview.style.left = `${Math.min(Math.max(ratio * width, cue.w / 2), width - cue.w / 2)}px`;
      }
      const played = duration ? (video.currentTime / duration) * width : 0;
      nowChip.hidden = false;
      nowChip.textContent = formatTime(video.currentTime);
      nowChip.style.left = `${Math.min(Math.max(played, 20), width - 20)}px`;
    };
    seekWrap.addEventListener("pointermove", hover);
    seekWrap.addEventListener("pointerleave", () => {
      preview.hidden = true;
      nowChip.hidden = true;
    });
    video.addEventListener("loadedmetadata", loadCues);
    loadCues();

    // Hide the buttons while playing; the seek bar and the pills still wake on hover.
    let idle = 0;
    let reveal = 0;
    const pillsShown = () => Boolean(player.querySelector(".ht-next-row .ht-next-btn:not([hidden])"));
    const showBar = () => {
      clearTimeout(reveal);
      reveal = 0;
      player.classList.remove("ht-hide");
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (!video.paused) player.classList.add("ht-hide");
      }, 2500);
    };
    const wake = () => {
      if (player.classList.contains("ht-hide") && pillsShown()) {
        // Leave the idle pill where it is for a moment so a click on it is not lost under
        // the returning bar.
        // shortcut: 1.5s is a guess; it matches the top of the 1-3s the user asked for.
        if (!reveal) reveal = setTimeout(showBar, 1500);
        return;
      }
      showBar();
    };
    ["pointermove", "pointerdown", "focusin"].forEach((name) => player.addEventListener(name, wake));

    // Clicking our buttons or the seek bar leaves focus there, which eats the site's keyboard
    // shortcuts (Space, arrows); hand focus back to the player after the click.
    player.addEventListener("pointerup", () => {
      player.tabIndex = -1;
      player.focus({ preventScroll: true });
    });
    wake();

    paint();
    syncPlay();
    syncVolume();
    syncQuality();
    return true;
  }

  function mount() {
    const player = document.querySelector("div.video-js");
    return player ? addControls(player) : false;
  }

  if (mount()) return;
  const observer = new MutationObserver(() => {
    if (mount()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => {
    if (mount()) observer.disconnect();
  }, { once: true });
  setTimeout(() => observer.disconnect(), 20000);
})();
