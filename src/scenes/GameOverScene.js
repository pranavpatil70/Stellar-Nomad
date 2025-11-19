import Phaser from 'phaser';

export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOverScene');
    }

    init(data) {
        this.score = data.score;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        this.add.text(width / 2, height / 4, 'GAME OVER', {
            font: '40px monospace',
            fill: '#ff0000'
        }).setOrigin(0.5);

        // Ship image
        this.add.image(width / 2, height / 2.5, 'player').setScale(0.1).setTint(0x555555);

        this.add.text(width / 2, height / 2, `Final Score: ${this.score}`, {
            font: '20px monospace',
            fill: '#ffffff'
        }).setOrigin(0.5);

        const retryButton = this.add.text(width / 2, height * 0.7, 'RETRY', {
            font: '30px monospace',
            fill: '#ffffff',
            backgroundColor: '#333333',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5).setInteractive();

        retryButton.on('pointerdown', () => {
            this.scene.start('GameScene', { level: 1 });
        });
    }
}
