import Phaser from 'phaser';
import Game from '../Game';
import { PLAYER_SPEED } from '../constants';
import { Layer } from '../layers';

export class Play extends Phaser.Scene {
    constructor() {
        super('Play')
    }

    init(data) {
        this.players = data.players || 1;
    }

    p1Controls() {
        let move = 0;
        if (this.p1Keys.DOWN.isDown || this.p1Keys.z.isDown) {
            move = PLAYER_SPEED;
        }
        if (this.p1Keys.UP.isDown || this.p1Keys.a.isDown) {
            move = -PLAYER_SPEED;
        }
        return move;
    }

    p2Controls() {
        let move = 0;
        if (this.p2Keys.m.isDown) {
            move = PLAYER_SPEED;
        }
        if (this.p2Keys.k.isDown) {
            move = -PLAYER_SPEED;
        }
        return move;
    }

    create() {
        this.p1Keys = this.input.keyboard.addKeys('DOWN, z, UP, a');
        this.p2Keys = this.input.keyboard.addKeys('m,k');
        this.general = this.input.keyboard.addKeys('SPACE');

        const controls = [
            this.p1Controls.bind(this),
            this.players === 2 ? this.p2Controls.bind(this) : undefined,
        ];

        this.general.SPACE.on('down', () => this.gameOver && this.scene.start('Menu'));

        this.game = new Game(this, controls);
        this.game.create();
        this.gameOver = false;
    }

    showGameOver() {
        this.gameOver = true;
        this.add.image(0, 0, 'over').setOrigin(0, 0).setDepth(Layer.gameOver);
    }

    update() {
        if (this.gameOver) {
            return;
        }
        this.game.update();
    }
}