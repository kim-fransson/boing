import {
    BALL_INITIAL_DX,
    BALL_INITIAL_DY,
    BALL_INITIAL_SPEED,
    BALL_WALL_DISTANCE,
    HALF_HEIGHT,
    HALF_WIDTH,
} from "../constants";
import { Layer } from "../layers";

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

    update() {
        for (let i = 0; i < this.speed; i++) {
            this.x += this.dx;
            this.y += this.dy;
        }


        if (Math.abs(this.y - HALF_HEIGHT) > BALL_WALL_DISTANCE) {
            this.dy = -this.dy;
            this.y += this.dy;
        }
        this.ball.setPosition(this.x, this.y);
    }
}