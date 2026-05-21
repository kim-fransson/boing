import { AI_SPEED, BAT_MARGIN, BAT_MAX_Y, BAT_MIN_Y, HALF_HEIGHT, HALF_WIDTH, WIDTH } from "../constants";
import { Layer } from "../layers";

export const BAT_STATES = {
    'normal': 0,
    'ball-hit': 1,
    'scored-against': 2,
}

export class Bat {
    constructor(scene, player, moveFunction) {
        this.state = BAT_STATES.normal;
        this.stateTimer = 0;
        this.scene = scene;
        this.player = player;
        this.x = player === 0 ? BAT_MARGIN : WIDTH - BAT_MARGIN;
        this.y = HALF_HEIGHT;
        this.bat = this.scene.add
            .image(this.x, this.y, `bat${this.player}${this.state}`)
            .setDepth(Layer.bats);

        if (moveFunction) {
            this.moveFunction = moveFunction;
        } else {
            this.moveFunction = this.aiMove.bind(this);
        }
    }

    setState(state, frames) {
        this.state = state;
        this.stateTimer = frames;
        this.applyTexture();
    }

    onBallHit() {
        this.setState(BAT_STATES['ball-hit'], 10);
    }


    applyTexture() {
        this.bat.setTexture(`bat${this.player}${this.state}`);
    }

    aiMove() {
        const distanceToBall = Math.abs(this.scene.game.ball.x - this.x);

        const targetY1 = HALF_HEIGHT;
        const targetY2 = this.scene.game.ball.y + this.scene.game.aiOffset;

        const weight1 = Math.min(1, distanceToBall / HALF_WIDTH);
        const weight2 = 1 - weight1;

        const targetY = (weight1 * targetY1) + (weight2 * targetY2);

        return Math.min(AI_SPEED, Math.max(-AI_SPEED, targetY - this.y));
    }

    update() {
        if (this.stateTimer > 0) {
            this.stateTimer--;
            if (this.stateTimer === 0) {
                this.setState(BAT_STATES.normal, 0);
            }
        }

        if (!this.moveFunction) {
            return;
        }

        const dy = this.moveFunction()

        this.y = Math.min(BAT_MAX_Y, Math.max(BAT_MIN_Y, this.y + dy));

        this.bat.setPosition(this.x, this.y);
    }
}
