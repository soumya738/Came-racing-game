const GAME_CONFIG = {
  totalDistance: 1600,
  raceTime: 55,
  baseSpeed: 145,
  sprintSpeed: 245,
  jumpVelocity: 660,
  gravity: 1850,
  camelGround: 0,
  maxStamina: 100,
  staminaDrain: 34,
  staminaRecover: 22,
  obstacleMinGap: 1.0,
  obstacleMaxGap: 1.85,
  collisionSlowdown: 105,
  collisionPenaltyTime: 1.1,
  scorePerMeter: 2,
  timeBonus: 85,
  collisionPenalty: 240
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const rand = (min, max) => Math.random() * (max - min) + min;

function formatTime(seconds) {
  return Math.max(0, seconds).toFixed(1) + "s";
}

function rectsOverlap(a, b) {
  return (
    a.left < b.right &&
    a.right > b.left &&
    a.top < b.bottom &&
    a.bottom > b.top
  );
}
