import TabBar from '../screenobjects/components/TabBar.js';
import HomeScreen from '../screenobjects/HomeScreen.js';
import FormsScreen from '../screenobjects/FormsScreen.js';
import SwipeScreen from '../screenobjects/SwipeScreen.js';
import DragScreen from '../screenobjects/DragScreen.js';

describe('Navegacao entre telas', () => {
  beforeEach(async () => {
    await TabBar.waitForTabBarShown();
  });

  it('CT06 deve navegar da home para a tela de formularios', async () => {
    await TabBar.openHome();
    await HomeScreen.waitForIsShown(true);

    await TabBar.openForms();
    await FormsScreen.waitForIsShown(true);
  });

  it('CT07 deve navegar para as telas de swipe e drag', async () => {
    await TabBar.openSwipe();
    await SwipeScreen.waitForIsShown(true);

    await TabBar.openDrag();
    await DragScreen.waitForIsShown(true);
  });
});
