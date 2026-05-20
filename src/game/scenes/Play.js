import Phaser from 'phaser';
import Game from '../Game';
import { PLAYER_SPEED } from '../constants';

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

        const controls = [
            this.p1Controls.bind(this),
            this.p2Controls.bind(this),
        ];

        this.game = new Game(this, controls);
        this.game.create();
    }
    update() {
        this.game.update();
    }
}