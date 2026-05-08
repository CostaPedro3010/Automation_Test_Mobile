export default class TabBar {
  static async waitForTabBarShown() {
    await $('~Home').waitForDisplayed({ timeout: 20000 });
  }

  static async openHome() {
    await $('~Home').click();
  }

  static async openLogin() {
    await $('~Login').click();
  }

  static async openForms() {
    await $('~Forms').click();
  }

  static async openSwipe() {
    await $('~Swipe').click();
  }

  static async openDrag() {
    await $('~Drag').click();
  }
}
