import Phaser from 'phaser';
import { Vehicle } from '../entities/Vehicle.js';
import { TerrainGenerator } from '../systems/TerrainGenerator.js';
import { CollectiblesManager } from '../systems/CollectiblesManager.js';
import { VFXManager } from '../systems/VFXManager.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    create() {
        this.matter.world.setBounds(0, -2000, 1000000, 4000, 200, true, true, false, true);

        // Background
        this.cameras.main.setBackgroundColor('#87ceeb');

        // Systems setup
        this.collectiblesManager = new CollectiblesManager(this);
        this.terrain = new TerrainGenerator(this);
        this.vfx = new VFXManager(this);
        
        // Spawn Vehicle
        this.vehicle = new Vehicle(this, 300, 100);

        // Camera
        this.cameras.main.startFollow(this.vehicle.chassis, false, 0.1, 0.1);
        this.cameras.main.setZoom(0.8);
        this.cameras.main.setFollowOffset(0, 100);

        // Input
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE
        });

        // Game State
        this.gameState = {
            coins: 0,
            fuel: 100,
            distance: 0,
            isGameOver: false,
            speed: 0,
            airTime: 0,
            lastAngle: 0,
            flipRotations: 0
        };

        // UI Reference
        this.uiScene = this.scene.get('UIScene');

        // Collisions
        this.matter.world.on('collisionstart', (event) => {
            for (let i = 0; i < event.pairs.length; i++) {
                const bodyA = event.pairs[i].bodyA;
                const bodyB = event.pairs[i].bodyB;

                if (bodyB.label === 'coin' || bodyB.label === 'fuel') {
                    this.collectiblesManager.collect(bodyA, bodyB, (type) => {
                        if (type === 'coin') this.gameState.coins += 10;
                        if (type === 'fuel') this.gameState.fuel = Math.min(100, this.gameState.fuel + 30);
                    });
                }
            }
        });
        
        // Air time tracking
        this.matter.world.on('beforeupdate', () => {
             // Basic touch check. In a full game, checking exact wheel touch points is better
        });
    }

    update(time, delta) {
        if (this.gameState.isGameOver) return;

        // Controls
        const inputs = this.uiScene.inputs;
        let isAccelerating = false;

        if (this.cursors.right.isDown || this.wasd.right.isDown || inputs.gas) {
            this.vehicle.accelerate();
            isAccelerating = true;
            this.vfx.emitDirt(this.vehicle.wheel2.x, this.vehicle.wheel2.y + 20);
        } else if (this.cursors.left.isDown || this.wasd.left.isDown || inputs.brake) {
            this.vehicle.brake();
            this.vfx.emitDirt(this.vehicle.wheel1.x, this.vehicle.wheel1.y + 20, true);
        }

        // Air rotation (tilt)
        if (this.cursors.up.isDown || this.wasd.up.isDown) {
            this.vehicle.rotateAir(-1);
        } else if (this.cursors.down.isDown || this.wasd.down.isDown) {
            this.vehicle.rotateAir(1);
        }

        // Update terrain
        this.terrain.update(this.cameras.main.scrollX);

        // Update state
        this.gameState.speed = this.vehicle.getSpeed();
        this.gameState.distance = Math.max(this.gameState.distance, this.vehicle.chassis.x / 100);
        
        // Fuel consumption
        if (isAccelerating) {
            this.gameState.fuel -= (0.05 * (delta / 16));
        } else {
            this.gameState.fuel -= (0.01 * (delta / 16));
        }

        // Send data to UI
        this.events.emit('updateUI', this.gameState);

        // Check Game Over
        if (this.gameState.fuel <= 0 || this.vehicle.isFlipped()) {
            this.gameOver();
        }
    }

    gameOver() {
        this.gameState.isGameOver = true;
        this.cameras.main.shake(500, 0.02);
        this.events.emit('showCombo', 'GAME OVER!');
        
        setTimeout(() => {
            this.scene.stop('UIScene');
            this.scene.start('MenuScene');
        }, 3000);
    }
}
