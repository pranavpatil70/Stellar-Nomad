import Phaser from 'phaser';

export default class PreloadScene extends Phaser.Scene {
    constructor() {
        super('PreloadScene');
    }

    preload() {
        // Create a simple loading bar
        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(240, 270, 320, 50);

        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        const loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 50,
            text: 'Loading...',
            style: {
                font: '20px monospace',
                fill: '#ffffff'
            }
        });
        loadingText.setOrigin(0.5, 0.5);

        this.load.on('progress', function (value) {
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(250, 280, 300 * value, 30);
        });

        this.load.on('complete', function () {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
        });

        // Load Assets
        this.load.image('player', 'assets/images/player_ship.png');
        this.load.image('earth', 'assets/images/earth.png');
        this.load.image('enemy_ship', 'assets/images/enemy_ship.png');
        this.load.image('boss_ship', 'assets/images/boss_ship.png');
        this.load.image('title_screen', 'assets/images/title_screen.png');
        this.load.image('portal', 'assets/images/portal.png');
        this.load.image('second_earth', 'assets/images/second_earth.png');
        this.load.image('stardust', 'assets/images/stardust.png');
        this.load.image('bullet', 'assets/images/bullet.png');
        this.load.image('star', 'assets/images/star.png');
    }

    create() {
        this.scene.start('MenuScene');
    }

    createPlaceholderAssets() {
        // No longer needed as we have images for everything
    }
}
