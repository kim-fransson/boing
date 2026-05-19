import { HALF_HEIGHT, HALF_WIDTH } from "../constants";
import { Layer } from "../layers";

export class Ball {
    constructor(scene) {
        this.scene = scene;
        this.x = HALF_WIDTH;
        this.y = HALF_HEIGHT;
        this.ball = null;
    }

    create() {
        this.ball = this.scene.add.image(this.x, this.y, 'ball').setDepth(Layer.ball);
    }

    update() { }
}