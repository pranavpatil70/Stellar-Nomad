import Phaser from 'phaser';

export default class UIScene extends Phaser.Scene {
    constructor() {
        super('UIScene');
    }

    create() {
        const width = this.cameras.main.width;

        this.scoreText = this.add.text(20, 20, 'Score: 0', {
            font: '20px monospace',
            fill: '#ffffff'
        });

        this.currencyText = this.add.text(50, 50, '0', {
            font: '20px monospace',
            fill: '#00ffff'
        });
        this.add.image(30, 60, 'stardust').setScale(0.03);

        this.healthText = this.add.text(width - 20, 50, 'HP: 3', {
            font: '20px monospace',
            fill: '#ff0000'
        }).setOrigin(1, 0);

        // Listen for events from GameScene
        const gameScene = this.scene.get('GameScene');
        gameScene.events.on('updateScore', (score) => {
            this.scoreText.setText('Score: ' + score);
        });
        gameScene.events.on('updateCurrency', (amount) => {
            this.currencyText.setText(amount);
        });
        gameScene.events.on('updateHealth', (health) => {
            this.healthText.setText('HP: ' + health);
        });
    }
}
