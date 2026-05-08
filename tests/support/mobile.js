export function textSelector(text) {
  const value = text.replace(/"/g, '\\"');
  return `//*[contains(@text, "${value}") or contains(@label, "${value}") or contains(@name, "${value}") or contains(@value, "${value}")]`;
}

export async function waitForText(text, options = {}) {
  const element = $(textSelector(text));
  await element.waitForDisplayed({
    timeout: options.timeout || 10000,
    reverse: options.reverse || false,
  });
  return element;
}

export async function dismissKeyboard(fallbackElement) {
  try {
    if (!(await driver.isKeyboardShown())) {
      return;
    }

    if (fallbackElement) {
      await fallbackElement.click();
      return;
    }

    await driver.hideKeyboard();
  } catch {
    if (fallbackElement) {
      await fallbackElement.click();
    }
  }
}
