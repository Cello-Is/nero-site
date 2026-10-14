"use client";

import { useEffect, useRef, useState } from "react";

type Status = "loading" | "ready" | "error";

const FALLBACK_PNG =
  "https://tr.rbxcdn.com/30DAY-Avatar-EF225D6454B8A0EDD83999F340941167-Png/720/720/Avatar/Png/noFilter";

export function RobloxAvatar() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import("three");
        const { OBJLoader } = await import("three/examples/jsm/loaders/OBJLoader.js");
        const { MTLLoader } = await import("three/examples/jsm/loaders/MTLLoader.js");
        const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");

        if (disposed) return;

        const width = mount.clientWidth || 400;
        const height = mount.clientHeight || 500;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(28, width / height, 0.01, 5000);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2a2a, 1.15));
        const key = new THREE.DirectionalLight(0xffffff, 1.8);
        key.position.set(6, 12, 8);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x7d9bff, 0.55);
        rim.position.set(-8, 4, -10);
        scene.add(rim);
        scene.add(new THREE.AmbientLight(0xffffff, 0.22));

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.enablePan = false;
        controls.rotateSpeed = 0.9;
        controls.zoomSpeed = 0.85;
        controls.minDistance = 1;
        controls.maxDistance = 5000;
        controls.minPolarAngle = Math.PI * 0.12;
        controls.maxPolarAngle = Math.PI * 0.88;
        controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };

        const mtlLoader = new MTLLoader();
        mtlLoader.setPath("/avatar/");
        mtlLoader.setResourcePath("/avatar/");
        const materials = await new Promise<any>((resolve, reject) => {
          mtlLoader.load("avatar.mtl", resolve, undefined, reject);
        });
        materials.preload();

        const objLoader = new OBJLoader();
        objLoader.setMaterials(materials);
        objLoader.setPath("/avatar/");
        const obj = await new Promise<any>((resolve, reject) => {
          objLoader.load(
            "avatar.obj",
            resolve,
            (e: ProgressEvent) => {
              if (e.lengthComputable) setProgress((e.loaded / e.total) * 100);
            },
            reject
          );
        });

        if (disposed) return;

        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        obj.position.sub(center);

        const maxDim = Math.max(size.x, size.y, size.z);
        const fovRad = (camera.fov * Math.PI) / 180;
        let distance = maxDim / 2 / Math.tan(fovRad / 2);
        distance *= 1.15;

        camera.near = distance / 100;
        camera.far = distance * 100;
        camera.updateProjectionMatrix();

        camera.position.set(distance * 0.35, distance * 0.12, distance);
        camera.lookAt(0, 0, 0);
        controls.target.set(0, 0, 0);
        controls.update();

        scene.add(obj);

        let raf = 0;
        const animate = () => {
          if (disposed) return;
          controls.update();
          renderer.render(scene, camera);
          raf = requestAnimationFrame(animate);
        };
        animate();
        setStatus("ready");

        const onResize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        window.addEventListener("resize", onResize);

        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          controls.dispose();
          scene.traverse((o: any) => {
            if (o.geometry) o.geometry.dispose();
            const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
            for (const m of mats) {
              for (const v of Object.values(m)) {
                if (v && (v as any).isTexture) (v as any).dispose();
              }
              m.dispose?.();
            }
          });
          renderer.dispose();
          if (renderer.domElement.parentNode === mount) {
            mount.removeChild(renderer.domElement);
          }
        };
      } catch (e) {
        console.error("[roblox-avatar]", e);
        if (!disposed) setStatus("error");
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="relative w-full aspect-square rounded-lg border border-white/[0.06] bg-gradient-to-b from-white/[0.015] to-transparent overflow-hidden">
      <div ref={mountRef} className="absolute inset-0 touch-none" />
      {status === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none">
          <span className="font-mono text-[0.65rem] tracking-wide text-white/40">
            loading avatar
            {progress > 0 ? ` ${Math.round(progress)}%` : "…"}
          </span>
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FALLBACK_PNG}
            alt="Roblox avatar"
            className="h-full w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
