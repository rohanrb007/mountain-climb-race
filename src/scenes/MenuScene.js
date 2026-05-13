import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        const { width, height } = this.scale;

        // Background
        this.add.rectangle(0, 0, width, height, 0x0a0a20).setOrigin(0);
        
        // Stars/Particles
        for(let i=0; i<100; i++) {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);
            this.add.circle(x, y, Phaser.Math.FloatBetween(0.5, 2), 0xffffff, Phaser.Math.FloatBetween(0.1, 0.8));
        }

        // Title
        this.add.text(width / 2, height * 0.3, 'MOUNTAIN\nCLIMB RACE', {
            fontSize: '64px',
            fontFamily: 'Impact, sans-serif',
            color: '#00e5ff',
            align: 'center',
            stroke: '#005577',
            strokeThickness: 8,
            shadow: { offsetX: 0, offsetY: 0, color: '#00e5ff', blur: 20, fill: true }
        }).setOrigin(0.5);

        // Vehicle Preview (Static)
        const vContainer = this.add.container(width / 2, height * 0.55);
        const chassis = this.add.image(0, 0, 'chassis').setScale(1.5);
        const wheel1 = this.add.image(-50, 40, 'wheel').setScale(1.5);
        const wheel2 = this.add.image(50, 40, 'wheel').setScale(1.5);
        vContainer.add([chassis, wheel1, wheel2]);

        this.tweens.add({
            targets: vContainer,
            y: height * 0.53,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Play Button
        const playBtn = this.add.rectangle(width / 2, height * 0.8, 250, 80, 0xff0055, 1)
            .setInteractive({ useHandCursor: true })
            .setOrigin(0.5);
        
        const playText = this.add.text(width / 2, height * 0.8, 'RACE NOW', {
            fontSize: '32px',
            fontFamily: 'Arial, sans-serif',
            fontStyle: 'bold',
            color: '#ffffff'
        }).setOrigin(0.5);

        playBtn.on('pointerover', () => {
            playBtn.fillColor = 0xff3377;
            this.tweens.add({ targets: playBtn, scaleX: 1.1, scaleY: 1.1, duration: 200 });
            this.tweens.add({ targets: playText, scaleX: 1.1, scaleY: 1.1, duration: 200 });
        });

        playBtn.on('pointerout', () => {
            playBtn.fillColor = 0xff0055;
            this.tweens.add({ targets: playBtn, scaleX: 1, scaleY: 1, duration: 200 });
            this.tweens.add({ targets: playText, scaleX: 1, scaleY: 1, duration: 200 });
        });

        playBtn.on('pointerdown', () => {
            this.cameras.main.fadeOut(500, 0, 0, 0);
            this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
                this.scene.start('GameScene');
                this.scene.start('UIScene');
                this.scene.bringToTop('UIScene');
            });
        });
    }
}
