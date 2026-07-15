import { useEffect, useRef, useState } from "react";

interface Node3D {
  x: number;
  y: number;
  z: number;
  type: "structure" | "electrical" | "plumbing" | "security" | "it" | "housekeeping";
  pulse?: boolean;
  size?: number;
  label?: string;
}

interface Edge3D {
  from: number;
  to: number;
  type: "structure" | "electrical" | "plumbing" | "security" | "it" | "housekeeping";
  flow?: boolean;
}

interface Infrastructure3DCanvasProps {
  selectedLayer?: string;
  facilityType?: "tower" | "datacenter" | "warehouse";
  onLayerSelect?: (layer: string) => void;
  interactive?: boolean;
}

export const Infrastructure3DCanvas = ({
  selectedLayer = "all",
  facilityType = "tower",
  onLayerSelect,
  interactive = true,
}: Infrastructure3DCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Interaction variables (using refs to avoid React re-renders)
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ x: -0.3, y: 0.8 }); // Initial camera tilt
  const targetRotationRef = useRef({ x: -0.3, y: 0.8 });
  const zoomRef = useRef(1.1);
  const targetZoomRef = useRef(1.1);
  const autoRotateRef = useRef(true);
  const [isAutoSpinning, setIsAutoSpinning] = useState(true);

  // Reset auto-spin or zoom triggers
  useEffect(() => {
    // Reset camera angles on type change for best framing
    if (facilityType === "tower") {
      targetRotationRef.current = { x: -0.3, y: 0.8 };
      targetZoomRef.current = 1.1;
    } else if (facilityType === "datacenter") {
      targetRotationRef.current = { x: -0.5, y: 0.6 };
      targetZoomRef.current = 1.0;
    } else {
      targetRotationRef.current = { x: -0.4, y: 0.7 };
      targetZoomRef.current = 0.95;
    }
  }, [facilityType]);

  const selectLayer = (layer: string) => {
    if (onLayerSelect) {
      onLayerSelect(layer);
    }
  };

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (!interactive) return;
      isDraggingRef.current = true;
      autoRotateRef.current = false;
      setIsAutoSpinning(false);
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;
      
      targetRotationRef.current.y += deltaX * 0.007;
      targetRotationRef.current.x = Math.max(-Math.PI / 2 + 0.1, Math.min(Math.PI / 2 - 0.1, targetRotationRef.current.x + deltaY * 0.007));
      
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      if (!interactive) return;
      e.preventDefault();
      targetZoomRef.current = Math.max(0.4, Math.min(2.5, targetZoomRef.current - e.deltaY * 0.0015));
    };

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      canvas.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (canvas) {
        canvas.removeEventListener("mousedown", handleMouseDown);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      if (canvas) {
        canvas.removeEventListener("wheel", handleWheel);
      }
    };
  }, [interactive]);

  // Model Definition
  const nodes: Node3D[] = [];
  const edges: Edge3D[] = [];

  // Generate Geometry based on facility type
  if (facilityType === "tower") {
    // 1. TOWER GEOMETRY (Standard multi-story skyscraper)
    const buildingWidth = 70;
    const buildingDepth = 70;
    const floorsY = [-80, -40, 0, 40, 80];

    floorsY.forEach((y, floorIdx) => {
      const startIdx = nodes.length;
      // Corners
      nodes.push({ x: -buildingWidth/2, y, z: -buildingDepth/2, type: "structure" });
      nodes.push({ x: buildingWidth/2, y, z: -buildingDepth/2, type: "structure" });
      nodes.push({ x: buildingWidth/2, y, z: buildingDepth/2, type: "structure" });
      nodes.push({ x: -buildingWidth/2, y, z: buildingDepth/2, type: "structure" });
      nodes.push({ x: 0, y, z: 0, type: "structure" });

      edges.push({ from: startIdx, to: startIdx + 1, type: "structure" });
      edges.push({ from: startIdx + 1, to: startIdx + 2, type: "structure" });
      edges.push({ from: startIdx + 2, to: startIdx + 3, type: "structure" });
      edges.push({ from: startIdx + 3, to: startIdx, type: "structure" });
      edges.push({ from: startIdx, to: startIdx + 4, type: "structure" });
      edges.push({ from: startIdx + 1, to: startIdx + 4, type: "structure" });
      edges.push({ from: startIdx + 2, to: startIdx + 4, type: "structure" });
      edges.push({ from: startIdx + 3, to: startIdx + 4, type: "structure" });

      if (floorIdx > 0) {
        const prevStartIdx = startIdx - 5;
        edges.push({ from: prevStartIdx, to: startIdx, type: "structure" });
        edges.push({ from: prevStartIdx + 1, to: startIdx + 1, type: "structure" });
        edges.push({ from: prevStartIdx + 2, to: startIdx + 2, type: "structure" });
        edges.push({ from: prevStartIdx + 3, to: startIdx + 3, type: "structure" });
        edges.push({ from: prevStartIdx + 4, to: startIdx + 4, type: "structure" });
      }
    });

    const topSlabStart = nodes.length - 5;
    const apexIdx = nodes.length;
    nodes.push({ x: 0, y: 110, z: 0, type: "structure", label: "Helipad" });
    edges.push({ from: topSlabStart, to: apexIdx, type: "structure" });
    edges.push({ from: topSlabStart + 1, to: apexIdx, type: "structure" });
    edges.push({ from: topSlabStart + 2, to: apexIdx, type: "structure" });
    edges.push({ from: topSlabStart + 3, to: apexIdx, type: "structure" });

    // Electrical
    const genIdx = nodes.length;
    nodes.push({ x: -45, y: -80, z: -45, type: "electrical", pulse: true, size: 6, label: "Generator" });
    const elecRiserStart = nodes.length;
    floorsY.forEach((y) => nodes.push({ x: -10, y: y + 5, z: -10, type: "electrical" }));
    edges.push({ from: genIdx, to: elecRiserStart, type: "electrical", flow: true });
    for (let i = 0; i < floorsY.length - 1; i++) {
      edges.push({ from: elecRiserStart + i, to: elecRiserStart + i + 1, type: "electrical", flow: true });
    }
    const solarIdx = nodes.length;
    nodes.push({ x: 15, y: 80, z: 15, type: "electrical", size: 4, label: "Solar Grid" });
    edges.push({ from: solarIdx, to: elecRiserStart + 4, type: "electrical" });

    floorsY.forEach((y, idx) => {
      const outletIdx = nodes.length;
      nodes.push({ x: 25, y: y + 2, z: -25, type: "electrical", size: 3 });
      edges.push({ from: elecRiserStart + idx, to: outletIdx, type: "electrical" });
    });

    // Plumbing
    const pumpIdx = nodes.length;
    nodes.push({ x: 35, y: -80, z: 35, type: "plumbing", size: 6, label: "Pump Hub" });
    const waterRiserStart = nodes.length;
    floorsY.forEach((y) => nodes.push({ x: 10, y: y + 5, z: 10, type: "plumbing" }));
    edges.push({ from: pumpIdx, to: waterRiserStart, type: "plumbing", flow: true });
    for (let i = 0; i < floorsY.length - 1; i++) {
      edges.push({ from: waterRiserStart + i, to: waterRiserStart + i + 1, type: "plumbing", flow: true });
    }
    const tankIdx = nodes.length;
    nodes.push({ x: -15, y: 100, z: 15, type: "plumbing", size: 8, label: "Water Tank" });
    edges.push({ from: waterRiserStart + 4, to: tankIdx, type: "plumbing", flow: true });

    floorsY.forEach((y, idx) => {
      const faucetIdx = nodes.length;
      nodes.push({ x: -20, y: y + 2, z: 25, type: "plumbing", size: 3 });
      edges.push({ from: waterRiserStart + idx, to: faucetIdx, type: "plumbing" });
    });

    // IT Network
    const serverIdx = nodes.length;
    nodes.push({ x: 0, y: -80, z: 20, type: "it", size: 7, label: "Servers" });
    const sw1Idx = nodes.length;
    nodes.push({ x: -15, y: 0, z: -15, type: "it", size: 4, label: "Switch L1" });
    const sw2Idx = nodes.length;
    nodes.push({ x: 20, y: 40, z: 20, type: "it", size: 4, label: "Switch L3" });
    const satIdx = nodes.length;
    nodes.push({ x: -20, y: 95, z: -20, type: "it", size: 8, label: "Satellite" });

    edges.push({ from: serverIdx, to: sw1Idx, type: "it", flow: true });
    edges.push({ from: sw1Idx, to: sw2Idx, type: "it", flow: true });
    edges.push({ from: sw2Idx, to: satIdx, type: "it", flow: true });

    // Security
    const hqIdx = nodes.length;
    nodes.push({ x: 20, y: -40, z: -20, type: "security", size: 6, label: "Sec HQ" });
    const c1 = nodes.length;
    nodes.push({ x: -35, y: -40, z: 35, type: "security", size: 4, label: "Cam A" });
    const c2 = nodes.length;
    nodes.push({ x: 35, y: 40, z: -35, type: "security", size: 4, label: "Cam B" });
    const mainGate = nodes.length;
    nodes.push({ x: 0, y: -80, z: -50, type: "security", size: 6, label: "Gate Lobby" });

    edges.push({ from: hqIdx, to: c1, type: "security" });
    edges.push({ from: hqIdx, to: c2, type: "security" });
    edges.push({ from: hqIdx, to: mainGate, type: "security", flow: true });

  } else if (facilityType === "datacenter") {
    // 2. DATA CENTER GEOMETRY (Wide, flat server farm building)
    const dcWidth = 120;
    const dcDepth = 80;
    const dcHeight = 35;

    // Structure Floor
    const corners = [
      { x: -dcWidth/2, y: -30, z: -dcDepth/2 },
      { x: dcWidth/2, y: -30, z: -dcDepth/2 },
      { x: dcWidth/2, y: -30, z: dcDepth/2 },
      { x: -dcWidth/2, y: -30, z: dcDepth/2 },
    ];
    // Ceiling corners
    const ceilCorners = corners.map(c => ({ ...c, y: -30 + dcHeight }));

    const startIdx = nodes.length;
    corners.forEach(c => nodes.push({ x: c.x, y: c.y, z: c.z, type: "structure" }));
    ceilCorners.forEach(c => nodes.push({ x: c.x, y: c.y, z: c.z, type: "structure" }));

    // Floor connections
    edges.push({ from: startIdx, to: startIdx + 1, type: "structure" });
    edges.push({ from: startIdx + 1, to: startIdx + 2, type: "structure" });
    edges.push({ from: startIdx + 2, to: startIdx + 3, type: "structure" });
    edges.push({ from: startIdx + 3, to: startIdx, type: "structure" });

    // Ceiling connections
    edges.push({ from: startIdx + 4, to: startIdx + 5, type: "structure" });
    edges.push({ from: startIdx + 5, to: startIdx + 6, type: "structure" });
    edges.push({ from: startIdx + 6, to: startIdx + 7, type: "structure" });
    edges.push({ from: startIdx + 7, to: startIdx + 4, type: "structure" });

    // Columns
    edges.push({ from: startIdx, to: startIdx + 4, type: "structure" });
    edges.push({ from: startIdx + 1, to: startIdx + 5, type: "structure" });
    edges.push({ from: startIdx + 2, to: startIdx + 6, type: "structure" });
    edges.push({ from: startIdx + 3, to: startIdx + 7, type: "structure" });

    // Partition grid
    nodes.push({ x: 0, y: -30, z: -dcDepth/2, type: "structure" });
    nodes.push({ x: 0, y: -30, z: dcDepth/2, type: "structure" });
    edges.push({ from: nodes.length - 2, to: nodes.length - 1, type: "structure" });

    // IT - Server Racks Rows
    const rack1Start = nodes.length;
    for (let x = -40; x <= -10; x += 15) {
      nodes.push({ x, y: -25, z: -15, type: "it", size: 4, label: `Rack A` });
      nodes.push({ x, y: -25, z: 15, type: "it", size: 4, label: `Rack B` });
      edges.push({ from: nodes.length - 2, to: nodes.length - 1, type: "it" });
    }
    const coreSwitchIdx = nodes.length;
    nodes.push({ x: -25, y: -20, z: 0, type: "it", size: 7, label: "Core Switch", pulse: true });
    for (let i = 0; i < 3; i++) {
      edges.push({ from: coreSwitchIdx, to: rack1Start + (i * 2), type: "it", flow: true });
    }

    // Plumbing - Chilled Water Loops
    const chillerIdx = nodes.length;
    nodes.push({ x: 45, y: -25, z: 25, type: "plumbing", size: 7, label: "Chiller A" });
    const coolingTowerIdx = nodes.length;
    nodes.push({ x: 45, y: 15, z: 25, type: "plumbing", size: 8, label: "Cooling Tower" });
    edges.push({ from: chillerIdx, to: coolingTowerIdx, type: "plumbing", flow: true });
    
    // Pipes routing to IT racks
    const pipeSendIdx = nodes.length;
    nodes.push({ x: 20, y: -28, z: 0, type: "plumbing" });
    edges.push({ from: chillerIdx, to: pipeSendIdx, type: "plumbing", flow: true });
    edges.push({ from: pipeSendIdx, to: coreSwitchIdx, type: "plumbing" }); // Cooling server core

    // Electrical - Main Distribution Room
    const subStationIdx = nodes.length;
    nodes.push({ x: 30, y: -25, z: -25, type: "electrical", size: 6, label: "PDU Console" });
    const batteryRoomIdx = nodes.length;
    nodes.push({ x: 10, y: -25, z: -25, type: "electrical", size: 5, label: "UPS Batteries" });
    edges.push({ from: subStationIdx, to: batteryRoomIdx, type: "electrical", flow: true });
    edges.push({ from: batteryRoomIdx, to: coreSwitchIdx, type: "electrical", flow: true });

    // Security - Access Scans
    const biometricIdx = nodes.length;
    nodes.push({ x: -5, y: -25, z: -35, type: "security", size: 5, label: "Biometric Entry" });
    const roomCamIdx = nodes.length;
    nodes.push({ x: -25, y: 5, z: -25, type: "security", size: 4, label: "Dome Cam" });
    edges.push({ from: biometricIdx, to: roomCamIdx, type: "security" });

  } else {
    // 3. INDUSTRIAL WAREHOUSE GEOMETRY (Low, wide hangar building with trusses)
    const whWidth = 100;
    const whDepth = 90;
    const whHeight = 45;

    const startIdx = nodes.length;
    // Floor Slab
    nodes.push({ x: -whWidth/2, y: -40, z: -whDepth/2, type: "structure" });
    nodes.push({ x: whWidth/2, y: -40, z: -whDepth/2, type: "structure" });
    nodes.push({ x: whWidth/2, y: -40, z: whDepth/2, type: "structure" });
    nodes.push({ x: -whWidth/2, y: -40, z: whDepth/2, type: "structure" });

    // Roof Truss Slabs (Angled gable roof)
    nodes.push({ x: -whWidth/2, y: 5, z: -whDepth/2, type: "structure" });
    nodes.push({ x: whWidth/2, y: 5, z: -whDepth/2, type: "structure" });
    nodes.push({ x: whWidth/2, y: 5, z: whDepth/2, type: "structure" });
    nodes.push({ x: -whWidth/2, y: 5, z: whDepth/2, type: "structure" });

    // Roof Apex nodes
    nodes.push({ x: 0, y: 20, z: -whDepth/2, type: "structure" });
    nodes.push({ x: 0, y: 20, z: whDepth/2, type: "structure" });

    // Floor connections
    edges.push({ from: startIdx, to: startIdx + 1, type: "structure" });
    edges.push({ from: startIdx + 1, to: startIdx + 2, type: "structure" });
    edges.push({ from: startIdx + 2, to: startIdx + 3, type: "structure" });
    edges.push({ from: startIdx + 3, to: startIdx, type: "structure" });

    // Roof framing
    edges.push({ from: startIdx + 4, to: startIdx + 5, type: "structure" });
    edges.push({ from: startIdx + 5, to: startIdx + 6, type: "structure" });
    edges.push({ from: startIdx + 6, to: startIdx + 7, type: "structure" });
    edges.push({ from: startIdx + 7, to: startIdx + 4, type: "structure" });

    // Truss columns
    edges.push({ from: startIdx, to: startIdx + 4, type: "structure" });
    edges.push({ from: startIdx + 1, to: startIdx + 5, type: "structure" });
    edges.push({ from: startIdx + 2, to: startIdx + 6, type: "structure" });
    edges.push({ from: startIdx + 3, to: startIdx + 7, type: "structure" });

    // Apex truss lines
    edges.push({ from: startIdx + 4, to: startIdx + 8, type: "structure" });
    edges.push({ from: startIdx + 5, to: startIdx + 8, type: "structure" });
    edges.push({ from: startIdx + 6, to: startIdx + 9, type: "structure" });
    edges.push({ from: startIdx + 7, to: startIdx + 9, type: "structure" });
    edges.push({ from: startIdx + 8, to: startIdx + 9, type: "structure" }); // Ridge line

    // Electrical - Machinery Drops
    const mainPduIdx = nodes.length;
    nodes.push({ x: -40, y: -40, z: -35, type: "electrical", size: 6, label: "Bus Panel" });
    const machine1Idx = nodes.length;
    nodes.push({ x: -10, y: -40, z: -10, type: "electrical", size: 5, label: "Machinery A" });
    const machine2Idx = nodes.length;
    nodes.push({ x: 20, y: -40, z: 10, type: "electrical", size: 5, label: "Machinery B" });

    // Overhead high-bay cable drops
    const drop1Idx = nodes.length;
    nodes.push({ x: -10, y: 10, z: -10, type: "electrical" });
    const drop2Idx = nodes.length;
    nodes.push({ x: 20, y: 10, z: 10, type: "electrical" });

    edges.push({ from: mainPduIdx, to: drop1Idx, type: "electrical" });
    edges.push({ from: mainPduIdx, to: drop2Idx, type: "electrical" });
    edges.push({ from: drop1Idx, to: machine1Idx, type: "electrical", flow: true });
    edges.push({ from: drop2Idx, to: machine2Idx, type: "electrical", flow: true });

    // Plumbing - Sprinkler System Grid
    const mainValveIdx = nodes.length;
    nodes.push({ x: 40, y: -40, z: 35, type: "plumbing", size: 6, label: "Sprinkler Valve" });
    const overheadPlumb1 = nodes.length;
    nodes.push({ x: 0, y: 10, z: 0, type: "plumbing" });
    const sprinkler1 = nodes.length;
    nodes.push({ x: -25, y: 5, z: 25, type: "plumbing", size: 3 });
    const sprinkler2 = nodes.length;
    nodes.push({ x: 25, y: 5, z: -25, type: "plumbing", size: 3 });

    edges.push({ from: mainValveIdx, to: overheadPlumb1, type: "plumbing", flow: true });
    edges.push({ from: overheadPlumb1, to: sprinkler1, type: "plumbing", flow: true });
    edges.push({ from: overheadPlumb1, to: sprinkler2, type: "plumbing", flow: true });

    // IT - Network access points
    const switchIdx = nodes.length;
    nodes.push({ x: -40, y: -20, z: 30, type: "it", size: 5, label: "AP Core" });
    const ap1 = nodes.length;
    nodes.push({ x: 0, y: 12, z: -20, type: "it", size: 4, label: "AP 01" });
    const ap2 = nodes.length;
    nodes.push({ x: 30, y: 12, z: 20, type: "it", size: 4, label: "AP 02" });

    edges.push({ from: switchIdx, to: ap1, type: "it", flow: true });
    edges.push({ from: switchIdx, to: ap2, type: "it", flow: true });

    // Security - Loading docks cameras
    const secConsoleIdx = nodes.length;
    nodes.push({ x: 35, y: -40, z: -35, type: "security", size: 5, label: "Sentry Gate" });
    const dockCamIdx = nodes.length;
    nodes.push({ x: 45, y: 0, z: 0, type: "security", size: 4, label: "Dock Cam" });
    edges.push({ from: secConsoleIdx, to: dockCamIdx, type: "security" });
  }

  // Main Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width;
    let height = canvas.height;

    // Handle high DPI screens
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

    // Timing helper
    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      // Smooth camera interpolation
      rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.08;
      rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.08;
      zoomRef.current += (targetZoomRef.current - zoomRef.current) * 0.08;

      // Auto-rotation
      if (autoRotateRef.current) {
        targetRotationRef.current.y += 0.0025;
      }

      const fov = 400;
      const cameraDistance = 350;

      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);

      // Project Nodes
      const projectedNodes = nodes.map((node) => {
        // Rotate Y
        let x1 = node.x * cosY - node.z * sinY;
        let z1 = node.x * sinY + node.z * cosY;

        // Rotate X
        let y2 = node.y * cosX - z1 * sinX;
        let z2 = node.y * sinX + z1 * cosX;

        // Scale & Project
        const scale = (fov / (cameraDistance + z2)) * zoomRef.current;
        const px = x1 * scale + width / 2;
        const py = y2 * scale + height / 2;

        return {
          x: px,
          y: py,
          zDepth: z2,
          scale,
          type: node.type,
          size: node.size || 2.5,
          pulse: node.pulse,
          label: node.label,
        };
      });

      // Layer Filter Helper
      const isLayerActive = (type: string) => {
        if (selectedLayer === "all") return true;
        if (selectedLayer === "structure" && type === "structure") return true;
        return type === selectedLayer;
      };

      // Get Layer Color
      const getLayerColor = (type: string, active: boolean, alpha: number) => {
        if (!active) return `rgba(51, 65, 85, ${alpha * 0.15})`; // Dark faded slate
        
        switch (type) {
          case "structure": return `rgba(217, 119, 6, ${alpha})`; // Amber Gold
          case "electrical": return `rgba(245, 158, 11, ${alpha})`; // Yellow Glow
          case "plumbing": return `rgba(59, 130, 246, ${alpha})`; // Electric Blue
          case "security": return `rgba(239, 68, 68, ${alpha})`; // Neon Red
          case "it": return `rgba(6, 182, 212, ${alpha})`; // Cyan Network
          case "housekeeping": return `rgba(16, 185, 129, ${alpha})`; // Emerald Clean
          default: return `rgba(148, 163, 184, ${alpha})`;
        }
      };

      // Draw Edges
      edges.forEach((edge) => {
        const fromNode = projectedNodes[edge.from];
        const toNode = projectedNodes[edge.to];
        
        // Skip rendering if offscreen
        if (
          fromNode.x < -100 || fromNode.x > width + 100 || 
          fromNode.y < -100 || fromNode.y > height + 100
        ) return;

        const active = isLayerActive(edge.type);
        const depthOpacity = Math.max(0.1, 1 - (fromNode.zDepth + 100) / 250);
        const alpha = (selectedLayer === "all" ? 0.35 : selectedLayer === edge.type ? 0.8 : 0.08) * depthOpacity;
        
        ctx.strokeStyle = getLayerColor(edge.type, active, alpha);
        ctx.lineWidth = active ? (selectedLayer === edge.type ? 1.5 : 1) : 0.5;

        // Draw Line
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();

        // Draw flowing data packets
        if (edge.flow && active) {
          const t = (frame * 0.015) % 1;
          const flowX = fromNode.x + (toNode.x - fromNode.x) * t;
          const flowY = fromNode.y + (toNode.y - fromNode.y) * t;

          ctx.fillStyle = getLayerColor(edge.type, active, 1.0);
          ctx.beginPath();
          ctx.arc(flowX, flowY, selectedLayer === edge.type ? 3 : 2, 0, Math.PI * 2);
          ctx.fill();

          // Outer Glow
          ctx.fillStyle = getLayerColor(edge.type, active, 0.3);
          ctx.beginPath();
          ctx.arc(flowX, flowY, selectedLayer === edge.type ? 6 : 4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Special Housekeeping Sweep Plane
      if (selectedLayer === "housekeeping" || selectedLayer === "all") {
        const sweepY = Math.sin(frame * 0.02) * (facilityType === "tower" ? 90 : facilityType === "datacenter" ? 30 : 40);
        // Project 4 corner points of scan plane
        const widthBound = facilityType === "tower" ? 45 : facilityType === "datacenter" ? 65 : 55;
        const depthBound = facilityType === "tower" ? 45 : facilityType === "datacenter" ? 45 : 50;
        
        const corners = [
          { x: -widthBound, y: sweepY, z: -depthBound },
          { x: widthBound, y: sweepY, z: -depthBound },
          { x: widthBound, y: sweepY, z: depthBound },
          { x: -widthBound, y: sweepY, z: depthBound },
        ].map(p => {
          let x1 = p.x * cosY - p.z * sinY;
          let z1 = p.x * sinY + p.z * cosY;
          let y2 = p.y * cosX - z1 * sinX;
          let z2 = p.y * sinX + z1 * cosX;
          const scale = (fov / (cameraDistance + z2)) * zoomRef.current;
          return { x: x1 * scale + width / 2, y: y2 * scale + height / 2 };
        });

        // Draw scan plane polygon
        ctx.fillStyle = `rgba(16, 185, 129, ${selectedLayer === "housekeeping" ? 0.08 : 0.02})`;
        ctx.strokeStyle = `rgba(16, 185, 129, ${selectedLayer === "housekeeping" ? 0.4 : 0.15})`;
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
        // Skip rendering if offscreen
        if (
          node.x < -20 || node.x > width + 20 || 
          node.y < -20 || node.y > height + 20
        ) return;

        const active = isLayerActive(node.type);
        const depthOpacity = Math.max(0.1, 1 - (node.zDepth + 100) / 250);
        const size = node.size * node.scale * 0.8;
        
        let alpha = (selectedLayer === "all" ? 0.6 : selectedLayer === node.type ? 1.0 : 0.1) * depthOpacity;
        ctx.fillStyle = getLayerColor(node.type, active, alpha);

        // Core Node Circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Pulsing animation
        if (active && (node.pulse || selectedLayer === node.type)) {
          const pulseSize = size * (1.5 + Math.sin(frame * 0.1) * 0.4);
          ctx.strokeStyle = getLayerColor(node.type, active, 0.3 * depthOpacity);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw text labels for key nodes
        if (node.label && active && (selectedLayer === "all" || selectedLayer === node.type)) {
          ctx.fillStyle = "rgba(248, 250, 252, 0.8)";
          ctx.font = `${Math.max(9, Math.min(11, 8 * node.scale))}px Space Grotesk`;
          ctx.textAlign = "center";
          ctx.fillText(node.label, node.x, node.y - size - 6);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [selectedLayer, facilityType]);

  const toggleAutoSpin = () => {
    autoRotateRef.current = !autoRotateRef.current;
    setIsAutoSpinning(autoRotateRef.current);
  };

  const resetCamera = () => {
    if (facilityType === "tower") {
      targetRotationRef.current = { x: -0.3, y: 0.8 };
      targetZoomRef.current = 1.1;
    } else if (facilityType === "datacenter") {
      targetRotationRef.current = { x: -0.5, y: 0.6 };
      targetZoomRef.current = 1.0;
    } else {
      targetRotationRef.current = { x: -0.4, y: 0.7 };
      targetZoomRef.current = 0.95;
    }
    autoRotateRef.current = false;
    setIsAutoSpinning(false);
  };

  return (
    <div ref={containerRef} className="w-full h-full relative flex flex-col items-center justify-center">
      {/* 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-[320px] md:h-[450px] lg:h-[530px] max-w-full cursor-grab active:cursor-grabbing"
        style={{
          filter: "drop-shadow(0 15px 35px rgba(0,0,0,0.4))",
        }}
      />

      {/* Floating HUD Controls */}
      {interactive && (
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-slate-950/70 border border-slate-800/80 rounded-lg p-2.5 backdrop-blur-md text-[10px] md:text-xs z-20">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={toggleAutoSpin}
              className={`px-3 py-1 rounded transition-colors ${
                isAutoSpinning
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
              }`}
            >
              {isAutoSpinning ? "■ STOP SPIN" : "▶ AUTO SPIN"}
            </button>
            <button
              type="button"
              onClick={resetCamera}
              className="px-3 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              ⟲ RESET CAMERA
            </button>
          </div>

          <div className="text-slate-500 font-mono hidden sm:block">
            DRAG TO ROTATE // SCROLL TO ZOOM
          </div>

          {/* Quick HUD filters */}
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {["all", "electrical", "plumbing", "security", "it"].map((lay) => (
              <button
                type="button"
                key={lay}
                onClick={() => selectLayer(lay)}
                className={`px-2 py-0.5 rounded capitalize font-mono text-[9px] border transition-all ${
                  selectedLayer === lay
                    ? "bg-primary/20 text-cyan-300 border-cyan-500/50"
                    : "bg-transparent text-slate-500 border-transparent hover:text-slate-300"
                }`}
              >
                {lay === "all" ? "SHOW ALL" : lay}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
