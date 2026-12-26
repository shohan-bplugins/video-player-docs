// Documentation content for Video Player by bPlugins.
// Sources: the three Google Docs (Getting Started & Common Features, Single Video Player, Multiple / Grid Video Player).
(function () {
const CLIPS = new Set('common-05-open-theme-editor common-06-add-video-embed-section common-07-paste-video-id common-11-popup-try-on-store common-12-video-banner common-15-settings-search common-18-hero-section common-20-custom-liquid common-23-add-page-with-embed common-27-assign-product-video multi-01-create-player multi-02-add-video-item multi-03-save-player multi-07-grid-layouts multi-10-carousel-styles multi-14-stories-view multi-16-watermark multi-19-overlay single-01-create-player single-02-add-video single-04-youtube-tab single-05-add-poster single-06-save-player single-09-controls-by-device single-10-password-protect single-14-popup-lightbox'.split(' '));

// figure: looping clip (from the GIFs) or still
const F = (name, cap) => CLIPS.has(name)
  ? `<figure><video class="m" src="img/${name}.mp4" autoplay muted loop playsinline preload="metadata" aria-label="${cap}"></video><figcaption><span class="clip">Clip</span>${cap}</figcaption></figure>`
  : `<figure><img class="m" src="img/${name}.jpg" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
const OL = (...li) => `<ol>${li.map(x => `<li>${x}</li>`).join('')}</ol>`;
// numbered sub-steps, each followed by its own screenshot(s)
const SL = (...li) => `<ol class="sl">${li.map(([t, ...f]) => `<li><p>${t}</p>${f.join('')}</li>`).join('')}</ol>`;
const UL = (...li) => `<ul>${li.map(x => `<li>${x}</li>`).join('')}</ul>`;
const NOTE = t => `<div class="note"><b>Note:</b> ${t}</div>`;
const TIP = t => `<div class="note tip"><b>Tip:</b> ${t}</div>`;
const T = (head, rows) => `<div class="tw"><table class="stack"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const L = (id, text) => `<a href="#${id}">${text}</a>`;
const X = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text} ↗</a>`;
const APP = 'https://apps.shopify.com/video-player-by-bplugins', YT = 'https://www.youtube.com/watch?v=9tYK6ZgsDVk', ADMIN = 'https://admin.shopify.com';
const Q = (q, a) => `<details><summary>${q}</summary><div>${a}</div></details>`;
const S = (n, t) => `<h3>Step ${n}: ${t}</h3>`;

// the same three blocks on every guide
const BEFORE = (...li) => `<h2>Before you begin</h2>\n<p>Make sure you have:</p>\n${UL(...li)}`;
const NEXT = rows => `<h2>What’s next</h2>\n${T(['I want to…', 'Read this'], rows)}`;
const STUCK = ''; // the Still need help card now sits before What's next
const B_EMBED = `The app installed and the ${L('enable-app-embed', 'app embed turned on')} in your theme. Without it, no video appears on your store.`;
const B_PLAYER = `A player saved in the app. Need one? See ${L('create-single-player', 'Create a single player')} or ${L('create-grid-player', 'Create a grid player')}.`;
const B_THEME = `Permission to edit your theme in the ${X(ADMIN, 'Shopify admin')}.`;

// shared steps used by both player guides
const PICK_VIDEO = SL(
 ['Click the video area. The <b>Select video</b> window opens.', F('single-02-add-video', 'Click the video area to open the Select video window.')],
 [`Pick where your video is: <b>Shopify uploads</b>, <b>YouTube</b>, <b>Vimeo</b>, <b>Google Drive</b> or <b>Dropbox</b>. For a YouTube video, paste its link and click <b>Add YouTube video</b>; share links, youtu.be links, mobile links and Shorts all work, and videos you’ve added before are listed underneath. For your own files, drag them in or click <b>Add videos</b> (MP4, MOV or WebM, up to 1 GB; several at once upload one after another). For Google Drive, click <b>Connect Google Drive</b> once, then <b>Choose from Google Drive</b>. For Dropbox, click <b>Choose from Dropbox</b> and pick one or more videos. ${L('add-videos', 'All the ways to add videos')}.`, F('single-04-youtube-tab', 'Adding a YouTube link in the YouTube tab.')],
 ['Click your video, then click <b>Insert selected</b>.', F('clean-select-video', 'The Select video window: pick a source, select your video, then click Insert selected.')]);
const CONTROLS = n => `${S(n, 'Choose the controls for each device')}
<p>Open <b>Controls by device</b>, pick the <b>Desktop</b>, <b>Tablet</b> or <b>Mobile</b> tab, and turn controls on or off: Play Large, Restart, Rewind, Play, Fast Forward, Progress, Current Time, Duration, Mute, Volume, PIP, AirPlay, Settings, Download and Fullscreen.</p>
${F('single-09-controls-by-device', 'Switching controls on and off for each device.')}`;
const PASSWORD = n => `${S(n, 'Add a password (optional)')}
<p>Viewers must enter the password before the video plays.</p>
${SL(
 ['Open <b>Password Protect</b> and turn on <b>Enable Password Protect</b>.', F('single-10-password-protect', 'Turning on password protection.')],
 ['Enter the <b>Password</b> (4–10 characters, no spaces), a <b>Heading</b> (for example “Enter Password to Watch”), the <b>Password Incorrect message</b> shown after a wrong password, and the <b>Button Text</b>. If your store sells in several languages, pick a language under <b>Text language</b> and type the translation; shoppers see their own language, or the base text if there’s no translation.', F('single-11-password-protect-settings', 'Password Protect settings.')],
 ['To style the button, turn on <b>Customize button style</b>. Choose <b>Filled</b>, <b>Outline</b> or <b>Gradient</b>, the size, corner shape (square, rounded or pill), full width or fit to text, and the colors, including hover colors. Leave it off to use the default button in your brand color.', F('vp-editor-password-button', 'Customize button style, with Text language above the heading.')])}`;
const ADVANCED = n => `${S(n, 'Set the size and spacing')}
<p>Open <b>Advanced</b> to set the player’s layout for each device:</p>
${UL('<b>Padding and Margin</b>: space around the player.', '<b>Round Corner</b>: how rounded the corners are, all together or one by one.', '<b>Dimensions</b>: height and width.', '<b>Video Ratio</b>: the shape of the video, for example 16:9.')}
${F('single-12-advanced-padding-margin-corner', 'Padding, margin and round corner.')}
${F('single-13-advanced-dimensions-ratio', 'Round corner, dimensions and video ratio.')}`;
const PLACE_TABLE = T(['Where you want the video', 'Method'], [
  ['Home page, landing page or any theme section', `${L('app-block-video-id', 'App block')}: Copy ID → Customize → Add section → Apps → Video Embed: Single Video → paste the ID → Save.`],
  ['Inside a theme section, using code', `${L('custom-liquid', 'Custom Liquid')}: Copy Embed Code → Add section → Custom Liquid → paste → Save.`],
  ['A Shopify page', `${L('shopify-page', 'Page content')}: Copy Embed Code → Online Store → Pages → Show HTML (&lt;&gt;) → paste → Save.`],
  ['Product pages', `${L('product-pages', 'Product Video New')} (assign in the app), or the Product Video block with dynamic source.`],
  ['Any website, or a theme without app blocks', `${L('iframe-embed', 'iFrame')}: Videos → Copy code → Copy iFrame code → paste the code anywhere you can add HTML.`],
  ['Full-width hero banner', `${L('hero-section', 'App block')} with <b>Enable as Hero Section</b> turned on.`]]);

window.DOCS = {
updated: '23 Dec 2026',
popular: ['install-app', 'enable-app-embed', 'app-block-video-id', 'iframe-embed', 'product-pages', 'create-single-player', 'add-videos', 'popup-lightbox', 'shoppable-videos', 'analytics', 'troubleshooting', 'faq'],
cats: [
{ id: 'start', title: 'Getting started', blurb: 'Install the app, turn on the app embed and pick a player type.', items: [
{ id: 'introduction', nav: 'Overview', title: 'What is Video Player by bPlugins?',
  lead: 'An easy way to embed and manage video on your Shopify product pages, blogs and custom pages.',
  body: `${TIP(`Prefer video? Watch the ${X(YT, 'Video Player by bPlugins walkthrough on YouTube')}.`)}
<p>Video Player by bPlugins lets you add product demos, customer reviews, tutorials and much more to your store, and give shoppers a richer experience.</p>
<h2>What you can do</h2>
${UL('Add videos to any page, with no coding.', 'Use YouTube, Vimeo, Google Drive, Dropbox or your own MP4 files.', 'Choose the player size, colors and controls.', 'Look good on phones, tablets and computers.', 'Show several videos as a Grid, Carousel, Slider or Stories.', 'Open videos in a popup or lightbox, play a video banner, and let shoppers buy from the video.', 'Protect your videos with an overlay, a watermark or a password.', 'Add a Share button, subtitles in several languages, and player text in your store’s languages.', 'Put a video on any website with an iFrame, not only your Shopify theme.', 'See plays, viewers, add to carts and revenue on the Analytics &amp; Reports page.')}
${F('single-07-current-view-after-save', 'The player editor with live preview.')}
${F('multi-09-featured-layout', 'A Featured grid with a shoppable product card.')}
<h2>Get started in 3 steps</h2>
${S(1, 'Install the app and turn it on')}
<p>Install the app from the ${X(APP, 'Shopify App Store')}, then turn on the app embed in your theme. Full steps: ${L('install-app', 'Install & set up')}.</p>
${F('crop-app-embed-card', 'The App embed card on the Dashboard.')}
${S(2, 'Create a player')}
<p>On the Dashboard, click <b>Create player</b>, add your video and poster, then click <b>Save</b>.</p>
${F('single-01-create-player', 'Create player → Single Video Player → Next.')}
${S(3, 'Show it on your store')}
<p>Copy the player’s Video ID and add it to a page in the theme editor.</p>
${F('common-07-paste-video-id', 'Paste the Video ID in the block settings.')}
<h2>How these docs are organized</h2>
${T(['Section', 'What you’ll find'], [
  [L('install-app', 'Getting started'), 'Install the app, turn on the app embed and choose a player type.'],
  [L('show-videos', 'Show on your store'), 'Every way to place a player on your store: app block, hero, Custom Liquid, pages, product pages, popups, iFrame and headless sites.'],
  [L('create-single-player', 'Video players'), 'Create a single video or a grid of videos, add videos from any source, manage your players and change their settings.'],
  [L('popup-lightbox', 'Features'), 'Popups, video banners, shoppable videos, social sharing, analytics, languages, settings search and subtitles.'],
  [L('faq', 'Help'), 'FAQ, plans and pricing, every theme block and its settings, and troubleshooting.']])}` },

{ id: 'install-app', nav: 'Install & set up', title: 'How to install and set up Video Player by bPlugins',
  lead: 'Everything you need on one page: install the app, turn it on in your theme, create your first player and show it on your store.',
  body: `${TIP(`Prefer video? Watch the ${X(YT, 'Video Player by bPlugins walkthrough on YouTube')}.`)}
<h2>Before you begin</h2>
<p>Make sure you have:</p>
${UL(`A Shopify store and access to the ${X('https://admin.shopify.com', 'Shopify admin')}.`, 'Permission to install apps and edit your theme.', 'Your video file or video link (YouTube, Vimeo, Google Drive, Dropbox or a direct MP4 link).', 'A poster image for the video (optional, but recommended).')}
${T(['Part', 'What you do'], [
  ['<a href="#install-app--part-1-install-the-app">1. Install the app</a>', 'Add the app from the Shopify App Store.'],
  ['<a href="#install-app--part-2-turn-on-the-app-embed">2. Turn on the app embed</a>', 'Switch the app on in your theme. Without this, no video appears.'],
  ['<a href="#install-app--part-3-create-your-first-player">3. Create your first player</a>', 'Add a video and poster, then save.'],
  ['<a href="#install-app--part-4-put-it-on-your-store">4. Put it on your store</a>', 'Copy the Video ID and add the player to a page in the theme editor.'],
  ['<a href="#install-app--part-5-check-it-worked">5. Check it worked</a>', 'Open your store and play the video.']])}

<h2>Part 1: Install the app</h2>
<h3>Step 1: Find the app in the Shopify App Store</h3>
<p>Open the ${X(APP, 'Video Player by bPlugins page in the Shopify App Store')}, or search for “Video Player by bPlugins” in the App Store.</p>
${F('common-00-app-store-listing', 'Video Player by bPlugins in the Shopify App Store.')}
<h3>Step 2: Click Install</h3>
<p>Click <b>Install</b>, choose your store if asked, then approve the permissions.</p>
${F('crop-app-store-install', 'The Install button on the app page.')}
<h3>Step 3: Open the app</h3>
<p>Open the app from <b>Apps</b> in your ${X('https://admin.shopify.com', 'Shopify admin')}. You land on the app <b>Dashboard</b>.</p>
${F('extra-dashboard', 'The app Dashboard: App embed, recent players, plan, the App blocks on your theme card and analytics.')}
<p>The app menu in the Shopify admin has these pages: <b>Videos</b> (your players), <b>Product Video</b>, <b>Analytics &amp; Reports</b>, <b>Documentation</b>, <b>Setup</b> (every way to add a video to your store) and <b>Pricing</b>.</p>

<h2>Part 2: Turn on the app embed</h2>
<p>This is the most important step: videos will not appear on your store until the app is enabled in your theme.</p>
<h3>Step 4: Check the App embed card</h3>
<p>The <b>App embed</b> card on the Dashboard shows whether the app is turned on in your live theme.</p>
${F('crop-app-embed-card', 'The App embed card, with the Manage app embed and Recheck buttons.')}
<h3>Step 5: Turn it on</h3>
<p>If it shows as disabled, click <b>Manage app embed</b>, toggle <b>Video Player by bPlugins</b> on, then click <b>Save</b> in the theme editor.</p>
${F('common-22-app-embed-enabled', 'The Video Player by bPlugins app embed turned on in the theme editor.')}
<h3>Step 6: Recheck the status</h3>
<p>Return to the app and click <b>Recheck</b>. The card shows <b>Enabled</b> when setup is complete.</p>
${F('common-01-step2-app-embed-enabled', 'Current view: the App embed card shows “Enabled”.')}
${NOTE('You only need to do this once per theme. If you change or duplicate your theme, turn the app embed on again.')}

<h2>Part 3: Create your first player</h2>
<h3>Step 7: Create a single video player</h3>
<p>On the Dashboard, click <b>Create player</b> → <b>Single Video Player</b> → <b>Next</b>.</p>
${F('single-01-create-player', 'Create player → Single Video Player → Next.')}
${F('common-02-player-types', 'The two player types in the Create New Player window.')}
${TIP(`Not sure which to pick? See ${L('player-types', 'Choose a player type')}. Want several videos in one player, as a grid, carousel or stories? Choose <b>Multiple / Grid Video Player</b> instead and follow ${L('create-grid-player', 'Create a grid player')}.`)}
<h3>Step 8: Add your video</h3>
${SL(
 ['Click the video area. The <b>Select video</b> window opens.', F('single-02-add-video', 'Click the video area to open the Select video window.')],
 [`Pick where your video is: <b>Shopify uploads</b>, <b>YouTube</b>, <b>Vimeo</b>, <b>Google Drive</b> or <b>Dropbox</b>. For a YouTube video, paste its link and click <b>Add YouTube video</b>. For your own file, drag it in (MP4, MOV or WebM, up to 1 GB). For Google Drive, click <b>Connect Google Drive</b>; for Dropbox, click <b>Choose from Dropbox</b>. ${L('add-videos', 'More about adding videos')}.`, F('single-04-youtube-tab', 'Adding a YouTube link in the YouTube tab.')],
 ['Click your video, then click <b>Insert selected</b>.', F('clean-select-video', 'The Select video window: pick a source, select your video, then click Insert selected.')]
)}
<p>More detail: ${L('create-single-player', 'How to create a single video player')}.</p>
<h3>Step 9: Add a poster image</h3>
<p>Click the poster area and choose an image, or paste an image URL. The poster shows before the video plays.</p>
${F('single-05-add-poster', 'Adding the poster image.')}
<h3>Step 10: Save the player</h3>
<p>Check the live preview, then click <b>Save</b>.</p>
${F('single-06-save-player', 'Click Save to save the player.')}
${F('single-07-current-view-after-save', 'Current view: your first player is saved.')}
${NOTE(`You can change the brand color, controls, password and size any time. See ${L('single-player-settings', 'Player settings')}.`)}

<h2>Part 4: Put it on your store</h2>
<h3>Step 11: Copy the Video ID</h3>
<p>At the top of the player editor, click <b>Copy ID</b>.</p>
${F('common-04-copy-id-and-embed-buttons', 'Copy ID and Copy Embed Code are at the top right of the player editor.')}
<h3>Step 12: Open the theme editor</h3>
<p>Go to <b>Online Store → Themes</b>, click <b>Customize</b> on your live theme, and open the page you want (for example <b>Home page</b>) from the page selector at the top.</p>
${F('common-05-open-theme-editor', 'Online Store → Themes → Customize.')}
<h3>Step 13: Add the Video Embed block</h3>
<p>Click <b>Add section</b> where you want the video → <b>Apps</b> tab → <b>Video Embed: Single Video</b>.</p>
${F('common-06-add-video-embed-section', 'Add section → Apps → Video Embed: Single Video.')}
<h3>Step 14: Paste the Video ID and save</h3>
<p>Click the new block, paste the ID into the <b>Video ID</b> field (the video appears in the preview), drag the block into place, then click <b>Save</b>.</p>
${F('common-07-paste-video-id', 'Paste the Video ID in the block settings.')}
${F('common-08-video-id-saved', 'Current view: the block saved, with your player in the preview.')}
<p>Other ways to place the player: ${L('custom-liquid', 'Custom Liquid')}, a ${L('shopify-page', 'Shopify page')}, ${L('product-pages', 'product pages')}, a ${L('hero-section', 'hero section')} or an ${L('iframe-embed', 'iFrame')} (works on any website). The app’s <b>Setup</b> page shows them all with ready-to-copy code.</p>

<h2>Part 5: Check it worked</h2>
<h3>Step 15: Open your store</h3>
<p>Open the page on your live store (not only the theme editor), play the video, and check the controls, sound and poster, on a phone too.</p>
${F('common-09-storefront-home-player', 'Done: your player on the home page.')}
<p><b>If the video doesn’t show:</b></p>
${UL('Make sure the <b>app embed</b> is turned on and saved in your theme (<a href="#install-app--part-2-turn-on-the-app-embed">Part 2</a>).', 'Check the <b>Video ID</b> is correct and the player still exists in the app.', 'Make sure you clicked <b>Save</b> in both the app and the theme editor.', 'Autoplay not starting? Turn on <b>Muted</b> with <b>Autoplay</b>; browsers block autoplay with sound.', `Still stuck? See ${L('troubleshooting', 'Troubleshooting')} or ${L('faq', 'FAQ')}.`)}
${NOTE('When you change the player in the app later, just click <b>Save</b> there. Your store updates automatically; you don’t need to edit the theme again.')}

<h2>What’s next</h2>
${T(['I want to…', 'Read this'], [
  ['Show videos on product pages', L('product-pages', 'Product pages')],
  ['Use a full-width background video', L('hero-section', 'Hero section')],
  ['Add a video to an About or FAQ page', L('shopify-page', 'Shopify page')],
  ['Open the video in a popup or lightbox', L('popup-lightbox', 'Popup & lightbox')],
  ['Let shoppers buy from the video', L('shoppable-videos', 'Shoppable videos')],
  ['Show several videos as a grid or carousel', L('create-grid-player', 'Grid video player')],
  ['Protect a video with a password', L('single-player-settings', 'Player settings')]])}` },

{ id: 'enable-app-embed', nav: 'Enable the app embed', title: 'How to enable the app embed in your theme',
  lead: 'The most important setup step: videos will not appear on your store until the app is enabled in your theme.',
  body: `${BEFORE(`The app installed. See ${L('install-app', 'Install & set up')}.`, B_THEME)}
<h2>Turn on the app embed</h2>
${S(1, 'Open the app Dashboard')}
<p>Open the app from <b>Apps</b> in your ${X(ADMIN, 'Shopify admin')}.</p>
${F('extra-dashboard', 'The app Dashboard.')}
${S(2, 'Check the App embed card')}
<p>The <b>App embed</b> card on the Dashboard shows whether the app is turned on in your live theme.</p>
${F('crop-app-embed-card', 'The App embed card, with the Manage app embed and Recheck buttons.')}
${S(3, 'Turn it on')}
<p>If it shows as disabled, click <b>Manage app embed</b>, toggle <b>Video Player by bPlugins</b> on, then click <b>Save</b> in the theme editor.</p>
${F('common-22-app-embed-enabled', 'Video Player by bPlugins turned on in App embeds.')}
${S(4, 'Recheck the status')}
<p>Return to the app and click <b>Recheck</b>. The card shows <b>Enabled</b> when setup is complete.</p>
${F('common-01-step2-app-embed-enabled', 'The App embed card on the Dashboard shows “Enabled” when setup is complete.')}
${NOTE('You only need to do this once per theme. If you change or duplicate your theme, turn the app embed on again.')}
${NEXT([
  ['Create my first player', L('create-single-player', 'Create a single player')],
  ['See every way to show a video', L('show-videos', 'Choose a method')],
  ['Fix a video that doesn’t show', L('troubleshooting', 'Troubleshooting')]])}` },

{ id: 'player-types', nav: 'Choose a player type', title: 'Which player type should I choose?',
  lead: 'Every video you add lives in a player. You choose the type when you click Create player.',
  body: `${T(['Player type', 'Use it for', 'Guide'], [
  ['Single Video Player', 'One video with full control over playback, controls, password and size.', L('create-single-player', 'Create a single player')],
  ['Multiple / Grid Video Player', 'Several videos as a grid, carousel, slider or stories, with watermark and overlay.', L('create-grid-player', 'Create a grid player')]])}
<h2>Pick your type</h2>
${S(1, 'Click Create player')}
<p>On the app Dashboard, click <b>Create player</b>.</p>
${F('single-01-create-player', 'Create player on the Dashboard.')}
${S(2, 'Choose the type and click Next')}
<p>In the <b>Create New Player</b> window, choose <b>Single Video Player</b> for one video or <b>Multiple / Grid Video Player</b> for several, then click <b>Next</b>.</p>
${F('common-02-player-types', 'The two player types in the Create New Player window.')}
${NEXT([
  ['Create a player for one video', L('create-single-player', 'Create a single player')],
  ['Create a grid, carousel or stories', L('create-grid-player', 'Create a grid player')]])}` }
]},

{ id: 'show', title: 'Show on your store', blurb: 'Place a saved player on your home page, any section, a page, product pages or as a popup.', items: [
{ id: 'show-videos', nav: 'Choose a method', title: 'Where to show your video: choose a method',
  lead: 'Saving a player in the app does not put it on your store by itself. Pick the method that matches where you want the video.',
  body: `${T(['Where you want the video', 'Use this method'], [
  ['Home page, landing page or any theme section', L('app-block-video-id', 'Method A: App block (Video ID)')],
  ['Full-width banner at the top of a page', L('hero-section', 'Method B: Hero section')],
  ['Inside any theme section, using code', L('custom-liquid', 'Method C: Custom Liquid (embed code)')],
  ['A Shopify page (About, FAQ, etc.)', L('shopify-page', 'Method D: Page content (embed code)')],
  ['Product pages', L('product-pages', 'Method E: Product Video blocks')],
  ['Popup, lightbox or Stories bubbles', L('popup-display-mode', 'Method F: Display mode in the app')],
  ['Any website, or a theme without app blocks (no app embed needed)', L('iframe-embed', 'Method G: iFrame')],
  ['A headless store (Hydrogen, Next.js and others)', L('headless', 'Method H: Headless / custom site')]])}
${TIP('The app’s <b>Setup</b> page lists every method with step-by-step help and code that already has your player’s ID inside. Choose a player at the top, then copy the code.')}
${F('vp-setup-iframe', 'The Setup page: pick a method on the left, choose a video, then copy the code.')}
${BEFORE(B_EMBED, B_PLAYER, B_THEME)}
<h2>How every method works</h2>
${S(1, 'Copy the Video ID or Embed Code')}
<p>Open your player in the app. Both buttons are at the top right: <b>Copy ID</b> for the app block, <b>Copy Embed Code</b> for Custom Liquid and pages.</p>
${F('common-04-copy-id-and-embed-buttons', 'Copy ID and Copy Embed Code are at the top right of the player editor.')}
${S(2, 'Paste it where you want the video')}
<p>Follow the guide for your method from the table above, for example the app block in the theme editor.</p>
${F('common-07-paste-video-id', 'Pasting the Video ID into the app block.')}
${S(3, 'Check it on your store')}
<p>Open the page on your live store, not only the theme editor. Play the video, check the controls, sound and poster, and look at it on a phone too.</p>
${F('common-09-storefront-home-player', 'A player on the live store.')}
${NOTE('When you change the player in the app later, just click <b>Save</b> there. Your store updates automatically; you don’t need to edit the theme again.')}
<h2>If the video doesn’t show</h2>
${UL('Make sure the <b>app embed</b> is turned on and saved in your theme.', 'Check the <b>Video ID</b> is correct and the player still exists in the app.', 'Make sure you clicked <b>Save</b> in both the app and the theme editor.', 'For Product Video New, check a video is assigned to that product.')}
${STUCK}` },

{ id: 'app-block-video-id', nav: 'App block (Video ID)', title: 'How to show a video with the app block (Video ID)',
  lead: 'Best for the home page, landing pages and any template. The player keeps all the settings you saved in the app.',
  body: `${BEFORE(B_EMBED, B_PLAYER, B_THEME)}
<h2>Add the player</h2>
${S(1, 'Copy the Video ID')}
<p>Open your player in the app and click <b>Copy ID</b>.</p>
${F('common-04-copy-id-and-embed-buttons', 'Copy ID is at the top right of the player editor.')}
${S(2, 'Open the theme editor')}
<p>Go to <b>Online Store → Themes</b>, click <b>Customize</b> on your live theme, and open the page you want (for example <b>Home page</b>) from the page selector at the top.</p>
${F('common-05-open-theme-editor', 'Online Store → Themes → Customize.')}
${S(3, 'Add the Video Embed block')}
<p>Click <b>Add section</b> (or <b>Add block</b> inside a section) → <b>Apps</b> tab → <b>Video Embed: Single Video</b>.</p>
${F('common-06-add-video-embed-section', 'Add section → Apps → Video Embed: Single Video.')}
${S(4, 'Paste the Video ID and save')}
<p>Click the new block, paste the ID into the <b>Video ID</b> field (the video appears in the preview), drag the block into place, then click <b>Save</b>.</p>
${F('common-07-paste-video-id', 'Paste the Video ID in the block settings.')}
${F('common-08-video-id-saved', 'Current view: the block saved with the player showing in the preview.')}
${S(5, 'Check it on your store')}
<p>Open your store (or click <b>Preview</b> in the theme editor). The video shows where you placed the block.</p>
${F('common-09-storefront-home-player', 'The player showing on the home page.')}
${NOTE('The block is called “Video Embed: Single Video”, but it shows any player by its Video ID, including Multiple / Grid players.')}
${NEXT([
  ['Turn this block into a full-width background video', L('hero-section', 'Hero section')],
  ['Put the video on product pages', L('product-pages', 'Product pages')],
  ['See every setting of this block', L('app-blocks', 'App blocks')]])}
${STUCK}` },

{ id: 'hero-section', nav: 'Hero section', title: 'How to show a video as a hero section',
  lead: 'Turn the Video Embed block into a full-width background video with a headline and button on top.',
  body: `${BEFORE(B_EMBED, B_PLAYER, B_THEME)}
<h2>Make a hero section</h2>
${S(1, 'Add the Video Embed block')}
<p>Add the <b>Video Embed: Single Video</b> block and paste the Video ID, as in ${L('app-block-video-id', 'Method A')}, Steps 1–4.</p>
${F('common-07-paste-video-id', 'Paste the Video ID in the block settings.')}
${S(2, 'Turn on hero mode')}
<p>In the block settings, turn on <b>Enable as Hero Section</b> and <b>Enable Overlay Content</b>.</p>
${F('common-18-hero-section', 'Turning the block into a hero section.')}
${S(3, 'Add your text and button, then save')}
<p>Enter the <b>Hero Title</b>, <b>Hero Body</b>, <b>Button Text</b> and <b>Button Link</b>. Set the <b>Section Height</b>, <b>Text Alignment</b>, colors and <b>Overlay Opacity</b>, then click <b>Save</b> and check the page on your store.</p>
${F('common-19-hero-section-result', 'Current view: the hero section with title, text and button.')}
${NOTE(`In Hero mode the video is muted, looped and plays automatically, and the player controls are hidden. For a hero banner with shoppable products under the text, use the ${L('video-banner', 'Video banner')} option in the app instead.`)}
${NEXT([
  ['See every hero setting', L('app-blocks', 'App blocks')],
  ['Add shoppable products under the hero text', L('video-banner', 'Video banner')]])}
${STUCK}` },

{ id: 'custom-liquid', nav: 'Custom Liquid', title: 'How to show a video with Custom Liquid (embed code)',
  lead: 'Use this when you want to place the player inside the theme using a Custom Liquid section.',
  body: `${BEFORE(B_EMBED, B_PLAYER, B_THEME)}
<h2>Add the player</h2>
${S(1, 'Copy the embed code')}
<p>Open your player in the app and click <b>Copy Embed Code</b>.</p>
${F('common-04-copy-id-and-embed-buttons', 'Click Copy Embed Code at the top of the player editor.')}
${S(2, 'Add a Custom Liquid section')}
<p>Go to <b>Online Store → Themes → Customize</b>, open the page you want, click <b>Add section</b>, then search for and select <b>Custom Liquid</b>.</p>
${F('common-20-custom-liquid', 'Adding a Custom Liquid section and pasting the embed code.')}
${S(3, 'Paste the code and save')}
<p>Paste the embed code into the <b>Liquid code</b> field, adjust the <b>Color scheme</b> and padding if needed, then click <b>Save</b>.</p>
${F('common-21-custom-liquid-result', 'Current view: the player inside the Custom Liquid section in the theme editor.')}
${S(4, 'Check it on your store')}
<p>Open the page on your live store and play the video.</p>
${F('common-26-storefront-custom-liquid-grid', 'Current view: the player on the store.')}
<h2>Other places for the embed code</h2>
<p>The same embed code works in a <b>Custom HTML</b> or <b>Custom content</b> section, in a product description or blog post (switch the editor to HTML view first), or in your theme’s code. It also works on older (vintage) themes that can’t use app blocks. The app embed must be on.</p>
${F('vp-setup-embed-code', 'Setup → By Embed Code: the code for the player you choose, and where you can paste it.')}
${TIP(`On the <b>Videos</b> page, open <b>Copy code</b> next to a player to copy its embed code without opening it. Need a video on a site that isn’t your theme? Use the ${L('iframe-embed', 'iFrame')} instead.`)}
${NEXT([
  ['Use the app block instead (no code)', L('app-block-video-id', 'App block (Video ID)')],
  ['Add the video to a Shopify page', L('shopify-page', 'Shopify page')]])}
${STUCK}` },

{ id: 'shopify-page', nav: 'Shopify page', title: 'How to show a video on a Shopify page',
  lead: 'Use this for pages created in Online Store → Pages, such as an About, FAQ or Tutorials page.',
  body: `${BEFORE(B_EMBED, B_PLAYER)}
<h2>Add the player to a page</h2>
${S(1, 'Copy the embed code')}
<p>Open your player in the app and click <b>Copy Embed Code</b>.</p>
${F('common-04-copy-id-and-embed-buttons', 'Copy Embed Code is at the top right of the player editor.')}
${S(2, 'Create or open a page')}
<p>Go to <b>Online Store → Pages</b> and click <b>Page</b> (top right) to add one, or open an existing page.</p>
${F('common-23-add-page-with-embed', 'Adding a page, switching to HTML and pasting the embed code.')}
${S(3, 'Paste the embed code and save')}
<p>Enter a title, click <b>Show HTML (&lt;&gt;)</b> in the content editor, paste the code, set <b>Visibility</b> to <b>Visible</b>, then click <b>Save</b>.</p>
${F('common-24-page-saved', 'Current view: the page saved.')}
${S(4, 'View the page on your store')}
<p>Click <b>View</b> to open the page and check the player appears and plays.</p>
${F('common-25-storefront-page-player', 'The player on the store page.')}
${NOTE('To show the page in your store menu, add it in <b>Content → Menus</b>.')}
${NEXT([
  ['Put a video on the home page', L('app-block-video-id', 'App block (Video ID)')],
  ['Put videos on product pages', L('product-pages', 'Product pages')]])}
${STUCK}` },

{ id: 'product-pages', nav: 'Product pages', title: 'How to show videos on product pages',
  lead: 'There are three ways to add videos to product pages. Choose the one that fits your store.',
  body: `${T(['Option', 'Best for'], [
  ['<a href="#product-pages--e1-product-video-new-recommended">E1: Product Video New (recommended)</a>', 'Different videos per product, managed from the app. They show by themselves under Add to cart, with no theme edits.'],
  ['<a href="#product-pages--e2-same-video-on-all-products">E2: Same video on all products</a>', 'One brand or how-to video shown on every product page.'],
  ['<a href="#product-pages--e3-per-product-video-with-dynamic-source">E3: Per-product video with dynamic source</a>', 'Different videos per product, uploaded in each product’s Shopify admin page.']])}
${BEFORE(B_EMBED, 'A video or player in the app (for E1).', B_THEME)}
<h2>E1: Product Video New (recommended)</h2>
${S(1, 'Assign a video to a product')}
<p>In the app, open <b>Product Video</b> and click <b>Assign</b> next to a product. Choose <b>Use existing</b>, tick a player, then click <b>Assign 1 player</b>. You can assign several and reorder them any time.</p>
${F('common-27-assign-product-video', 'Assigning a player to a product on the Product Video page.')}
${F('common-28-product-video-assigned', 'Current view: the player assigned to the product.')}
${S(2, 'Check a product page')}
<p>Open the product on your store. The assigned videos show automatically, just below the <b>Add to cart</b> button. This works on every theme, including older themes without app blocks, as long as the app embed is on. Products with no video show nothing. To change a product’s video later, just change the assignment in the app.</p>
${F('common-29-storefront-product-video', 'Current view: the assigned video on the product page.')}
${S(3, 'Choose exactly where it shows (optional)')}
<p>To put the videos somewhere else on the page, go to <b>Online Store → Themes → Customize</b>, open the <b>Products</b> template, then click <b>Add block</b> → <b>Apps</b> → <b>Product Video New</b> and drag it into place. Once the block is on the page, the videos show there instead of under Add to cart.</p>
${F('common-30-add-app-block-picker', 'Add block → Apps → Product Video New.')}
${S(4, 'Adjust and save')}
<p>Set <b>Max width</b> and <b>Gap between videos</b> if needed, then click <b>Save</b>.</p>
${F('common-32-product-video-block-settings', 'Max width and Gap between videos in the block settings.')}
${TIP(`No app blocks in your theme? Add a <b>Custom Liquid</b> section to the product template and paste the snippet from <b>Setup → On Product Pages</b>. It shows whatever you assigned to each product.`)}
${F('vp-setup-product-pages', 'Setup → On Product Pages: the Liquid snippet for choosing the position yourself.')}
<h2>E2: Same video on all products</h2>
${S(1, 'Add the Product Video block and pick your video')}
<p>In the theme editor, open the <b>Products</b> template, click <b>Add block</b> → <b>Apps</b> → <b>Product Video</b>. Select or upload the video and click <b>Done</b>, upload the poster, adjust the playback options, controls and styles, then click <b>Save</b>.</p>
${F('common-30-add-app-block-picker', 'Add block → Apps lists Product Video (old) alongside Product Video New.')}
${NOTE('This video appears on every product page that uses this template. For a different video per product, use E1 or E3.')}
<h2>E3: Per-product video with dynamic source</h2>
${S(1, 'Add the video to each product')}
<p>In your Shopify admin, open a product. Under <b>Product Video</b>, click <b>Select file</b>, upload or pick the video and click <b>Done</b>. Under <b>Product Video Poster</b>, pick the poster image, then click <b>Save</b>. Repeat for each product.</p>
${S(2, 'Connect the block to the product’s video')}
<p>In the theme editor, open the <b>Products</b> template and click the <b>Product Video</b> block (add it as in E2 if needed). Next to <b>Video</b>, click the <b>dynamic source</b> icon and select <b>Product Video</b>. Do the same for <b>Video Poster</b> with <b>Product Video Poster</b>. Click <b>Save</b>, then open a few products on your store to check each shows its own video.</p>
${NEXT([
  ['See every product block setting', L('app-blocks', 'App blocks')],
  ['Let shoppers buy from the video', L('shoppable-videos', 'Shoppable videos')]])}
${STUCK}` },

{ id: 'popup-display-mode', nav: 'Popup, lightbox or stories', title: 'How to show a video as a popup, lightbox or stories',
  lead: 'These are set inside the player, then shown on your store with any placement method.',
  body: `${BEFORE(B_EMBED, B_PLAYER)}
<h2>Set it up</h2>
${S(1, 'Choose popup, lightbox or stories')}
<p>Open the player in the app. For a popup or lightbox, open <b>Popup &amp; Lightbox</b>, choose <b>Popup / Lightbox</b> and how shoppers open it (${L('popup-lightbox', 'full steps')}). For story bubbles, set <b>View mode</b> to <b>Stories</b> on a Multiple / Grid player (${L('stories-view', 'full steps')}).</p>
${F('single-14-popup-lightbox', 'Choosing Popup / Lightbox in the Popup &amp; Lightbox section.')}
${F('multi-14-stories-view', 'Setting up the Stories view.')}
${S(2, 'Try it and save')}
<p>Switch the preview to <b>On your store</b> to try it on a mock store page, then click <b>Save</b>.</p>
${F('common-11-popup-try-on-store', 'Testing the popup on the mock store page.')}
${S(3, 'Place the player on your store')}
<p>Add it with the ${L('app-block-video-id', 'app block')}, ${L('custom-liquid', 'Custom Liquid')}, a ${L('shopify-page', 'page')} or ${L('product-pages', 'product pages')}.</p>
${F('common-06-add-video-embed-section', 'Add section → Apps → Video Embed: Single Video.')}
${NEXT([
  ['See every popup setting', L('popup-lightbox', 'Popup & lightbox')],
  ['Set up story bubbles', L('stories-view', 'Stories view')]])}
${STUCK}` },

{ id: 'iframe-embed', nav: 'iFrame (any website)', title: 'How to show a video with an iFrame (any website)',
  lead: 'The simplest way to place a player. Paste one line of HTML anywhere: any Shopify theme (new or old), WordPress, a landing page builder, a blog post or a headless store. Nothing to turn on first.',
  body: `${BEFORE(B_PLAYER)}
${NOTE('The iFrame doesn’t need the app embed, a theme block or a script. Captions, watermark, password protection and analytics still work exactly as you set them in the app.')}
<h2>Add the player</h2>
${S(1, 'Copy the iFrame code')}
<p>Open <b>Videos</b> in the app, click <b>Copy code</b> next to your player, then click <b>Copy iFrame code</b>.</p>
${F('vp-videos-copy-code', 'Videos → Copy code: Copy embed code (for your Shopify theme), Copy iFrame code (any website) or Copy player ID.')}
<p>You can also open <b>Setup → By iFrame</b>, choose the video, and click <b>Copy</b>.</p>
${F('vp-setup-iframe', 'Setup → By iFrame: choose a video, then copy the code.')}
${S(2, 'Paste it where the video should appear')}
<p>Paste the code anywhere you can add HTML: a <b>Custom Liquid</b> or <b>Custom HTML</b> section, a page or blog post in HTML view, another website or a page builder. Then save or publish that page.</p>
${S(3, 'Change the shape (optional)')}
${UL('The frame is 16:9. For another shape, change <code>aspect-ratio</code> in the code to <code>4/3</code>, or <code>1/1</code> for a square, or replace it with a fixed height such as <code>height:400px</code>.', 'Add <code>?bg=000000</code> to the address for a background color, or <code>?fit=cover</code> to fill the frame instead of showing black bars.', 'For a grid player, the code uses a fixed height (640px) because a grid’s height depends on how many videos it has. Make it bigger if rows are cut off; the grid also scrolls inside the frame.')}
${S(4, 'Check it')}
<p>Open the page and play the video. When you change the player in the app and click <b>Save</b>, the iFrame updates by itself.</p>
${NEXT([
  ['Keep the video inside the page itself (not in a frame)', L('custom-liquid', 'Embed code')],
  ['Use the video on a Hydrogen or Next.js store', L('headless', 'Headless / custom site')],
  ['Find all my players and their codes', L('manage-players', 'Manage your players')]])}
${STUCK}` },

{ id: 'headless', nav: 'Headless / custom site', title: 'How to show videos on a headless or custom site',
  lead: 'For Hydrogen, Next.js, Remix, Vue or any front end that isn’t a Liquid theme. The quickest route is still the iFrame; use this when you want the videos to be part of the page itself.',
  body: `${BEFORE(B_PLAYER, 'Access to your site’s code, or a developer who has it.')}
<h2>Add the player</h2>
${S(1, 'Open Setup → Headless / Custom Site')}
<p>In the app, open <b>Setup</b>, click <b>Headless / Custom Site</b> and choose your video at the top. The code below updates with that player’s ID.</p>
${F('vp-setup-headless', 'Setup → Headless / Custom Site: the loader script, the embed code and a React example.')}
${S(2, 'Add the loader script once')}
<p>Copy the first snippet and paste it once into your site’s root layout, inside <code>&lt;head&gt;</code>. The script address never changes, so you won’t need to update it after an app update.</p>
${S(3, 'Place the embed code')}
<p>Paste the second snippet wherever a video should appear. Videos added after the page loads (route changes, lazy loading, modals) are picked up automatically. If one doesn’t appear until you refresh, call <code>window.svpRefresh()</code> after the route change, or use the React component shown on the Setup page.</p>
${TIP('For product videos on a headless store, read the <code>bplugins.product_video</code> metafield with the Storefront API and pass the ID into the embed code.')}
${NEXT([
  ['Use a one-line iFrame instead', L('iframe-embed', 'iFrame (any website)')],
  ['Assign videos to products', L('product-pages', 'Product pages')]])}
${STUCK}` }
]},

{ id: 'players', title: 'Video players', blurb: 'Create a single video player or a grid of videos, customize it and show it on your store.', items: [
{ id: 'create-single-player', nav: 'Create a single player', title: 'How to create a single video player',
  lead: 'Create a player for one video, add the video and poster, and save it.',
  body: `${BEFORE(B_EMBED, 'Your video file or link (YouTube, Vimeo, Google Drive, Dropbox or MP4).', 'A poster image (optional, but recommended).')}
<h2>Create the player</h2>
${S(1, 'Click Create player')}
<p>On the Dashboard, click <b>Create player</b>.</p>
${F('single-01-create-player', 'Create player → Single Video Player → Next.')}
${S(2, 'Choose Single Video Player')}
<p>In the <b>Create New Player</b> window, select <b>Single Video Player</b> and click <b>Next</b>.</p>
${F('common-02-player-types', 'The Create New Player window.')}
${S(3, 'Add your video')}
${PICK_VIDEO}
${S(4, 'Add a poster image')}
<p>Click the poster area and choose an image, or paste an image URL. The poster shows before the video plays.</p>
${F('single-05-add-poster', 'Click the poster area to open the image picker.')}
${S(5, 'Save the player')}
<p>Check your settings in the live preview, then click <b>Save</b>.</p>
${F('single-06-save-player', 'Click Save to save the player.')}
${F('single-07-current-view-after-save', 'Current view: the saved single video player.')}
${NEXT([
  ['Put the player on my store', L('single-show-on-store', 'Show a single player')],
  ['Change colors, controls, password or size', L('single-player-settings', 'Single player settings')],
  ['Open it in a popup', L('popup-lightbox', 'Popup & lightbox')]])}` },

{ id: 'add-videos', nav: 'Add videos: uploads & sources', title: 'How to add videos: uploads, YouTube, Vimeo, Google Drive and Dropbox',
  lead: 'Every video you use comes through the Select video window. Its tabs keep your videos sorted by where they come from.',
  body: `${BEFORE(B_PLAYER)}
<h2>Open the Select video window</h2>
${S(1, 'Click the video area')}
<p>In the player editor, click the video area (or the picker icon next to <b>Add Video</b>). On a grid player, do this for each video item.</p>
${F('single-02-add-video', 'Click the video area to open the Select video window.')}
${S(2, 'Pick a tab')}
${T(['Tab', 'What it holds'], [
  ['Shopify uploads', 'Video files stored in your Shopify Files. Upload new ones here.'],
  ['YouTube', 'YouTube links you’ve added. Paste a new link at the top.'],
  ['Vimeo', 'Vimeo links you’ve added. Paste a new link at the top.'],
  ['Google Drive', 'Videos you chose from your connected Google Drive. They stream from your Drive.'],
  ['Dropbox', 'Videos you chose from Dropbox. They stream from your Dropbox.']])}
${F('vp-picker-uploads', 'The Select video window on the Shopify uploads tab.')}
<h2>Upload your own videos</h2>
${S(3, 'Add one or more files')}
<p>On <b>Shopify uploads</b>, drag videos onto the box or click <b>Add videos</b>. MP4, MOV and WebM files up to 1 GB each are accepted. Files that are too big or in another format are marked so you can remove them.</p>
${S(4, 'Upload them')}
<p>Check the list, remove any you don’t want, then click <b>Upload</b>. The videos upload one after another; each shows <b>Uploading…</b>, then <b>Processing…</b>, then <b>Uploaded</b>. If one fails, click <b>Retry</b>.</p>
${F('vp-picker-upload-queue', 'Three videos ready to upload, with Remove all and Upload 3 videos.')}
${NOTE('Large videos can take a few minutes to process on Shopify. You can keep working; they appear in the tab when they’re ready.')}
<h2>Add a YouTube or Vimeo link</h2>
${S(5, 'Paste the link')}
<p>Open the <b>YouTube</b> or <b>Vimeo</b> tab, paste the video’s link and click <b>Add YouTube video</b> or <b>Add Vimeo video</b>. Share links, youtu.be links, mobile links and Shorts all work.</p>
${F('single-04-youtube-tab', 'Adding a YouTube link in the YouTube tab.')}
<h2>Add videos from Google Drive</h2>
${S(6, 'Connect your Google Drive')}
<p>Open the <b>Google Drive</b> tab and click <b>Connect Google Drive</b>. Sign in to Google in the window that opens. You only do this once. The app can only see the videos you choose, never the rest of your Drive.</p>
${S(7, 'Choose your videos')}
<p>Click <b>Choose from Google Drive</b> and pick one or more videos in Google’s window. They appear in the tab, where you can search them. Click <b>Disconnect</b> at any time to remove the connection.</p>
${F('vp-picker-google-drive', 'A connected Google Drive with Choose from Google Drive and the videos you picked.')}
${NOTE('Videos you pick are shared as “Anyone with the link” so shoppers can watch them. If your company’s Google account blocks link sharing, the video can’t be added.')}
<h2>Add videos from Dropbox</h2>
${S(8, 'Choose from Dropbox')}
<p>Open the <b>Dropbox</b> tab, click <b>Choose from Dropbox</b>, sign in to Dropbox in the window that opens and pick one or more videos. A shared link is made for each one, and they’re added to the tab. You don’t connect your Dropbox account to the app.</p>
${F('vp-picker-dropbox', 'The Dropbox tab with Choose from Dropbox.')}
<h2>Use the video</h2>
${S(9, 'Insert it')}
<p>Click a video to select it (the eye icon previews it), then click <b>Insert selected</b>. Use <b>Grid View</b>, <b>List View</b> or the always-on preview, and the date filter, to find videos faster.</p>
${F('clean-select-video', 'Select a video, then click Insert selected.')}
${NEXT([
  ['Create a player', L('create-single-player', 'Create a single player')],
  ['Questions about Dropbox', L('faq', 'FAQ')]])}` },

{ id: 'single-player-settings', nav: 'Single player settings', title: 'Single video player settings',
  lead: 'Open a player and use the sections in the left sidebar. Changes show in the live preview before you save.',
  body: `${BEFORE(B_PLAYER)}
${TIP(`Looking for one setting? Type its name in the ${L('settings-search', 'settings search')} box.`)}
<h2>Change the settings</h2>
${S(1, 'Set the global settings')}
<p>In <b>Global Settings</b>, set the <b>Title</b>, the video and poster, the <b>Brand Color</b>, and playback: <b>Repeat</b>, <b>Autoplay</b>, <b>Muted</b>, <b>Reset On End</b> and <b>Auto Hide Controls</b>. For YouTube and Vimeo videos, turn on <b>Hide YouTube/Vimeo UI</b> to hide their title bar, logo, hover overlays and end-screen suggestions.</p>
${F('vp-editor-global-hide-ui', 'Global Settings, with Hide YouTube/Vimeo UI at the bottom.')}
${NOTE('Most browsers only allow autoplay when the video is muted. Turn on Muted together with Autoplay.')}
${TIP('If the app warns that a video won’t play in some browsers (for example a WebM screen recording on Safari and iPhone), click <b>Convert to MP4</b>. The quality stays the same, and the MP4 is added to your Shopify files. Then click Save.')}
${CONTROLS(2)}
${PASSWORD(3)}
${ADVANCED(4)}
${S(5, 'Add more (optional)')}
${UL(`<b>Captions / Subtitles</b>: add subtitle files in several languages. ${L('subtitle-library', 'Subtitle library')}.`, `<b>Social share</b>: a Share button so shoppers can send the video to friends. ${L('social-share', 'Social share')}.`, `<b>Popup &amp; Lightbox</b>, <b>Banner</b> and <b>Shoppable video</b>: ${L('popup-lightbox', 'Popup')}, ${L('video-banner', 'Video banner')}, ${L('shoppable-videos', 'Shoppable videos')}.`)}
${S(6, 'Save')}
<p>Check the live preview, then click <b>Save</b>. Your store updates automatically.</p>
${F('single-06-save-player', 'Click Save to save the player.')}
${NEXT([
  ['Put the player on my store', L('single-show-on-store', 'Show a single player')],
  ['Open it in a popup or lightbox', L('popup-lightbox', 'Popup & lightbox')],
  ['Let shoppers buy from the video', L('shoppable-videos', 'Shoppable videos')]])}` },

{ id: 'single-show-on-store', nav: 'Show a single player', title: 'How to show a single player on your store',
  lead: 'After you save the player, place it on your store, or open it as a popup, lightbox or banner.',
  body: `${BEFORE(B_EMBED, B_PLAYER, B_THEME)}
<h2>Place it on a page</h2>
${S(1, 'Copy the Video ID or Embed Code')}
<p>Open your player and click <b>Copy ID</b> (for the app block) or <b>Copy Embed Code</b> (for Custom Liquid and pages).</p>
${F('common-04-copy-id-and-embed-buttons', 'Copy ID and Copy Embed Code at the top of the player editor.')}
${S(2, 'Paste it where you want the video')}
${PLACE_TABLE}
${F('common-06-add-video-embed-section', 'Add section → Apps → Video Embed: Single Video.')}
${S(3, 'Check it on your store')}
<p>Open the page on your live store and play the video.</p>
${F('common-09-storefront-home-player', 'A single video player on the home page.')}
<h2>Popup, lightbox and video banner</h2>
<p>A single video can also open in a popup or lightbox, play as a hero video banner, or become shoppable. Set these in the player editor:</p>
${UL(`<b>Popup and lightbox</b>: open <b>Popup &amp; Lightbox</b>, choose <b>Popup / Lightbox</b> and how shoppers open it. ${L('popup-lightbox', 'Full steps')}.`, `<b>Video banner</b>: turn on <b>Show as a video banner</b> for a looping hero with text and a button. ${L('video-banner', 'Full steps')}.`, `<b>Shoppable videos</b>: tag up to 30 products that shoppers can add to cart while watching. ${L('shoppable-videos', 'Full steps')}.`)}
${F('single-14-popup-lightbox', 'Turning on Popup / Lightbox for a single player.')}
${F('single-15-popup-settings', 'Popup settings in the player editor.')}
${STUCK}` },

{ id: 'create-grid-player', nav: 'Create a grid player', title: 'How to create a multiple / grid video player',
  lead: 'Show several videos in one player, each with its own video and poster.',
  body: `${BEFORE(B_EMBED, 'Your videos (files or links) and a poster image for each.')}
<h2>Create the player</h2>
${S(1, 'Click Create player')}
<p>On the Dashboard, click <b>Create player</b>.</p>
${F('multi-01-create-player', 'Create player → Multiple / Grid Video Player → Next.')}
${S(2, 'Choose Multiple / Grid Video Player')}
<p>Select <b>Multiple / Grid Video Player</b> and click <b>Next</b>.</p>
${F('common-02-player-types', 'The Create New Player window.')}
${S(3, 'Add your video items')}
<p>In <b>Video Items</b>, each item has its own video and poster. Click <b>+ Add video item</b> for each extra video.</p>
${F('multi-02-add-video-item', 'Each video item has its own video and poster.')}
${S(4, 'Pick the video for each item')}
${PICK_VIDEO}
${S(5, 'Save the player')}
<p>Check the grid in the live preview, then click <b>Save</b>.</p>
${F('multi-03-save-player', 'Click Save to save the player.')}
${F('multi-04-current-view-after-save', 'Current view: the saved grid player.')}
${NEXT([
  ['Put the player on my store', L('grid-show-on-store', 'Show a grid player')],
  ['Change the layout, watermark or overlay', L('grid-player-settings', 'Grid player settings')],
  ['Make it a carousel', L('carousel-styles', 'Carousel, arrows & dots')],
  ['Show videos as story bubbles', L('stories-view', 'Stories view')]])}` },

{ id: 'grid-player-settings', nav: 'Grid player settings', title: 'Multiple / grid player settings',
  lead: 'Video items, global playback, layout, watermark and overlay for every video in the gallery.',
  body: `${BEFORE(`A grid player saved in the app. See ${L('create-grid-player', 'Create a grid player')}.`)}
${TIP(`Looking for one setting? Type its name in the ${L('settings-search', 'settings search')} box.`)}
<h2>Change the settings</h2>
${S(1, 'Manage your video items')}
<p>In <b>Video Items</b>, add, duplicate, delete and drag videos to reorder them. Each item has its own Video URL and Poster URL. Click <b>+ Add video item</b> to add more.</p>
${F('multi-04-current-view-after-save', 'The Video Items section with several videos.')}
${S(2, 'Set the global settings')}
<p>These apply to every video: the <b>Title</b>, one <b>Brand Color</b> for all play buttons and progress bars, <b>Autoplay</b>, <b>Muted</b>, <b>Repeat</b> and <b>Auto Hide Controls</b>.</p>
${F('multi-05-global-settings', 'Global Settings for multiple videos.')}
${S(3, 'Choose the layout')}
<p>Set the <b>View Mode</b> (Grid, Carousel or Slider), <b>Videos Per Row</b> for desktop, tablet and mobile (for example 3-2-1), and the <b>Gap Between Items</b>. More options: ${L('grid-layouts', 'Grid layouts')}, ${L('carousel-styles', 'Carousel styles')} and ${L('stories-view', 'Stories view')}.</p>
${F('multi-06-grid-layout-settings', 'Grid / Layout Settings.')}
${S(4, 'Add a watermark (optional)')}
${SL(
 ['Open <b>Watermark</b> and turn on <b>Enable Watermark</b>.', F('multi-16-watermark', 'Turning on the watermark.')],
 ['Choose the <b>Watermark Type</b>: <b>Domain</b> shows your store address, <b>Custom Text</b> shows your own words. Then set the <b>Watermark Color</b>.', F('multi-17-watermark-domain', 'Watermark with the Domain type.'), F('multi-18-watermark-custom-text', 'Watermark with Custom Text.')])}
${NOTE('The Active / Inactive badge on the section shows whether the watermark is on.')}
${S(5, 'Add an overlay (optional)')}
${SL(
 ['Open <b>Enable Overlay</b>, turn on <b>Overlay</b> and choose the <b>Position</b>, for example Top Right.', F('multi-19-overlay', 'Turning on the overlay.')],
 ['Choose the <b>Type</b>: <b>Logo</b> (upload an image) or <b>Custom Text</b>. Add an <b>Overlay Link</b> to make it clickable, and adjust <b>Opacity</b>, <b>Font Size</b>, <b>Color</b> and <b>Background Color</b>.', F('multi-20-overlay-custom-text', 'Overlay with Custom Text.'), F('multi-21-overlay-logo-option', 'Overlay with a Logo.')])}
${CONTROLS(6)}
${NOTE('Password protection and captions are only for single players, so they don’t appear in a grid player’s settings. See <a href="#single-player-settings">Single player settings</a>.')}
${ADVANCED(7)}
${S(8, 'Save')}
<p>Check the live preview, then click <b>Save</b>. Your store updates automatically.</p>
${F('multi-03-save-player', 'Click Save to save the player.')}
${NEXT([
  ['Put the player on my store', L('grid-show-on-store', 'Show a grid player')],
  ['Open grid videos in a popup', L('grid-popup-shoppable', 'Grid popup & shoppable')]])}` },

{ id: 'grid-layouts', nav: 'Grid layouts', title: 'Grid layouts: standard, masonry, featured and mosaic',
  lead: 'Players with several videos can use different grid layouts. Choose one in View mode.',
  body: `${T(['Layout', 'How it looks'], [
  ['Standard', 'Even rows where every tile is the same shape.'],
  ['Masonry', 'Columns of tiles in mixed heights, Pinterest style.'],
  ['Featured', 'The first video is twice the size, with the others arranged around it.'],
  ['Mosaic', 'A large tile every six videos, alternating left and right.']])}
${BEFORE(`A grid player saved in the app. See ${L('create-grid-player', 'Create a grid player')}.`)}
<h2>Set up a grid layout</h2>
${S(1, 'Choose Grid and a layout')}
<p>Set <b>View mode</b> to <b>Grid</b>, then choose a <b>Grid layout</b>.</p>
${F('multi-07-grid-layouts', 'Switching between grid layouts.')}
${S(2, 'Set the width, columns and gap')}
<p>Turn on <b>Full width</b> to run the grid edge to edge (optional), set <b>Videos per row</b> for desktop, tablet and mobile, and set the <b>Gap between items</b>.</p>
${F('clean-masonry-layout', 'Masonry layout with Full width, Videos per row and Gap between items.')}
${S(3, 'Save and check')}
<p>Click <b>Save</b> and check the grid on your store.</p>
${F('multi-09-featured-layout', 'Featured layout with a shoppable product card.')}
${NOTE('On phones with a single column, Featured and Mosaic fall back to even rows so nothing gets cramped.')}
${NEXT([
  ['Make it a sliding carousel', L('carousel-styles', 'Carousel, arrows & dots')],
  ['Tag products on each video', L('grid-popup-shoppable', 'Grid popup & shoppable')]])}` },

{ id: 'carousel-styles', nav: 'Carousel, arrows & dots', title: 'Carousel styles, arrows and dots',
  lead: 'Show your videos in a sliding carousel and style its movement and navigation.',
  body: `${BEFORE(`A grid player saved in the app. See ${L('create-grid-player', 'Create a grid player')}.`)}
<h2>Set up a carousel</h2>
${S(1, 'Choose Carousel and a style')}
<p>Set <b>View mode</b> to <b>Carousel</b>, then choose a <b>Carousel style</b>:</p>
${T(['Style', 'How it looks'], [
  ['Standard', 'Whole tiles in a row. The arrows move a page at a time.'],
  ['Peek', 'A sliver of the next video shows at the edge, hinting there’s more to swipe.'],
  ['Center focus', 'The middle video is full size; the ones beside it shrink and fade.'],
  ['Coverflow', 'The middle video faces forward while the side videos turn away in 3D.']])}
${F('multi-10-carousel-styles', 'Switching between carousel styles.')}
${F('multi-11-carousel-center-focus', 'Center focus style.')}
${F('multi-12-carousel-coverflow', 'Coverflow style.')}
${S(2, 'Set the movement and playback')}
${UL('<b>Infinite loop</b> keeps the carousel going in both directions. You need at least two more videos than fit in one row.', '<b>Slide effect:</b> Slide, Fade or Auto scroll. Auto scroll pauses when a shopper hovers, touches or starts watching.', '<b>Speed:</b> slow, normal or fast. <b>Autoplay items</b> moves to the next slide on a timer.')}
${T(['Video playback', 'What happens'], [
  ['Click to play', 'Videos start when the shopper presses play.'],
  ['Active video autoplays', 'The centre video plays muted, and the others pause as the carousel moves.'],
  ['Play on hover', 'A video plays muted while the pointer is over it. On touch screens, shoppers tap to play.'],
  ['All videos play', 'Every video on screen plays muted, and pauses when it scrolls out of view.']])}
${F('extra-carousel-playback', 'Carousel settings: style, Infinite loop, Video playback, Shoppable products, Slide effect and Speed.')}
${NOTE('If your videos have tagged products, choose whether they appear on the playing video only or on every video.')}
${S(3, 'Style the arrows and dots, then save')}
<p>Turn on <b>Show arrows</b> and choose their position, icon, shape, size and colors. Choose a <b>Dot style</b> and where the dots go, then click <b>Save</b>.</p>
${F('multi-13-arrows-and-dots', 'Arrows and dots settings, with the Numbers dot style.')}
${UL('<b>Arrows:</b> on the edges, inside or outside the videos, or below. Icons: chevron, arrow or thin chevron. Backgrounds: circle, rounded square, square or none.', '<b>Dots:</b> classic dots, lines, a number counter (like “2 / 5”) or a progress bar, below or over the videos.')}
${NEXT([
  ['Use a grid instead', L('grid-layouts', 'Grid layouts')],
  ['Put the player on my store', L('grid-show-on-store', 'Show a grid player')]])}` },

{ id: 'stories-view', nav: 'Stories view', title: 'Stories view (circle bubbles)',
  lead: 'Show your videos as a row of round bubbles, like stories on social media.',
  body: `<p>Shoppers tap a bubble to watch full screen, one after another. Bubbles they’ve already watched turn grey.</p>
${BEFORE(`A grid player saved in the app. See ${L('create-grid-player', 'Create a grid player')}.`, 'The <b>Pro plan</b>. On the Free plan, a Stories player saves as Grid.')}
<h2>Set up stories</h2>
${S(1, 'Choose Stories')}
<p>Set <b>View mode</b> to <b>Stories (circle bubbles)</b>.</p>
${F('multi-14-stories-view', 'Setting up the Stories view.')}
${S(2, 'Style the bubbles and save')}
${UL('Set the <b>bubble size</b>, alignment and spacing, and whether extra bubbles swipe sideways or wrap onto more rows.', 'Turn on <b>Play videos inside the bubbles</b> to loop uploaded videos silently in each circle (optional).', 'Choose the <b>swipe direction</b>: left to right (like Instagram Stories) or top to bottom (like Reels and TikTok).', 'Choose whether videos open in a full-screen <b>lightbox</b> or a <b>corner popup</b>.', 'Set the two colors of the ring, and turn on titles under the bubbles (optional).')}
<p>Then click <b>Save</b>.</p>
${F('multi-15-stories-settings', 'Stories view settings.')}
${NEXT([
  ['Put the player on my store', L('grid-show-on-store', 'Show a grid player')],
  ['See other layouts', L('grid-layouts', 'Grid layouts')]])}` },

{ id: 'grid-popup-shoppable', nav: 'Grid popup & shoppable', title: 'Popup and shoppable videos on a grid or carousel',
  lead: 'Open grid videos in a popup viewer, and tag products on each video.',
  body: `${BEFORE(`A grid player saved in the app. See ${L('create-grid-player', 'Create a grid player')}.`)}
<h2>Set it up</h2>
${S(1, 'Turn on the popup')}
<p>Open <b>Popup &amp; Lightbox</b> and choose <b>Popup / Lightbox</b>, or start from a <b>Quick start</b> preset. ${L('popup-lightbox', 'Full steps')}.</p>
${F('crop-popup-mode-presets', 'Display modes and the Quick start presets on a grid player.')}
${S(2, 'Choose a viewer')}
<p>Clicking any video opens it in the popup, and shoppers can swipe through the rest. Choose the <b>Classic viewer</b> (counter, arrows and a thumbnail strip) or the <b>Story viewer</b> (full screen, tap to pause).</p>
${F('extra-popup-open', 'A video opened in the popup over the page.')}
${S(3, 'Tag products on each video')}
<p>Turn on <b>Make this video shoppable</b>, choose a video from the <b>Video</b> list, click <b>Add</b> and choose its products (up to 30 per player). Repeat for each video, then click <b>Save</b>.</p>
${F('multi-09-featured-layout', 'A Featured grid with a shoppable product card.')}
${NOTE('On carousels, choose whether tagged products appear on the playing video only or on every video.')}
${NEXT([
  ['See every popup setting', L('popup-lightbox', 'Popup & lightbox')],
  ['See every shoppable setting', L('shoppable-videos', 'Shoppable videos')]])}` },

{ id: 'grid-show-on-store', nav: 'Show a grid player', title: 'How to show a grid player on your store',
  lead: 'After you save the player, place it on your store with any of the placement methods.',
  body: `${BEFORE(B_EMBED, `A grid player saved in the app. See ${L('create-grid-player', 'Create a grid player')}.`, B_THEME)}
<h2>Place it on a page</h2>
${S(1, 'Copy the Video ID or Embed Code')}
<p>Open your player and click <b>Copy ID</b> (for the app block) or <b>Copy Embed Code</b> (for Custom Liquid and pages).</p>
${F('common-04-copy-id-and-embed-buttons', 'Copy ID and Copy Embed Code at the top of the player editor.')}
${S(2, 'Paste it where you want the videos')}
${PLACE_TABLE.replace(/<tr><td>Full-width hero banner.*?<\/tr>/, '')}
${F('common-06-add-video-embed-section', 'Add section → Apps → Video Embed: Single Video. The same block shows grid players too.')}
${S(3, 'Check it on your store')}
<p>Open the page on your live store and try the videos.</p>
${F('common-26-storefront-custom-liquid-grid', 'A grid player on the store.')}
${NOTE('The block is called “Video Embed: Single Video”, but it shows any player by its Video ID, including Multiple / Grid players.')}
${STUCK}` },

{ id: 'manage-players', nav: 'Manage your players', title: 'How to manage your players (Videos page)',
  lead: 'The Videos page lists every player you’ve made. Find one, copy its code, edit it or delete it.',
  body: `<h2>Find and use a player</h2>
${S(1, 'Open Videos')}
<p>Click <b>Videos</b> in the app menu. Each row shows the player, its type (<b>Single</b> or <b>Grid</b>), where its video comes from, its status and when it was made. Click <b>Create player</b> at the top to add a new one.</p>
${F('vp-videos-list', 'The Videos page.')}
${S(2, 'Search, filter and sort')}
<p>Type in <b>Search players by title</b>, click <b>Add filter</b> to show only one <b>Video source</b>, or use the sort button to order by date created (newest or oldest first) or title (A–Z or Z–A).</p>
${S(3, 'Copy a player’s code')}
<p>Click <b>Copy code</b> on a row and choose what you need:</p>
${T(['Option', 'Use it for'], [
  ['Copy embed code', `Your Shopify theme: ${L('custom-liquid', 'Custom Liquid')}, pages and blog posts. Needs the app embed.`],
  ['Copy iFrame code', `Any website, with no setup. ${L('iframe-embed', 'iFrame guide')}.`],
  ['Copy player ID', `The ${L('app-block-video-id', 'Video Embed app block')}.`]])}
${F('vp-videos-copy-code', 'The Copy code menu.')}
${NOTE('A player marked <b>Needs video</b> has no video or poster yet. Add them and save the player before you copy its code.')}
<h2>Edit or delete</h2>
${S(4, 'Edit a player')}
<p>Click <b>Edit</b> to open the player editor. When you save, every place the player is used updates automatically.</p>
${S(5, 'Delete players')}
<p>Click the bin icon on a row, or tick several rows and delete them together. Deleting can’t be undone: the player stops showing everywhere it was placed, including product pages it was assigned to.</p>
${NEXT([
  ['Create a new player', L('create-single-player', 'Create a single player')],
  ['See how many players my plan includes', L('plans-pricing', 'Plans and pricing')]])}` }
]},

{ id: 'features', title: 'Features', blurb: 'Popups, video banners, shoppable videos, sharing, analytics, languages, settings search and subtitles.', items: [
{ id: 'popup-lightbox', nav: 'Popup & lightbox', title: 'Popup and lightbox',
  lead: 'Open a video in a floating window or full screen, so it doesn’t take up room until a shopper wants to watch.',
  body: `${BEFORE(B_PLAYER)}
<h2>Set up the popup</h2>
${S(1, 'Pick a display mode')}
<p>Open <b>Popup &amp; Lightbox</b> in the player editor and choose how the video appears.</p>
${T(['Mode', 'What shoppers see'], [
  ['Inline', 'The video plays where you placed it. This is the default.'],
  ['Popup / Lightbox', 'The video opens over the page when clicked: in a floating window (centre of the screen or a bottom corner), or full screen over a dark background.']])}
${F('single-14-popup-lightbox', 'Choosing Popup / Lightbox in the Popup &amp; Lightbox section.')}
${NOTE('Single video players show a shorter panel: Inline or Popup / Lightbox, then <b>How shoppers open it</b>, <b>Window</b> and <b>Extras</b>. Grid players get the full panel described below, including quick-start presets.')}
${S(2, 'Start from a preset (optional, grid players)')}
<p>Presets under <b>Quick start</b> set everything up in one click. You can change any setting afterwards.</p>
${T(['Preset', 'What it does'], [
  ['Classic lightbox', 'A thumbnail that opens a large player.'],
  ['Watch button', 'A button that opens the video.'],
  ['Corner popup', 'Opens by itself in the corner after 5 seconds.'],
  ['Shorts & Reels', 'Made for tall 9:16 videos.']])}
${F('crop-popup-mode-presets', 'Display modes and the Quick start presets on a grid player.')}
${S(3, 'Choose how shoppers open it')}
${UL('<b>Thumbnail</b>: your poster image with a play icon. YouTube videos use their own thumbnail if no poster is set. You can change the width, corner radius and play button colors, show the title and make the play button pulse.', '<b>Button</b>: a “Watch video” button, or any text you like. Make it filled, outlined or a plain text link.', '<b>My own element</b>: enter a CSS selector to use something already on your page, like the button in your hero section.', '<b>Any link</b>: the settings give you a link you can paste into a menu item, rich-text block or any theme button. It works with all the options above.')}
${F('crop-popup-open-with', 'How shoppers open it: Thumbnail, Button or My own element.')}
${S(4, 'Open it automatically (optional)')}
<p>A popup can open on its own after a delay, once the shopper scrolls part of the way down, or when they’re about to leave. Choose how often: every page view, once per visit, or once every few days.</p>
${F('extra-popup-presets', 'The full Popup &amp; Lightbox panel with the preview.')}
${NOTE('Videos that open by themselves start muted, because browsers block sound until the shopper clicks. They never open while you’re working in the theme editor.')}
${S(5, 'Fine-tune the window')}
${UL('<b>Size and position:</b> small, medium, large or full width, in the centre or a bottom corner.', '<b>Animation and background:</b> fade, zoom or slide up, with your own background color and opacity.', '<b>Video shape:</b> Automatic, landscape (16:9), portrait (9:16) or square. On Automatic, Shorts, Reels and TikTok videos open in portrait.', '<b>Closing:</b> close when the background is clicked, show a close button, or close when the video ends.', '<b>Button under the video:</b> send viewers to a product, collection or page while they watch.')}
${F('extra-popup-open', 'The popup window open over the page.')}
<p>On a grid player, clicking any video opens it in the popup and shoppers can swipe through the rest. Use the <b>Classic viewer</b> for a counter, arrows and thumbnail strip, or the <b>Story viewer</b> for a full-screen, tap-to-pause experience.</p>
${S(6, 'Try it before you save')}
<p>Switch the preview to <b>On your store</b>, click your video block to open it as a shopper would, test the close button, then click <b>Save</b>.</p>
${F('common-11-popup-try-on-store', 'Testing the popup on the mock store page.')}
${NEXT([
  ['Put the player on my store', L('show-videos', 'Choose a method')],
  ['Let shoppers buy from the popup', L('shoppable-videos', 'Shoppable videos')]])}
${STUCK}` },

{ id: 'video-banner', nav: 'Video banner', title: 'Video banner',
  lead: 'Use a video as the hero banner at the top of a page. It plays silently on a loop behind your heading, with your shoppable products underneath.',
  body: `${BEFORE(B_PLAYER)}
<h2>Set up the banner</h2>
${S(1, 'Turn on the banner')}
<p>In the player editor, turn on <b>Show as a video banner</b>.</p>
${F('common-12-video-banner', 'Turning on the video banner.')}
${S(2, 'Fill in your banner and save')}
${UL('<b>Text:</b> a short label (like “New arrivals”), a heading and some text. Choose the text position (left, centre or right) and its color.', '<b>Button:</b> add one if you want. It appears once it has both text and a link.', `<b>Products:</b> turn on <b>Show shoppable products</b> to place the product cards from ${L('shoppable-videos', 'Shoppable videos')} under your text.`, '<b>Controls:</b> choose which buttons shoppers see (sound, play/pause, fullscreen and progress bar), where they go, and whether they’re light or dark.', '<b>Look:</b> follow the video’s own shape or set a fixed height for desktop and phones. Add rounded corners and a shade behind the text so it’s easy to read.')}
<p>Then click <b>Save</b>.</p>
${F('common-13-video-banner-settings', 'Video banner settings and preview.')}
${NOTE('The banner always starts muted and loops. Fullscreen plays it with sound and normal controls. While the banner is on, it replaces any popup on your store.')}
${NEXT([
  ['Put the banner on my store', L('app-block-video-id', 'App block (Video ID)')],
  ['Tag products for the banner', L('shoppable-videos', 'Shoppable videos')]])}
${STUCK}` },

{ id: 'shoppable-videos', nav: 'Shoppable videos', title: 'Shoppable videos',
  lead: 'Tag the products that appear in your video. Shoppers see them while they watch and can add them to the cart without leaving the video.',
  body: `${BEFORE(B_PLAYER, 'The products you want to tag, published in your store.')}
<h2>Make a video shoppable</h2>
${S(1, 'Tag your products')}
${UL('Turn on <b>Make this video shoppable</b>, click <b>Add</b> and choose products from your store (up to 30 per player).', 'For each product, choose <b>When to show</b>: the whole video, or part of it with a start and end time (for example 1:05). Leave the end empty to show it until the video ends. <b>Use current time</b> fills in wherever the preview is paused.', 'Use <b>Move up</b> and <b>Move down</b> to set the order.')}
${F('common-14-shoppable-product-cards', 'Shoppable video settings with product cards.')}
${NOTE('On grid and carousel players, every video has its own products. Choose the video from the Video list before adding products.')}
${S(2, 'Choose a look')}
${UL('<b>Product card</b>: photo, price and an Add button. Five styles: standard, minimal pill, detailed, dark glass or image tile. Place it in a corner, along the bottom, or below the video.', '<b>Hotspot</b>: a pulsing dot on the product itself. Click or drag on the frame to place the dot.')}
${F('extra-shoppable-cards', 'Product card look.')}
${F('extra-shoppable-hotspot', 'Hotspot look: click or drag on the frame to place the dot.')}
${S(3, 'Decide what happens after “Add”')}
${T(['Option', 'What happens'], [
  ['Keep watching (recommended)', 'The shopper sees a confirmation with links to the cart and checkout, and your theme’s cart count updates.'],
  ['Open the cart drawer', 'Opens your theme’s cart drawer. Works with Dawn and other Shopify themes; on other themes, shoppers keep watching.'],
  ['Go to the cart page', 'Takes the shopper to the cart straight away.'],
  ['Go to checkout', 'Takes the shopper straight to checkout. Best for videos with a single product.']])}
${F('crop-shop-button', 'Shoppers click Add on a product card while the video plays.')}
${S(4, 'Add a Shop button (optional) and save')}
<p>Turn on <b>Show a Shop button</b> to add a bag icon that lists every product in the video, so shoppers can find anything they missed. Then click <b>Save</b>.</p>
${F('extra-shoppable-hotspot', 'The Shop button at the top right lists every product in the video.')}
${NOTE('Prices, options, stock and translations come live from your store, in each shopper’s currency. If a tagged product becomes a draft, is archived, unlisted, sold out or deleted, it’s flagged in your list so you can fix it.')}
${NEXT([
  ['Show products under a hero video', L('video-banner', 'Video banner')],
  ['Tag products on a grid or carousel', L('grid-popup-shoppable', 'Grid popup & shoppable')]])}
${STUCK}` },

{ id: 'settings-search', nav: 'Settings search', title: 'Settings search',
  lead: 'Find any setting by typing its name instead of opening every section.',
  body: `${BEFORE(B_PLAYER)}
<h2>Find a setting</h2>
${S(1, 'Type what you’re looking for')}
<p>Type in the search box at the top of the player settings, for example autoplay, color or lightbox. Sections that don’t match are hidden. Press <span class="kbd">/</span> anywhere in the editor to jump to the box.</p>
${F('common-15-settings-search', 'Searching the player settings.')}
${S(2, 'Open the match')}
<p>Press <span class="kbd">Enter</span> to open the best match. Matching words are highlighted in the section title.</p>
${F('common-16-settings-search-result', 'Matching words are highlighted in the section title.')}
${NOTE('English words work whatever language your admin is in. Searching “lightbox” in a German admin still finds the popup settings.')}
${NEXT([
  ['See every single player setting', L('single-player-settings', 'Single player settings')],
  ['See every grid player setting', L('grid-player-settings', 'Grid player settings')]])}` },

{ id: 'subtitle-library', nav: 'Subtitle library', title: 'Subtitle library',
  lead: 'Every subtitle file you’ve used is kept in one library, so a translation made for one player can go on another in a couple of clicks.',
  body: `${BEFORE(B_PLAYER, 'Subtitle files in <b>.srt</b> or <b>.vtt</b> format, one per language.')}
${NOTE('Captions work on single players that play an uploaded or direct-link video. They aren’t available for grid players or for YouTube and Vimeo videos.')}
<h2>Add subtitles</h2>
${S(1, 'Add files from the library')}
${UL('Open <b>Captions / Subtitles</b>, turn on <b>Enable Captions</b>, then click <b>+ Add language files (.srt or .vtt)</b> to open the library.', 'Upload files with <b>Add files</b>, or drag them in (up to 1 MB each). SRT files are converted for you, and a language in the file name, like <code>subs.es.srt</code>, is detected automatically.', 'Search by name, filter by language, and switch between grid and list. Preview the lines before inserting.', 'Select one or more files and click <b>Insert selected</b>.')}
${F('common-17-subtitle-library', 'The subtitle library.')}
${S(2, 'Choose the default language and save')}
<p>Back in <b>Captions / Subtitles</b>, click a language to make it the default (marked ★). Drag languages to change their order in the player menu, then click <b>Save</b>. Viewers switch language from the player’s settings (gear) menu.</p>
${F('vp-editor-captions', 'The Captions / Subtitles section with Enable Captions on.')}
${NEXT([
  ['See every single player setting', L('single-player-settings', 'Single player settings')],
  ['Translate the player’s own text', L('languages', 'Languages and translations')]])}` },

{ id: 'social-share', nav: 'Social share', title: 'Social share button',
  lead: 'Add a Share button so shoppers can send the video to friends. Friends get a page that plays the video, with a Shop now button back to the store page it was shared from.',
  body: `${BEFORE(B_PLAYER)}
<h2>Add the Share button</h2>
${S(1, 'Turn it on')}
<p>In the player editor, open <b>Social share</b> and turn on <b>Show share button</b>.</p>
${S(2, 'Choose where it goes')}
<p>Under <b>Button position</b>, put it <b>In the control bar</b> or over the video (top right, top left, middle right or middle left). If you’ve turned every control off, it shows over the video.</p>
${S(3, 'Pick the share options')}
<p>Click the options you want to offer: Copy link, Facebook, X, WhatsApp, Pinterest, LinkedIn, Telegram, Email, Reddit, Threads, Bluesky, Tumblr, LINE and Text message. Pick at least one, or the button won’t show.</p>
${F('vp-editor-social-share', 'Social share: Show share button, Button position and Share options.')}
${S(4, 'Track the traffic (optional) and save')}
<p>Turn on <b>Add UTM tags to shared links</b> to see this traffic in Shopify analytics (it adds utm_source, such as facebook, utm_medium=social and utm_campaign=video_share). Then click <b>Save</b>.</p>
${NEXT([
  ['See plays and sales from your videos', L('analytics', 'Analytics & Reports')],
  ['Let shoppers buy from the video', L('shoppable-videos', 'Shoppable videos')]])}` },

{ id: 'analytics', nav: 'Analytics & Reports', title: 'Analytics & Reports',
  lead: 'See how each video performs on your store: plays, viewers, watch time, where viewers are, and the products added to cart from your videos.',
  body: `${NOTE('Analytics need the app embed turned on. Plays are counted with a privacy-friendly visitor ID; no personal data is tracked.')}
<h2>Read the report</h2>
${S(1, 'Open Analytics & Reports')}
<p>Click <b>Analytics &amp; Reports</b> in the app menu, or <b>View full report</b> on the Dashboard.</p>
${S(2, 'Choose what to look at')}
<p>Pick <b>All Video Players</b>, or <b>Product Video</b> for videos assigned to products. Then pick one video (or all videos) and a <b>Date range</b>: Today, Yesterday, Last 7, 30 or 365 days, or your own dates.</p>
${F('vp-analytics-report', 'The report: revenue, plays, viewers and watch time, then browsers, devices and operating systems.')}
${S(3, 'Read the numbers')}
${T(['Number', 'What it means'], [
  ['Total Viewer Revenue', 'The value of products added to cart from your videos.'],
  ['Total plays', 'How many times your videos were played in this period.'],
  ['Unique viewers', 'Different visitors who watched.'],
  ['Avg play time / Total watch time', 'Watch time per play, and in total.'],
  ['Countries reached', 'Countries with at least one play. See them on the map and in Top countries.'],
  ['Add to carts / Product clicks', 'Products added to cart, or opened, from your shoppable videos.']])}
<p>Small arrows show the change from the previous period. Below, you’ll find browsers, devices, operating systems and a map of plays by country.</p>
${S(4, 'See trends and top videos')}
<p>The <b>Plays</b> chart shows plays over time (click <b>Show table</b> for the numbers). <b>Top videos</b> ranks your players by plays, viewers and watch time; click <b>View details</b> to see one video on its own.</p>
${F('vp-analytics-charts', 'The plays chart and Top videos.')}
${T(['Plan', 'What you see'], [
  ['Free', 'Everything for Today. For Yesterday and the Last 7 days: plays, viewers, watch time and top videos. Product Video analytics for Today only.'],
  ['Pro and Pro Plus', 'Every number, for any date range.']])}
${NEXT([
  ['Make videos shoppable so they bring in sales', L('shoppable-videos', 'Shoppable videos')],
  ['Compare plans', L('plans-pricing', 'Plans and pricing')]])}` },

{ id: 'languages', nav: 'Languages & translations', title: 'Languages and translations',
  lead: 'Use the app in your own language, and show the player’s text to shoppers in theirs.',
  body: `<h2>Change the app’s language</h2>
${S(1, 'Pick a language')}
<p>On the Dashboard (top right) or the <b>Setup</b> page, open the <b>Language</b> menu. <b>Automatic (match Shopify admin)</b> follows your Shopify admin language. You can also choose English, Deutsch, Español, Français, Italiano, Português (Brasil), Nederlands, 日本語, 简体中文, 한국어 or العربية.</p>
${F('vp-setup-iframe', 'The Language menu on the Setup page.')}
${TIP(`The ${L('settings-search', 'settings search')} also understands English words in any admin language.`)}
<h2>Translate text shoppers see</h2>
${S(2, 'Choose the text language')}
<p>Settings with text for shoppers, such as the password heading and button, have a <b>Text language</b> menu. Leave it on the base text, which every language sees, or pick a language your store sells in and type the translation.</p>
${F('vp-editor-password-button', 'Text language above the password Heading.')}
${S(3, 'Publish the language')}
<p>Shoppers see the translation for their storefront language, or the base text if there isn’t one. A language marked “not on your storefront yet” needs publishing first, in Shopify <b>Settings → Languages</b>. You can write the translation before you publish it. Click <b>Save</b> when you’re done.</p>
${NOTE(`Subtitles are separate: add a file per language in ${L('subtitle-library', 'Captions / Subtitles')}.`)}` }
]},

{ id: 'ref', title: 'Help', blurb: 'FAQ, troubleshooting, and every theme block and its settings.', items: [
{ id: 'faq', nav: 'FAQ', title: 'Frequently asked questions',
  lead: 'Short answers, with a picture and a link to the full guide for each one. Click a question to open it.',
  body: `${TIP(`Video not showing? Go straight to ${L('troubleshooting', 'Troubleshooting')}: it walks you through the fixes one step at a time.`)}
<h2>Setup</h2>
${Q('Why doesn’t my video show on the store?', `<p>Usually the app embed is off. Turn on <b>Video Player by bPlugins</b> in your theme’s App embeds and click <b>Save</b>. Saving a player in the app doesn’t place it on the store by itself either; add it with one of the ${L('show-videos', 'placement methods')}.</p>${F('common-22-app-embed-enabled', 'The app embed turned on in the theme editor.')}`)}
${Q('Do I have to enable the app embed again after changing my theme?', `<p>Yes. You turn it on once per theme, so a new or duplicated theme needs it turned on again. See ${L('enable-app-embed', 'How to enable the app embed')}.</p>${F('crop-app-embed-card', 'The App embed card on the Dashboard.')}`)}
${Q('Do I need to edit my theme every time I change a video?', `<p>No. Change the player in the app and click <b>Save</b>; your store updates automatically.</p>${F('single-06-save-player', 'Click Save in the app.')}`)}
${Q('Can the “Video Embed: Single Video” block show a grid player?', `<p>Yes. Despite its name, it shows any player by its Video ID, including Multiple / Grid players.</p>${F('common-07-paste-video-id', 'Paste any player’s Video ID into the block.')}`)}
<h2>Videos</h2>
${Q('Which video sources are supported?', `<p>Shopify uploads, YouTube, Vimeo, Google Drive and Dropbox, plus direct MP4 links. See ${L('add-videos', 'How to add videos')}.</p>${F('clean-select-video', 'The Select video window with its source tabs.')}`)}
${Q('How do I add videos from Google Drive?', `<p>In the <b>Select video</b> window, open the <b>Google Drive</b> tab, click <b>Connect Google Drive</b> and sign in. Then click <b>Choose from Google Drive</b> and pick your videos. The app can only see the videos you choose. They’re shared as “Anyone with the link” so shoppers can watch them, and they keep streaming from your Drive.</p>${F('vp-picker-google-drive', 'A connected Google Drive.')}`)}
${Q('Can I put a video on a website that isn’t my Shopify theme?', `<p>Yes. Copy the player’s <b>iFrame code</b> (Videos → Copy code → Copy iFrame code) and paste it on any website, page builder or blog. It needs no app embed or script. See ${L('iframe-embed', 'iFrame')}.</p>${F('vp-videos-copy-code', 'Copy iFrame code on the Videos page.')}`)}
${Q('My theme doesn’t support app blocks. Can I still use the app?', `<p>Yes. The Dashboard tells you when your theme can’t use app blocks. Turn on the app embed, then paste a player’s ${L('custom-liquid', 'embed code')} where the video should appear, or use the ${L('iframe-embed', 'iFrame')}. Product videos still show automatically below Add to cart.</p>`)}
${Q('How do I add videos from Dropbox?', `<p>In the <b>Select video</b> window, open the <b>Dropbox</b> tab and click <b>Choose from Dropbox</b>. Dropbox opens its own window: sign in to Dropbox there and pick one or more videos. They’re added to the Dropbox tab, where you select one and click <b>Insert selected</b>.</p>
<p>You don’t connect your Dropbox account to the app. The app gets only a shared link for each video you pick and can’t see any other file. The video stays in your Dropbox and plays from there.</p>
${UL('To remove a video from the app, remove it in the Dropbox tab. Your file in Dropbox isn’t touched.', 'If you delete the file or its shared link in Dropbox, the video stops playing on your store.')}
${NOTE('Dropbox limits how much traffic shared links can use each day, and free Dropbox accounts get less than paid ones. If a video gets a lot of views, Dropbox may pause its link for a while. For your most-watched videos, upload them to <b>Shopify uploads</b> instead.')}`)}
${Q('What files can I upload, and how big?', `<p>MP4, MOV and WebM files up to 1 GB. You can add several at once; they upload one after another.</p>`)}
${Q('Why doesn’t autoplay start?', `<p>Browsers block autoplay with sound. Turn on <b>Muted</b> together with <b>Autoplay</b>.</p>${F('single-08-global-settings', 'Autoplay and Muted in Global Settings.')}`)}
${Q('Can I show a different video on each product?', `<p>Yes. Assign videos per product on the app’s <b>Product Video</b> page. They show by themselves below Add to cart; add the <b>Product Video New</b> block only if you want them somewhere else. See ${L('product-pages', 'How to show videos on product pages')}.</p>${F('common-27-assign-product-video', 'Assigning a player to a product.')}`)}
${Q('My video plays in the app but not on Safari or iPhone. Why?', `<p>Some files, such as WebM screen recordings or HEVC/H.265 videos, don’t play in every browser. The player editor warns you about these. For a WebM file, click <b>Convert to MP4</b> in the warning, then save. For other formats, convert the file to H.264 MP4, or add it to Shopify as a <b>Video</b> (Shopify converts those) rather than as a file under Content → Files.</p>`)}
<h2>Features and plans</h2>
${Q('How many products can I tag in a shoppable video?', `<p>Up to 30 products per player. On grid and carousel players each video has its own products. See ${L('shoppable-videos', 'Shoppable videos')}.</p>${F('common-14-shoppable-product-cards', 'Shoppable video settings with product cards.')}`)}
${Q('What plans are there?', `<p><b>Free</b> (up to 5 players), <b>Pro</b> (up to 10 players, with a 7-day free trial) and <b>Pro Plus</b> (unlimited players). Pay monthly, or yearly and get 2 months free. See ${L('plans-pricing', 'Plans and pricing')}.</p>${F('vp-pricing', 'The Pricing page.')}`)}
${Q('Why did my Stories player turn into a grid?', `<p>Stories is a paid feature (Pro or Pro Plus). On the Free plan a Stories player saves as Grid. See ${L('stories-view', 'Stories view')}.</p>`)}
${Q('Why isn’t my overlay, watermark or password showing?', `<p>These need the Pro or Pro Plus plan and must be turned on for the video in the app. Password protection is only on single players. See ${L('single-player-settings', 'Single player settings')} or ${L('grid-player-settings', 'Grid player settings')}.</p>${F('multi-17-watermark-domain', 'A domain watermark on a video.')}`)}
${Q('Does the app track my shoppers’ personal data?', `<p>No. Play counts and watch time use a privacy-friendly visitor ID that avoids counting the same viewer twice; it doesn’t track personal data. See ${L('analytics', 'Analytics & Reports')}.</p>`)}
${Q('Where do I get more help?', `<p>Click <b>Help</b> at the top of any app page for the documentation, FAQ, changelog and community, or choose <b>Contact support</b> to send a ticket from inside the app. You can also email the bPlugins support team from <b>Help and Resources</b> on the Dashboard.</p>${F('vp-help-menu', 'The Help menu at the top of every app page.')}${F('vp-contact-support', 'Contact support: fill in the form and click Create ticket. The reply goes to your email.')}`)}
${NEXT([
  ['Set up the app from scratch', L('install-app', 'Install & set up')],
  ['Fix a video that doesn’t show', L('troubleshooting', 'Troubleshooting')],
  ['See every theme block setting', L('app-blocks', 'App blocks')]])}` },

{ id: 'plans-pricing', nav: 'Plans and pricing', title: 'Plans and pricing',
  lead: 'Start free, and upgrade when you need more players or the advanced features. You can change your plan any time.',
  body: `${T(['', 'Free', 'Pro', 'Pro Plus'], [
  ['Price', '$0', '$4.99 / month, with a 7-day free trial', '$9.99 / month'],
  ['Video players', 'Up to 5', 'Up to 10', 'Unlimited'],
  ['YouTube &amp; Vimeo, Shopify-hosted and external URLs', '✓', '✓', '✓'],
  ['Player customization', 'Limited controls, basic customization', 'Advanced', 'Advanced'],
  ['Password, watermark and overlay', '—', '✓', '✓'],
  ['Product videos (metafields)', '—', '✓', '✓'],
  ['Analytics &amp; Reports', 'Limited', 'All analytics', 'All analytics'],
  ['Support', 'Standard', 'Priority', 'Feature requests and dedicated 1-on-1 help']])}
${NOTE('Prices are in US dollars and are billed by Shopify. The Pricing page in the app always shows the current prices.')}
<h2>Change your plan</h2>
${S(1, 'Open Pricing')}
<p>Click <b>Pricing</b> in the app menu, or <b>Manage plan</b> / <b>Upgrade plan</b> on the Dashboard. The top card shows your current plan, price, players used and next billing date.</p>
${F('vp-pricing', 'The Pricing page.')}
${S(2, 'Pick monthly or yearly')}
<p>Switch between <b>Monthly</b> and <b>Yearly</b>. Yearly billing gives you 2 months free.</p>
${S(3, 'Choose a plan and approve it')}
<p>Click <b>Choose Pro</b> (or <b>Start 7-day free trial</b>) or <b>Choose Pro Plus</b>, then approve the charge on Shopify’s page. You come back to the app with the new plan active.</p>
${NOTE('To move back to Free, click <b>Cancel subscription</b> on the Pricing page first. If you have more players than your plan includes, the Dashboard shows “Over your plan limit”; upgrade to keep all of them showing.')}
${NEXT([
  ['See what each plan unlocks in Analytics', L('analytics', 'Analytics & Reports')],
  ['Ask a billing question', L('faq', 'FAQ')]])}` },

{ id: 'app-blocks', nav: 'App blocks', title: 'App blocks reference',
  lead: 'Everything is added and configured from the Shopify theme editor (Online Store → Themes → Customize). No coding required.',
  body: `${T(['Block', 'Type', 'What it’s for'], [
  ['<a href="#app-blocks--step-1">Video Player by bPlugins</a>', 'App embed', 'Required. Loads the player and analytics. Turn on once per theme.'],
  ['<a href="#app-blocks--step-2">Video Embed: Single Video</a>', 'Section block', 'Place one player anywhere by its Video ID. Includes a full-screen Hero Section mode.'],
  ['<a href="#app-blocks--step-3">Product Video New</a>', 'Section block', 'Automatically shows the video assigned to a product in the app.'],
  ['<a href="#app-blocks--step-4">Product Video Old</a>', 'Section block', 'Older player set up entirely in the theme editor.']])}
${BEFORE('The app installed.', B_THEME)}
<h2>Add each block</h2>
${S(1, 'Turn on the app embed (required)')}
<p>In the theme editor, click the <b>App embeds</b> icon, toggle <b>Video Player by bPlugins</b> on, then click <b>Save</b>.</p>
${F('common-22-app-embed-enabled', 'The Video Player by bPlugins app embed turned on.')}
<p>It runs in the background on your whole store. It loads the player, applies your saved settings (controls, brand color, overlay, watermark, password, layouts) and records play counts and watch time for the app’s Analytics page. A privacy-friendly visitor ID avoids counting the same viewer twice; it doesn’t track personal data.</p>
${S(2, 'Add Video Embed: Single Video')}
<p>Click <b>Add section</b> → <b>Apps</b> → <b>Video Embed: Single Video</b>, then paste the player’s <b>Video ID</b>. The video’s look comes from the app, so you change it there, not in the theme.</p>
${F('common-08-video-id-saved', 'The Video Embed block with its Video ID field.')}
${T(['Setting', 'What it does'], [
  ['Video ID', 'The ID of the player to show. Copy it from the app’s player list or edit screen.'],
  ['Enable as Hero Section', 'Turns the block into a full-screen background video.'],
  ['Enable Overlay Content', 'Shows or hides the title, text and button on top of the video.'],
  ['Hero Title / Hero Body', 'The headline and the paragraph below it.'],
  ['Button Text / Button Link', 'The button label (leave blank to hide it) and where it goes.'],
  ['Section Height', 'Height of the hero area (300–1000 px).'],
  ['Text Alignment / Text Color', 'Left, Center or Right, and the color of the title and text.'],
  ['Button Background / Button Text Color', 'Colors of the button.'],
  ['Overlay Opacity', 'Darkens the video behind the text (0 = none, 1 = black).'],
  ['Title / Body Font Size', '16–80 px and 12–40 px.']])}
${NOTE('In Hero mode the video is muted, looped and plays automatically, and the player controls are hidden so it stays in the background.')}
${S(3, 'Add Product Video New')}
<p>Assign videos to a product on the app’s <b>Product Video</b> page. They already show below Add to cart without this block; add it when you want to choose the position. Open the <b>Products</b> template → <b>Add block</b> → <b>Product Video New</b>. If a product has several videos, they’re stacked. If none is assigned, the block shows nothing on the live store.</p>
${F('common-32-product-video-block-settings', 'Product Video New block settings.')}
${T(['Setting', 'What it does'], [
  ['Max width', 'Maximum width of the video area (200–1200 px), centered.'],
  ['Gap between videos', 'Space between videos when a product has more than one (0–80 px).']])}
${S(4, 'Product Video Old (older stores)')}
<p>Open the <b>Products</b> template, click <b>Add block</b>, choose <b>Product Video Old</b>, then upload a video or paste a URL.</p>
${F('common-30-add-app-block-picker', 'Product Video (old) in the Add block → Apps list.')}
${T(['Setting', 'What it does'], [
  ['Video', 'Upload or select a video file from Shopify.'],
  ['Video url', 'A YouTube or Vimeo link used if no file is set.'],
  ['Poster', 'Picture shown before the video plays.'],
  ['Repeat / Auto Play / Muted', 'Loop, start by itself (needs Muted) and start without sound.'],
  ['Reset On End / Auto Hide Controls', 'Go back to the start when finished; hide the control bar while playing.'],
  ['Controls', 'On by default: Play Large, Play, Progress, Current Time, Mute, Volume, Fullscreen. Off by default: Restart, Rewind, Fast Forward, Duration, PIP, AirPlay, Settings, Download.'],
  ['Brand Color', 'Color of the progress bar and buttons. Default #00b3ff.'],
  ['Width / Border Radius', 'Player width (0–100%) and corner rounding (0–100 px).']])}
${TIP('Use <b>Product Video New</b> for new setups. It’s managed from the app’s Product Video page, so you can change a product’s video without touching the theme.')}
<h2>Premium features (set in the app)</h2>
<p>These work through the app embed on <b>Video Embed: Single Video</b> and <b>Product Video New</b>:</p>
${UL('<b>Overlay</b>: a clickable text or logo badge in a corner of the video.', '<b>Watermark</b>: your domain or custom text that moves around the video to discourage screen recording.', '<b>Password protection</b>: viewers enter a password before the video plays.', '<b>Multi-video layouts</b>: grid, carousel or slider with arrows and dots.', '<b>Controls and size per device</b>: different controls and sizes for desktop, tablet and mobile.')}
${F('multi-20-overlay-custom-text', 'A text overlay on a video.')}
${F('multi-17-watermark-domain', 'A domain watermark on a video.')}
${NEXT([
  ['Show a video with the app block', L('app-block-video-id', 'App block (Video ID)')],
  ['Make a hero section', L('hero-section', 'Hero section')],
  ['Put videos on product pages', L('product-pages', 'Product pages')]])}
${STUCK}` },

{ id: 'troubleshooting', nav: 'Troubleshooting', title: 'Troubleshooting',
  lead: 'Video not showing or not playing the way you expect? Work through these checks in order. Most problems are fixed by Step 1.',
  body: `${T(['Problem', 'Go to'], [
  ['Video block shows nothing on the live store', '<a href="#troubleshooting--step-1">Step 1</a>'],
  ['“Video Embed: Single Video” is blank', '<a href="#troubleshooting--step-2">Step 2</a>'],
  ['Changes don’t show on the store', '<a href="#troubleshooting--step-3">Step 3</a>'],
  ['“Product Video New” is empty', '<a href="#troubleshooting--step-4">Step 4</a>'],
  ['Autoplay doesn’t start', '<a href="#troubleshooting--step-5">Step 5</a>'],
  ['Overlay, watermark, password or Stories isn’t working', '<a href="#troubleshooting--step-6">Step 6</a>'],
  ['Video plays in the app but not on Safari, iPhone or Firefox', '<a href="#troubleshooting--step-7">Step 7</a>'],
  ['My theme has no app blocks, or the video still won’t show', '<a href="#troubleshooting--step-8">Step 8</a>']])}
<h2>Check these in order</h2>
${S(1, 'Check the app embed is on')}
<p>Open the app Dashboard. If the <b>App embed</b> card doesn’t say <b>Enabled</b>, click <b>Manage app embed</b>, toggle <b>Video Player by bPlugins</b> on, click <b>Save</b>, then click <b>Recheck</b>. You need to do this again after changing or duplicating your theme. ${L('enable-app-embed', 'Full steps')}.</p>
${F('common-01-step2-app-embed-enabled', 'The App embed card shows “Enabled”.')}
${S(2, 'Check the Video ID')}
<p>Open the player in the app, click <b>Copy ID</b> and paste it into the block again. Make sure the player still exists in the app.</p>
${F('common-04-copy-id-and-embed-buttons', 'Copy ID at the top of the player editor.')}
${S(3, 'Check you saved in both places')}
<p>Click <b>Save</b> in the app and in the theme editor. Then open the page on your live store, not only the theme editor, and refresh it.</p>
${F('common-08-video-id-saved', 'The block saved in the theme editor.')}
${S(4, 'Check the product has a video')}
<p>Open the app’s <b>Product Video</b> page and make sure a video is assigned to that product. A product marked <b>Deleted</b> uses a player that no longer exists: open it to remove the assignment or pick another player. ${L('product-pages', 'Full steps')}.</p>
${F('common-28-product-video-assigned', 'A player assigned to a product.')}
${S(5, 'Fix autoplay')}
<p>Browsers block autoplay with sound. In <b>Global Settings</b>, turn on <b>Muted</b> together with <b>Autoplay</b>, then save.</p>
${F('single-08-global-settings', 'Autoplay and Muted in Global Settings.')}
${S(6, 'Check your plan')}
<p>Overlay, watermark and password need the Pro or Pro Plus plan and must be turned on for the video in the app. Stories is a paid feature too; on the Free plan a Stories player saves as Grid. ${L('plans-pricing', 'Compare plans')}.</p>
${F('multi-16-watermark', 'Turning on the watermark in the app.')}
${S(7, 'Fix a video that won’t play in some browsers')}
<p>If the player editor shows a warning such as “This video won’t play on Safari or iPhone”, the file’s format isn’t supported everywhere. For a WebM file, click <b>Convert to MP4</b> in the warning and save. For HEVC/H.265 files, convert them to H.264 MP4, or add them to Shopify as a <b>Video</b> so Shopify converts them.</p>
${S(8, 'Use the iFrame as a fallback')}
<p>If your theme can’t use app blocks, or a theme or script conflict stops the player, paste the player’s ${L('iframe-embed', 'iFrame code')} instead. It works on any theme with nothing to turn on. Still stuck? Click <b>Help → Contact support</b> in the app.</p>
${F('vp-videos-copy-code', 'Videos → Copy code → Copy iFrame code.')}
${NEXT([
  ['Read short answers to common questions', L('faq', 'FAQ')],
  ['Start again from the beginning', L('install-app', 'Install & set up')]])}` }
]}
]};
})();
// video tutorials on YouTube: video name -> YouTube video id (posters come from YouTube; videos/<name>.jpg is the backup)
window.DOCS.youtube = {
  'install-and-set-up': '3aUYCEpT1xw',
  'create-a-single-player': 'NPT2xI109Eo',
  'uploads-and-folders': 'cdV7DF2KnAY',
  'product-pages': 'xpOkUm3RiTw',
  'popup-and-lightbox': 'B8YcM4WCedU',
  'video-banner': 'XezV6jAdiT4',
  'shoppable-videos': 'mlQaUhzhVpM',
  'grid-player-layouts-stories': 'lo1-CAvnSO4',
  'carousel': 'u-aVQG3gKlM',
  'settings-search': 'uh5PRkRUeiE',
  'shopper-analytics': '_6XkxoRi9lg',
  'page-app-blocks': 'qnwPjWiUD4c',
  'page-custom-liquid': 'qPIA8Ka25XU',
  'page-enable-app-embed': 'Lbxe6taKER0',
  'page-faq': '-oDkG5fgepg',
  'page-grid-player-settings': '7MpM_vHJdWk',
  'page-grid-popup-shoppable': 'RS5EDo6qrFk',
  'page-grid-show-on-store': '8fudrpqX9yA',
  'page-headless': 'O48MWJjFnZc',
  'page-hero-section': 'XTHruDCITZc',
  'page-iframe-embed': 'YwE1SdkEtkA',
  'page-introduction': 'dBzpAwdOSzo',
  'page-languages': '3u_IxcB6-xo',
  'page-manage-players': 'CzUz-_ySt4Y',
  'page-plans-pricing': 'k9qd4S1y-NE',
  'page-player-types': 'vDYfEV9nh0U',
  'page-shopify-page': 'HnNgx_3OfgY',
  'page-show-videos': 'SQbUeDbGG_w',
  'page-single-show-on-store': 'fYzFmulVs_s',
  'page-social-share': 'K9gCS7EZTZY',
  'page-subtitle-library': '9KNeDR-Btcg',
  'page-troubleshooting': 'hNO9kbChqdc'
};
// thumbnail that turns into the YouTube player when clicked (see playYouTube in index.html)
window.DOCS.ytPlayer = (f, title) => `<a class="yt" href="https://www.youtube.com/watch?v=${window.DOCS.youtube[f]}" data-yt="${window.DOCS.youtube[f]}" data-title="${title}" data-file="${f}" target="_blank" rel="noopener" aria-label="Play video: ${title}"><img src="https://i.ytimg.com/vi/${window.DOCS.youtube[f]}/maxresdefault.jpg" onerror="this.onerror=null;this.src='videos/${f}.jpg'" alt="" loading="lazy"></a>`;
// docs page id -> [video name, length]
window.DOCS.videos = {
  'install-app': ['install-and-set-up', '1:42'],
  'app-block-video-id': ['install-and-set-up', '1:42'],
  'create-single-player': ['create-a-single-player', '2:46'],
  'single-player-settings': ['create-a-single-player', '2:46'],
  'product-pages': ['product-pages', '1:13'],
  'popup-lightbox': ['popup-and-lightbox', '2:10'],
  'popup-display-mode': ['popup-and-lightbox', '2:10'],
  'video-banner': ['video-banner', '1:45'],
  'shoppable-videos': ['shoppable-videos', '2:09'],
  'create-grid-player': ['grid-player-layouts-stories', '2:02'],
  'grid-layouts': ['grid-player-layouts-stories', '2:02'],
  'stories-view': ['grid-player-layouts-stories', '2:02'],
  'carousel-styles': ['carousel', '1:59'],
  'settings-search': ['settings-search', '0:51'],
  'add-videos': ['uploads-and-folders', '1:32'],
  'analytics': ['shopper-analytics', '1:27'],
  'app-blocks': ['page-app-blocks', '2:16'],
  'custom-liquid': ['page-custom-liquid', '1:24'],
  'enable-app-embed': ['page-enable-app-embed', '1:08'],
  'faq': ['page-faq', '2:57'],
  'grid-player-settings': ['page-grid-player-settings', '2:26'],
  'grid-popup-shoppable': ['page-grid-popup-shoppable', '1:09'],
  'grid-show-on-store': ['page-grid-show-on-store', '1:14'],
  'headless': ['page-headless', '1:25'],
  'hero-section': ['page-hero-section', '1:38'],
  'iframe-embed': ['page-iframe-embed', '1:42'],
  'introduction': ['page-introduction', '2:21'],
  'languages': ['page-languages', '1:15'],
  'manage-players': ['page-manage-players', '1:36'],
  'plans-pricing': ['page-plans-pricing', '1:32'],
  'player-types': ['page-player-types', '0:48'],
  'shopify-page': ['page-shopify-page', '1:05'],
  'show-videos': ['page-show-videos', '2:41'],
  'single-show-on-store': ['page-single-show-on-store', '1:37'],
  'social-share': ['page-social-share', '1:03'],
  'subtitle-library': ['page-subtitle-library', '1:16'],
  'troubleshooting': ['page-troubleshooting', '1:53']
};
// every video tutorial, shown together on the Video tutorials page
window.DOCS.allVideos = [
  ['install-and-set-up', 'Install & set up', '1:42', 'Install the app, turn on the app embed, create your first player and add it to your theme.', 'install-app'],
  ['create-a-single-player', 'Create a single player', '2:46', 'Find your way around the app, then create, style and save a single video player.', 'create-single-player'],
  ['uploads-and-folders', 'Add videos: uploads, folders & YouTube', '1:32', 'Upload several videos at once, keep them in folders and add YouTube links.', 'add-videos'],
  ['product-pages', 'Videos on product pages', '1:13', 'Assign a player to a product so its video shows on the product page.', 'product-pages'],
  ['popup-and-lightbox', 'Popup & lightbox', '2:10', 'Open your video over the page as a popup or lightbox.', 'popup-lightbox'],
  ['video-banner', 'Video banner', '1:45', 'Turn a video into a looping banner with a heading and a button.', 'video-banner'],
  ['shoppable-videos', 'Shoppable videos', '2:09', 'Add product cards to your video so shoppers can add to cart while watching.', 'shoppable-videos'],
  ['grid-player-layouts-stories', 'Grid player, layouts & Stories', '2:02', 'Create a grid player, pick a layout and turn it into Stories.', 'create-grid-player'],
  ['carousel', 'Carousel styles', '1:59', 'Show your videos in a swipeable carousel and pick a style.', 'carousel-styles'],
  ['settings-search', 'Settings search', '0:51', 'Find any setting in seconds with the search box.', 'settings-search'],
  ['shopper-analytics', 'Shopper analytics', '1:27', 'See plays, add to carts and revenue from your videos.', 'analytics'],
  ['page-app-blocks', 'App blocks reference', '2:16', 'Everything is added and configured from the Shopify theme editor (Online Store → Themes → Customize). No coding required.', 'app-blocks'],
  ['page-custom-liquid', 'How to show a video with Custom Liquid (embed code)', '1:24', 'Use this when you want to place the player inside the theme using a Custom Liquid section.', 'custom-liquid'],
  ['page-enable-app-embed', 'How to enable the app embed in your theme', '1:08', 'The most important setup step: videos will not appear on your store until the app is enabled in your theme.', 'enable-app-embed'],
  ['page-faq', 'Frequently asked questions', '2:57', 'Short answers, with a picture and a link to the full guide for each one. Click a question to open it.', 'faq'],
  ['page-grid-player-settings', 'Multiple / grid player settings', '2:26', 'Video items, global playback, layout, watermark and overlay for every video in the gallery.', 'grid-player-settings'],
  ['page-grid-popup-shoppable', 'Popup and shoppable videos on a grid or carousel', '1:09', 'Open grid videos in a popup viewer, and tag products on each video.', 'grid-popup-shoppable'],
  ['page-grid-show-on-store', 'How to show a grid player on your store', '1:14', 'After you save the player, place it on your store with any of the placement methods.', 'grid-show-on-store'],
  ['page-headless', 'How to show videos on a headless or custom site', '1:25', 'For Hydrogen, Next.js, Remix, Vue or any front end that isn’t a Liquid theme. The quickest route is still the iFrame; use this when you want the videos to be part of the page itself.', 'headless'],
  ['page-hero-section', 'How to show a video as a hero section', '1:38', 'Turn the Video Embed block into a full-width background video with a headline and button on top.', 'hero-section'],
  ['page-iframe-embed', 'How to show a video with an iFrame (any website)', '1:42', 'The simplest way to place a player. Paste one line of HTML anywhere: any Shopify theme (new or old), WordPress, a landing page builder, a blog post or a headless store. Nothing to turn on first.', 'iframe-embed'],
  ['page-introduction', 'What is Video Player by bPlugins?', '2:21', 'An easy way to embed and manage video on your Shopify product pages, blogs and custom pages.', 'introduction'],
  ['page-languages', 'Languages and translations', '1:15', 'Use the app in your own language, and show the player’s text to shoppers in theirs.', 'languages'],
  ['page-manage-players', 'How to manage your players (Videos page)', '1:36', 'The Videos page lists every player you’ve made. Find one, copy its code, edit it or delete it.', 'manage-players'],
  ['page-plans-pricing', 'Plans and pricing', '1:32', 'Start free, and upgrade when you need more players or the advanced features. You can change your plan any time.', 'plans-pricing'],
  ['page-player-types', 'Which player type should I choose?', '0:48', 'Every video you add lives in a player. You choose the type when you click Create player.', 'player-types'],
  ['page-shopify-page', 'How to show a video on a Shopify page', '1:05', 'Use this for pages created in Online Store → Pages, such as an About, FAQ or Tutorials page.', 'shopify-page'],
  ['page-show-videos', 'Where to show your video: choose a method', '2:41', 'Saving a player in the app does not put it on your store by itself. Pick the method that matches where you want the video.', 'show-videos'],
  ['page-single-show-on-store', 'How to show a single player on your store', '1:37', 'After you save the player, place it on your store, or open it as a popup, lightbox or banner.', 'single-show-on-store'],
  ['page-social-share', 'Social share button', '1:03', 'Add a Share button so shoppers can send the video to friends. Friends get a page that plays the video, with a Shop now button back to the store page it was shared from.', 'social-share'],
  ['page-subtitle-library', 'Subtitle library', '1:16', 'Every subtitle file you’ve used is kept in one library, so a translation made for one player can go on another in a couple of clicks.', 'subtitle-library'],
  ['page-troubleshooting', 'Troubleshooting', '1:53', 'Video not showing or not playing the way you expect? Work through these checks in order. Most problems are fixed by Step 1.', 'troubleshooting']
];
window.DOCS.cats.splice(1, 0, { id: 'tutorials', title: 'Video tutorials', blurb: 'Watch every step in short videos with voice.', items: [{
  id: 'video-tutorials', nav: 'All video tutorials', title: 'Video tutorials',
  lead: 'Short videos, recorded in the real app with a voice guide. Watch one, then follow along in your store.',
  body: window.DOCS.allVideos.map(([f, t, len, d, page]) => `<h2>${t}</h2>
<p>${d} <span class="vlen">${len}</span>${page ? ` <a href="#${page}">Read the written guide →</a>` : ''}</p>
${window.DOCS.ytPlayer(f, t)}`).join('\n')
}]});
