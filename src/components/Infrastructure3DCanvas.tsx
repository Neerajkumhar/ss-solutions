import { useEffect, useRef, useState } from "react";

interface Node3D {
  x: number;
  y: number;
  z: number;
  type: "structure" | "electrical" | "plumbing" | "security" | "it" | "housekeeping";
  pulse?: boolean;
  size?: number;
  label?: string;
  building?: "tower" | "datacenter" | "warehouse" | "shared";
}

interface Edge3D {
  from: number;
  to: number;
  type: "structure" | "electrical" | "plumbing" | "security" | "it" | "housekeeping";
  flow?: boolean;
  building?: "tower" | "datacenter" | "warehouse" | "shared";
}

interface Infrastructure3DCanvasProps {
  selectedLayer?: string;
  facilityType?: "tower" | "datacenter" | "warehouse";
  onLayerSelect?: (layer: string) => void;
  interactive?: boolean;
}

export const Infrastructure3DCanvas = ({
  selectedLayer,
  facilityType,
  onLayerSelect,
  interactive = false,
}: Infrastructure3DCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const rotationRef = useRef({ x: -0.3, y: 0.8 }); // Initial camera tilt
  const targetRotationRef = useRef({ x: -0.3, y: 0.8 });
  const zoomRef = useRef(1.1);
  const targetZoomRef = useRef(1.1);
  const cameraOffsetRef = useRef({ x: 0, y: 0 });
  const targetCameraOffsetRef = useRef({ x: 0, y: 0 });
  const autoRotateRef = useRef(true);
  const [, setIsAutoSpinning] = useState(true);

  // Autonomous state cycling: Overview -> Power Grid -> Hydraulics -> Security -> IT Networks
  const [activeLayer, setActiveLayer] = useState<string>("all");
  const [activeFacility, setActiveFacility] = useState<"tower" | "datacenter" | "warehouse">("datacenter");

  // Automated layout cycling timer
  useEffect(() => {
    const cycleStates = [
      { layer: "all", facility: "datacenter" },      // 1. Overview (centered)
      { layer: "electrical", facility: "warehouse" }, // 2. Power Grid (focus on Warehouse)
      { layer: "plumbing", facility: "datacenter" },  // 3. Hydraulics (focus on Data Center)
      { layer: "security", facility: "datacenter" },  // 4. Security System (focus on center/gates)
      { layer: "it", facility: "tower" },             // 5. IT Networks (focus on Tower)
    ];
    
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % cycleStates.length;
      const nextState = cycleStates[currentIndex];
      setActiveLayer(nextState.layer);
      setActiveFacility(nextState.facility as any);
    }, 4500); // Transition every 4.5 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Centering focus and offsets per building on category toggle
  useEffect(() => {
    if (activeFacility === "tower") {
      targetCameraOffsetRef.current = { x: -65, y: 15 };
      targetZoomRef.current = 1.65;
      targetRotationRef.current.x = -0.26;
    } else if (activeFacility === "datacenter") {
      targetCameraOffsetRef.current = { x: 0, y: 20 };
      targetZoomRef.current = 1.75;
      targetRotationRef.current.x = -0.3;
    } else {
      // warehouse
      targetCameraOffsetRef.current = { x: 65, y: 15 };
      targetZoomRef.current = 1.65;
      targetRotationRef.current.x = -0.26;
    }
  }, [activeFacility]);

  useEffect(() => {
    // Keep auto-spin running permanently
    autoRotateRef.current = true;
    setIsAutoSpinning(true);
  }, []);

  // Model Definition arrays
  const nodes: Node3D[] = [];
  const edges: Edge3D[] = [];

  // =========================================================
  // MODEL HELPER GENERATORS FOR ROOMS, WALLS & EQUIPMENT
  // =========================================================

  const addWall = (
    x1: number, z1: number, 
    x2: number, z2: number, 
    y: number, height: number, 
    building: "tower" | "datacenter" | "warehouse"
  ) => {
    const type = "structure";
    const b1 = nodes.length;
    nodes.push({ x: x1, y, z: z1, type, building });
    nodes.push({ x: x2, y, z: z2, type, building });
    
    const b2 = nodes.length;
    nodes.push({ x: x1, y: y + height, z: z1, type, building });
    nodes.push({ x: x2, y: y + height, z: z2, type, building });

    edges.push({ from: b1, to: b1 + 1, type, building });
    edges.push({ from: b2, to: b2 + 1, type, building });
    edges.push({ from: b1, to: b2, type, building });
    edges.push({ from: b1 + 1, to: b2 + 1, type, building });
  };

  const addBox = (
    cx: number, cy: number, cz: number, 
    w: number, h: number, d: number, 
    type: "structure" | "electrical" | "plumbing" | "security" | "it", 
    building: "tower" | "datacenter" | "warehouse" | "shared", 
    label?: string
  ) => {
    const startIdx = nodes.length;
    nodes.push({ x: cx - w/2, y: cy, z: cz - d/2, type, building });
    nodes.push({ x: cx + w/2, y: cy, z: cz - d/2, type, building });
    nodes.push({ x: cx + w/2, y: cy, z: cz + d/2, type, building });
    nodes.push({ x: cx - w/2, y: cy, z: cz + d/2, type, building });
    
    nodes.push({ x: cx - w/2, y: cy + h, z: cz - d/2, type, building, label });
    nodes.push({ x: cx + w/2, y: cy + h, z: cz - d/2, type, building });
    nodes.push({ x: cx + w/2, y: cy + h, z: cz + d/2, type, building });
    nodes.push({ x: cx - w/2, y: cy + h, z: cz + d/2, type, building });

    edges.push({ from: startIdx, to: startIdx + 1, type, building });
    edges.push({ from: startIdx + 1, to: startIdx + 2, type, building });
    edges.push({ from: startIdx + 2, to: startIdx + 3, type, building });
    edges.push({ from: startIdx + 3, to: startIdx, type, building });

    edges.push({ from: startIdx + 4, to: startIdx + 5, type, building });
    edges.push({ from: startIdx + 5, to: startIdx + 6, type, building });
    edges.push({ from: startIdx + 6, to: startIdx + 7, type, building });
    edges.push({ from: startIdx + 7, to: startIdx + 4, type, building });

    edges.push({ from: startIdx, to: startIdx + 4, type, building });
    edges.push({ from: startIdx + 1, to: startIdx + 5, type, building });
    edges.push({ from: startIdx + 2, to: startIdx + 6, type, building });
    edges.push({ from: startIdx + 3, to: startIdx + 7, type, building });
  };

  const addDoor = (
    x: number, y: number, z: number, 
    w: number, h: number, 
    building: "tower" | "datacenter" | "warehouse"
  ) => {
    const type = "structure";
    const startIdx = nodes.length;
    nodes.push({ x, y, z, type, building });
    nodes.push({ x: x + w, y, z, type, building });
    nodes.push({ x, y: y + h, z, type, building });
    nodes.push({ x: x + w, y: y + h, z, type, building });

    edges.push({ from: startIdx, to: startIdx + 2, type, building });
    edges.push({ from: startIdx + 1, to: startIdx + 3, type, building });
    edges.push({ from: startIdx + 2, to: startIdx + 3, type, building });

    const swingIdx = nodes.length;
    nodes.push({ x: x + w * 0.7, y, z: z + w * 0.7, type, building });
    nodes.push({ x: x + w * 0.7, y: y + h, z: z + w * 0.7, type, building });

    edges.push({ from: startIdx, to: swingIdx, type, building });
    edges.push({ from: swingIdx, to: swingIdx + 1, type, building });
    edges.push({ from: startIdx + 2, to: swingIdx + 1, type, building });
  };

  // ============================================
  // 1. WAREHOUSE COMPLEX (Left: Offset X = -90)
  // ============================================
  const wX = -90, wY = -25, wZ = -5;
  const wWidth = 36, wDepth = 30, wHeight = 22;

  const wFloorStart = nodes.length;
  nodes.push({ x: wX - wWidth/2, y: wY, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY, z: wZ + wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX - wWidth/2, y: wY, z: wZ + wDepth/2, type: "structure", building: "warehouse" });

  const wRoofStart = nodes.length;
  nodes.push({ x: wX - wWidth/2, y: wY + wHeight, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY + wHeight, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY + wHeight, z: wZ + wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX - wWidth/2, y: wY + wHeight, z: wZ + wDepth/2, type: "structure", building: "warehouse" });

  const wApexStart = nodes.length;
  nodes.push({ x: wX, y: wY + wHeight + 6, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX, y: wY + wHeight + 6, z: wZ + wDepth/2, type: "structure", building: "warehouse", label: "Logistics Warehouse" });

  edges.push({ from: wFloorStart, to: wFloorStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 1, to: wFloorStart + 2, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 2, to: wFloorStart + 3, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 3, to: wFloorStart, type: "structure", building: "warehouse" });

  edges.push({ from: wRoofStart, to: wRoofStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 1, to: wRoofStart + 2, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 2, to: wRoofStart + 3, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 3, to: wRoofStart, type: "structure", building: "warehouse" });

  edges.push({ from: wFloorStart, to: wRoofStart, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 1, to: wRoofStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 2, to: wRoofStart + 2, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 3, to: wRoofStart + 3, type: "structure", building: "warehouse" });

  edges.push({ from: wRoofStart, to: wApexStart, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 1, to: wApexStart, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 2, to: wApexStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 3, to: wApexStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wApexStart, to: wApexStart + 1, type: "structure", building: "warehouse" });

  addWall(wX - wWidth/2, wZ + 2, wX - 4, wZ + 2, wY, 11, "warehouse"); 
  addWall(wX - 4, wZ + 2, wX - 4, wZ + wDepth/2, wY, 11, "warehouse"); 
  addWall(wX + 4, wZ - wDepth/2, wX + 4, wZ - 4, wY, 11, "warehouse"); 

  addBox(wX - wWidth/2 + 6, wY, wZ + 8, 4, 3, 3, "structure", "warehouse"); 
  const wApIdx = nodes.length;
  nodes.push({ x: wX - wWidth/2 + 6, y: wY + 3, z: wZ + 8, type: "it", size: 2.5, building: "warehouse" });

  addBox(wX + wWidth/2, wY, wZ - 6, 1, 9, 6, "structure", "warehouse");
  addBox(wX + wWidth/2, wY, wZ + 6, 1, 9, 6, "structure", "warehouse");

  const wIntakeIdx = nodes.length;
  addBox(wX + 10, wY, wZ - 10, 4, 5, 4, "electrical", "warehouse");
  const wValveIdx = nodes.length;
  nodes.push({ x: wX + 12, y: wY + 2, z: wZ - 2, type: "plumbing", size: 3, building: "warehouse" });

  // ============================================
  // 2. DATA HUB CENTER (Center: Offset X = 0)
  // ============================================
  const dcX = 0, dcY = -25, dcZ = 15;
  const dcWidth = 42, dcDepth = 30, dcHeight = 16;

  const dcFloorStart = nodes.length;
  nodes.push({ x: dcX - dcWidth/2, y: dcY, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY, z: dcZ + dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX - dcWidth/2, y: dcY, z: dcZ + dcDepth/2, type: "structure", building: "datacenter" });

  const dcRoofStart = nodes.length;
  nodes.push({ x: dcX - dcWidth/2, y: dcY + dcHeight, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY + dcHeight, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY + dcHeight, z: dcZ + dcDepth/2, type: "structure", building: "datacenter", label: "Data Center Hub" });
  nodes.push({ x: dcX - dcWidth/2, y: dcY + dcHeight, z: dcZ + dcDepth/2, type: "structure", building: "datacenter" });

  edges.push({ from: dcFloorStart, to: dcFloorStart + 1, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 1, to: dcFloorStart + 2, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 2, to: dcFloorStart + 3, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 3, to: dcFloorStart, type: "structure", building: "datacenter" });

  edges.push({ from: dcRoofStart, to: dcRoofStart + 1, type: "structure", building: "datacenter" });
  edges.push({ from: dcRoofStart + 1, to: dcRoofStart + 2, type: "structure", building: "datacenter" });
  edges.push({ from: dcRoofStart + 2, to: dcRoofStart + 3, type: "structure", building: "datacenter" });
  edges.push({ from: dcRoofStart + 3, to: dcRoofStart, type: "structure", building: "datacenter" });

  edges.push({ from: dcFloorStart, to: dcRoofStart, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 1, to: dcRoofStart + 1, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 2, to: dcRoofStart + 2, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 3, to: dcRoofStart + 3, type: "structure", building: "datacenter" });

  addWall(dcX - dcWidth/2 + 10, dcZ - dcDepth/2, dcX - dcWidth/2 + 10, dcZ + 4, dcY, 11, "datacenter"); 
  addDoor(dcX - dcWidth/2 + 10, dcY, dcZ + 5, 4, 8, "datacenter"); 

  addBox(dcX - 4, dcY, dcZ - 4, 3, 9, 4, "it", "datacenter");
  addBox(dcX - 4, dcY, dcZ + 4, 3, 9, 4, "it", "datacenter");
  addBox(dcX + 6, dcY, dcZ - 4, 3, 9, 4, "it", "datacenter");
  addBox(dcX + 6, dcY, dcZ + 4, 3, 9, 4, "it", "datacenter");
  
  const dcServerIdx = nodes.length - 2; 

  const dcUpsIdx = nodes.length;
  addBox(dcX - 14, dcY, dcZ - 3, 4, 7, 5, "electrical", "datacenter");
  const dcCoolingIdx = nodes.length;
  addBox(dcX + 14, dcY, dcZ + 3, 5, 8, 5, "plumbing", "datacenter");

  // ============================================
  // 3. CORPORATE TOWER (Right: Offset X = 90)
  // ============================================
  const tX = 90, tY = -25, tZ = -5;
  const tWidth = 26, tDepth = 26;
  const tFloorsY = [tY, tY + 16, tY + 32, tY + 48];

  tFloorsY.forEach((y, floorIdx) => {
    const startIdx = nodes.length;
    nodes.push({ x: tX - tWidth/2, y, z: tZ - tDepth/2, type: "structure", building: "tower" });
    nodes.push({ x: tX + tWidth/2, y, z: tZ - tDepth/2, type: "structure", building: "tower" });
    nodes.push({ x: tX + tWidth/2, y, z: tZ + tDepth/2, type: "structure", building: "tower" });
    nodes.push({ x: tX - tWidth/2, y, z: tZ + tDepth/2, type: "structure", building: "tower" });

    edges.push({ from: startIdx, to: startIdx + 1, type: "structure", building: "tower" });
    edges.push({ from: startIdx + 1, to: startIdx + 2, type: "structure", building: "tower" });
    edges.push({ from: startIdx + 2, to: startIdx + 3, type: "structure", building: "tower" });
    edges.push({ from: startIdx + 3, to: startIdx, type: "structure", building: "tower" });

    if (floorIdx > 0) {
      const prevStartIdx = startIdx - 4;
      edges.push({ from: prevStartIdx, to: startIdx, type: "structure", building: "tower" });
      edges.push({ from: prevStartIdx + 1, to: startIdx + 1, type: "structure", building: "tower" });
      edges.push({ from: prevStartIdx + 2, to: startIdx + 2, type: "structure", building: "tower" });
      edges.push({ from: prevStartIdx + 3, to: startIdx + 3, type: "structure", building: "tower" });
    }
  });

  const tApexIdx = nodes.length;
  nodes.push({ x: tX, y: tY + 60, z: tZ, type: "structure", size: 4, label: "Corporate Tower", building: "tower" });
  
  const lastFloorIdx = nodes.length - 5;
  edges.push({ from: lastFloorIdx, to: tApexIdx, type: "structure", building: "tower" });
  edges.push({ from: lastFloorIdx + 1, to: tApexIdx, type: "structure", building: "tower" });
  edges.push({ from: lastFloorIdx + 2, to: tApexIdx, type: "structure", building: "tower" });
  edges.push({ from: lastFloorIdx + 3, to: tApexIdx, type: "structure", building: "tower" });

  addBox(tX, tY, tZ, 5, 52, 5, "structure", "tower");

  addBox(tX - 6, tY, tZ + 6, 2, 3, 5, "structure", "tower");
  addDoor(tX - 13, tY, tZ - 13, 6, 7, "tower");

  addWall(tX - tWidth/2, tZ + 2, tX - 1, tZ + 2, tY + 16, 11, "tower");
  addBox(tX - 6, tY + 16, tZ - 5, 3, 2.5, 6, "structure", "tower");

  addBox(tX - 7, tY + 32, tZ + 6, 3, 2.5, 2, "structure", "tower");
  addBox(tX + 7, tY + 32, tZ - 6, 3, 2.5, 2, "structure", "tower");

  const tSolarIdx = nodes.length;
  addBox(tX - 5, tY + 48, tZ + 4, 3, 2.5, 3, "electrical", "tower");
  const tRiserIdx = nodes.length;
  nodes.push({ x: tX + 4, y: tY + 16, z: tZ + 4, type: "plumbing", size: 3, building: "tower" });
  const tApIdx = nodes.length;
  nodes.push({ x: tX, y: tY + 32, z: tZ + 3, type: "it", size: 3, building: "tower" });

  // =========================================================
  // 4. CONNECTING INTER-FACILITY UTILITIES & OUTDOOR PARKS
  // =========================================================
  
  edges.push({ from: wIntakeIdx, to: dcUpsIdx, type: "electrical", flow: true, building: "shared" });
  edges.push({ from: dcUpsIdx, to: tSolarIdx, type: "electrical", flow: true, building: "shared" });

  const mainPumpIdx = nodes.length;
  nodes.push({ x: -10, y: -25, z: -35, type: "plumbing", size: 5, label: "Central Water Intake", building: "shared", pulse: true });
  edges.push({ from: mainPumpIdx, to: wValveIdx, type: "plumbing", flow: true, building: "shared" });
  edges.push({ from: mainPumpIdx, to: dcCoolingIdx, type: "plumbing", flow: true, building: "shared" });
  edges.push({ from: mainPumpIdx, to: tRiserIdx, type: "plumbing", flow: true, building: "shared" });

  edges.push({ from: dcServerIdx, to: wApIdx, type: "it", flow: true, building: "shared" });
  edges.push({ from: dcServerIdx, to: tApIdx, type: "it", flow: true, building: "shared" });

  const cam1Idx = nodes.length;
  nodes.push({ x: -118, y: -25, z: -30, type: "security", size: 4, building: "shared" });
  const cam2Idx = nodes.length;
  nodes.push({ x: -118, y: -25, z: 35, type: "security", size: 4, building: "shared" });
  const cam3Idx = nodes.length;
  nodes.push({ x: 118, y: -25, z: 35, type: "security", size: 4, building: "shared" });
  const cam4Idx = nodes.length;
  nodes.push({ x: 118, y: -25, z: -30, type: "security", size: 4, building: "shared" });

  edges.push({ from: cam1Idx, to: cam2Idx, type: "security", building: "shared" });
  edges.push({ from: cam2Idx, to: cam3Idx, type: "security", building: "shared" });
  edges.push({ from: cam3Idx, to: cam4Idx, type: "security", building: "shared" });
  edges.push({ from: cam4Idx, to: cam1Idx, type: "security", building: "shared" });

  addBox(-15, -25, 40, 5, 5, 5, "security", "shared", "Security Checkpost");

  // Main Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width;
    let height = canvas.height;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    
    const handleResize = () => {
      resize();
    };
    window.addEventListener("resize", handleResize);

    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);
      const fov = 400;
      const cameraDistance = 350;

      const projectPoint = (x: number, y: number, z: number) => {
        let x1 = x * cosY - z * sinY;
        let z1 = x * sinY + z * cosY;
        let y2 = y * cosX - z1 * sinX;
        let z2 = y * sinX + z1 * cosX;
        const scale = (fov / (cameraDistance + z2)) * zoomRef.current;
        return {
          x: x1 * scale + width / 2 + cameraOffsetRef.current.x * scale,
          y: y2 * scale + height / 2 + cameraOffsetRef.current.y * scale,
          zDepth: z2,
          scale
        };
      };

      // Draw Blueprint grid paper background
      ctx.strokeStyle = "rgba(37, 99, 235, 0.05)"; 
      ctx.lineWidth = 0.5;
      const gridSpacing = 24;
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Floor Concentric Blueprint Compass rings
      ctx.strokeStyle = "rgba(37, 99, 235, 0.07)";
      ctx.lineWidth = 0.75;
      const drawFloorRing = (radius: number, dashed = false) => {
        if (dashed) ctx.setLineDash([3, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const angle = (i / 36) * Math.PI * 2;
          const rx = Math.cos(angle) * radius;
          const rz = Math.sin(angle) * radius;
          const p = projectPoint(rx, -25, rz);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        if (dashed) ctx.setLineDash([]);
      };
      drawFloorRing(50);
      drawFloorRing(105, true);

      // Floor green radar sweeping line
      const sweepAngle = (frame * 0.008) % (Math.PI * 2);
      const sweepEndX = Math.cos(sweepAngle) * 115;
      const sweepEndZ = Math.sin(sweepAngle) * 115;
      const sweepStart = projectPoint(0, -25, 0);
      const sweepEnd = projectPoint(sweepEndX, -25, sweepEndZ);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.12)"; 
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(sweepStart.x, sweepStart.y);
      ctx.lineTo(sweepEnd.x, sweepEnd.y);
      ctx.stroke();

      // Draw Technical corner crosshair markers
      const margin = 12;
      const markSize = 6;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.35)"; 
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(margin - markSize, margin); ctx.lineTo(margin + markSize, margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(margin, margin - markSize); ctx.lineTo(margin, margin + markSize); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(width - margin - markSize, margin); ctx.lineTo(width - margin + markSize, margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(width - margin, margin - markSize); ctx.lineTo(width - margin, margin + markSize); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(margin - markSize, height - margin); ctx.lineTo(margin + markSize, height - margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(margin, height - margin - markSize); ctx.lineTo(margin, height - margin + markSize); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(width - margin - markSize, height - margin); ctx.lineTo(width - margin + markSize, height - margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(width - margin, height - margin - markSize); ctx.lineTo(width - margin, height - margin + markSize); ctx.stroke();

      // Draw Blueprint Title Block in Bottom Right Corner (reflecting auto cycled active layers)
      if (width > 360) {
        const boxW = 150;
        const boxH = 55;
        const startX = width - boxW - margin;
        const startY = height - boxH - margin;

        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.fillRect(startX, startY, boxW, boxH);
        ctx.strokeStyle = "rgba(37, 99, 235, 0.2)";
        ctx.lineWidth = 1;
        ctx.strokeRect(startX, startY, boxW, boxH);

        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.font = "bold 8px Plus Jakarta Sans";
        ctx.textAlign = "left";
        ctx.fillText("SS SOLUTIONS / PLAN", startX + 8, startY + 12);
        
        ctx.fillStyle = "rgba(15, 23, 42, 0.5)";
        ctx.font = "6px Plus Jakarta Sans";
        ctx.fillText(`MODEL: INTEGRATED COMPLEX`, startX + 8, startY + 24);
        ctx.fillText(`VIEW: ${activeLayer.toUpperCase()} PATHS`, startX + 8, startY + 34);
        ctx.fillText("STATUS: AUTOMATED CYCLE", startX + 8, startY + 44);
      }

      // Smooth camera interpolation
      rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.08;
      rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.08;
      zoomRef.current += (targetZoomRef.current - zoomRef.current) * 0.08;
      cameraOffsetRef.current.x += (targetCameraOffsetRef.current.x - cameraOffsetRef.current.x) * 0.08;
      cameraOffsetRef.current.y += (targetCameraOffsetRef.current.y - cameraOffsetRef.current.y) * 0.08;

      if (autoRotateRef.current) {
        targetRotationRef.current.y += 0.0025;
      }

      // Project Nodes
      const projectedNodes = nodes.map((node) => {
        const p = projectPoint(node.x, node.y, node.z);
        return {
          x: p.x,
          y: p.y,
          zDepth: p.zDepth,
          scale: p.scale,
          type: node.type,
          size: node.size || 2.5,
          pulse: node.pulse,
          label: node.label,
          building: node.building,
        };
      });

      const isLayerActive = (type: string) => {
        if (activeLayer === "all") return true;
        if (activeLayer === "structure" && type === "structure") return true;
        return type === activeLayer;
      };

      const getLayerColor = (type: string, active: boolean, alpha: number, nodeOrEdgeBuilding?: string) => {
        let isBuildingActive = true;
        if (activeFacility && nodeOrEdgeBuilding && nodeOrEdgeBuilding !== "shared") {
          isBuildingActive = (nodeOrEdgeBuilding === activeFacility);
        }
        
        const finalAlpha = isBuildingActive ? alpha : alpha * 0.12;
        
        if (!active) return `rgba(148, 163, 184, ${finalAlpha * 0.08})`; 
        
        switch (type) {
          case "structure": return isBuildingActive ? `rgba(71, 85, 105, ${finalAlpha})` : `rgba(148, 163, 184, ${finalAlpha * 0.5})`;
          case "electrical": return `rgba(217, 119, 6, ${finalAlpha})`; 
          case "plumbing": return `rgba(37, 99, 235, ${finalAlpha})`; 
          case "security": return `rgba(220, 38, 38, ${finalAlpha})`; 
          case "it": return `rgba(13, 148, 136, ${finalAlpha})`; 
          case "housekeeping": return `rgba(22, 163, 74, ${finalAlpha})`; 
          default: return `rgba(148, 163, 184, ${finalAlpha})`;
        }
      };

      // Draw Bounding Box around the active facility
      let boundX = 0, boundY = 0, boundZ = 0;
      let bW = 0, bH = 0, bD = 0;
      let boundLabel = "";
      if (activeFacility === "warehouse") {
        boundX = wX; boundY = wY; boundZ = wZ; bW = wWidth + 4; bH = wHeight + 6; bD = wDepth + 4;
        boundLabel = "BOUNDING ZONE A / WAREHOUSE";
      } else if (activeFacility === "datacenter") {
        boundX = dcX; boundY = dcY; boundZ = dcZ; bW = dcWidth + 4; bH = dcHeight + 4; bD = dcDepth + 4;
        boundLabel = "BOUNDING ZONE B / DATA CENTER";
      } else if (activeFacility === "tower") {
        boundX = tX; boundY = tY; boundZ = tZ; bW = tWidth + 4; bH = tFloorsY[tFloorsY.length - 1] - tY + 12; bD = tDepth + 4;
        boundLabel = "BOUNDING ZONE C / OFFICE TOWER";
      }

      if (boundX !== 0) {
        ctx.strokeStyle = "rgba(37, 99, 235, 0.2)";
        ctx.lineWidth = 0.75;
        ctx.setLineDash([3, 3]);

        const corners = [
          projectPoint(boundX - bW/2, boundY, boundZ - bD/2),
          projectPoint(boundX + bW/2, boundY, boundZ - bD/2),
          projectPoint(boundX + bW/2, boundY, boundZ + bD/2),
          projectPoint(boundX - bW/2, boundY, boundZ + bD/2),
          projectPoint(boundX - bW/2, boundY + bH, boundZ - bD/2),
          projectPoint(boundX + bW/2, boundY + bH, boundZ - bD/2),
          projectPoint(boundX + bW/2, boundY + bH, boundZ + bD/2),
          projectPoint(boundX - bW/2, boundY + bH, boundZ + bD/2),
        ];

        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y); ctx.lineTo(corners[1].x, corners[1].y);
        ctx.lineTo(corners[2].x, corners[2].y); ctx.lineTo(corners[3].x, corners[3].y); ctx.closePath();
        ctx.moveTo(corners[4].x, corners[4].y); ctx.lineTo(corners[5].x, corners[5].y);
        ctx.lineTo(corners[6].x, corners[6].y); ctx.lineTo(corners[7].x, corners[7].y); ctx.closePath();
        ctx.moveTo(corners[0].x, corners[0].y); ctx.lineTo(corners[4].x, corners[4].y);
        ctx.moveTo(corners[1].x, corners[1].y); ctx.lineTo(corners[5].x, corners[5].y);
        ctx.moveTo(corners[2].x, corners[2].y); ctx.lineTo(corners[6].x, corners[6].y);
        ctx.moveTo(corners[3].x, corners[3].y); ctx.lineTo(corners[7].x, corners[7].y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = "rgba(37, 99, 235, 0.6)";
        ctx.font = "italic 7px Plus Jakarta Sans";
        ctx.textAlign = "left";
        ctx.fillText(boundLabel, corners[4].x, corners[4].y - 4);
      }

      // Draw Dimension Lines
      const drawDimensionLine = (
        p1: {x: number, y: number, z: number}, 
        p2: {x: number, y: number, z: number}, 
        labelText: string
      ) => {
        const proj1 = projectPoint(p1.x, p1.y, p1.z);
        const proj2 = projectPoint(p2.x, p2.y, p2.z);
        
        ctx.strokeStyle = "rgba(37, 99, 235, 0.25)";
        ctx.lineWidth = 0.75;
        ctx.setLineDash([2, 2]);
        
        ctx.beginPath();
        ctx.moveTo(proj1.x, proj1.y);
        ctx.lineTo(proj2.x, proj2.y);
        ctx.stroke();
        ctx.setLineDash([]);
        
        const angle = Math.atan2(proj2.y - proj1.y, proj2.x - proj1.x);
        const tickLen = 4;
        ctx.beginPath();
        ctx.moveTo(proj1.x - Math.sin(angle) * tickLen, proj1.y + Math.cos(angle) * tickLen);
        ctx.lineTo(proj1.x + Math.sin(angle) * tickLen, proj1.y - Math.cos(angle) * tickLen);
        ctx.moveTo(proj2.x - Math.sin(angle) * tickLen, proj2.y + Math.cos(angle) * tickLen);
        ctx.lineTo(proj2.x + Math.sin(angle) * tickLen, proj2.y - Math.cos(angle) * tickLen);
        ctx.stroke();
        
        const midX = (proj1.x + proj2.x) / 2;
        const midY = (proj1.y + proj2.y) / 2 - 4;
        ctx.fillStyle = "rgba(37, 99, 235, 0.55)";
        ctx.font = "bold 6.5px Plus Jakarta Sans";
        ctx.textAlign = "center";
        ctx.fillText(labelText, midX, midY);
      };
      
      drawDimensionLine({ x: wX + wWidth/2, y: -25, z: 0 }, { x: dcX - dcWidth/2, y: -25, z: 0 }, "DIST: 48.0m");
      drawDimensionLine({ x: dcX + dcWidth/2, y: -25, z: 0 }, { x: tX - tWidth/2, y: -25, z: 0 }, "DIST: 48.0m");

      // Draw Edges
      edges.forEach((edge) => {
        const fromNode = projectedNodes[edge.from];
        const toNode = projectedNodes[edge.to];
        
        if (
          fromNode.x < -100 || fromNode.x > width + 100 || 
          fromNode.y < -100 || fromNode.y > height + 100
        ) return;

        const active = isLayerActive(edge.type);
        const depthOpacity = Math.max(0.1, 1 - (fromNode.zDepth + 100) / 250);
        const alpha = (activeLayer === "all" ? 0.35 : activeLayer === edge.type ? 0.8 : 0.08) * depthOpacity;
        
        ctx.strokeStyle = getLayerColor(edge.type, active, alpha, edge.building);
        ctx.lineWidth = active ? (activeLayer === edge.type ? 1.5 : 1) : 0.5;

        // Draw Line
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();

        // Draw flowing data packets
        if (edge.flow && active) {
          const particleCount = 2;
          for (let p = 0; p < particleCount; p++) {
            const offset = p * 0.4;
            const t = (frame * 0.012 + offset) % 1;
            const flowX = fromNode.x + (toNode.x - fromNode.x) * t;
            const flowY = fromNode.y + (toNode.y - fromNode.y) * t;

            ctx.fillStyle = getLayerColor(edge.type, active, 1.0, edge.building);
            ctx.beginPath();
            ctx.arc(flowX, flowY, activeLayer === edge.type ? 2.5 : 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Special Housekeeping Sweep Plane
      if (activeLayer === "housekeeping" || activeLayer === "all") {
        const sweepY = Math.sin(frame * 0.02) * 35 - 5;
        const widthBound = 110;
        const depthBound = 40;
        
        const corners = [
          projectPoint(-widthBound, sweepY, -depthBound),
          projectPoint(widthBound, sweepY, -depthBound),
          projectPoint(widthBound, sweepY, depthBound),
          projectPoint(-widthBound, sweepY, depthBound),
        ];

        ctx.fillStyle = `rgba(16, 185, 129, ${activeLayer === "housekeeping" ? 0.06 : 0.015})`;
        ctx.strokeStyle = `rgba(16, 185, 129, ${activeLayer === "housekeeping" ? 0.35 : 0.12})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        ctx.lineTo(corners[1].x, corners[1].y);
        ctx.lineTo(corners[2].x, corners[2].y);
        ctx.lineTo(corners[3].x, corners[3].y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Draw Nodes
      projectedNodes.forEach((node) => {
        if (
          node.x < -20 || node.x > width + 20 || 
          node.y < -20 || node.y > height + 20
        ) return;

        const active = isLayerActive(node.type);
        const depthOpacity = Math.max(0.1, 1 - (node.zDepth + 100) / 250);
        const size = node.size * node.scale * 0.8;
        
        let alpha = (activeLayer === "all" ? 0.6 : activeLayer === node.type ? 1.0 : 0.1) * depthOpacity;
        ctx.fillStyle = getLayerColor(node.type, active, alpha, node.building);

        // Core Node Circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Pulsing animation
        if (active && (node.pulse || activeLayer === node.type)) {
          const pulseSize = size * (1.5 + Math.sin(frame * 0.1) * 0.4);
          ctx.strokeStyle = getLayerColor(node.type, active, 0.3 * depthOpacity, node.building);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw text labels
        if (node.label && active && (activeLayer === "all" || activeLayer === node.type)) {
          ctx.font = `bold ${Math.max(8.5, Math.min(10.5, 8 * node.scale))}px Plus Jakarta Sans`;
          const textWidth = ctx.measureText(node.label).width;
          const padX = 5;
          const padY = 3;
          const labelH = 11;

          ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
          ctx.fillRect(node.x - textWidth/2 - padX, node.y - size - 13 - padY, textWidth + padX * 2, labelH + padY * 2);
          ctx.strokeStyle = "rgba(37, 99, 235, 0.22)"; 
          ctx.lineWidth = 0.75;
          ctx.strokeRect(node.x - textWidth/2 - padX, node.y - size - 13 - padY, textWidth + padX * 2, labelH + padY * 2);

          ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
          ctx.textAlign = "center";
          ctx.fillText(node.label, node.x, node.y - size - 5);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [activeLayer, activeFacility]);

  return (
    <div ref={containerRef} className="w-full h-full relative flex flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-[320px] md:h-[450px] lg:h-[530px] max-w-full pointer-events-none"
        style={{
          filter: "drop-shadow(0 10px 20px rgba(15, 23, 42, 0.05))",
        }}
      />
    </div>
  );
};
