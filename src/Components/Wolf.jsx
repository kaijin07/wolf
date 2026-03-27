import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, useTexture, useAnimations } from '@react-three/drei'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'


const Wolf = ({ activeProject }) => {

    gsap.registerPlugin(ScrollTrigger)
    gsap.registerPlugin(useGSAP())

    const model = useGLTF('/Models/dog.drc.glb')

    useThree(({ camera, gl }) => {
        camera.position.set(0, 0, 0.37)
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })

    const { actions } = useAnimations(model.animations, model.scene)

    useEffect(() => {
        actions['Take 001']?.play()
    }, [actions])


    const [normalMap, BranchMap, BranchNormalMap] = (useTexture(['/dog_normals.jpg', '/branches_diffuse.jpeg', '/branches_normals.jpeg'])).map((texture, index) => {

        if (index === 1) {
            // Only the Matcap gets the sRGB color space
            texture.colorSpace = THREE.SRGBColorSpace;
        } else if (index === 0 || index === 3) {
            // The Normal Map (index 0) stays in Linear/NoColorSpace
            texture.flipY = false
            texture.colorSpace = THREE.NoColorSpace;
        }
        return texture
    })

    const projectMatcaps = (useTexture([
        "/matcap/mat-19.png",
        "/matcap/mat-8.png",
        "/matcap/mat-9.png",
        "/matcap/mat-12.png",
        "/matcap/mat-10.png",
        "/matcap/mat-11.png",
        "/matcap/mat-13.png",
    ]))
    const defaultMatcap = useTexture("/matcap/mat-2.png");

    // Apply color space to all
    [...projectMatcaps, defaultMatcap].forEach(t => t.colorSpace = THREE.SRGBColorSpace);


    const material = useRef({
        uMatcap1: { value: defaultMatcap }, // The "Old" texture
        uMatcap2: { value: defaultMatcap }, // The "New" texture
        uProgress: { value: 1.0 }
    });






    const wolfMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: defaultMatcap
    })

    const BranchMaterial = new THREE.MeshMatcapMaterial({
        normalMap: BranchNormalMap,
        map: BranchMap,
    })

    function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        // Store reference to shader uniforms for GSAP animation

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }

    wolfMaterial.onBeforeCompile = onBeforeCompile

    model.scene.traverse((child) => {
        if (child.name.includes("DOG")) {
            child.material = wolfMaterial
        }
        else {
            child.material = BranchMaterial
        }
    })

    const wolfRef = useRef(model)

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section-1',
                endTrigger: '#section-4',
                start: 'top top',
                end: 'bottom bottom',
                // markers: true,
                scrub: 1,
            }
        })

        tl
            .to(wolfRef.current.scene.position, { z: -0.5, y: -0.5, duration: 8, ease: "none" }, 0)
            .to(wolfRef.current.scene.rotation, { y: `+=${Math.PI / 15}`, duration: 3, ease: "none" }, 1)
            .to(wolfRef.current.scene.rotation, { x: `+=${Math.PI / 12}`, duration: 12, ease: "none" }, 6)
            .addLabel("third")
            .to(wolfRef.current.scene.rotation, { y: `-=${Math.PI}`, x: `+=${Math.PI / 12}`, duration: 9, ease: "none" }, "third")
            .to(wolfRef.current.scene.position, { z: -0.38, x: -0.28, duration: 9, ease: "none" }, "third")


    }, [])

    useGSAP(() => {
        // 1. Decide which matcap we are moving TO
        const nextMatcap = activeProject ? projectMatcaps[activeProject.index] : defaultMatcap;

        // 2. Shift textures: Current visible becomes 'Old', Next becomes 'New'
        material.current.uMatcap1.value = material.current.uMatcap2.value;
        material.current.uMatcap2.value = nextMatcap;

        // 3. Restart the wipe animation
        gsap.fromTo(material.current.uProgress,
            { value: 0 },
            {
                value: 1,
                duration: 0.8,
                ease: "power2.out",
                overwrite: "auto"
            }
        );
    }, [activeProject]);



//     useGSAP(() => {
//     // 2. Define nextMatcap based on whether we are hovering or not
//     const nextMatcap = activeProject ? projectMatcaps[activeProject.index] :   defaultMatcap;

//     // 3. Swap the values in your material ref
//     // Move "Current" to uMatcap1 (Background)
//     material.current.uMatcap1.value = material.current.uMatcap2.value;
//     // Move "Next" to uMatcap2 (Foreground)
//     material.current.uMatcap2.value = nextMatcap;

//     // 4. Reverse the animation (1 to 0) to wipe Bottom-to-Top
//     gsap.fromTo(material.current.uProgress, 
//         { value: 1.0 }, 
//         { 
//             value: 0.0, 
//             duration: 0.8, 
//             ease: "power2.out", 
//             overwrite: "auto" 
//         }
//     );
// }, [activeProject]);













    return (
        <>
            <primitive object={model.scene} position={[0.2, -0.6, 0]} rotation={[0, (Math.PI) / 5.5, 0]} />
            {/* <ambientLight intensity={1.5} /> */}
            <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={10} />


        </>
    )
}






export default Wolf
