import Phaser from 'phaser';

export class CollectiblesManager {
    constructor(scene) {
        this.scene = scene;
        this.coins = [];
        this.fuels = [];
        
        // Setup collision categories
        this.collectibleCategory = this.scene.matter.world.nextCategory();
        this.vehicleCategory = this.scene.matter.world.nextCategory();
    }

    spawnBatch(x, y) {
        const type = Math.random() > 0.8 ? 'fuel' : 'coin';
        
        if (type === 'coin') {
            for (let i = 0; i < 5; i++) {
                const coin = this.scene.matter.add.image(x + (i * 60), y - Math.sin(i) * 50, 'coin', null, {
                    isSensor: true,
                    isStatic: true,
                    label: 'coin'
                });
                
                // Add simple floating animation
                this.scene.tweens.add({
                    targets: coin,
                    y: coin.y - 10,
                    duration: 1000,
                    yoyo: true,
                    repeat: -1
                });
                
                this.coins.push(coin);
            }
        } else {
            const fuel = this.scene.matter.add.image(x, y, 'fuel', null, {
                isSensor: true,
                isStatic: true,
                label: 'fuel'
            });
            this.fuels.push(fuel);
        }
    }

    collect(bodyA, bodyB, callback) {
        // bodyA is assumed to be vehicle part, bodyB is collectible
        let collectible = bodyB.gameObject;
        if (!collectible) return;

        if (bodyB.label === 'coin') {
            this.scene.matter.world.remove(bodyB);
            collectible.destroy();
            callback('coin');
            
            // Remove from array
            this.coins = this.coins.filter(c => c !== collectible);
        } else if (bodyB.label === 'fuel') {
            this.scene.matter.world.remove(bodyB);
            collectible.destroy();
            callback('fuel');
            
            this.fuels = this.fuels.filter(f => f !== collectible);
        }
    }
}
