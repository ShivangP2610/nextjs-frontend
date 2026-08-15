"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { useMemo, useRef, useState, useEffect } from "react";
import { Text, Html } from "@react-three/drei";

const EARTH_RADIUS = 2.5;

const EARTH_TEXTURE =
  "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg";

const EARTH_NORMAL =
  "https://threejs.org/examples/textures/planets/earth_normal_2048.jpg";

/* =========================================================
   LAT / LNG → 3D POSITION
========================================================= */

function latLngToVector(lat: number, lng: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

/* =========================================================
   AUSTRALIA TARGET
========================================================= */

const AUSTRALIA = latLngToVector(-21.117974, 137.237205, EARTH_RADIUS + 0.075);

/* =========================================================
   GLOBAL START LOCATIONS
========================================================= */

const LOCATIONS = [
  { lat: 51.5, lng: -0.1, name: "London" },
  { lat: 40.7, lng: -74, name: "New York" },
  { lat: 37.7, lng: -122.4, name: "San Francisco" },
  { lat: 19.4, lng: -99.1, name: "Mexico City" },
  { lat: -23.5, lng: -46.6, name: "Sao Paulo" },
  { lat: 48.8, lng: 2.3, name: "Paris" },
  { lat: 55.7, lng: 37.6, name: "Moscow" },
  { lat: 1.3, lng: 36.8, name: "Nairobi" },
  { lat: 25.2, lng: 55.3, name: "Dubai" },
  { lat: 28.6, lng: 77.2, name: "Delhi" },
  { lat: 1.35, lng: 103.8, name: "Singapore" },
  { lat: 35.6, lng: 139.7, name: "Tokyo" },
  { lat: 31.2, lng: 121.5, name: "Shanghai" },
  { lat: -36.8, lng: 174.7, name: "Auckland" },
  { lat: -6.2, lng: 106.8, name: "Jakarta" },
];

/* =========================================================
   CURVED TRAVEL ARC
========================================================= */

function createArc(start: THREE.Vector3, end: THREE.Vector3) {
  const distance = start.distanceTo(end);

  const height = EARTH_RADIUS + 0.35 + distance * 0.18;

  const middle = start.clone().add(end).normalize().multiplyScalar(height);

  return new THREE.QuadraticBezierCurve3(start, middle, end);
}

/* =========================================================
   TRAVEL LINE
========================================================= */

function TravelLine({
  location,
  index,
}: {
  location: {
    lat: number;
    lng: number;
    name: string;
  };
  index: number;
}) {
  const dotRef = useRef<THREE.Mesh>(null);

  const start = useMemo(
    () => latLngToVector(location.lat, location.lng, EARTH_RADIUS + 0.035),
    [location],
  );

  const curve = useMemo(() => createArc(start, AUSTRALIA), [start]);

  const line = useMemo(() => {
    const points = curve.getPoints(100);

    const geometry = new THREE.BufferGeometry();
    geometry.setFromPoints(points);

    const material = new THREE.LineBasicMaterial({
      color: "#FFD43B",
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    return new THREE.Line(geometry, material);
  }, [curve]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const cycle = 5.5;

    const progress = ((time + index * 0.3) % cycle) / cycle;

    const material = line.material as THREE.LineBasicMaterial;

    if (progress < 0.12) {
      material.opacity = (progress / 0.12) * 0.6;
    } else if (progress > 0.82) {
      material.opacity = ((1 - progress) / 0.18) * 0.6;
    } else {
      material.opacity = 0.6;
    }

    if (dotRef.current) {
      const point = curve.getPoint(Math.min(progress * 1.15, 1));

      dotRef.current.position.copy(point);

      const pulse = 1 + Math.sin(time * 8 + index) * 0.25;

      dotRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <>
      <primitive object={line} />

      <mesh ref={dotRef}>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" toneMapped={false} />
      </mesh>
    </>
  );
}

/* =========================================================
   AUSTRALIA DROP POINT
========================================================= */

function AustraliaDropPoint() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      const pulse = 1 + Math.sin(time * 5) * 0.08;
      groupRef.current.scale.setScalar(pulse);
    }

    if (ring1.current) {
      const progress = (time % 2.4) / 2.4;
      ring1.current.scale.setScalar(0.25 + progress * 3);
      const material = ring1.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.8 * (1 - progress);
    }

    if (ring2.current) {
      const progress = ((time + 0.8) % 2.4) / 2.4;
      ring2.current.scale.setScalar(0.25 + progress * 3);
      const material = ring2.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.6 * (1 - progress);
    }

    if (ring3.current) {
      const progress = ((time + 1.6) % 2.4) / 2.4;
      ring3.current.scale.setScalar(0.25 + progress * 3);
      const material = ring3.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.4 * (1 - progress);
    }
  });

  return (
    <group ref={groupRef} position={AUSTRALIA}>
      <mesh>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshBasicMaterial color="#FFD43B" toneMapped={false} />
      </mesh>

      {/* Blue Pin Icon */}
      <group position={[0, 0.22, 0]}>
        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#0077B6" toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.05, 0.16, 16]} />
          <meshBasicMaterial color="#00B4D8" toneMapped={false} />
        </mesh>
      </group>

      <mesh>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshBasicMaterial
          color="#FFB000"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.09, 0.115, 64]} />
        <meshBasicMaterial
          color="#FFD43B"
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={ring2} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.09, 0.115, 64]} />
        <meshBasicMaterial
          color="#00B4D8"
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={ring3} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.09, 0.115, 64]} />
        <meshBasicMaterial
          color="#0077B6"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function AustraliaShape() {
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(
      "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson",
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;

        const australia = data.features.find(
          (feature: any) =>
            feature.properties.ADMIN === "Australia" ||
            feature.properties.name === "Australia",
        );

        if (!australia) return;

        const polygons =
          australia.geometry.type === "Polygon"
            ? [australia.geometry.coordinates]
            : australia.geometry.coordinates;

        const vertices: number[] = [];

        polygons.forEach((polygon: any[]) => {
          // Australia has no meaningful holes for this visual,
          // so we use the outer boundary.
          const outerRing = polygon[0];

          const shapePoints = outerRing.map(
            ([lng, lat]: [number, number]) => new THREE.Vector2(lng, lat),
          );

          const triangles = THREE.ShapeUtils.triangulateShape(shapePoints, []);

          triangles.forEach((triangle) => {
            triangle.forEach((index) => {
              const [lng, lat] = outerRing[index];

              const point = latLngToVector(lat, lng, EARTH_RADIUS + 0.035);

              vertices.push(point.x, point.y, point.z);
            });
          });
        });

        const geo = new THREE.BufferGeometry();

        geo.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(vertices, 3),
        );

        geo.computeVertexNormals();

        setGeometry(geo);
      })
      .catch((error) => {
        console.error("Australia GeoJSON error:", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!geometry) return null;

  return (
    <>
      {/* Main golden Australia */}

      <mesh geometry={geometry}>
        <meshBasicMaterial
          color="#FFD43B"
          transparent
          opacity={0.95}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Golden glow */}

      <mesh geometry={geometry} scale={1.012}>
        <meshBasicMaterial
          color="#FFB000"
          transparent
          opacity={0.28}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Australia Label in Black */}
      <Html
        position={latLngToVector(-25.2744, 133.7751, EARTH_RADIUS + 0.06)}
        center
        distanceFactor={3}
      >
        <div className="pointer-events-none select-none font-bold tracking-wider text-black text-md md:text-sm drop-shadow-sm">
          Australia
        </div>
      </Html>
    </>
  );
}
/* =========================================================
   EARTH SCENE
========================================================= */

function EarthScene() {
  const earthRef = useRef<THREE.Group>(null);

  const earthTexture = useLoader(THREE.TextureLoader, EARTH_TEXTURE);

  const normalTexture = useLoader(THREE.TextureLoader, EARTH_NORMAL);

  earthTexture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group ref={earthRef} rotation={[0.2, 2.4, 0]}>
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS, 96, 96]} />
        <meshPhongMaterial
          map={earthTexture}
          normalMap={normalTexture}
          normalScale={new THREE.Vector2(0.4, 0.4)}
          color="#ffffff"
          shininess={25}
        />
      </mesh>

      <mesh scale={1.06}>
        <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
        <meshBasicMaterial
          color="#FFFFFF"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {LOCATIONS.map((location, index) => (
        <TravelLine key={location.name} location={location} index={index} />
      ))}

      <AustraliaShape />

      {/* <AustraliaDropPoint /> */}
    </group>
  );
}

/* =========================================================
   GOLDEN AUSTRALIA CONTINENT
========================================================= */

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Earth() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-[radial-gradient(circle_at_center,rgba(224,242,254,1)_0%,rgba(186,230,253,0.8)_50%,rgba(125,211,252,0.4)_100%)] shadow-inner">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-sky-300/30 pointer-events-none z-0" />

      <Canvas
        className="!absolute inset-0 z-10"
        camera={{
          position: [0, 0.05, 7.8],
          fov: 42,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={30} />

        <directionalLight
          position={[6, 5, 5]}
          intensity={2.8}
          color="#ffffff"
        />

        <directionalLight
          position={[-5, -3, 4]}
          intensity={1.0}
          color="#0096C7"
        />

        <EarthScene />
      </Canvas>

      <div
        className="
          pointer-events-none
          absolute
          bottom-[4%]
          left-1/2
          h-8
          w-[65%]
          -translate-x-1/2
          rounded-[50%]
        
          blur-2xl
          z-20
        "
      />
    </div>
  );
}
