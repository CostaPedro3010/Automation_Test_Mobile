import AppScreen from './AppScreen.js';

class FormsScreen extends AppScreen {
  constructor() {
    super('~Forms-screen');
  }

  get input() {
    return $('~text-input');
  }

  get inputTextResult() {
    return $('~input-text-result');
  }

  get switch() {
    return $('~switch');
  }

  get switchText() {
    return $('~switch-text');
  }

  get dropDown() {
    return $('~Dropdown');
  }

  get dropDownChevron() {
    return $('~dropdown-chevron');
  }

  get activeButton() {
    return $('~button-Active');
  }

  async tapOnInputTextResult() {
    await this.inputTextResult.click();
  }

  async tapOnSwitch() {
    await this.switch.click();
  }

  async tapOnDropDown() {
    if (driver.isIOS) {
      await this.dropDownChevron.click();
      return;
    }

    await this.dropDown.click();
  }

  async tapOnActiveButton() {
    await this.activeButton.click();
  }

  async isSwitchActive() {
    if (driver.isAndroid) {
      return (await this.switch.getAttribute('checked')) === 'true';
    }

    return (await this.switch.getText()) === '1';
  }

  async getDropDownText() {
    const selector = driver.isAndroid
      ? '//*[@content-desc="Dropdown"]//android.widget.EditText'
      : '-ios class chain:**/*[`name == "Dropdown"`]/**/*[`name == "text_input"`]';

    return $(selector).getText();
  }
}

export default new FormsScreen();
