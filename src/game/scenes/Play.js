import Phaser from 'phaser';

export class Play extends Phaser.Scene {
    constructor() {
        super('Play')
    }

    preload() {
    }

    create() {
        this.add.image(
            this.scale.width / 2,
            this.scale.height / 2,
            'table'
        );
    }

    update() {}
}