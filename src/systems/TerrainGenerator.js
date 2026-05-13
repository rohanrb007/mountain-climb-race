import Phaser from 'phaser';

export class TerrainGenerator {
    constructor(scene) {
        this.scene = scene;
        this.chunkWidth = 2000;
        this.lastX = 0;
        this.lastY = 400;
        
        // Physics collision group for terrain
        this.terrainCollisionGroup = Phaser.Physics.Matter.Matter.Body.nextGroup(true);
        
        this.graphics = this.scene.add.graphics();
        this.terrainBodies = [];
        this.noiseOffset = 0;
        
        // Generate initial chunks
        this.generateChunk();
        this.generateChunk();
    }

    generateChunk() {
        const points = [];
        const numPoints = 20;
        const segmentWidth = this.chunkWidth / numPoints;

        points.push({ x: this.lastX, y: this.lastY });

        for (let i = 1; i <= numPoints; i++) {
            this.lastX += segmentWidth;
            
            // Procedural generation using sine waves to simulate terrain
            const wave1 = Math.sin(this.lastX * 0.002) * 150;
            const wave2 = Math.sin(this.lastX * 0.005) * 50;
            const noise = (Math.random() - 0.5) * 20; // Small bumps
            
            // Add a slope bias (gradually go up or down)
            const slope = Math.sin(this.lastX * 0.0005) * 100;
            
            this.lastY = 400 + wave1 + wave2 + noise - slope;
            points.push({ x: this.lastX, y: this.lastY });
        }

        // Draw and create physics bodies
        this.graphics.lineStyle(6, 0x228B22);
        this.graphics.fillStyle(0x8B4513, 1);
        
        this.graphics.beginPath();
        this.graphics.moveTo(points[0].x, points[0].y);

        for (let i = 1; i < points.length; i++) {
            const p1 = points[i-1];
            const p2 = points[i];
            
            this.graphics.lineTo(p2.x, p2.y);
            
            // Create a static physics body for the segment
            const midX = (p1.x + p2.x) / 2;
            const midY = (p1.y + p2.y) / 2;
            const length = Phaser.Math.Distance.Between(p1.x, p1.y, p2.x, p2.y);
            const angle = Phaser.Math.Angle.Between(p1.x, p1.y, p2.x, p2.y);
            
            const body = this.scene.matter.add.rectangle(midX, midY, length + 2, 20, {
                isStatic: true,
                angle: angle,
                friction: 0.9,
                restitution: 0.1
            });
            this.terrainBodies.push(body);
        }
        
        // Fill underneath the terrain
        this.graphics.lineTo(points[points.length - 1].x, 2000);
        this.graphics.lineTo(points[0].x, 2000);
        this.graphics.closePath();
        this.graphics.fillPath();
        this.graphics.strokePath();

        // Spawn Collectibles occasionally
        if (Math.random() > 0.3) {
            this.scene.collectiblesManager.spawnBatch(points[Math.floor(numPoints/2)].x, points[Math.floor(numPoints/2)].y - 100);
        }
    }

    update(cameraX) {
        // If camera is getting close to the end of the generated terrain, generate more
        if (cameraX + this.chunkWidth > this.lastX) {
            this.generateChunk();
        }

        // Cleanup old bodies (optimization)
        if (this.terrainBodies.length > 200) {
            const toRemove = this.terrainBodies.splice(0, 50);
            toRemove.forEach(body => {
                this.scene.matter.world.remove(body);
            });
            // Note: In a real AAA game, we would also clear the graphics and redraw only the visible part,
            // but for this prototype, adding bodies is fine since it's endless.
        }
    }
}
