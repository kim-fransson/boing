import { BALL_RESPAWN_DELAY_MS, MAX_SCORE, WIDTH } from "./constants";
import { Ball, Bat, BAT_STATES, Score } from "./entities";
import { Layer } from "./layers";

class Game {
    /**
     * @param {Phaser.Scene} scene 
     */
    constructor(scene, controls = [], isAttractMode = false) {
        this.scene = scene;
        this.bats = [new Bat(scene, 0, controls[0]), new Bat(scene, 1, controls[1])];
        this.ball = new Ball(scene);
        this.waitingForBallRespawn = false;
        this.scores = [
            new Score(this.scene, 0, 0),
            new Score(this.scene, 0, 1),
        ];
        this.aiOffset = 0;
        this.isAttractMode = isAttractMode;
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

    onBallScored() {
        const scoringPlayer = this.ball.x < WIDTH ? 1 : 0;
        const losingPlayer = 1 - scoringPlayer;
        const newDirection = losingPlayer === 0 ? -1 : 1;

        this.scores[scoringPlayer].setScore(this.scores[scoringPlayer].score + 1);
        !this.isAttractMode && this.scene.sound.play('scoreGoal');
        this.ball.ball.setVisible(false);
        this.bats[losingPlayer].setState(BAT_STATES['scored-against']);
        this.showScoreFlash(losingPlayer);
        this.waitingForBallRespawn = true;


        this.scene.time.delayedCall(
            BALL_RESPAWN_DELAY_MS,
            () => this.respawnBall(losingPlayer, newDirection),
            [],
            this
        );


    }

    respawnBall(losingPlayer, newDirection) {
        const scoringPlayer = 1 - losingPlayer;
        this.waitingForBallRespawn = false;


        const scoringPlayerScore = this.scores[scoringPlayer].score;
        const losingPlayerScore = this.scores[losingPlayer].score;

        const scoreDifference = Math.abs(scoringPlayerScore - losingPlayerScore);

        const isGameOver = (scoringPlayerScore >= MAX_SCORE && scoreDifference >= 2) && !this.isAttractMode;
        if (isGameOver) {
            this.scene.showGameOver();
        } else {
            this.hideScoreFlash();
            this.bats[losingPlayer].setState(BAT_STATES.normal);
            this.scores[scoringPlayer].display();
            this.ball = new Ball(this.scene, newDirection);
        }
    }

    update() {
        this.bats.forEach((bat) => bat.update());

        if (this.waitingForBallRespawn) {
            return;
        }

        this.ball.update();
        if (this.ball.isOut()) {
            this.onBallScored();
        }
    }
}

export default Game;