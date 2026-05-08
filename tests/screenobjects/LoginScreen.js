import AppScreen from './AppScreen.js';
import { dismissKeyboard, waitForText } from '../support/mobile.js';

class LoginScreen extends AppScreen {
  constructor() {
    super('~Login-screen');
  }

  get loginContainerButton() {
    return $('~button-login-container');
  }

  get signUpContainerButton() {
    return $('~button-sign-up-container');
  }

  get loginButton() {
    return $('~button-LOGIN');
  }

  get signUpButton() {
    return $('~button-SIGN UP');
  }

  get emailInput() {
    return $('~input-email');
  }

  get passwordInput() {
    return $('~input-password');
  }

  get repeatPasswordInput() {
    return $('~input-repeat-password');
  }

  async openLoginTab() {
    await this.loginContainerButton.click();
  }

  async openSignUpTab() {
    await this.signUpContainerButton.click();
  }

  async submitLogin({ email, password }) {
    await this.emailInput.setValue(email);
    await this.passwordInput.setValue(password);
    await dismissKeyboard(this.screen);
    await this.loginButton.scrollIntoView({ scrollableElement: await this.screen });
    await this.loginButton.click();
  }

  async submitSignUp({ email, password, repeatPassword }) {
    await this.emailInput.setValue(email);
    await this.passwordInput.setValue(password);
    await this.repeatPasswordInput.setValue(repeatPassword ?? password);
    await dismissKeyboard(this.screen);
    await this.signUpButton.scrollIntoView({ scrollableElement: await this.screen });
    await this.signUpButton.click();
  }

  async waitForEmailValidationError() {
    return waitForText('Please enter a valid email address');
  }

  async waitForPasswordValidationError() {
    return waitForText('Please enter at least 8 characters');
  }

  async waitForRepeatPasswordValidationError() {
    return waitForText('Please enter the same password');
  }
}

export default new LoginScreen();
