import * as THREE from 'three'

const width = 459.6
export const logoIntroSeconds = 2.3

export function createHeroLogo() {
  const left = new THREE.Shape()
  left.moveTo(188.5, -211.5)
  left.lineTo(270.3, -367)
  left.bezierCurveTo(241.5, -367.7, 215, -363.2, 190.5, -351.5)
  left.lineTo(145.2, -434)
  left.lineTo(64.5, -434)
  left.closePath()

  const middle = new THREE.Shape()
  middle.moveTo(175.6, -107.2)
  middle.lineTo(258.6, -107.2)
  middle.lineTo(419, -412.1)
  middle.lineTo(375.7, -488.1)
  middle.closePath()

  const right = new THREE.Shape()
  right.moveTo(380.1, -184.5)
  right.lineTo(524.1, -184.5)
  right.lineTo(451.2, -316.9)
  right.closePath()

  const group = new THREE.Group()
  const materials = [
    new THREE.MeshStandardMaterial({ color: '#3b8193', roughness: 0.42, metalness: 0.12 }),
    new THREE.MeshStandardMaterial({ color: '#245a69', roughness: 0.5, metalness: 0.18 }),
  ]
  const pieces = [left, middle, right].map((shape) => {
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 41, curveSegments: 28, bevelEnabled: false })
    geometry.translate(-294.3, 297.65, -41)
    geometry.scale(1 / width, 1 / width, 1 / width)
    return geometry
  })
  const meshes = pieces.map((geometry) => {
    const mesh = new THREE.Mesh(geometry, materials)
    group.add(mesh)
    return mesh
  })
  const offsets = [new THREE.Vector3(-102, -52, -38), new THREE.Vector3(5, 48, 22), new THREE.Vector3(98, 51, 75)]
  const delays = [0.12, 0, 0.25]

  return {
    group,
    updateIntro(elapsed: number) {
      const phase = Math.max(0, Math.min(1, (elapsed - 0.42) / (logoIntroSeconds - 0.42)))
      meshes.forEach((mesh, index) => {
        const t = Math.max(0, (phase - delays[index]) / (1 - delays[index]))
        mesh.position.copy(offsets[index]).multiplyScalar((1 - t * t * (3 - 2 * t)) / width)
      })
      return 1 - phase * phase * (3 - 2 * phase)
    },
    dispose() {
      pieces.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
    },
  }
}
