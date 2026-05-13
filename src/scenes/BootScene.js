import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        // We will generate our own high-quality graphical assets programmatically
        this.generateAssets();
    }

    create() {
        document.getElementById('loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
        }, 500);

        this.scene.start('MenuScene');
    }

    generateAssets() {
        // Generate wheel texture
        const wheelCtx = document.createElement('canvas');
        wheelCtx.width = 64; wheelCtx.height = 64;
        const wCtx = wheelCtx.getContext('2d');
        // Tire
        wCtx.fillStyle = '#111';
        wCtx.beginPath(); wCtx.arc(32, 32, 32, 0, Math.PI * 2); wCtx.fill();
        // Rim
        wCtx.fillStyle = '#ddd';
        wCtx.beginPath(); wCtx.arc(32, 32, 20, 0, Math.PI * 2); wCtx.fill();
        // Spokes
        wCtx.strokeStyle = '#888';
        wCtx.lineWidth = 4;
        for (let i = 0; i < 6; i++) {
            wCtx.beginPath();
            wCtx.moveTo(32, 32);
            wCtx.lineTo(32 + Math.cos(i * Math.PI / 3) * 20, 32 + Math.sin(i * Math.PI / 3) * 20);
            wCtx.stroke();
        }
        // Center hub
        wCtx.fillStyle = '#ff3300';
        wCtx.beginPath(); wCtx.arc(32, 32, 6, 0, Math.PI * 2); wCtx.fill();
        // Add tire treads
        wCtx.strokeStyle = '#000';
        wCtx.lineWidth = 2;
        for (let i = 0; i < 16; i++) {
            wCtx.beginPath();
            wCtx.moveTo(32 + Math.cos(i * Math.PI / 8) * 32, 32 + Math.sin(i * Math.PI / 8) * 32);
            wCtx.lineTo(32 + Math.cos(i * Math.PI / 8) * 28, 32 + Math.sin(i * Math.PI / 8) * 28);
            wCtx.stroke();
        }
        this.textures.addCanvas('wheel', wheelCtx);

        // Generate Chassis texture
        const chassisCtx = document.createElement('canvas');
        chassisCtx.width = 160; chassisCtx.height = 80;
        const cCtx = chassisCtx.getContext('2d');
        // Body
        cCtx.fillStyle = '#ff2222';
        cCtx.beginPath();
        cCtx.roundRect(10, 30, 140, 40, 10);
        cCtx.fill();
        // Cabin
        cCtx.fillStyle = '#111';
        cCtx.beginPath();
        cCtx.roundRect(40, 10, 60, 30, [10, 10, 0, 0]);
        cCtx.fill();
        // Window
        cCtx.fillStyle = '#88ccff';
        cCtx.beginPath();
        cCtx.roundRect(45, 15, 50, 20, [5, 5, 0, 0]);
        cCtx.fill();
        // Headlight
        cCtx.fillStyle = '#ffffbb';
        cCtx.beginPath();
        cCtx.arc(145, 50, 5, 0, Math.PI * 2);
        cCtx.fill();
        this.textures.addCanvas('chassis', chassisCtx);

        // Generate Coin
        const coinCtx = document.createElement('canvas');
        coinCtx.width = 40; coinCtx.height = 40;
        const oCtx = coinCtx.getContext('2d');
        oCtx.fillStyle = '#ffdd00';
        oCtx.beginPath(); oCtx.arc(20, 20, 18, 0, Math.PI * 2); oCtx.fill();
        oCtx.strokeStyle = '#b8860b';
        oCtx.lineWidth = 4;
        oCtx.beginPath(); oCtx.arc(20, 20, 14, 0, Math.PI * 2); oCtx.stroke();
        oCtx.fillStyle = '#b8860b';
        oCtx.font = "bold 20px Arial";
        oCtx.textAlign = "center";
        oCtx.textBaseline = "middle";
        oCtx.fillText("$", 20, 20);
        this.textures.addCanvas('coin', coinCtx);

        // Generate Fuel
        const fuelCtx = document.createElement('canvas');
        fuelCtx.width = 40; fuelCtx.height = 40;
        const fCtx = fuelCtx.getContext('2d');
        fCtx.fillStyle = '#ee2222';
        fCtx.beginPath(); fCtx.roundRect(5, 10, 30, 25, 4); fCtx.fill();
        fCtx.fillStyle = '#444';
        fCtx.fillRect(15, 5, 10, 5);
        fCtx.fillStyle = '#fff';
        fCtx.font = "bold 12px Arial";
        fCtx.textAlign = "center";
        fCtx.fillText("GAS", 20, 25);
        this.textures.addCanvas('fuel', fuelCtx);
        
        // Generate dirt particle
        const pCtx = document.createElement('canvas');
        pCtx.width = 16; pCtx.height = 16;
        const ppCtx = pCtx.getContext('2d');
        ppCtx.fillStyle = '#8b4513';
        ppCtx.beginPath(); ppCtx.arc(8, 8, 6, 0, Math.PI*2); ppCtx.fill();
        this.textures.addCanvas('particle', pCtx);
    }
}
