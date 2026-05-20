import { Ball, Bat } from "./entities";
import { Layer } from "./layers";

class Game {
    /**
     * @param {Phaser.Scene} scene 
     */
    constructor(scene, controls = []) {
        this.scene = scene;
        this.table = null;
        this.bats = [new Bat(scene, 0, controls[0]), new Bat(scene, 1, controls[1])];
        this.ball = new Ball(scene);
    }

    create() {
        this.createBackground();
        this.bats.forEach((bat) => bat.create());
    }

    createBackground() {
        this.table = this.scene.add
            .image(0, 0, 'table')
            .setOrigin(0, 0)
            .setDepth(Layer.table);
    }

    update() {
        this.bats.forEach((bat) => bat.update());
        this.ball.update();
    }
}

export default Game;