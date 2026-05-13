import Phaser from 'phaser';

export class Menu extends Phaser.Scene {

    constructor() {
        super('Menu');
    }

    preload() {
        this.load.image('onePlayerMenu', 'assets/images/menu0.png');
        this.load.image('twoPlayerMenu', 'assets/images/menu1.png');
        this.load.audio('down', 'assets/sounds/down.ogg');
        this.load.audio('up', 'assets/sounds/up.ogg');
    }

    create() {
        this.add.image(
            this.scale.width / 2,
            this.scale.height / 2,
            'table'
        );

        this.selectedMenuIndex = 0;

        this.onePlayerMenu = this.add.image(
            this.scale.width / 2,
            this.scale.height / 2,
            'onePlayerMenu'
        );

        this.twoPlayerMenu = this.add.image(
            this.scale.width / 2,
            this.scale.height / 2,
            'twoPlayerMenu'
        );

        this.updateMenu();

        const spacebar = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        const up = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
        const down = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);


        up.on('down', () => {
            if (this.selectedMenuIndex === 0) {
                return;
            }
            this.sound.play('up');
            this.selectedMenuIndex = 0;
            this.updateMenu();
        });
        down.on('down', () => {
            if (this.selectedMenuIndex === 1) {
                return;
            }
            this.sound.play('down');
            this.selectedMenuIndex = 1;
            this.updateMenu();
        });
        spacebar.on('down', () => {
            this.scene.start('Play', {
                players: this.selectedMenuIndex === 0 ? 1 : 2
            });
        })

    }

    updateMenu() {
        this.onePlayerMenu.setVisible(this.selectedMenuIndex === 0);
        this.twoPlayerMenu.setVisible(this.selectedMenuIndex === 1);
    }
}
