import Phaser from 'phaser';

export class Vehicle {
    constructor(scene, x, y) {
        this.scene = scene;
        
        const Group = Phaser.Physics.Matter.Matter.Body.nextGroup(true);

        // Chassis body
        this.chassis = scene.matter.add.image(x, y, 'chassis', null, {
            mass: 30,
            friction: 0.5,
            restitution: 0.2,
            collisionFilter: { group: Group },
            render: { sprite: { xOffset: 0, yOffset: 0 } }
        });

        // Wheel properties
        const wheelOptions = {
            mass: 5,
            friction: 0.9,
            restitution: 0.1,
            frictionAir: 0.01,
            density: 0.05,
            collisionFilter: { group: Group },
            circleRadius: 28
        };

        // Create Wheels
        this.wheel1 = scene.matter.add.image(x - 50, y + 40, 'wheel', null, wheelOptions);
        this.wheel2 = scene.matter.add.image(x + 50, y + 40, 'wheel', null, wheelOptions);

        // Suspension Springs
        // Connect wheel1 to chassis
        scene.matter.add.constraint(this.chassis, this.wheel1, 60, 0.4, {
            pointA: { x: -50, y: 10 },
            render: { visible: false }
        });
        
        // Dampers for wheel1
        scene.matter.add.constraint(this.chassis, this.wheel1, 70, 0.1, {
            pointA: { x: -60, y: -10 },
            render: { visible: false }
        });

        // Connect wheel2 to chassis
        scene.matter.add.constraint(this.chassis, this.wheel2, 60, 0.4, {
            pointA: { x: 50, y: 10 },
            render: { visible: false }
        });

        // Dampers for wheel2
        scene.matter.add.constraint(this.chassis, this.wheel2, 70, 0.1, {
            pointA: { x: 60, y: -10 },
            render: { visible: false }
        });

        this.speed = 0;
        this.maxSpeed = 25;
        this.torque = 0.08;
    }

    accelerate() {
        const body = this.wheel2.body;
        if (body.angularVelocity < this.maxSpeed) {
            Phaser.Physics.Matter.Matter.Body.setAngularVelocity(body, body.angularVelocity + this.torque);
        }
        // Also apply to front wheel for 4WD
        const frontBody = this.wheel1.body;
        if (frontBody.angularVelocity < this.maxSpeed) {
            Phaser.Physics.Matter.Matter.Body.setAngularVelocity(frontBody, frontBody.angularVelocity + this.torque);
        }
    }

    brake() {
        const body = this.wheel2.body;
        if (body.angularVelocity > -this.maxSpeed) {
            Phaser.Physics.Matter.Matter.Body.setAngularVelocity(body, body.angularVelocity - this.torque);
        }
        const frontBody = this.wheel1.body;
        if (frontBody.angularVelocity > -this.maxSpeed) {
            Phaser.Physics.Matter.Matter.Body.setAngularVelocity(frontBody, frontBody.angularVelocity - this.torque);
        }
    }

    rotateAir(dir) {
        // -1 for backflip, 1 for frontflip
        Phaser.Physics.Matter.Matter.Body.setAngularVelocity(this.chassis.body, this.chassis.body.angularVelocity + (dir * 0.02));
    }

    getSpeed() {
        return Math.abs(this.chassis.body.velocity.x * 10);
    }

    isFlipped() {
        // Return true if chassis is upside down and touching the ground
        const angle = this.chassis.angle;
        return (angle > 90 || angle < -90);
    }
}
