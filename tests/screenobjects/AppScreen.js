export default class AppScreen {
  constructor(selector) {
    this.selector = selector;
  }

  get screen() {
    return $(this.selector);
  }

  async waitForIsShown(isShown = true) {
    await this.screen.waitForDisplayed({
      timeout: 20000,
      reverse: !isShown,
    });
  }
}
