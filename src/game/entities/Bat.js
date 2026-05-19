import { HALF_HEIGHT, WIDTH } from "../constants";
import { Layer } from "../layers";

const BAT_MARGIN = 40;

export const BAT_STATES = {
    'normal': 0,
    'ball-hit': 1,
    'scored-against': 2,
}

export class Bat {
    constructor(scene, player) {
        this.scene = scene;
        this.player = player;
        this.x = player === 0 ? BAT_MARGIN : WIDTH - BAT_MARGIN;
        this.y = HALF_HEIGHT;
        this.bat = null;
    }

    create() {
        this.bat = this.scene.add
            .image(this.x, this.y, `bat${this.player}${BAT_STATES.normal}`)
            .setOrigin(0.5, 0.5)
            .setDepth(Layer.bats);
    }

    update() { }
}
