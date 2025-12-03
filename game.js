// Game Constants
const TILE_SIZE = 32;
const GRID_WIDTH = 20;
const GRID_HEIGHT = 20;

// Tile Types
const TILES = {
    EMPTY: 0,
    WALL: 1,
    FLOOR: 2,
    PLAYER: 3,
    GOAL: 4,
    WATER: 5,
    TREE: 6,
    FLOWER: 7
};

// Game States
const GAME_STATES = {
    WAITING: 'waiting',
    SLIDING: 'sliding',
    VICTORY: 'victory'
};

// Directions
const DIRECTIONS = {
    UP: { x: 0, y: -1, name: 'up' },
    DOWN: { x: 0, y: 1, name: 'down' },
    LEFT: { x: -1, y: 0, name: 'left' },
    RIGHT: { x: 1, y: 0, name: 'right' }
};

// Level Definitions (sophisticated puzzles)
const LEVELS = [
    {
        name: "Tutorial",
        width: 15,
        height: 15,
        map: `
###############
#.............#
#.###.###.###.#
#.............#
#.###########.#
#.............#
#.###.###.###.#
#.....#.......#
#.###.#.#####.#
#.....#.......#
#.#####.#####.#
#.............#
#.###########.#
#..S.........G#
###############
        `,
        startX: 3,
        startY: 13,
        goalX: 13,
        goalY: 13,
        par: 8
    },
    {
        name: "The Corridor",
        width: 17,
        height: 15,
        map: `
#################
#...............#
#.#####.#####.#.#
#.#...#.#...#.#.#
#.#.S.#.#...#.#.#
#.#...#.#...#.#.#
#.#####.#####.#.#
#...............#
#.#############.#
#...............#
#.#####.#####.#.#
#.#...#.....#.#.#
#.#...#####.#.#.#
#.G.........#...#
#################
        `,
        startX: 4,
        startY: 4,
        goalX: 2,
        goalY: 13,
        par: 12
    },
    {
        name: "The Spiral",
        width: 17,
        height: 17,
        map: `
#################
#...............#
#.#############.#
#.#...........#.#
#.#.#########.#.#
#.#.#.......#.#.#
#.#.#.#####.#.#.#
#.#.#.#...#.#.#.#
#.#.#.#.G.#.#.#.#
#.#.#.#####.#.#.#
#.#.#.......#.#.#
#.#.#########.#.#
#.#...........#.#
#.#############.#
#S..............#
#################
#################
        `,
        startX: 1,
        startY: 14,
        goalX: 8,
        goalY: 8,
        par: 16
    },
    {
        name: "Cross Roads",
        width: 17,
        height: 17,
        map: `
#################
#.......#.......#
#.#####.#.#####.#
#.#...#...#...#.#
#.#.#.#####.#.#.#
#...#.......#...#
###.#########.###
#...#.......#...#
#.###.......###.#
#...#.......#...#
###.#########.###
#...#.......#...#
#.#.#.#####.#.#.#
#.#...#.S.#...#.#
#.#####.#.#####.#
#.......#......G#
#################
        `,
        startX: 8,
        startY: 13,
        goalX: 15,
        goalY: 15,
        par: 14
    },
    {
        name: "The Labyrinth",
        width: 19,
        height: 19,
        map: `
###################
#.................#
#.###.#########.#.#
#.#.#.#.......#.#.#
#.#.#.#.#####.#.#.#
#.#.#.#.#...#.#.#.#
#.#.#.#.#.#.#...#.#
#.#...#.#.#.###.#.#
#.#####.#.#...#.#.#
#.......#.###.#.#.#
#########.....#.#.#
#.............#.#.#
#.#############.#.#
#.#.............#.#
#.#.#############.#
#.#...S...........#
#.###############.#
#...............G.#
###################
        `,
        startX: 6,
        startY: 15,
        goalX: 16,
        goalY: 17,
        par: 20
    },
    {
        name: "The Zigzag",
        width: 15,
        height: 17,
        map: `
###############
#.............#
#.###########.#
#.#.........#.#
#.#.#######.#.#
#.#.#.....#.#.#
#.#.#.###.#.#.#
#...#.#.#.#...#
#####.#.#.#####
#...#.#.#.#...#
#.#.#.###.#.#.#
#.#.#.....#.#.#
#.#.#######.#.#
#.#.S.......#.#
#.###########.#
#..G..........#
###############
        `,
        startX: 4,
        startY: 13,
        goalX: 3,
        goalY: 15,
        par: 16
    },
    {
        name: "The Chamber",
        width: 19,
        height: 19,
        map: `
###################
#.................#
#.###.#######.###.#
#.#.#.#.....#.#.#.#
#.#.#.#.###.#.#.#.#
#.#...#.#.#.#...#.#
#.#####.#.#.#####.#
#.......#.#.......#
#.#######.#######.#
#.#.....#.#.....#.#
#.#.###.#.#.###.#.#
#.#.#.#...#.#.#.#.#
#.#.#.#####.#.#.#.#
#...#.......#...#.#
#.###########.###.#
#.#...........#...#
#.#.###########.#.#
#S..............#G#
###################
        `,
        startX: 1,
        startY: 17,
        goalX: 17,
        goalY: 17,
        par: 22
    },
    {
        name: "The Fortress",
        width: 19,
        height: 19,
        map: `
###################
#.................#
#.#############.#.#
#.#...........#.#.#
#.#.#########.#.#.#
#.#.#.......#.#.#.#
#.#.#.#####.#.#.#.#
#.#.#.#...#.#.#.#.#
#.#.#.#.#.#.#.#.#.#
#.#...#.#.#...#.#.#
#.#####.#.#####.#.#
#.......#.......#.#
#.#################
#.#...............#
#.#.#############.#
#...#S............#
#####.#############
#....G............#
###################
        `,
        startX: 5,
        startY: 15,
        goalX: 5,
        goalY: 17,
        par: 24
    }
];

// Game Class
class SlidingMazeGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentLevel = 0;
        this.gameState = GAME_STATES.WAITING;

        this.player = { x: 0, y: 0 };
        this.goal = { x: 0, y: 0 };
        this.grid = [];
        this.moves = 0;
        this.history = [];

        this.slideProgress = 0;
        this.slideSpeed = 8;
        this.slideFrom = { x: 0, y: 0 };
        this.slideTo = { x: 0, y: 0 };

        this.animFrame = 0;
        this.particles = [];

        this.setupEventListeners();
        this.loadLevel(this.currentLevel);
        this.gameLoop();
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.getElementById('resetBtn').addEventListener('click', () => this.resetLevel());
        document.getElementById('undoBtn').addEventListener('click', () => this.undoMove());
        document.getElementById('prevBtn').addEventListener('click', () => this.previousLevel());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextLevel());
        document.getElementById('modalNextBtn').addEventListener('click', () => this.modalNextLevel());
        document.getElementById('modalRetryBtn').addEventListener('click', () => this.modalRetry());
    }

    loadLevel(levelIndex) {
        if (levelIndex < 0 || levelIndex >= LEVELS.length) return;

        this.currentLevel = levelIndex;
        const level = LEVELS[levelIndex];

        this.grid = this.parseMap(level.map, level.width, level.height);
        this.player = { x: level.startX, y: level.startY };
        this.goal = { x: level.goalX, y: level.goalY };
        this.moves = 0;
        this.history = [];
        this.gameState = GAME_STATES.WAITING;
        this.particles = [];

        this.updateUI();
        this.centerCanvas(level.width, level.height);
    }

    parseMap(mapString, width, height) {
        const lines = mapString.trim().split('\n');
        const grid = [];

        for (let y = 0; y < height; y++) {
            grid[y] = [];
            const line = lines[y] || '';
            for (let x = 0; x < width; x++) {
                const char = line[x] || '#';
                if (char === '#') grid[y][x] = TILES.WALL;
                else if (char === '.') grid[y][x] = TILES.FLOOR;
                else if (char === 'S') grid[y][x] = TILES.FLOOR;
                else if (char === 'G') grid[y][x] = TILES.FLOOR;
                else grid[y][x] = TILES.FLOOR;
            }
        }

        return grid;
    }

    centerCanvas(width, height) {
        this.canvas.width = width * TILE_SIZE;
        this.canvas.height = height * TILE_SIZE;
    }

    handleKeyPress(e) {
        if (this.gameState !== GAME_STATES.WAITING) return;

        let direction = null;

        if (e.key === 'ArrowUp') {
            direction = DIRECTIONS.UP;
            e.preventDefault();
        } else if (e.key === 'ArrowDown') {
            direction = DIRECTIONS.DOWN;
            e.preventDefault();
        } else if (e.key === 'ArrowLeft') {
            direction = DIRECTIONS.LEFT;
            e.preventDefault();
        } else if (e.key === 'ArrowRight') {
            direction = DIRECTIONS.RIGHT;
            e.preventDefault();
        }

        if (direction) {
            this.startSlide(direction);
        }
    }

    startSlide(direction) {
        const targetPos = this.calculateSlideTarget(this.player, direction);

        if (targetPos.x === this.player.x && targetPos.y === this.player.y) {
            return;
        }

        this.history.push({ x: this.player.x, y: this.player.y });

        this.slideFrom = { x: this.player.x, y: this.player.y };
        this.slideTo = targetPos;
        this.slideProgress = 0;
        this.gameState = GAME_STATES.SLIDING;
        this.moves++;
        this.updateUI();
    }

    calculateSlideTarget(pos, direction) {
        let currentX = pos.x;
        let currentY = pos.y;

        while (true) {
            const nextX = currentX + direction.x;
            const nextY = currentY + direction.y;

            if (this.isWall(nextX, nextY)) {
                return { x: currentX, y: currentY };
            }

            currentX = nextX;
            currentY = nextY;
        }
    }

    isWall(x, y) {
        if (y < 0 || y >= this.grid.length) return true;
        if (x < 0 || x >= this.grid[0].length) return true;
        return this.grid[y][x] === TILES.WALL;
    }

    updateSlide() {
        this.slideProgress += this.slideSpeed;

        if (this.slideProgress >= TILE_SIZE) {
            this.player.x = this.slideTo.x;
            this.player.y = this.slideTo.y;
            this.slideProgress = 0;
            this.gameState = GAME_STATES.WAITING;

            this.createParticles(this.player.x, this.player.y, 5);

            if (this.player.x === this.goal.x && this.player.y === this.goal.y) {
                this.victory();
            }
        }
    }

    victory() {
        this.gameState = GAME_STATES.VICTORY;
        this.createParticles(this.goal.x, this.goal.y, 30);

        const level = LEVELS[this.currentLevel];
        const bestKey = `level_${this.currentLevel}_best`;
        const currentBest = localStorage.getItem(bestKey);

        let message = `You completed the level in ${this.moves} moves!`;
        if (this.moves <= level.par) {
            message += `<br><strong style="color: #4ade80;">★ Perfect! At or under par!</strong>`;
        }
        if (!currentBest || this.moves < parseInt(currentBest)) {
            localStorage.setItem(bestKey, this.moves);
            message += `<br><strong style="color: #fbbf24;">🏆 New Best Score!</strong>`;
        }

        setTimeout(() => {
            this.showModal('Level Complete! 🎉', message);
        }, 500);
    }

    createParticles(x, y, count) {
        const centerX = x * TILE_SIZE + TILE_SIZE / 2;
        const centerY = y * TILE_SIZE + TILE_SIZE / 2;

        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const speed = 2 + Math.random() * 3;
            this.particles.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 30 + Math.random() * 30,
                color: `hsl(${Math.random() * 60 + 40}, 100%, 60%)`
            });
        }
    }

    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1;
            p.life--;

            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    resetLevel() {
        this.loadLevel(this.currentLevel);
    }

    undoMove() {
        if (this.history.length === 0 || this.gameState !== GAME_STATES.WAITING) return;

        const lastPos = this.history.pop();
        this.player.x = lastPos.x;
        this.player.y = lastPos.y;
        this.moves--;
        this.updateUI();
    }

    previousLevel() {
        if (this.currentLevel > 0) {
            this.loadLevel(this.currentLevel - 1);
        }
    }

    nextLevel() {
        if (this.currentLevel < LEVELS.length - 1) {
            this.loadLevel(this.currentLevel + 1);
        }
    }

    modalNextLevel() {
        this.hideModal();
        if (this.currentLevel < LEVELS.length - 1) {
            this.loadLevel(this.currentLevel + 1);
        } else {
            this.showModal('Congratulations! 🎊', 'You\'ve completed all levels!<br>Thanks for playing!');
        }
    }

    modalRetry() {
        this.hideModal();
        this.resetLevel();
    }

    showModal(title, message) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalMessage').innerHTML = message;
        document.getElementById('modalOverlay').style.display = 'flex';
    }

    hideModal() {
        document.getElementById('modalOverlay').style.display = 'none';
    }

    updateUI() {
        document.getElementById('levelDisplay').textContent = this.currentLevel + 1;
        document.getElementById('moveDisplay').textContent = this.moves;

        const bestKey = `level_${this.currentLevel}_best`;
        const best = localStorage.getItem(bestKey);
        document.getElementById('bestDisplay').textContent = best || '-';

        document.getElementById('undoBtn').disabled = this.history.length === 0;
        document.getElementById('prevBtn').disabled = this.currentLevel === 0;
        document.getElementById('nextBtn').disabled = this.currentLevel === LEVELS.length - 1;
    }

    gameLoop() {
        this.update();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        this.animFrame++;

        if (this.gameState === GAME_STATES.SLIDING) {
            this.updateSlide();
        }

        this.updateParticles();
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.renderGrid();
        this.renderGoal();
        this.renderPlayer();
        this.renderParticles();
    }

    renderGrid() {
        for (let y = 0; y < this.grid.length; y++) {
            for (let x = 0; x < this.grid[0].length; x++) {
                const tile = this.grid[y][x];

                if (tile === TILES.WALL) {
                    this.drawWall(x, y);
                } else if (tile === TILES.FLOOR) {
                    this.drawFloor(x, y);
                }
            }
        }
    }

    drawFloor(x, y) {
        const px = x * TILE_SIZE;
        const py = y * TILE_SIZE;

        const grassColors = ['#7fbc6a', '#6ea85a', '#8bc77a'];
        const colorIndex = (x + y) % grassColors.length;
        this.ctx.fillStyle = grassColors[colorIndex];
        this.ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);

        if ((x + y * 3) % 7 === 0) {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            this.ctx.fillRect(px + 8, py + 8, 3, 3);
            this.ctx.fillRect(px + 14, py + 12, 2, 2);
        }

        if ((x * 5 + y) % 11 === 0) {
            this.ctx.fillStyle = '#5a8a4a';
            this.ctx.fillRect(px + 4, py + 18, 4, 2);
            this.ctx.fillRect(px + 20, py + 22, 3, 2);
        }
    }

    drawWall(x, y) {
        const px = x * TILE_SIZE;
        const py = y * TILE_SIZE;

        this.ctx.fillStyle = '#6b5a4d';
        this.ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);

        this.ctx.fillStyle = '#5a4a3d';
        this.ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);

        this.ctx.strokeStyle = '#4a3a2d';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);

        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(px, py + TILE_SIZE - 4, TILE_SIZE, 4);
    }

    renderGoal() {
        const glow = Math.sin(this.animFrame * 0.1) * 0.3 + 0.7;
        const px = this.goal.x * TILE_SIZE;
        const py = this.goal.y * TILE_SIZE;

        this.ctx.save();
        this.ctx.shadowColor = '#4da6ff';
        this.ctx.shadowBlur = 20 * glow;

        const gradient = this.ctx.createRadialGradient(
            px + TILE_SIZE / 2, py + TILE_SIZE / 2, 0,
            px + TILE_SIZE / 2, py + TILE_SIZE / 2, TILE_SIZE / 2
        );
        gradient.addColorStop(0, `rgba(77, 166, 255, ${0.8 * glow})`);
        gradient.addColorStop(0.5, `rgba(77, 166, 255, ${0.4 * glow})`);
        gradient.addColorStop(1, 'rgba(77, 166, 255, 0)');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);

        this.ctx.fillStyle = '#4da6ff';
        this.ctx.fillRect(px + 12, py + 8, 8, 16);
        this.ctx.fillRect(px + 8, py + 12, 16, 8);

        if (this.animFrame % 20 < 10) {
            this.ctx.fillStyle = '#ffffff';
            this.ctx.fillRect(px + 14, py + 10, 4, 4);
            this.ctx.fillRect(px + 14, py + 18, 4, 4);
        }

        this.ctx.restore();
    }

    renderPlayer() {
        let playerX, playerY;

        if (this.gameState === GAME_STATES.SLIDING) {
            const progress = this.slideProgress / TILE_SIZE;
            playerX = this.slideFrom.x + (this.slideTo.x - this.slideFrom.x) * progress;
            playerY = this.slideFrom.y + (this.slideTo.y - this.slideFrom.y) * progress;
        } else {
            playerX = this.player.x;
            playerY = this.player.y;
            const bounce = Math.sin(this.animFrame * 0.15) * 2;
            playerY -= bounce / TILE_SIZE;
        }

        const px = playerX * TILE_SIZE + TILE_SIZE / 2;
        const py = playerY * TILE_SIZE + TILE_SIZE / 2;

        this.ctx.save();
        this.ctx.shadowColor = 'rgba(255, 107, 157, 0.5)';
        this.ctx.shadowBlur = 10;

        this.ctx.fillStyle = '#ff6b9d';
        this.ctx.beginPath();
        this.ctx.arc(px, py, 10, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = '#ffe6f0';
        this.ctx.beginPath();
        this.ctx.arc(px - 3, py - 3, 4, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.restore();
    }

    renderParticles() {
        this.particles.forEach(p => {
            const alpha = p.life / 60;
            this.ctx.fillStyle = p.color.replace(')', `, ${alpha})`).replace('hsl', 'hsla');
            this.ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
        });
    }
}

window.addEventListener('load', () => {
    new SlidingMazeGame();
});
