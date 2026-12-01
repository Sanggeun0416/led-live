# LED Live

A single page that draws on a 32x20 LED matrix tag over Bluetooth LE (Web Bluetooth).
Open it in Chrome on Android or on a PC, press the connect button and pick the tag.

- **Language:** English by default; Korean and Vietnamese from the list at the top. The choice is kept on the device.
- **Without internet:** `index.html` is one file that fetches nothing. Copy it to the phone and open it in Chrome:
  everything works except the "sound" screen, because a browser gives the microphone only to an https page.
- **Without internet, with sound:** open the hosted page once while online. `sw.js` keeps a copy on the device
  (the line at the bottom of the page says so), and the page opens from that copy afterwards, still as an https page.
  A new version of the page shows from the second time it is opened.
- **Auto:** the first button of the animations plays them one after another (all but the sound screen). The list
  under the animations sets the time on each: one minute unless changed, and the choice is kept on the device.
  Choosing an animation, drawing or the scrolling text ends it.
- **Full screen (a tablet on a stand):** the button with four corners next to the language list hides the browser's
  bars. From the hosted page, Chrome's menu also offers "Install app" / "Add to Home screen": the icon it makes
  opens the page full screen like an app (`manifest.json`), with or without internet.
