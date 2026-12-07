# Hive Axyl JS SDK: Reference UI Kit

> **Official repository** of Com2uS Platform.
> Canonical URL: <https://github.com/com2usplatform/hiveaxyl-sdk-ui-js>

|           |                                                                                                                                                                                                                                                                                                                               |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product   | Hive Axyl                                                                                                                                                                                                                                                                                                                     |
| Domain    | sdk                                                                                                                                                                                                                                                                                                                           |
| Version   | 1.0.0. Changes are in [`CHANGELOG.md`](CHANGELOG.md)                                                                                                                                                                                                                                                                          |
| Lifecycle | Active                                                                                                                                                                                                                                                                                                                        |
| Related   | [hiveaxyl-sdk-js](https://github.com/com2usplatform/hiveaxyl-sdk-js): the SDK. [hiveaxyl-sdk-example-js](https://github.com/com2usplatform/hiveaxyl-sdk-example-js): recipes and usage examples for the SDK. [hiveaxyl-sdk-ui-unity](https://github.com/com2usplatform/hiveaxyl-sdk-ui-unity): the reference UI kit for Unity |

Reference screens for browser games that use the Hive Axyl JS SDK. A game copies the screens it needs into its own project and edits them in place.

The screens are plain HTML, CSS and JavaScript. They need no framework, and there is no separate version per engine or framework. A game that uses a framework adapts the copied files to it.

The kit is not a package. There is nothing to install from npm. Copy the screen folders you need, together with `ui-kit/common/`, into your project.

Verified SDK version: `@com2usplatform/hiveaxyl` 1.0.1.

## Screens

The kit covers the same four screens as the reference UI kit for Unity. Its icons are inline SVG that redraw the icons of that kit, so there are no icon files to copy. [`ui-kit/README.md`](ui-kit/README.md) shows how to open a screen, the events each screen reports and the methods on the returned handle.

| Screen          | Folder                                               | What it does                                                           |
| --------------- | ---------------------------------------------------- | ---------------------------------------------------------------------- |
| Login           | [`ui-kit/login/`](ui-kit/login/)                     | Shows the sign-in providers the game passes in                         |
| Username login  | [`ui-kit/username-login/`](ui-kit/username-login/)   | Takes a username and a password                                        |
| Password change | [`ui-kit/password-change/`](ui-kit/password-change/) | Takes the current password and a new one                               |
| Account         | [`ui-kit/account/`](ui-kit/account/)                 | Shows the account, its linked providers, sign-out and account deletion |

## Trying the screens without a game

[`sandbox/index.html`](sandbox/index.html) opens each screen with sample data. It calls no SDK and no server.

Serve the repository root over HTTP and open `/sandbox/`, for example with `npx http-server` or `python -m http.server` in the repository root. Opened as a `file://` page, the browser blocks the modules and the buttons do nothing.

## Reference rules

The kit is pure UI. A screen renders what your game passes in and reports what the player does as events. The screens never call the SDK. Your game makes the SDK calls.

The recipes in [hiveaxyl-sdk-example-js](https://github.com/com2usplatform/hiveaxyl-sdk-example-js) show the SDK calls behind sign-in, provider linking and sign-out.

## Browser support

The kit needs one of these browsers or a later version:

| Browser            | Oldest version |
| ------------------ | -------------- |
| Chrome and Edge    | 93             |
| Firefox            | 92             |
| Safari, iOS Safari | 15.4           |

- Firefox 92 to 97 has no modal `<dialog>` element. There the kit opens a screen as its own modal: it draws the dim, keeps focus inside the screen and hides the rest of the page from assistive technology with `aria-hidden`.
- In Firefox 92 to 97, the screen sits at the top `z-index`, not in the top layer. It does not show over an element in fullscreen. Put the whole document in fullscreen instead.
- Firefox before 96 does not support `color-scheme`. In the dark theme, built-in parts such as scrollbars stay light.
- Safari and iOS Safari before 16 do not support `overscroll-behavior`. There, scrolling past the end of a screen can scroll the page behind it.
- Of the oldest versions in the table, only Chrome 93 is tested.
- Safari on macOS is not tested yet.
- The kit asks for Noto Sans, and falls back to the system UI font. It ships no font files.
- The dark theme uses provisional colors.

## Support

GitHub Issues are not used as a support channel for this repository. Please use the channels below for questions, bug reports, feature requests and customer inquiries.

| Purpose                                  | Channel                                               |
| ---------------------------------------- | ----------------------------------------------------- |
| Questions, bug reports, feature requests | <cs-platform@com2us.com>                              |
| Security vulnerabilities                 | Private report only, see [`SECURITY.md`](SECURITY.md) |

GitHub is not an official customer support channel, and we do not commit to response or resolution timelines here. External pull requests are not accepted.

## License

Licensed under the Apache License, Version 2.0. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).
