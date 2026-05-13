import Phaser from 'phaser';

export class VFXManager {
    constructor(scene) {
        this.scene = scene;
        
        this.dirtParticles = this.scene.add.particles(0, 0, 'particle', {
            speed: { min: 50, max: 200 },
            angle: { min: 210, max: 330 },
            scale: { start: 0.5, end: 0 },
            lifespan: 500,
            gravityY: 300,
            emitting: false
        });
    }

    emitDirt(x, y, isReverse = false) {
        this.dirtParticles.emitParticleAt(x, y);
    }
}
