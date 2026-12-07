---
---

### Title from package

COMPANTHROFRAC

### Summary from package

Reader companion for anthrofractal.com <!-- TODO: change -->

### Description (16,000)

- [x]

[ANTHROFRACTAL](https://anthrofractal.com/) is an animated webcomic played by the whole world at once. In each panel its player character faces choices of action, and its future is forged by the votes of readers like you.

COMPANTHROFRAC is a browser companion for the intrepid reader of ANTHROFRACTAL. Within its side panel you may read captions of events and transcripts of dialog & choices, which are otherwise not on screen continuously. It keeps a meticulous local record of your progress, and you may also customize your anthrofractal.com layout, navigate between panels with keyboard shortcuts, or fullscreenify the comic for maximum readification. Deeper currents may reveal themselves yet.

**N.B.:** Full panel captions start at 39 onwards, until I write my own to backfill the prior panels.

**FIND A FUTURE.**

### Single purpose description (1,000)

- [x]

COMPANTHROFRAC is a reader companion to ANTHROFRACTAL, an animated webcomic whose future is forged by the vote of its readership. It provides a side panel with transcripts and metadata, plus keyboard navigation, layout controls, fullscreenification, and a surprisingly detailed record of the panels you've visited. Deeper currents may reveal themselves yet.

### Permissions justifications (1,000 each)

- [x] `sidePanel`
  - The `sidePanel` permission is required to host COMPANTHROFRAC's interface natively within the browser. Readers are given a persistent dashboard view allowing them to track reading progression, view special secondary panel data, and warp around the comic at will.
- [x] `storage`
  - The `storage` permission lets COMPANTHROFRAC save the reader's progress and preferences locally, including panels visited, choices revealed, layout settings, and more. The reader's progress is always retrieved seamlessly when they return to the comic or open the extension.
- [x] `host_permissions`
  - The host permission for `https://anthrofractal.com/*` lets COMPANTHROFRAC run its site-specific content. This enables keyboard navigation, reads panel data from the DOM on demand (such as title & alt-text), and applies the user's layout & fullscreen settings. The side panel also tracks whether the active tab is on anthrofractal.com. On other sites, the browser does not expose the tab's URL to the extension, letting us determine whether we are "offsite" without requesting `activeTab` permission or access to history or other sites' content.

### Privacy policy URL (2,048)

- [x]

- https://buffer.fish/companthrofrac/privacy

### Testing instruction (500)

- [ ]
