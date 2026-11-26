# HackerTube controls for Anime3rb

A Chrome extension that hides the Anime3rb player's own bar and draws HackerTube's custom player
controls in its place — the bar the app shows when "Custom player controls" is on. Personal-use
project, not affiliated with Anime3rb or HackerTube.

## Install in Chrome / Edge

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. **Load unpacked** → pick this folder (wherever you cloned it).
4. Open any episode on https://anime3rb.com/ (the player runs in the `video.vid3rb.com` iframe, so
   both domains are granted in the manifest).
5. After changing any file here, press **Reload** on the extension card, then refresh the episode.

## What it does

- Hides the site's video.js control bar, big play button and loading spinner.
- Adds the app's bar over the bottom of the video: centered play button, gradient backdrop, 36px
  circular buttons (play/pause, -10s, +10s, mute, settings, fullscreen), chapter/buffer line, time
  label, hover volume slider.
- Settings panel: the site's own quality levels (1080p Premium, 1080p, 720p, 480p…). Picking one
  clicks the hidden original menu, so the stream switches exactly like before.
- A "Next 1072"-style pill appears above the progress line on the right when the episode really ends
  (AniSkip's ending time, or the end of the file when it has no ending data) and opens that episode;
  the center button becomes replay. Hovering it shows a frame from the video itself as its background.
- A "Skip" pill appears above the progress line on the left while the intro or ending plays. Times
  come from AniSkip (https://aniskip.com), mapped through AniList, so they cover most anime (including
  One Piece) but only episodes users have submitted; the bar stays visible while a pill is on screen.
- Hovering the progress line shows a thumbnail of that moment with its time above the image, plus a
  text-only chip with the current time; the seek handle itself is invisible.
- Bar fades out while playing and comes back on mouse move, the same as the app; when a pill is on
  screen it returns after ~1.5s so the click lands.
- Cinema and picture-in-picture buttons (left of settings) use the site's own behaviour and the
  browser PiP API.
- Space and the arrow keys keep controlling the video even when focus sits outside the player frame.
- Nothing else is restyled: episode page, cards and streams are untouched.

## Files

- `manifest.json` — MV3, content script in all frames of anime3rb.com and vid3rb.com.
- `skin.css` — hides the original chrome, styles the HackerTube bar.
- `content.js` — builds and wires the bar (icons included, matching the app's sprite).
