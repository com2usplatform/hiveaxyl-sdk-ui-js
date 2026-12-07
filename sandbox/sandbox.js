import { openLogin } from '../ui-kit/login/login.js'
import { openUsernameLogin } from '../ui-kit/username-login/username-login.js'
import { openPasswordChange } from '../ui-kit/password-change/password-change.js'
import { openAccount } from '../ui-kit/account/account.js'
import { openNotice, openExternalBrowserNotice } from '../ui-kit/common/notice.js'
import { providers, strings } from './strings.js'

const screens = new Map([
  ['login', openLogin],
  ['username-login', openUsernameLogin],
  ['password-change', openPasswordChange],
  ['account', openAccount],
  ['notice', openNotice],
])
const variants = {
  external: 'notice',
  'guest-login': 'login',
  'guest-account': 'account',
  'signed-out': 'login',
  pending: 'login',
}
const read = (id) => document.getElementById(id).value
const log = document.getElementById('events')
function record(name, detail = {}) {
  const redacted = { ...detail }
  for (const key of ['password', 'currentPassword', 'newPassword']) {
    if (key in redacted) redacted[key] = '[redacted]'
  }
  log.textContent = (name + ' ' + JSON.stringify(redacted) + '\n' + log.textContent).slice(0, 4000)
}
const parser = new DOMParser()
const templates = new Map()
await Promise.all(
  [...screens.keys()].map(async (screen) => {
    try {
      const folder = screen === 'notice' ? 'common' : screen
      const response = await fetch('../ui-kit/' + folder + '/' + screen + '.html')
      if (!response.ok) throw new Error('HTTP ' + response.status)
      templates.set(
        screen,
        parser.parseFromString(await response.text(), 'text/html').querySelector('template'),
      )
    } catch (error) {
      record('Could not load ' + screen, { message: error.message })
    }
  }),
)
const query = new URLSearchParams(location.search)
// After a request that succeeded: keep the spinner for its least time, show the done check, then
// run `next`, as a game does before it closes the screen.
function afterDone(handle, next) {
  const check = () => {
    const done = handle.showDone?.() ?? 0
    if (done > 0) setTimeout(next, done)
    else next()
  }
  const wait = handle.pendingLeft?.() ?? 0
  if (wait > 0) setTimeout(check, wait)
  else check()
}
const accountProviders = providers.slice(0, 7).map((provider, index) => ({
  ...provider,
  connected: index === 0,
  disabled: index === 2,
}))
// The screen the sandbox opened last.
let opened
for (const button of document.querySelectorAll('[data-screen]')) {
  const name = button.dataset.screen
  const screen = variants[name] ?? name
  const template = templates.get(screen)
  button.disabled = !template
  button.addEventListener('click', () => {
    const lang = read('language')
    const copy = strings(lang)
    let linked =
      name === 'guest-account'
        ? accountProviders.map((provider) => ({ ...provider, connected: false }))
        : accountProviders
    const show = name === 'external' ? openExternalBrowserNotice : screens.get(screen)
    const handle = show(template, {
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      lang,
      theme: read('theme'),
      motion: read('motion') !== 'off',
      card: read('card') !== 'off',
      strings: copy,
      providers: screen === 'account' ? linked : providers,
      account: { nickname: 'Sample Player', server: 'Sandbox', csCode: 'SAMPLE-2048' },
      guestWarning: name === 'guest-login' || name === 'guest-account',
      signedOutReason: name === 'signed-out' ? (query.get('reason') ?? 'otherTab') : undefined,
      ...(name === 'notice' && {
        title: copy['demo.notice.title'],
        message: copy['demo.notice.message'],
        primaryLabel: copy['demo.notice.switch'],
        secondaryLabel: copy['demo.notice.stay'],
      }),
      ...(name === 'external' && {
        reason: query.get('reason') ?? 'iframe',
        gameUrl: query.has('no-address') ? undefined : 'https://game.example.com/play',
      }),
      onClose: () => record('close'),
    })
    opened = handle
    const listen = (event, respond) =>
      handle.element.addEventListener('axyl:' + event, ({ detail }) => {
        record(event, detail)
        respond?.(detail)
      })
    listen('notice-choice')
    listen('login-provider', () => {
      if (name === 'pending') handle.setPending(true)
      else handle.showFailure()
    })
    listen('login-cancel', () => handle.setPending(false))
    listen('create-account')
    listen('username-login', () => {
      const result = read('response')
      setTimeout(() => {
        // Username login reports every request failure as a temporary error.
        const failure = result === 'network-error' ? 'temporary-error' : result
        // On success the game signs the player in and closes the screen.
        if (result === 'success')
          afterDone(handle, () => {
            handle.setResult('success')
            handle.close()
          })
        else handle.setResult(result === 'invalid' ? 'invalid-credentials' : failure)
      }, 450)
    })
    listen('password-change', () => {
      const result = read('response')
      setTimeout(() => {
        handle.setResult(result === 'invalid' ? 'invalid-current' : result)
        // A changed password ends the session. The game opens the sign-in screen and says there
        // that the password was changed.
        if (result === 'success')
          afterDone(handle, () => {
            document.querySelector('[data-screen="login"]').click()
            opened.toast(copy['auth.passwordChange.success'])
          })
      }, 450)
    })
    listen('account-provider', ({ providerId, connected }) => {
      linked = linked.map((provider) =>
        provider.id === providerId ? { ...provider, connected: !connected } : provider,
      )
      handle.setProviders(linked)
    })
    listen('account-delete', () => handle.close())
    // Sign-out waits on its confirm button until the game closes the screen.
    listen('account-logout', () => afterDone(handle, () => handle.close()))
  })
  if (name === query.get('screen') && template) {
    if (['ko', 'ar'].includes(query.get('lang')))
      document.getElementById('language').value = query.get('lang')
    if (query.get('theme') === 'dark') document.getElementById('theme').value = 'dark'
    if (query.get('card') === '0') document.getElementById('card').value = 'off'
    if (query.get('motion') === '0') document.getElementById('motion').value = 'off'
    button.focus()
    button.click()
  }
}
