import Phaser from 'phaser';

export class Start extends Phaser.Scene {

    constructor() {
        super('Start');
    }

    preload() {
        this.load.audio('theme', 'assets/music/theme.ogg');

        this.load.audio('up', 'assets/sounds/up.ogg');
        this.load.audio('down', 'assets/sounds/down.ogg');
        this.load.audio('scoreGoal', 'assets/sounds/score_goal0.ogg');

        for (let i = 0; i < 5; i++) {
            this.load.audio(`bounce${i}`, `assets/sounds/bounce${i}.ogg`);
        }
        this.load.audio('bounceSynth', 'assets/sounds/bounce_synth0.ogg');

        for (let i = 0; i < 5; i++) {
            this.load.audio(`hit${i}`, `assets/sounds/hit${i}.ogg`);
        }
        this.load.audio('hitSlow', 'assets/sounds/hit_slow0.ogg');
        this.load.audio('hitMedium', 'assets/sounds/hit_medium0.ogg');
        this.load.audio('hitFast', 'assets/sounds/hit_fast0.ogg');
        this.load.audio('hitVeryFast', 'assets/sounds/hit_veryfast0.ogg');
        this.load.audio('hitSynth', 'assets/sounds/hit_synth0.ogg');

        this.load.image('table', 'assets/images/table.png');
        this.load.image('ball', 'assets/images/ball.png');
        this.load.image('blank', 'assets/images/blank.png');
        this.load.image('over', 'assets/images/over.png');
        this.load.image('menu0', 'assets/images/menu0.png');
        this.load.image('menu1', 'assets/images/menu1.png');

        for (let i = 0; i < 2; i++) {
            this.load.image(`effect${i}`, `assets/images/effect${i}.png`);
        }

        for (let i = 0; i < 5; i++) {
            this.load.image(`impact${i}`, `assets/images/impact${i}.png`);
        }

        // Bats: bat<colour><state>
        // colour 0 = green, 1 = blue; 
        // state 0 = normal, 1 = ball-hit, 2 = scored-against
        for (let c = 0; c < 2; c++) {
            for (let s = 0; s < 3; s++) {
                this.load.image(`bat${c}${s}`, `assets/images/bat${c}${s}.png`);
            }
        }

        // Digits: digit<colour><digit>
        // colour 0 = grey, 1 = blue, 2 = green
        // digit 0-9
        for (let c = 0; c < 3; c++) {
            for (let d = 0; d < 10; d++) {
                this.load.image(`digit${c}${d}`, `assets/images/digit${c}${d}.png`);
            }
        }
    }

    create() {
        this.game.sound.volume = 0.3;
        this.themeMusic = this.sound.add('theme', { loop: true, volume: 0.3 });
        this.themeMusic.play();

        this.anims.create({
            key: 'impact',
            frames: [
                { key: 'impact0' },
                { key: 'impact1' },
                { key: 'impact2' },
                { key: 'impact3' },
                { key: 'impact4' },
            ],
            frameRate: 30,
            repeat: 0,
        });

        this.scene.start('Menu');
    }
}
