import {
    BALL_INITIAL_DX,
    BALL_INITIAL_DY,
    BALL_INITIAL_SPEED,
    BALL_SPEED_INCREMENT,
    BALL_WALL_DISTANCE,
    BAT_HALF_HEIGHT,
    BAT_HEIGHT,
    HALF_HEIGHT,
    HALF_WIDTH,
    PLAY_AREA,
    WIDTH,
} from "../constants";
import { Layer } from "../layers";
import { normalize } from "../utils";

export class Ball {
    constructor(scene, dx = BALL_INITIAL_DX, dy = BALL_INITIAL_DY) {
        this.scene = scene;
        this.x = HALF_WIDTH;
        this.y = HALF_HEIGHT;
        this.speed = BALL_INITIAL_SPEED;
        this.dx = dx;
        this.dy = dy;

        this.ball = this.scene.add.image(this.x, this.y, 'ball').setDepth(Layer.ball);
    }

    isOut() {
        return this.x < 0 || this.x > WIDTH;
    }

    update() {
        for (let i = 0; i < this.speed; i++) {
            const originalX = this.x;
            this.x += this.dx;
            this.y += this.dy;

            const crossedBatPlane =
                Math.abs(this.x - HALF_WIDTH) >= PLAY_AREA &&
                Math.abs(originalX - HALF_WIDTH) < PLAY_AREA;

            if (crossedBatPlane) {
                let newDirX;
                let bat;
                if (this.x < HALF_WIDTH) {
                    newDirX = 1;
                    bat = this.scene.game.bats[0];
                } else {
                    newDirX = -1;
                    bat = this.scene.game.bats[1];
                }

                const differenceY = this.y - bat.y;
                const isBatCollision = differenceY > -BAT_HALF_HEIGHT && differenceY < BAT_HALF_HEIGHT;

                if (isBatCollision) {
                    this.scene.game.aiOffset = Math.floor(Math.random() * 21 - 10);
                    bat.onBallHit();
                    this.scene.game.spawnImpact(this.x - newDirX * 10, this.y);

                    this.dx = -this.dx;
                    this.dy = differenceY / BAT_HEIGHT;
                    this.dy = Math.min(Math.max(this.dy, -1), 1);
                    this.speed += BALL_SPEED_INCREMENT;
                    [this.dx, this.dy] = normalize(this.dx, this.dy);

                    const hitVariant = Math.floor(Math.random() * 5);
                    !this.scene.game.isAttractMode && this.scene.sound.play(`hit${hitVariant}`);

                    if (this.scene.game.isAttractMode) {
                        continue;
                    }
                    else if (this.speed <= 10) {
                        this.scene.sound.play('hitSlow');
                    } else if (this.speed <= 12) {
                        this.scene.sound.play('hitMedium');
                    } else if (this.speed <= 16) {
                        this.scene.sound.play('hitFast');
                    } else {
                        this.scene.sound.play('hitVeryFast');
                    }
                }
            }

            if (Math.abs(this.y - HALF_HEIGHT) > BALL_WALL_DISTANCE) {
                this.dy = -this.dy;
                this.y += this.dy;
                this.scene.game.spawnImpact(this.x, this.y);
                if (!this.scene.game.isAttractMode) {
                    this.scene.sound.play('bounceSynth');
                    const bounceVariant = Math.floor(Math.random() * 5);
                    this.scene.sound.play(`bounce${bounceVariant}`);
                }
            }
        }

        if (this.isOut()) {
            return;
        }

        this.ball.setPosition(this.x, this.y);
    }
}