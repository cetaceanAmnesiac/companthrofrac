---
---

#### Store page summary

**FIND A FUTURE.**

#### Single-purpose description

COMPANTHROFRAC presents panel transcripts, captions, and supplemental panel metadata for the animated webcomic ANTHROFRACTAL, and provides keyboard shortcuts for features like panel navigation, layout customization, & fullscreen mode.

#### Permission justifications

- `activeTab` <!-- TODO: actually unneeded?? -->
    - The `activeTab` permission is required to securely capture the user's active tab context when they click the toolbar icon to open the sidepanel interface. This allows COMPANTHROFRAC to determine if the reader is on the webcomic domain or starting from an offsite location, without need for broader history access (like what that offsite location might be).
- `sidePanel`
    - The `sidePanel` permission is required to host COMPANTHROFRAC's interface natively within the browser. Readers are given a persistent dashboard view allowing them to track reading progression, view special secondary panel data, and warp around the comic at will.
- `storage`
    - The `storage` permission is necessary to locally persist user reading state, including interactive progression details like which panels have been seen & which have had their choices revealed. The reader's progress is always retrieved seamlessly when they return to the comic or open the extension.
- `host_permissions`
    - Host permissions for `https://anthrofractal.com/*` are required to automatically execute the site-specific content script which 1) enables keyboard navigation, 2) reads some panel data from the DOM (such as title and alt-text), and 3) alters the DOM according to the user's chosen layout & fullscreen settings in service of a more focused reading experience.
