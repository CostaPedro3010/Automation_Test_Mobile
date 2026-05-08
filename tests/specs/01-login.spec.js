import fs from 'node:fs';
import { expect as chaiExpect } from 'chai';
import TabBar from '../screenobjects/components/TabBar.js';
import LoginScreen from '../screenobjects/LoginScreen.js';
import NativeAlert from '../screenobjects/components/NativeAlert.js';

const users = JSON.parse(fs.readFileSync(new URL('../data/users.json', import.meta.url), 'utf8'));

describe('Login e cadastro', () => {
  beforeEach(async () => {
    await TabBar.waitForTabBarShown();
    await TabBar.openLogin();
    await LoginScreen.waitForIsShown(true);
  });

  it('CT01 deve realizar login valido e exibir sucesso', async () => {
    await LoginScreen.openLoginTab();
    await LoginScreen.submitLogin(users.validLogin);

    await NativeAlert.waitForIsShown(true);
    chaiExpect(await NativeAlert.text()).to.contain('Success');
    chaiExpect(await NativeAlert.text()).to.contain('You are logged in!');
    await NativeAlert.tapOnButtonWithText('OK');
    await NativeAlert.waitForIsShown(false);
  });

  it('CT02 deve realizar cadastro valido e exibir sucesso', async () => {
    await LoginScreen.openSignUpTab();
    await LoginScreen.submitSignUp(users.validSignUp);

    await NativeAlert.waitForIsShown(true);
    chaiExpect(await NativeAlert.text()).to.contain('Signed Up');
    chaiExpect(await NativeAlert.text()).to.contain('You successfully signed up!');
    await NativeAlert.tapOnButtonWithText('OK');
    await NativeAlert.waitForIsShown(false);
  });

  it('CT03 deve validar mensagem de email invalido no login', async () => {
    await LoginScreen.openLoginTab();
    await LoginScreen.submitLogin(users.invalidEmail);

    await LoginScreen.waitForEmailValidationError();
    await NativeAlert.waitForIsShown(false);
  });

  it('CT04 deve validar mensagem de senha curta no login', async () => {
    await LoginScreen.openLoginTab();
    await LoginScreen.submitLogin(users.shortPassword);

    await LoginScreen.waitForPasswordValidationError();
    await NativeAlert.waitForIsShown(false);
  });

  it('CT05 deve validar mensagem de confirmacao divergente no cadastro', async () => {
    await LoginScreen.openSignUpTab();
    await LoginScreen.submitSignUp(users.passwordMismatch);

    await LoginScreen.waitForRepeatPasswordValidationError();
    await NativeAlert.waitForIsShown(false);
  });
});
