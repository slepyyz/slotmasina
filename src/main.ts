import { SlotMachine } from './game/SlotMachine';
import { Display } from './ui/Display';
import { Controls } from './ui/Controls';

const slotMachine = new SlotMachine();
const display = new Display();
const controls = new Controls();

function init() {
    controls.setupControls();
    display.updateDisplay(slotMachine.getGameState());
}

init();