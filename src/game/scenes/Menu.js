import Phaser from 'phaser';
import Game from '../Game';
import { Layer } from '../layers';

export class Menu extends Phaser.Scene {
    constructor() {
        super('Menu');
    }

    create() {
        this.selectedMenuIndex = 0;

        this.game = new Game(this, [], true);
        this.game.create();

        this.menuImages = [0, 1].map((i) =>
            this.add.image(0, 0, `menu${i}`).setOrigin(0, 0).setDepth(Layer.menu)
        );

        this.updateMenu();
        this.setupInput();
    }

    update() {
        this.game.update();
    }

    updateMenu() {
        this.menuImages.forEach((img, i) =>
            img.setVisible(i === this.selectedMenuIndex)
        );
    }

    selectMenu(index) {
        if (this.selectedMenuIndex === index) {
            return;
        }
        this.sound.play(index === 0 ? 'up' : 'down');
        this.selectedMenuIndex = index;
        this.updateMenu();
    }

    setupInput() {
        const keys = this.input.keyboard.addKeys('UP,DOWN,SPACE');
        keys.UP.on('down', () => this.selectMenu(0));
        keys.DOWN.on('down', () => this.selectMenu(1));
        keys.SPACE.on('down', () => {
            this.scene.start('Play', {
                players: this.selectedMenuIndex === 0 ? 1 : 2,
            });
        });
    }
}
