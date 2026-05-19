import Phaser from 'phaser';
import Game from '../Game';

export class Play extends Phaser.Scene {
    constructor() {
        super('Play')
    }

    create() {
        this.game = new Game(this);
        this.game.create();
    }
    update() {
        this.game.update();
    }
}