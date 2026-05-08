import AppScreen from './AppScreen.js';

class DragScreen extends AppScreen {
  constructor() {
    super('~Drag-drop-screen');
  }

  get dragL1() {
    return $('~drag-l1');
  }

  get dropL1() {
    return $('~drop-l1');
  }
}

export default new DragScreen();
