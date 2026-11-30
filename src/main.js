import './style.css'
import * as THREE from 'three'
import mansionScene from './assets/Niharika.jpeg'

// WELCOME SCREEN — preserved
document.querySelector('#app').innerHTML = `
  <main class="game-screen" id="home">

    <header class="top-bar">
      <div class="game-logo">MR <span>◆</span></div>
      <nav>
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#controls">CONTROLS</a>
      </nav>
    </header>

    <section class="hero-section">

      <div class="hero-content">
        <p class="eyebrow">AN INTERACTIVE MYSTERY ADVENTURE</p>

        <h1>MYSTERY ROOM</h1>
        <h2>THE HIDDEN CLUE</h2>

        <p class="description">
          Every room holds a secret.
          Every clue brings you closer to the truth.
          Are you ready to investigate?
        </p>

        <button id="start-game">
          START INVESTIGATION <span>→</span>
        </button>

        <p class="location">
          CHAPTER 01 &nbsp; | &nbsp; THE GOLDEN MANSION
        </p>
      </div>

      <div class="character-scene">
        <img src="${mansionScene}"
          alt="Niharika standing inside the Golden Mansion" />
        <div class="scene-label">
          <span>CHAPTER 01</span>
          <span>THE GOLDEN MANSION</span>
        </div>
      </div>

    </section>

    <footer class="bottom-bar">
      <span>EXPLORE. INVESTIGATE. DISCOVER.</span>
      <span>THE TRUTH IS HIDDEN IN PLAIN SIGHT.</span>
    </footer>

  </main>
`

// Styles for the playable game screen
const gameStyles = document.createElement('style')
gameStyles.textContent = `
  .game-world {
    position: fixed;
    inset: 0;
    z-index: 20;
    background: #100e0b;
    overflow: hidden;
  }

  .game-world canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

  .game-hud {
    position: absolute;
    inset: 0;
    pointer-events: none;
    color: #f5eee1;
    font-family: Inter, sans-serif;
  }

  .game-title {
    position: absolute;
    top: 25px;
    left: 30px;
    color: #e4c58f;
    font-family: Cinzel, serif;
    letter-spacing: 3px;
    font-size: 17px;
  }

  .game-controls {
    position: absolute;
    bottom: 25px;
    left: 30px;
    padding: 14px 18px;
    background: #10151bcc;
    border: 1px solid #c9a15e77;
    color: #e8ddca;
    font-size: 12px;
    line-height: 2;
  }

  .game-message {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    background: #10151be8;
    border: 1px solid #c9a15e;
    padding: 22px 30px;
    min-width: 260px;
    max-width: 90%;
    color: #f5eee1;
    font-size: 14px;
    line-height: 1.8;
  }

  .game-message strong {
    display: block;
    color: #e4c58f;
    font-family: Cinzel, serif;
    letter-spacing: 2px;
    margin-bottom: 8px;
  }

  .game-crosshair {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    color: #f5e8c9;
    font-size: 22px;
    text-shadow: 0 0 8px #000;
  }

  .exit-game {
    position: absolute;
    top: 22px;
    right: 25px;
    pointer-events: auto;
    padding: 10px 16px;
    background: #10151bcc;
    color: #e4c58f;
    border: 1px solid #c9a15e;
    cursor: pointer;
  }

  @media(max-width: 600px) {
    .game-title { font-size: 13px; left: 15px; }
    .game-controls { left: 15px; bottom: 15px; }
  }
`
document.head.appendChild(gameStyles)

// START INVESTIGATION
document.querySelector('#start-game').addEventListener('click', startGame)

function startGame() {
  document.querySelector('#app').innerHTML = `
    <main class="game-world" id="game-world">
      <div class="game-hud">
        <div class="game-title">MYSTERY ROOM — THE GOLDEN MANSION</div>
        <button class="exit-game" id="exit-game">EXIT</button>
        <div class="game-crosshair">+</div>
        <div class="game-controls">
          <strong>CONTROLS</strong><br>
          W A S D — Move<br>
          MOUSE — Look around<br>
          E — Inspect clue<br>
          ESC — Release mouse
        </div>
        <div class="game-message" id="game-message">
          <strong>THE INVESTIGATION BEGINS</strong>
          Click inside the mansion to look around.
        </div>
      </div>
    </main>
  `

  document.querySelector('#exit-game').addEventListener('click', () => {
    location.reload()
  })

  createMansion()
}

function createMansion() {
  const container = document.querySelector('#game-world')

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x17130f)
  scene.fog = new THREE.Fog(0x17130f, 18, 42)

  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  )

  camera.position.set(0, 1.7, 7)
  camera.rotation.order = 'YXZ'

  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.25

  container.prepend(renderer.domElement)

  // Materials
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x49301c,
    roughness: 0.35
  })

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x493729,
    roughness: 0.85
  })

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xc49a51,
    metalness: 0.65,
    roughness: 0.3
  })

  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x21150f,
    roughness: 0.6
  })

  function box(w, h, d, material, x, y, z) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material
    )
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    scene.add(mesh)
    return mesh
  }

  // Mansion floor and walls
  box(20, 0.3, 30, floorMat, 0, -0.15, -3)
  box(20, 10, 0.4, wallMat, 0, 5, -18)
  box(0.4, 10, 30, wallMat, -10, 5, -3)
  box(0.4, 10, 30, wallMat, 10, 5, -3)
  box(20, 0.4, 30, darkMat, 0, 10, -3)

  // Wall decorative panels
  for (let x = -8; x <= 8; x += 2) {
    box(0.07, 7, 0.08, goldMat, x, 4.5, -17.75)
  }

  // Grand columns
  for (const x of [-7, -3.5, 3.5, 7]) {
    const column = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.42, 8, 24),
      goldMat
    )
    column.position.set(x, 4, -7)
    column.castShadow = true
    scene.add(column)

    box(0.9, 0.25, 0.9, goldMat, x, 0.2, -7)
    box(0.9, 0.25, 0.9, goldMat, x, 7.9, -7)
  }

  // Staircase on the left
  for (let i = 0; i < 12; i++) {
    box(
      4,
      0.3,
      0.85,
      floorMat,
      -6 + i * 0.18,
      0.2 + i * 0.28,
      -1 - i * 0.72
    )
  }

  // Tall windows
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x172a43,
    emissive: 0x263c60,
    emissiveIntensity: 0.35
  })

  for (const x of [-6, 0, 6]) {
    box(2.1, 3.5, 0.15, goldMat, x, 5, -17.7)
    box(1.8, 3.2, 0.08, glassMat, x, 5, -17.6)
    box(0.07, 3.2, 0.1, goldMat, x, 5, -17.5)
    box(1.8, 0.07, 0.1, goldMat, x, 5, -17.5)
  }

  // Chandelier
  const chandelier = new THREE.Group()
  chandelier.position.set(0, 8.5, -5)
  scene.add(chandelier)

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.3, 0.09, 12, 48),
    goldMat
  )
  ring.rotation.x = Math.PI / 2
  chandelier.add(ring)

  const chandelierLight = new THREE.PointLight(0xffc477, 100, 18)
  chandelierLight.position.set(0, -0.5, 0)
  chandelier.add(chandelierLight)

  for (let i = 0; i < 8; i++) {
    const angle = i / 8 * Math.PI * 2
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd18a })
    )
    bulb.position.set(
      Math.cos(angle) * 1.3,
      -0.15,
      Math.sin(angle) * 1.3
    )
    chandelier.add(bulb)
  }

  // Furniture: tables and display pedestals
  box(3, 0.2, 1.5, goldMat, 4, 1.1, -3)
  box(2.7, 0.9, 1.2, darkMat, 4, 0.55, -3)

  box(1.5, 1.2, 1.5, darkMat, -3, 0.6, -11)
  box(1.7, 0.12, 1.7, goldMat, -3, 1.25, -11)

  // Investigation clue — an antique book on a pedestal
  const clue = new THREE.Group()
  clue.position.set(0, 1.55, -9)

  const book = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.18, 0.65),
    new THREE.MeshStandardMaterial({
      color: 0x8b552b,
      roughness: 0.65,
      emissive: 0x4b260b,
      emissiveIntensity: 0.4
    })
  )
  clue.add(book)

  const bookPages = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.04, 0.58),
    new THREE.MeshStandardMaterial({ color: 0xd9c69e })
  )
  bookPages.position.y = 0.1
  clue.add(bookPages)

  scene.add(clue)

  const clueLight = new THREE.PointLight(0xffc15c, 3, 5)
  clueLight.position.set(0, 2.2, -9)
  scene.add(clueLight)

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.8))

  const mainLight = new THREE.DirectionalLight(0xffd49a, 2.5)
  mainLight.position.set(3, 10, 5)
  mainLight.castShadow = true
  scene.add(mainLight)

  for (const x of [-7, 7]) {
    const lamp = new THREE.PointLight(0xffbd70, 35, 12)
    lamp.position.set(x, 5, -9)
    scene.add(lamp)
  }

  // First-person controls
  const keys = {}
  let yaw = 0
  let pitch = 0
  let clueFound = false

  const message = document.querySelector('#game-message')

  renderer.domElement.addEventListener('click', () => {
    renderer.domElement.requestPointerLock()
  })

  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === renderer.domElement) {
      message.style.display = 'none'
    } else {
      message.style.display = 'block'
      message.innerHTML =
        '<strong>PAUSED</strong>Click inside the mansion to continue.'
    }
  })

  document.addEventListener('mousemove', (event) => {
    if (document.pointerLockElement !== renderer.domElement) return

    yaw -= event.movementX * 0.002
    pitch -= event.movementY * 0.002
    pitch = Math.max(-1.45, Math.min(1.45, pitch))

    camera.rotation.set(pitch, yaw, 0)
  })

  document.addEventListener('keydown', (event) => {
    keys[event.code] = true

    if (event.code === 'KeyE' && !clueFound) {
      const distance = camera.position.distanceTo(clue.position)

      if (distance < 3.5) {
        clueFound = true
        message.style.display = 'block'
        message.innerHTML = `
          <strong>CLUE DISCOVERED</strong>
          An antique book...<br>
          Someone has left a message inside.
        `
        document.exitPointerLock()
      }
    }
  })

  document.addEventListener('keyup', (event) => {
    keys[event.code] = false
  })

  // Movement and animation
  const clock = new THREE.Clock()
  const direction = new THREE.Vector3()
  const right = new THREE.Vector3()
  const up = new THREE.Vector3(0, 1, 0)

  function animate() {
    requestAnimationFrame(animate)

    const delta = Math.min(clock.getDelta(), 0.05)

    if (document.pointerLockElement === renderer.domElement) {
      camera.getWorldDirection(direction)
      direction.y = 0
      direction.normalize()

      right.crossVectors(direction, up).normalize()

      const speed = 4 * delta

      if (keys.KeyW) camera.position.addScaledVector(direction, speed)
      if (keys.KeyS) camera.position.addScaledVector(direction, -speed)
      if (keys.KeyA) camera.position.addScaledVector(right, -speed)
      if (keys.KeyD) camera.position.addScaledVector(right, speed)

      // Keep the player inside the mansion
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, -9, 9)
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, -17, 12)
      camera.position.y = 1.7
    }

    chandelier.rotation.y += delta * 0.12
    renderer.render(scene, camera)
  }

  animate()

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  })
}