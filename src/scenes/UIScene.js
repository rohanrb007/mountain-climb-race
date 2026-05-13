import Phaser from 'phaser';

export class UIScene extends Phaser.Scene {
    constructor() {
        super({ key: 'UIScene', active: false });
    }

    create() {
        const { width, height } = this.scale;

        // Top HUD
        this.add.rectangle(0, 0, width, 60, 0x000000, 0.5).setOrigin(0);

        // Coins
        this.add.image(30, 30, 'coin').setScale(0.8);
        this.coinText = this.add.text(60, 30, '0', { fontSize: '28px', fontFamily: 'Arial', color: '#ffdd00', fontStyle: 'bold' }).setOrigin(0, 0.5);

        // Distance
        this.distanceText = this.add.text(width / 2, 30, '0m', { fontSize: '28px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold' }).setOrigin(0.5);

        // Speedometer
        this.speedText = this.add.text(width - 150, 30, '0 KM/H', { fontSize: '24px', fontFamily: 'Arial', color: '#00e5ff', fontStyle: 'bold' }).setOrigin(0, 0.5);

        // Fuel Bar
        this.add.text(20, 80, 'FUEL', { fontSize: '16px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold' });
        this.add.rectangle(70, 88, 204, 24, 0x333333).setOrigin(0, 0.5);
        this.fuelBar = this.add.rectangle(72, 88, 200, 20, 0xee2222).setOrigin(0, 0.5);

        // Mobile Controls overlay (if touch is enabled, but we'll show them anyway for testing)
        // Left - Brake
        this.brakeBtn = this.add.circle(80, height - 80, 50, 0xaa0000, 0.6).setInteractive();
        this.add.text(80, height - 80, 'BRAKE', { fontSize: '16px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);

        // Right - Gas
        this.gasBtn = this.add.circle(width - 80, height - 80, 50, 0x00aa00, 0.6).setInteractive();
        this.add.text(width - 80, height - 80, 'GAS', { fontSize: '16px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);

        // Combo Text
        this.comboText = this.add.text(width / 2, height * 0.3, '', {
            fontSize: '48px',
            fontFamily: 'Impact',
            color: '#ff00ff',
            stroke: '#ffffff',
            strokeThickness: 6,
            shadow: { color: '#ff00ff', blur: 15, fill: true }
        }).setOrigin(0.5).setAlpha(0);

        // Input state to communicate with GameScene
        this.inputs = {
            gas: false,
            brake: false
        };

        this.gasBtn.on('pointerdown', () => this.inputs.gas = true);
        this.gasBtn.on('pointerup', () => this.inputs.gas = false);
        this.gasBtn.on('pointerout', () => this.inputs.gas = false);

        this.brakeBtn.on('pointerdown', () => this.inputs.brake = true);
        this.brakeBtn.on('pointerup', () => this.inputs.brake = false);
        this.brakeBtn.on('pointerout', () => this.inputs.brake = false);

        const gameScene = this.scene.get('GameScene');
        gameScene.events.on('updateUI', this.updateUI, this);
        gameScene.events.on('showCombo', this.showCombo, this);
    }

    updateUI(data) {
        this.coinText.setText(data.coins);
        this.distanceText.setText(Math.floor(data.distance) + 'm');
        this.speedText.setText(Math.floor(data.speed) + ' KM/H');
        
        // Update Fuel Bar
        const fuelPercent = Math.max(0, data.fuel / 100);
        this.fuelBar.width = 200 * fuelPercent;
        if (fuelPercent < 0.2) {
            this.fuelBar.fillColor = 0xff0000;
        } else {
            this.fuelBar.fillColor = 0xee2222;
        }
    }

    showCombo(text) {
        this.comboText.setText(text);
        this.comboText.setAlpha(1);
        this.comboText.setScale(0.5);
        
        this.tweens.add({
            targets: this.comboText,
            scale: 1.2,
            duration: 300,
            yoyo: true,
            ease: 'Back.easeOut'
        });

        this.tweens.add({
            targets: this.comboText,
            alpha: 0,
            delay: 1000,
            duration: 500
        });
    }
}
