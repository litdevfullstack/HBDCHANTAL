const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

let particles = [];
// Paleta K-pop brillante: neón rosa, cian, morado y blanco estelar
const colors = ['#ff007f', '#00f0ff', '#9b5de5', '#ffffff', '#ff54b0'];

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

class Confetti {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * -50 - 20; // Aparecen arriba de la pantalla
        this.size = Math.random() * 6 + 4;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.shape = Math.random() > 0.4 ? 'circle' : 'square';
        this.speedX = Math.random() * 1.5 - 0.75; // Movimiento lateral suave
        this.speedY = Math.random() * 2 + 1.5;   // Velocidad de caída sutil
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        
        ctx.beginPath();
        if (this.shape === 'circle') {
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        }
        ctx.restore();
    }
}

// Genera confeti de fondo de forma constante y fluida
function manageConfetti() {
    if (particles.length < 70) { // Cantidad moderada para que no sature visualmente
        particles.push(new Confetti());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    manageConfetti();
    
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        
        // Eliminar cuando caen al fondo
        if (particles[i].y > height) {
            particles.splice(i, 1);
        }
    }
    
    requestAnimationFrame(animate);
}

// Iniciar animación
animate();