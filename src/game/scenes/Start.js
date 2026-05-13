import Phaser from 'phaser';

export class Start extends Phaser.Scene {

    constructor() {
        super('Start');
    }

    preload() {
        this.load.audio('theme', 'assets/music/theme.ogg');
        this.load.image('table', 'assets/images/table.png');

    }

    create() {
        this.themeMusic = this.sound.add('theme', { loop: true, volume: 0.0 });
        this.themeMusic.play();
        
        this.scene.start('Menu');
    }
}
