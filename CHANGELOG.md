# Changelog

Changes to the reference UI kit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

An entry earns its place here by its effect on games that copied a screen. A change with no effect on the screens or on the behavior they ship does not belong here.

## [1.0.0] - 2026-12-07

First release. There is no earlier version to compare against, so this entry says what the release contains. [`ui-kit/README.md`](ui-kit/README.md) documents how to use the screens.

Verified against `@com2usplatform/hiveaxyl` 1.0.1.

### Added

- Four screens in plain HTML, CSS and JavaScript: login (`ui-kit/login/`), username login (`ui-kit/username-login/`), password change (`ui-kit/password-change/`) and account (`ui-kit/account/`), with the shared parts in `ui-kit/common/`.
- Each screen renders what the game passes in and reports player actions as events. The screens never call the SDK.
- Colors and sizes are tokens at the top of `ui-kit/common/common.css`. Text and field boundaries meet the WCAG 2.2 AA contrast minimums.
- Short fades for the popup and the toast, a cross-fade and resize when one screen replaces another (in browsers with popovers; others fade the new screen in), a fade-out on close, and a spinner on the submit button while the game handles a request. A pending state shows for at least 400ms and can end with a check. Motion times are CSS custom properties, `motion: false` turns every motion off, and reduced-motion settings turn the fades off.
- `pendingLeft()` and `showDone()` on the screens that wait for a request, so a game can finish a quick request without a flash. Sign-out and a notice with `waitOnPrimary` wait for the game, and `setIdle()` releases them after a failure.
- Provider placeholders: a provider without an `icon` shows a chip with the first letter of its ID, or the optional `chipText`. Guest shows the kit's own guest mark.
- The login screen is a card on the same dim as every popup. `card: false` drops the card for a game that fills the window: the dim is darker, and a click anywhere outside the buttons and the title closes the screen, the empty space around the buttons included.
- On a pending sign-in, Cancel ignores presses for 0.4 seconds and the second click of a double click, so the press that started the sign-in does not cancel it.
- A toast stays for 4 seconds, or 5 seconds when it wraps to two lines.
- The account popup is up to 960px wide, and its confirmation card is 360px wide.
- String keys that match the reference UI kit for Unity, with placeholder keys for every text field. A missing string shows its key, and the console warns once for each missing key.
- In username login and password change, pressing Enter while a value is invalid shows the field errors and moves focus to the first field with one.
- The account delete confirmation names its action on the confirm button.
- While a modal screen is open, pointer, mouse, touch, keyboard and wheel events stop at the screen. The release of a press or key that began before the screen opened still reaches the game. When the screen closes while keys pressed in it are still held, their repeats and releases are held back for up to a second. After a submit, by Enter or a click, focus is on the submit button, which keeps it while the request is pending, and the fields lock.
- Password fields turn off spell checking, automatic capitals and autocorrection, also while the password shows.
- Browsers without a modal `<dialog>` element, such as Firefox 92 to 97, get the same screens: the kit draws the dim, keeps focus inside the screen, even after a click on its text or the dim, closes it on Esc and hides the page from assistive technology.
- Light and dark themes, with provisional dark colors, right-to-left layout, and layouts for phone portrait, phone landscape and desktop.
- Optional browser states in `ui-kit/common/notice.html` and `notice.js` and on the login and account screens: a notice or two-choice confirmation, a prompt to open the game in a browser with a copyable address, a guest account warning, the reason the player was signed out, and a pending sign-in with a cancel button. The sign-out reason, the guest warning and the pending sign-in sit on opaque cards, and a pending sign-in marks the chosen provider with a spinner. Their text is provisional and the game can replace it with `strings`.
- [`sandbox/`](sandbox/index.html): a page that opens each screen with sample data in English, Korean or Arabic, with or without the login card and motion. The Korean and Arabic samples are provisional.

The screens are reference code to copy and adapt, not a library to depend on. There is no API compatibility promise: a screen may change with the next release.
