import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        // Initialize Player Stats in Registry
        this.registry.set('fireRate', 200);
        this.registry.set('damage', 1);
        this.registry.set('speed', 300); // Not currently used for direct movement but good to have
        this.registry.set('currency', 0);
        this.registry.set('level', 1);

        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Background Image
        this.add.image(width / 2, height / 2, 'title_screen').setDisplaySize(width, height);

        // Title Text (Optional, if image has text)
        // this.add.text(width / 2, height / 3, 'STELLAR NOMAD', { ... });

        const playButton = this.add.text(width / 2, height / 2, 'PLAY', {
            font: '30px monospace',
            fill: '#00ff00'
        }).setOrigin(0.5).setInteractive();

        playButton.on('pointerdown', () => {
            this.scene.start('StoryScene');
        });

        playButton.on('pointerover', () => {
            playButton.setStyle({ fill: '#ff0' });
        });

        playButton.on('pointerout', () => {
            playButton.setStyle({ fill: '#0f0' });
        });
    }
}
