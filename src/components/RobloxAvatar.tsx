"use client";

import { useEffect, useRef, useState } from "react";

type Status = "loading" | "ready" | "error";

const FALLBACK_PNG = "/api/roblox/avatar";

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
        const height = mount.clientHeight || 400;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.domElement.style.touchAction = "none";
        renderer.domElement.style.display = "block";
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.35;
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(28, width / height, 0.01, 5000);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3a44, 1.6));

        const key = new THREE.DirectionalLight(0xffffff, 2.6);
        key.position.set(6, 14, 10);
        scene.add(key);

        const fill = new THREE.DirectionalLight(0xffe6cc, 1.1);
        fill.position.set(-8, 6, 6);
        scene.add(fill);

        const rim = new THREE.DirectionalLight(0x7d9bff, 1.4);
        rim.position.set(-6, 6, -12);
        scene.add(rim);

        const back = new THREE.DirectionalLight(0xffffff, 0.9);
        back.position.set(0, 4, -14);
        scene.add(back);

        scene.add(new THREE.AmbientLight(0xffffff, 0.55));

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
        controls.autoRotate = true;
        controls.autoRotateSpeed = 2.4;
        controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };

        let idleTimer: number | undefined;
        const onStart = () => {
          controls.autoRotate = false;
          if (idleTimer) window.clearTimeout(idleTimer);
        };
        const onEnd = () => {
          if (idleTimer) window.clearTimeout(idleTimer);
          idleTimer = window.setTimeout(() => {
            if (!disposed) controls.autoRotate = true;
          }, 2500);
        };
        controls.addEventListener("start", onStart);
        controls.addEventListener("end", onEnd);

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

        camera.position.set(distance * 0.28, distance * 0.08, distance);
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
          if (idleTimer) window.clearTimeout(idleTimer);
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          controls.removeEventListener("start", onStart);
          controls.removeEventListener("end", onEnd);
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
    <div className="relative w-full aspect-square">
      <div ref={mountRef} className="absolute inset-0 touch-none" />

      {status === "loading" && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[0.65rem] tracking-wide text-white/55">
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
