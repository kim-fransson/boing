import { SCORE_BASE_X, SCORE_DIGIT_GAP, SCORE_PLAYER_OFFSET, SCORE_Y } from "../constants";
import { Layer } from "../layers";

const SCORE_COLORS = {
    grey: 0,
    player: {
        0: 2, // green
        1: 1, // blue
    },
};

const DIGIT_SLOTS = 2;

export class Score {
    constructor(scene, score = 0, player) {
        this.scene = scene;
        this.score = score;
        this.player = player;

        this.x = player === 0 ? SCORE_BASE_X : SCORE_BASE_X + SCORE_PLAYER_OFFSET;
        this.y = SCORE_Y;

        this.digitSprites = Array.from({ length: DIGIT_SLOTS }, (_, index) =>
            this.scene.add
                .image(this.x + index * SCORE_DIGIT_GAP, this.y, "digit00")
                .setOrigin(0, 0)
                .setDepth(Layer.score)
        );

        this.display();
    }

    setScore(score) {
        this.score = score;
        this.display(true);
    }

    display(hasScored = false) {
        const color = hasScored ? SCORE_COLORS.player[this.player] : SCORE_COLORS.grey;
        const digits = [Math.floor(this.score / 10), this.score % 10];

        this.digitSprites.forEach((sprite, index) => {
            const digit = digits[index];
            if (digit === undefined) {
                sprite.setVisible(false);
                return;
            }
            sprite.setVisible(true);
            sprite.setTexture(`digit${color}${digit}`);
        });
    }
}
