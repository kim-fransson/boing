import Phaser from 'phaser';
import { HEIGHT, WIDTH } from './constants.js';
import { Start, Menu, Play, GameOver } from './scenes/index.js';

const config = {
    type: Phaser.AUTO,
    title: 'Boing!',
    description: '',
    parent: 'game-container',
    width: WIDTH,
    height: HEIGHT,
    backgroundColor: '#000000',
    pixelArt: false,
    scene: [
        Start,
        Menu,
        Play,
        GameOver
    ],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        max: {
            width: WIDTH,
            height: HEIGHT
        }
    }
};

const StartGame = (parent) => {
    return new Phaser.Game({ ...config, parent });
};

export default StartGame;
