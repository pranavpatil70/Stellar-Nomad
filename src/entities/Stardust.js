import Phaser from 'phaser';

export default class Stardust extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'stardust');
        this.setScale(0.03);
    }

    spawn(x, y) {
        this.body.reset(x, y);
        this.setActive(true);
        this.setVisible(true);
        this.setVelocityY(100); // Drifts down slowly
        this.setVelocityX(Phaser.Math.Between(-50, 50)); // Slight drift
    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);

        if (this.y >= this.scene.scale.height + 32) {
            this.setActive(false);
            this.setVisible(false);
        }
    }
}
