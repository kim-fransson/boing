class Game {
    /**
     * @param {Phaser.Scene} scene 
     */
    constructor(scene) {
        this.scene = scene;
        this.table = null;
    }

    create() {
        this.createBackground();
    }

    createBackground() {
        this.table = this.scene.add
            .image(0, 0, 'table')
            .setOrigin(0, 0)
            .setDepth(0);
    }

    update() { }
}

export default Game;