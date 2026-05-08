import fs from 'node:fs';
import { expect as chaiExpect } from 'chai';
import TabBar from '../screenobjects/components/TabBar.js';
import FormsScreen from '../screenobjects/FormsScreen.js';
import NativeAlert from '../screenobjects/components/NativeAlert.js';
import Picker from '../screenobjects/components/Picker.js';
import { dismissKeyboard } from '../support/mobile.js';

const forms = JSON.parse(fs.readFileSync(new URL('../data/forms.json', import.meta.url), 'utf8'));

describe('Formulario mobile', () => {
  beforeEach(async () => {
    await TabBar.waitForTabBarShown();
    await TabBar.openForms();
    await FormsScreen.waitForIsShown(true);
  });

  it('CT08 deve preencher input e validar texto refletido', async () => {
    await FormsScreen.input.setValue(forms.textInput);
    await dismissKeyboard(FormsScreen.inputTextResult);

    chaiExpect(await FormsScreen.inputTextResult.getText()).to.contain(forms.textInput);
  });

  it('CT09 deve alternar o switch entre ligado e desligado', async () => {
    if (await FormsScreen.isSwitchActive()) {
      await FormsScreen.tapOnSwitch();
    }

    chaiExpect(await FormsScreen.isSwitchActive()).to.equal(false);

    await FormsScreen.tapOnSwitch();
    chaiExpect(await FormsScreen.isSwitchActive()).to.equal(true);

    await FormsScreen.tapOnSwitch();
    chaiExpect(await FormsScreen.isSwitchActive()).to.equal(false);
  });

  it('CT10 deve selecionar dropdown e validar alerta do botao ativo', async () => {
    await FormsScreen.tapOnDropDown();
    await Picker.selectValue(forms.dropdownValue);
    chaiExpect(await FormsScreen.getDropDownText()).to.contain(forms.dropdownValue);

    await FormsScreen.activeButton.scrollIntoView({
      maxScrolls: 2,
      scrollableElement: await FormsScreen.screen,
    });
    await FormsScreen.tapOnActiveButton();
    await NativeAlert.waitForIsShown(true);
    chaiExpect(await NativeAlert.text()).to.contain('This button is active');
    await NativeAlert.tapOnButtonWithText('OK');
    await NativeAlert.waitForIsShown(false);
  });
});
