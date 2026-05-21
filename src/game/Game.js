import { WIDTH } from "./constants";
import { Ball, Bat, BAT_STATES } from "./entities";
import { Layer } from "./layers";

class Game {
    /**
     * @param {Phaser.Scene} scene 
     */
    constructor(scene, controls = []) {
        this.scene = scene;
        this.table = null;
        this.bats = [new Bat(scene, 0, controls[0]), new Bat(scene, 1, controls[1])];
        this.ball = new Ball(scene);
        this.respawnTimer = 0;
    }

    create() {
        this.createBackground();
        this.createScoreFlash();
    }

    createBackground() {
        this.table = this.scene.add
            .image(0, 0, 'table')
            .setOrigin(0, 0)
            .setDepth(Layer.table);
    }

    createScoreFlash() {
        this.scoreEffects = [0, 1].map((i) =>
            this.scene.add
                .image(0, 0, `effect${i}`)
                .setOrigin(0, 0)
                .setDepth(Layer.scoreFlash)
                .setVisible(false)
        );
    }

    showScoreFlash(losingPlayer) {
        this.scoreEffects.forEach((effect, p) =>
            effect.setVisible(p === losingPlayer)
        );
    }

    hideScoreFlash() {
        this.scoreEffects.forEach((effect) => effect.setVisible(false));
    }

    spawnImpact(x, y) {
        const sprite = this.scene.add
            .sprite(x, y, 'impact0')
            .setDepth(Layer.impacts)
            .play('impact');
        sprite.once('animationcomplete', () => sprite.destroy());
    }

    update() {
        this.bats.forEach((bat) => bat.update());

        if (this.respawnTimer > 0) {
            this.respawnTimer--;
            if (this.respawnTimer === 0) {
                this.hideScoreFlash();
                this.bats[this.losingPlayer].setState(BAT_STATES.normal);
                this.ball = new Ball(this.scene, this.newDirection);
            }
            return;
        }

        this.ball.update();
        if (this.ball.isOut()) {
            this.scoringPlayer = this.ball.x < WIDTH ? 1 : 0;
            this.losingPlayer = 1 - this.scoringPlayer;
            this.newDirection = this.losingPlayer === 0 ? -1 : 1;
            this.scene.sound.play('scoreGoal');
            this.ball.ball.setVisible(false);
            this.bats[this.losingPlayer].setState(BAT_STATES['scored-against']);
            this.showScoreFlash(this.losingPlayer);
            this.respawnTimer = 60;
        }
    }
}

export default Game;