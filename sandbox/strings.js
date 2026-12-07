// Sample chip letters. Guest shows the kit's own mark.
export const providers = [
  ['google', 'G'],
  ['apple', 'A'],
  ['googlePlayGames', 'GP'],
  ['steam', 'S'],
  ['x', 'X'],
  ['username', 'U'],
  ['custom', 'C'],
  ['guest'],
].map(([id, chipText]) => ({ id, chipText }))
const labels = {
  'common.close': ['Close', '\u0625\u063a\u0644\u0627\u0642'],
  'common.cancel': ['Cancel', '\u0625\u0644\u063a\u0627\u0621'],
  'auth.login': [
    'Choose an account to sign in',
    '\u0627\u062e\u062a\u0631 \u062d\u0633\u0627\u0628\u064b\u0627 \u0644\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',
  ],
  'auth.loginError': [
    'Sign-in failed. Please try again.',
    '\u062a\u0639\u0630\u0631 \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.',
  ],
  'auth.login.title': [
    'Sign in',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',
  ],
  'auth.createAccount.prompt': [
    'Need an account?',
    '\u0647\u0644 \u062a\u062d\u062a\u0627\u062c \u0625\u0644\u0649 \u062d\u0633\u0627\u0628\u061f',
  ],
  'auth.createAccount': [
    'Create an account',
    '\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628',
  ],
  'auth.username.label': [
    'Username',
    '\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645',
  ],
  'auth.username.placeholder': [
    'username',
    '\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645',
  ],
  'auth.username.error': [
    'Enter a username with 4 to 20 characters.',
    '\u0623\u062f\u062e\u0644 \u0627\u0633\u0645 \u0645\u0633\u062a\u062e\u062f\u0645 \u0645\u0646 \u0664 \u0625\u0644\u0649 \u0662\u0660 \u062d\u0631\u0641\u064b\u0627.',
  ],
  'auth.password.label': [
    'Password',
    '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
  ],
  'auth.password.placeholder': [
    'password',
    '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
  ],
  'auth.password.error': [
    'Enter a password with 8 to 20 characters.',
    '\u0623\u062f\u062e\u0644 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u0645\u0646 \u0668 \u0625\u0644\u0649 \u0662\u0660 \u062d\u0631\u0641\u064b\u0627.',
  ],
  'auth.password.show': ['Show', '\u0625\u0638\u0647\u0627\u0631'],
  'auth.password.hide': ['Hide', '\u0625\u062e\u0641\u0627\u0621'],
  'auth.login.button': [
    'Sign in',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',
  ],
  'auth.login.error': [
    'Check your username and password.',
    '\u062a\u062d\u0642\u0642 \u0645\u0646 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631.',
  ],
  'auth.network.error': [
    'A network error occurred. Try again.',
    '\u062d\u062f\u062b \u062e\u0637\u0623 \u0641\u064a \u0627\u0644\u0634\u0628\u0643\u0629. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.',
  ],
  'auth.passwordChange.title': [
    'Change password',
    '\u062a\u063a\u064a\u064a\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
  ],
  'auth.passwordChange.currentPassword': [
    'Current password',
    '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629',
  ],
  'auth.passwordChange.currentPassword.placeholder': [
    'Current password',
    '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629',
  ],
  'auth.passwordChange.newPassword': [
    'New password',
    '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629',
  ],
  'auth.passwordChange.newPassword.placeholder': [
    'New password',
    '\u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062c\u062f\u064a\u062f\u0629',
  ],
  'auth.passwordChange.confirmPassword': [
    'Confirm new password',
    '\u062a\u0623\u0643\u064a\u062f \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629',
  ],
  'auth.passwordChange.confirmPassword.placeholder': [
    'Repeat new password',
    '\u0623\u0639\u062f \u0625\u062f\u062e\u0627\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
  ],
  'auth.passwordChange.submit': ['Confirm', '\u062a\u0623\u0643\u064a\u062f'],
  'auth.passwordChange.currentPassword.required': [
    'Enter your current password.',
    '\u0623\u062f\u062e\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629.',
  ],
  'auth.passwordChange.newPassword.required': [
    'Enter a new password.',
    '\u0623\u062f\u062e\u0644 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062c\u062f\u064a\u062f\u0629.',
  ],
  'auth.passwordChange.newPassword.invalid': [
    'Enter 8 to 20 characters.',
    '\u0623\u062f\u062e\u0644 \u0645\u0646 \u0668 \u0625\u0644\u0649 \u0662\u0660 \u062d\u0631\u0641\u064b\u0627.',
  ],
  'auth.passwordChange.confirmPassword.required': [
    'Enter the new password again.',
    '\u0623\u062f\u062e\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.',
  ],
  'auth.passwordChange.confirmPassword.mismatch': [
    'The new passwords do not match.',
    '\u0643\u0644\u0645\u062a\u0627 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u062a\u0627\u0646 \u063a\u064a\u0631 \u0645\u062a\u0637\u0627\u0628\u0642\u062a\u064a\u0646.',
  ],
  'auth.passwordChange.currentPassword.authFailed': [
    'The current password is incorrect.',
    '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d\u0629.',
  ],
  'auth.passwordChange.success': [
    'Your password was changed.',
    '\u062a\u0645 \u062a\u063a\u064a\u064a\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631.',
  ],
  'auth.passwordChange.error': [
    'A temporary error occurred. Try again.',
    '\u062d\u062f\u062b \u062e\u0637\u0623 \u0645\u0624\u0642\u062a. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.',
  ],
  'auth.passwordChange.networkError': [
    'A network error occurred. Try again.',
    '\u062d\u062f\u062b \u062e\u0637\u0623 \u0641\u064a \u0627\u0644\u0634\u0628\u0643\u0629. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.',
  ],
  'account.title': ['Account', '\u0627\u0644\u062d\u0633\u0627\u0628'],
  'account.nickname': [
    'Nickname',
    '\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u0639\u0627\u0631',
  ],
  'account.server': ['Server', '\u0627\u0644\u062e\u0627\u062f\u0645'],
  'account.csCode': ['CS Code', '\u0631\u0645\u0632 \u0627\u0644\u062f\u0639\u0645'],
  'account.csCode.copy': ['Copy', '\u0646\u0633\u062e'],
  'account.csCode.copied': [
    'CS Code copied.',
    '\u062a\u0645 \u0646\u0633\u062e \u0631\u0645\u0632 \u0627\u0644\u062f\u0639\u0645.',
  ],
  'account.copyError': [
    'Could not copy. Select the CS Code to copy it.',
    '\u062a\u0639\u0630\u0631 \u0627\u0644\u0646\u0633\u062e. \u062d\u062f\u062f \u0631\u0645\u0632 \u0627\u0644\u062f\u0639\u0645 \u0644\u0646\u0633\u062e\u0647.',
  ],
  'account.link.title': [
    'Linked providers',
    '\u0627\u0644\u062d\u0633\u0627\u0628\u0627\u062a \u0627\u0644\u0645\u0631\u062a\u0628\u0637\u0629',
  ],
  'account.connected': ['Linked', '\u0645\u0631\u062a\u0628\u0637'],
  'account.disconnected': ['Not linked', '\u063a\u064a\u0631 \u0645\u0631\u062a\u0628\u0637'],
  'account.delete': ['Delete account', '\u062d\u0630\u0641 \u0627\u0644\u062d\u0633\u0627\u0628'],
  'account.logout': [
    'Sign out',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062e\u0631\u0648\u062c',
  ],
  'account.deletePrompt': [
    'Are you sure you want to delete your account?',
    '\u0647\u0644 \u0623\u0646\u062a \u0645\u062a\u0623\u0643\u062f \u0645\u0646 \u062d\u0630\u0641 \u062d\u0633\u0627\u0628\u0643\u061f',
  ],
  'account.logout.confirm.title': [
    'Are you sure you want to sign out?',
    '\u0647\u0644 \u062a\u0631\u064a\u062f \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062e\u0631\u0648\u062c\u061f',
  ],
  'account.logout.confirm': [
    'Sign out',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062e\u0631\u0648\u062c',
  ],
  'account.logout.cancel': ['Cancel', '\u0625\u0644\u063a\u0627\u0621'],
  'auth.provider.google': [
    'Sign in with Google',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 Google',
  ],
  'auth.provider.apple': [
    'Sign in with Apple',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 Apple',
  ],
  'auth.provider.googlePlayGames': [
    'Sign in with Google Play Games',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 Google Play Games',
  ],
  'auth.provider.steam': [
    'Sign in with Steam',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 Steam',
  ],
  'auth.provider.x': [
    'Sign in with X',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 X',
  ],
  'auth.provider.username': [
    'Sign in with Username',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 Username',
  ],
  'auth.provider.custom': [
    'Sign in with Custom',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 Custom',
  ],
  'auth.provider.guest': [
    'Sign in with Guest',
    '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0628\u0631 Guest',
  ],
  'account.provider.google': ['Google', 'Google'],
  'account.provider.apple': ['Apple', 'Apple'],
  'account.provider.googlePlayGames': ['Google Play Games', 'Google Play Games'],
  'account.provider.steam': ['Steam', 'Steam'],
  'account.provider.x': ['X', 'X'],
  'account.provider.username': [
    'Username',
    '\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645',
  ],
  'account.provider.custom': ['Custom', '\u0645\u062e\u0635\u0635'],
}
const arabicWeb = {
  'demo.notice.title': 'طريقة تسجيل الدخول مرتبطة بالفعل',
  'demo.notice.message': 'طريقة تسجيل الدخول هذه مرتبطة بحساب آخر. هل تريد التبديل إليه؟',
  'demo.notice.switch': 'تبديل الحساب',
  'demo.notice.stay': 'البقاء هنا',
  'web.notice.ok': 'موافق',
  'web.browser.title': 'فتح في المتصفح',
  'web.browser.inApp': 'افتح اللعبة في متصفحك لتسجيل الدخول.',
  'web.browser.iframe': 'افتح عنوان اللعبة في علامة تبويب لتسجيل الدخول.',
  'web.browser.popupBlocked': 'اسمح بالنوافذ المنبثقة للعبة أو افتح عنوانها في علامة تبويب.',
  'web.browser.copy': 'نسخ عنوان اللعبة',
  'web.browser.copied': 'تم نسخ عنوان اللعبة.',
  'web.browser.copyError': 'تعذر النسخ. حدد عنوان اللعبة وانسخه يدوياً.',
  'web.guest.warning': 'قد تفقد حساب الضيف ومشترياتك إذا أغلقت علامة التبويب هذه.',
  'web.guest.link': 'اربط طريقة تسجيل دخول للاحتفاظ بحساب الضيف ومشترياتك بعد إغلاق علامة التبويب.',
  'web.signedOut.otherTab': 'تم تسجيل خروجك لأن حسابك سجل الدخول في علامة تبويب أخرى.',
  'web.signedOut.reload': 'سجل الدخول مجدداً للمتابعة بعد إعادة تحميل الصفحة.',
  'web.login.pending': 'في انتظار اكتمال تسجيل الدخول…',
  'web.login.cancel': 'إلغاء تسجيل الدخول',
}

const englishDemo = {
  'demo.notice.title': 'Sign-in method already linked',
  'demo.notice.message':
    'This sign-in method is linked to another account. Switch to that account?',
  'demo.notice.switch': 'Switch account',
  'demo.notice.stay': 'Stay here',
}

// Sample Korean strings for the sandbox language switch, written as \u escapes like the Arabic set.
const korean = {
  'common.close': '\ub2eb\uae30',
  'common.cancel': '\ucde8\uc18c',
  'auth.login': '\ub85c\uadf8\uc778\ud560 \uacc4\uc815\uc744 \uc120\ud0dd\ud558\uc138\uc694',
  'auth.loginError':
    '\ub85c\uadf8\uc778\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc2dc\ub3c4\ud558\uc138\uc694.',
  'auth.login.title': '\ub85c\uadf8\uc778',
  'auth.createAccount.prompt': '\uacc4\uc815\uc774 \uc5c6\ub098\uc694?',
  'auth.createAccount': '\uacc4\uc815 \ub9cc\ub4e4\uae30',
  'auth.username.label': '\uc544\uc774\ub514',
  'auth.username.placeholder': '\uc544\uc774\ub514',
  'auth.username.error':
    '\uc544\uc774\ub514\ub97c 4~20\uc790\ub85c \uc785\ub825\ud558\uc138\uc694.',
  'auth.password.label': '\ube44\ubc00\ubc88\ud638',
  'auth.password.placeholder': '\ube44\ubc00\ubc88\ud638',
  'auth.password.error':
    '\ube44\ubc00\ubc88\ud638\ub97c 8~20\uc790\ub85c \uc785\ub825\ud558\uc138\uc694.',
  'auth.password.show': '\ubcf4\uae30',
  'auth.password.hide': '\uc228\uae30\uae30',
  'auth.login.button': '\ub85c\uadf8\uc778',
  'auth.login.error':
    '\uc544\uc774\ub514\uc640 \ube44\ubc00\ubc88\ud638\ub97c \ud655\uc778\ud558\uc138\uc694.',
  'auth.network.error':
    '\ub124\ud2b8\uc6cc\ud06c \uc624\ub958\uac00 \ubc1c\uc0dd\ud588\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc2dc\ub3c4\ud558\uc138\uc694.',
  'auth.passwordChange.title': '\ube44\ubc00\ubc88\ud638 \ubcc0\uacbd',
  'auth.passwordChange.currentPassword': '\ud604\uc7ac \ube44\ubc00\ubc88\ud638',
  'auth.passwordChange.currentPassword.placeholder': '\ud604\uc7ac \ube44\ubc00\ubc88\ud638',
  'auth.passwordChange.newPassword': '\uc0c8 \ube44\ubc00\ubc88\ud638',
  'auth.passwordChange.newPassword.placeholder': '\uc0c8 \ube44\ubc00\ubc88\ud638',
  'auth.passwordChange.confirmPassword': '\uc0c8 \ube44\ubc00\ubc88\ud638 \ud655\uc778',
  'auth.passwordChange.confirmPassword.placeholder': '\uc0c8 \ube44\ubc00\ubc88\ud638 \ub2e4\uc2dc',
  'auth.passwordChange.submit': '\ud655\uc778',
  'auth.passwordChange.currentPassword.required':
    '\ud604\uc7ac \ube44\ubc00\ubc88\ud638\ub97c \uc785\ub825\ud558\uc138\uc694.',
  'auth.passwordChange.newPassword.required':
    '\uc0c8 \ube44\ubc00\ubc88\ud638\ub97c \uc785\ub825\ud558\uc138\uc694.',
  'auth.passwordChange.newPassword.invalid': '8~20\uc790\ub85c \uc785\ub825\ud558\uc138\uc694.',
  'auth.passwordChange.confirmPassword.required':
    '\uc0c8 \ube44\ubc00\ubc88\ud638\ub97c \ud55c \ubc88 \ub354 \uc785\ub825\ud558\uc138\uc694.',
  'auth.passwordChange.confirmPassword.mismatch':
    '\uc0c8 \ube44\ubc00\ubc88\ud638\uac00 \uc11c\ub85c \ub2e4\ub985\ub2c8\ub2e4.',
  'auth.passwordChange.currentPassword.authFailed':
    '\ud604\uc7ac \ube44\ubc00\ubc88\ud638\uac00 \ub9de\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.',
  'auth.passwordChange.success': '\ube44\ubc00\ubc88\ud638\ub97c \ubc14\uafe8\uc2b5\ub2c8\ub2e4.',
  'auth.passwordChange.error':
    '\uc77c\uc2dc\uc801\uc778 \uc624\ub958\uac00 \ubc1c\uc0dd\ud588\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc2dc\ub3c4\ud558\uc138\uc694.',
  'auth.passwordChange.networkError':
    '\ub124\ud2b8\uc6cc\ud06c \uc624\ub958\uac00 \ubc1c\uc0dd\ud588\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc2dc\ub3c4\ud558\uc138\uc694.',
  'account.title': '\uacc4\uc815',
  'account.nickname': '\ub2c9\ub124\uc784',
  'account.server': '\uc11c\ubc84',
  'account.csCode': 'CS \ucf54\ub4dc',
  'account.csCode.copy': '\ubcf5\uc0ac',
  'account.csCode.copied': 'CS \ucf54\ub4dc\ub97c \ubcf5\uc0ac\ud588\uc2b5\ub2c8\ub2e4.',
  'account.copyError':
    '\ubcf5\uc0ac\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. CS \ucf54\ub4dc\ub97c \uc120\ud0dd\ud574 \ubcf5\uc0ac\ud558\uc138\uc694.',
  'account.link.title': '\uc5f0\ub3d9\ud55c \uacc4\uc815',
  'account.connected': '\uc5f0\ub3d9\ub428',
  'account.disconnected': '\uc5f0\ub3d9 \uc548 \ub428',
  'account.delete': '\uacc4\uc815 \uc0ad\uc81c',
  'account.logout': '\ub85c\uadf8\uc544\uc6c3',
  'account.deletePrompt': '\uacc4\uc815\uc744 \uc0ad\uc81c\ud560\uae4c\uc694?',
  'account.logout.confirm.title': '\ub85c\uadf8\uc544\uc6c3\ud560\uae4c\uc694?',
  'account.logout.confirm': '\ub85c\uadf8\uc544\uc6c3',
  'account.logout.cancel': '\ucde8\uc18c',
  'auth.provider.google': 'Google\ub85c \ub85c\uadf8\uc778',
  'auth.provider.apple': 'Apple\ub85c \ub85c\uadf8\uc778',
  'auth.provider.googlePlayGames': 'Google Play \uac8c\uc784\uc988\ub85c \ub85c\uadf8\uc778',
  'auth.provider.steam': 'Steam\uc73c\ub85c \ub85c\uadf8\uc778',
  'auth.provider.x': 'X\ub85c \ub85c\uadf8\uc778',
  'auth.provider.username': '\uc544\uc774\ub514\ub85c \ub85c\uadf8\uc778',
  'auth.provider.custom': '\ucee4\uc2a4\ud140 \ub85c\uadf8\uc778',
  'auth.provider.guest': '\uac8c\uc2a4\ud2b8\ub85c \ub85c\uadf8\uc778',
  'account.provider.google': 'Google',
  'account.provider.apple': 'Apple',
  'account.provider.googlePlayGames': 'Google Play \uac8c\uc784\uc988',
  'account.provider.steam': 'Steam',
  'account.provider.x': 'X',
  'account.provider.username': '\uc544\uc774\ub514',
  'account.provider.custom': '\ucee4\uc2a4\ud140',
  'demo.notice.title': '\uc774\ubbf8 \uc5f0\ub3d9\ub41c \ub85c\uadf8\uc778 \uc218\ub2e8',
  'demo.notice.message':
    '\uc774 \ub85c\uadf8\uc778 \uc218\ub2e8\uc740 \ub2e4\ub978 \uacc4\uc815\uc5d0 \uc5f0\ub3d9\ub418\uc5b4 \uc788\uc2b5\ub2c8\ub2e4. \uadf8 \uacc4\uc815\uc73c\ub85c \ubc14\uafc0\uae4c\uc694?',
  'demo.notice.switch': '\uacc4\uc815 \ubc14\uafb8\uae30',
  'demo.notice.stay': '\uadf8\ub300\ub85c \ub450\uae30',
  'web.notice.ok': '\ud655\uc778',
  'web.browser.title': '\ube0c\ub77c\uc6b0\uc800\uc5d0\uc11c \uc5f4\uae30',
  'web.browser.inApp':
    '\ub85c\uadf8\uc778\ud558\ub824\uba74 \ube0c\ub77c\uc6b0\uc800\uc5d0\uc11c \uac8c\uc784\uc744 \uc5ec\uc138\uc694.',
  'web.browser.iframe':
    '\ub85c\uadf8\uc778\ud558\ub824\uba74 \uac8c\uc784 \uc8fc\uc18c\ub97c \ube0c\ub77c\uc6b0\uc800 \ud0ed\uc5d0\uc11c \uc5ec\uc138\uc694.',
  'web.browser.popupBlocked':
    '\uc774 \uac8c\uc784\uc758 \ud31d\uc5c5\uc744 \ud5c8\uc6a9\ud558\uac70\ub098 \uac8c\uc784 \uc8fc\uc18c\ub97c \ube0c\ub77c\uc6b0\uc800 \ud0ed\uc5d0\uc11c \uc5ec\uc138\uc694.',
  'web.browser.copy': '\uac8c\uc784 \uc8fc\uc18c \ubcf5\uc0ac',
  'web.browser.copied': '\uac8c\uc784 \uc8fc\uc18c\ub97c \ubcf5\uc0ac\ud588\uc2b5\ub2c8\ub2e4.',
  'web.browser.copyError':
    '\ubcf5\uc0ac\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uac8c\uc784 \uc8fc\uc18c\ub97c \uc120\ud0dd\ud574 \uc9c1\uc811 \ubcf5\uc0ac\ud558\uc138\uc694.',
  'web.guest.warning':
    '\uc774 \ud0ed\uc744 \ub2eb\uc73c\uba74 \uac8c\uc2a4\ud2b8 \uacc4\uc815\uacfc \uad6c\ub9e4 \ub0b4\uc5ed\uc744 \uc783\uc744 \uc218 \uc788\uc2b5\ub2c8\ub2e4.',
  'web.guest.link':
    '\ud0ed\uc744 \ub2eb\uc544\ub3c4 \uac8c\uc2a4\ud2b8 \uacc4\uc815\uacfc \uad6c\ub9e4 \ub0b4\uc5ed\uc744 \uc9c0\ud0a4\ub824\uba74 \ub85c\uadf8\uc778 \uc218\ub2e8\uc744 \uc5f0\ub3d9\ud558\uc138\uc694.',
  'web.signedOut.otherTab':
    '\ub2e4\ub978 \ud0ed\uc5d0\uc11c \uc774 \uacc4\uc815\uc73c\ub85c \ub85c\uadf8\uc778\ud574 \ub85c\uadf8\uc544\uc6c3\ub418\uc5c8\uc2b5\ub2c8\ub2e4.',
  'web.signedOut.reload':
    '\ud398\uc774\uc9c0\ub97c \uc0c8\ub85c \uace0\ucce4\uc2b5\ub2c8\ub2e4. \uacc4\uc18d\ud558\ub824\uba74 \ub2e4\uc2dc \ub85c\uadf8\uc778\ud558\uc138\uc694.',
  'web.login.pending':
    '\ub85c\uadf8\uc778\uc774 \ub05d\ub098\uae30\ub97c \uae30\ub2e4\ub9ac\ub294 \uc911\u2026',
  'web.login.cancel': '\ub85c\uadf8\uc778 \ucde8\uc18c',
}

export function strings(language) {
  if (language === 'ko') return { ...korean }
  const localized = Object.fromEntries(
    Object.entries(labels).map(([key, text]) => [key, text[language === 'ar' ? 1 : 0]]),
  )
  return { ...localized, ...(language === 'ar' ? arabicWeb : englishDemo) }
}
