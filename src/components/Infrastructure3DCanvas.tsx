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
  selectedLayer = "all",
  facilityType = "tower",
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

  // Smooth camera centering and offsets based on selected facility focus
  useEffect(() => {
    if (facilityType === "tower") {
      targetCameraOffsetRef.current = { x: -35, y: 0 };
      targetZoomRef.current = 1.25;
      targetRotationRef.current.x = -0.28;
    } else if (facilityType === "datacenter") {
      targetCameraOffsetRef.current = { x: 0, y: 0 };
      targetZoomRef.current = 1.45;
      targetRotationRef.current.x = -0.32;
    } else {
      // warehouse
      targetCameraOffsetRef.current = { x: 35, y: 0 };
      targetZoomRef.current = 1.25;
      targetRotationRef.current.x = -0.28;
    }
  }, [facilityType]);

  useEffect(() => {
    // Keep auto-spin running permanently with no interactive listeners
    autoRotateRef.current = true;
    setIsAutoSpinning(true);
  }, []);

  // Model Definition
  const nodes: Node3D[] = [];
  const edges: Edge3D[] = [];

  // ============================================
  // 1. WAREHOUSE (Left: Offset X = -70)
  // ============================================
  const wX = -65, wY = -25, wZ = -5;
  const wWidth = 36, wDepth = 30, wHeight = 22;

  const wFloorStart = nodes.length;
  // Floor corners
  nodes.push({ x: wX - wWidth/2, y: wY, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY, z: wZ + wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX - wWidth/2, y: wY, z: wZ + wDepth/2, type: "structure", building: "warehouse" });

  const wRoofStart = nodes.length;
  // Roof corners
  nodes.push({ x: wX - wWidth/2, y: wY + wHeight, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY + wHeight, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX + wWidth/2, y: wY + wHeight, z: wZ + wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX - wWidth/2, y: wY + wHeight, z: wZ + wDepth/2, type: "structure", building: "warehouse" });

  const wApexStart = nodes.length;
  // Gable roof apex
  nodes.push({ x: wX, y: wY + wHeight + 6, z: wZ - wDepth/2, type: "structure", building: "warehouse" });
  nodes.push({ x: wX, y: wY + wHeight + 6, z: wZ + wDepth/2, type: "structure", building: "warehouse" });

  // Connect floor slab
  edges.push({ from: wFloorStart, to: wFloorStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 1, to: wFloorStart + 2, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 2, to: wFloorStart + 3, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 3, to: wFloorStart, type: "structure", building: "warehouse" });

  // Connect roof slab
  edges.push({ from: wRoofStart, to: wRoofStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 1, to: wRoofStart + 2, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 2, to: wRoofStart + 3, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 3, to: wRoofStart, type: "structure", building: "warehouse" });

  // Connect vertical pillars
  edges.push({ from: wFloorStart, to: wRoofStart, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 1, to: wRoofStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 2, to: wRoofStart + 2, type: "structure", building: "warehouse" });
  edges.push({ from: wFloorStart + 3, to: wRoofStart + 3, type: "structure", building: "warehouse" });

  // Connect gable roof rafters
  edges.push({ from: wRoofStart, to: wApexStart, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 1, to: wApexStart, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 2, to: wApexStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wRoofStart + 3, to: wApexStart + 1, type: "structure", building: "warehouse" });
  edges.push({ from: wApexStart, to: wApexStart + 1, type: "structure", building: "warehouse" });

  // Warehouse nodes
  const wIntakeIdx = nodes.length;
  nodes.push({ x: wX - 8, y: wY + 2, z: wZ - 8, type: "electrical", size: 4.5, label: "Substation", building: "warehouse", pulse: true });
  const wValveIdx = nodes.length;
  nodes.push({ x: wX + 8, y: wY + 2, z: wZ - 8, type: "plumbing", size: 4, label: "Valve Board", building: "warehouse" });
  const wApIdx = nodes.length;
  nodes.push({ x: wX, y: wY + wHeight / 2, z: wZ, type: "it", size: 4, label: "Logistics AP", building: "warehouse" });

  // ============================================
  // 2. DATA HUB CENTER (Center: Offset X = 0)
  // ============================================
  const dcX = 0, dcY = -25, dcZ = 15;
  const dcWidth = 42, dcDepth = 30, dcHeight = 16;

  const dcFloorStart = nodes.length;
  // Floor corners
  nodes.push({ x: dcX - dcWidth/2, y: dcY, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY, z: dcZ + dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX - dcWidth/2, y: dcY, z: dcZ + dcDepth/2, type: "structure", building: "datacenter" });

  const dcRoofStart = nodes.length;
  // Roof corners
  nodes.push({ x: dcX - dcWidth/2, y: dcY + dcHeight, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY + dcHeight, z: dcZ - dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX + dcWidth/2, y: dcY + dcHeight, z: dcZ + dcDepth/2, type: "structure", building: "datacenter" });
  nodes.push({ x: dcX - dcWidth/2, y: dcY + dcHeight, z: dcZ + dcDepth/2, type: "structure", building: "datacenter" });

  // Connect floor slab
  edges.push({ from: dcFloorStart, to: dcFloorStart + 1, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 1, to: dcFloorStart + 2, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 2, to: dcFloorStart + 3, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 3, to: dcFloorStart, type: "structure", building: "datacenter" });

  // Connect roof slab
  edges.push({ from: dcRoofStart, to: dcRoofStart + 1, type: "structure", building: "datacenter" });
  edges.push({ from: dcRoofStart + 1, to: dcRoofStart + 2, type: "structure", building: "datacenter" });
  edges.push({ from: dcRoofStart + 2, to: dcRoofStart + 3, type: "structure", building: "datacenter" });
  edges.push({ from: dcRoofStart + 3, to: dcRoofStart, type: "structure", building: "datacenter" });

  // Connect vertical pillars
  edges.push({ from: dcFloorStart, to: dcRoofStart, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 1, to: dcRoofStart + 1, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 2, to: dcRoofStart + 2, type: "structure", building: "datacenter" });
  edges.push({ from: dcFloorStart + 3, to: dcRoofStart + 3, type: "structure", building: "datacenter" });

  // Datacenter nodes
  const dcServerIdx = nodes.length;
  nodes.push({ x: dcX, y: dcY + dcHeight / 2, z: dcZ, type: "it", size: 5.5, label: "Server Farm", building: "datacenter", pulse: true });
  const dcUpsIdx = nodes.length;
  nodes.push({ x: dcX - 10, y: dcY + 2, z: dcZ - 4, type: "electrical", size: 4.5, label: "UPS Array", building: "datacenter" });
  const dcCoolingIdx = nodes.length;
  nodes.push({ x: dcX + 10, y: dcY + 2, z: dcZ + 4, type: "plumbing", size: 4.5, label: "Cooling Loop", building: "datacenter" });

  // ============================================
  // 3. TOWER (Right: Offset X = 65)
  // ============================================
  const tX = 65, tY = -25, tZ = -5;
  const tWidth = 26, tDepth = 26;
  const tFloorsY = [tY, tY + 16, tY + 32, tY + 48];

  tFloorsY.forEach((y, floorIdx) => {
    const startIdx = nodes.length;
    // Corners
    nodes.push({ x: tX - tWidth/2, y, z: tZ - tDepth/2, type: "structure", building: "tower" });
    nodes.push({ x: tX + tWidth/2, y, z: tZ - tDepth/2, type: "structure", building: "tower" });
    nodes.push({ x: tX + tWidth/2, y, z: tZ + tDepth/2, type: "structure", building: "tower" });
    nodes.push({ x: tX - tWidth/2, y, z: tZ + tDepth/2, type: "structure", building: "tower" });

    // Connect slab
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
  nodes.push({ x: tX, y: tY + 60, z: tZ, type: "structure", size: 4, label: "Helipad", building: "tower" });
  
  // Connect top slab corners to apex helipad
  const lastFloorIdx = nodes.length - 5;
  edges.push({ from: lastFloorIdx, to: tApexIdx, type: "structure", building: "tower" });
  edges.push({ from: lastFloorIdx + 1, to: tApexIdx, type: "structure", building: "tower" });
  edges.push({ from: lastFloorIdx + 2, to: tApexIdx, type: "structure", building: "tower" });
  edges.push({ from: lastFloorIdx + 3, to: tApexIdx, type: "structure", building: "tower" });

  // Tower nodes
  const tSolarIdx = nodes.length;
  nodes.push({ x: tX - 4, y: tY + 48, z: tZ + 4, type: "electrical", size: 4.5, label: "Solar Grid", building: "tower" });
  const tRiserIdx = nodes.length;
  nodes.push({ x: tX + 4, y: tY + 16, z: tZ + 4, type: "plumbing", size: 4, label: "Water Riser", building: "tower" });
  const tApIdx = nodes.length;
  nodes.push({ x: tX, y: tY + 32, z: tZ, type: "it", size: 4, label: "Office AP", building: "tower" });

  // ============================================
  // 4. CONNECTING INTER-FACILITY UTILITIES (Shared)
  // ============================================
  
  // Power Loop (Warehouse Intake -> Datacenter UPS -> Tower Solar)
  edges.push({ from: wIntakeIdx, to: dcUpsIdx, type: "electrical", flow: true, building: "shared" });
  edges.push({ from: dcUpsIdx, to: tSolarIdx, type: "electrical", flow: true, building: "shared" });

  // Main Pump Station & Water Loops
  const mainPumpIdx = nodes.length;
  nodes.push({ x: -10, y: -25, z: -35, type: "plumbing", size: 5.5, label: "Central Water Intake", building: "shared", pulse: true });
  edges.push({ from: mainPumpIdx, to: wValveIdx, type: "plumbing", flow: true, building: "shared" });
  edges.push({ from: mainPumpIdx, to: dcCoolingIdx, type: "plumbing", flow: true, building: "shared" });
  edges.push({ from: mainPumpIdx, to: tRiserIdx, type: "plumbing", flow: true, building: "shared" });

  // high-speed IT Fiber trunks
  edges.push({ from: dcServerIdx, to: wApIdx, type: "it", flow: true, building: "shared" });
  edges.push({ from: dcServerIdx, to: tApIdx, type: "it", flow: true, building: "shared" });

  // Perimeter security camera boundaries
  const cam1Idx = nodes.length;
  nodes.push({ x: -95, y: -25, z: -30, type: "security", size: 4.5, label: "Main Gate", building: "shared" });
  const cam2Idx = nodes.length;
  nodes.push({ x: -95, y: -25, z: 35, type: "security", size: 4.5, label: "West Patrol", building: "shared" });
  const cam3Idx = nodes.length;
  nodes.push({ x: 95, y: -25, z: 35, type: "security", size: 4.5, label: "East Patrol", building: "shared" });
  const cam4Idx = nodes.length;
  nodes.push({ x: 95, y: -25, z: -30, type: "security", size: 4.5, label: "Sentry Gate", building: "shared" });

  edges.push({ from: cam1Idx, to: cam2Idx, type: "security", building: "shared" });
  edges.push({ from: cam2Idx, to: cam3Idx, type: "security", building: "shared" });
  edges.push({ from: cam3Idx, to: cam4Idx, type: "security", building: "shared" });
  edges.push({ from: cam4Idx, to: cam1Idx, type: "security", building: "shared" });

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

      // Draw Blueprint grid paper background
      ctx.strokeStyle = "rgba(37, 99, 235, 0.05)"; // Blueprint blue grid lines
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

      // Draw Technical corner crosshair markers
      const margin = 12;
      const markSize = 6;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.35)"; // Slate blueprint color
      ctx.lineWidth = 1;
      // Top-Left
      ctx.beginPath(); ctx.moveTo(margin - markSize, margin); ctx.lineTo(margin + markSize, margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(margin, margin - markSize); ctx.lineTo(margin, margin + markSize); ctx.stroke();
      // Top-Right
      ctx.beginPath(); ctx.moveTo(width - margin - markSize, margin); ctx.lineTo(width - margin + markSize, margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(width - margin, margin - markSize); ctx.lineTo(width - margin, margin + markSize); ctx.stroke();
      // Bottom-Left
      ctx.beginPath(); ctx.moveTo(margin - markSize, height - margin); ctx.lineTo(margin + markSize, height - margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(margin, height - margin - markSize); ctx.lineTo(margin, height - margin + markSize); ctx.stroke();
      // Bottom-Right
      ctx.beginPath(); ctx.moveTo(width - margin - markSize, height - margin); ctx.lineTo(width - margin + markSize, height - margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(width - margin, height - margin - markSize); ctx.lineTo(width - margin, height - margin + markSize); ctx.stroke();

      // Draw Blueprint Title Block in Bottom Right Corner (hidden on mobile if width < 480)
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

        // Title text inside block
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.font = "bold 8px Plus Jakarta Sans";
        ctx.textAlign = "left";
        ctx.fillText("SS SOLUTIONS / PLAN", startX + 8, startY + 12);
        
        ctx.fillStyle = "rgba(15, 23, 42, 0.5)";
        ctx.font = "6px Plus Jakarta Sans";
        ctx.fillText(`MODEL: INTEGRATED PARK`, startX + 8, startY + 24);
        ctx.fillText(`VIEW: ${selectedLayer.toUpperCase()} PATHS`, startX + 8, startY + 34);
        ctx.fillText("SCALE: 1:150 SECTION GRID", startX + 8, startY + 44);
      }

      // Smooth camera interpolation
      rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.08;
      rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.08;
      zoomRef.current += (targetZoomRef.current - zoomRef.current) * 0.08;
      cameraOffsetRef.current.x += (targetCameraOffsetRef.current.x - cameraOffsetRef.current.x) * 0.08;
      cameraOffsetRef.current.y += (targetCameraOffsetRef.current.y - cameraOffsetRef.current.y) * 0.08;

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

        // Scale & Project (add camera offset panning)
        const scale = (fov / (cameraDistance + z2)) * zoomRef.current;
        const px = x1 * scale + width / 2 + cameraOffsetRef.current.x * scale;
        const py = y2 * scale + height / 2 + cameraOffsetRef.current.y * scale;

        return {
          x: px,
          y: py,
          zDepth: z2,
          scale,
          type: node.type,
          size: node.size || 2.5,
          pulse: node.pulse,
          label: node.label,
          building: node.building,
        };
      });

      // Layer Filter Helper
      const isLayerActive = (type: string) => {
        if (selectedLayer === "all") return true;
        if (selectedLayer === "structure" && type === "structure") return true;
        return type === selectedLayer;
      };

      // Get Layer Color
      const getLayerColor = (type: string, active: boolean, alpha: number, nodeOrEdgeBuilding?: string) => {
        // If the facility type filter is active and this node/edge is not part of that facility, fade it significantly!
        let isBuildingActive = true;
        if (facilityType && nodeOrEdgeBuilding && nodeOrEdgeBuilding !== "shared") {
          isBuildingActive = (nodeOrEdgeBuilding === facilityType);
        }
        
        const finalAlpha = isBuildingActive ? alpha : alpha * 0.12;
        
        if (!active) return `rgba(148, 163, 184, ${finalAlpha * 0.08})`; // Light faded slate
        
        switch (type) {
          case "structure": return isBuildingActive ? `rgba(71, 85, 105, ${finalAlpha})` : `rgba(148, 163, 184, ${finalAlpha * 0.5})`;
          case "electrical": return `rgba(217, 119, 6, ${finalAlpha})`; // Amber-600
          case "plumbing": return `rgba(37, 99, 235, ${finalAlpha})`; // Blue-600
          case "security": return `rgba(220, 38, 38, ${finalAlpha})`; // Red-600
          case "it": return `rgba(13, 148, 136, ${finalAlpha})`; // Teal-600
          case "housekeeping": return `rgba(22, 163, 74, ${finalAlpha})`; // Green-650
          default: return `rgba(148, 163, 184, ${finalAlpha})`;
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
        
        ctx.strokeStyle = getLayerColor(edge.type, active, alpha, edge.building);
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

          ctx.fillStyle = getLayerColor(edge.type, active, 1.0, edge.building);
          ctx.beginPath();
          ctx.arc(flowX, flowY, selectedLayer === edge.type ? 3 : 2, 0, Math.PI * 2);
          ctx.fill();

          // Outer Glow
          ctx.fillStyle = getLayerColor(edge.type, active, 0.3, edge.building);
          ctx.beginPath();
          ctx.arc(flowX, flowY, selectedLayer === edge.type ? 6 : 4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Special Housekeeping Sweep Plane
      if (selectedLayer === "housekeeping" || selectedLayer === "all") {
        const sweepY = Math.sin(frame * 0.02) * 35 - 5;
        // Project 4 corner points of scan plane spanning entire industrial complex
        const widthBound = 110;
        const depthBound = 40;
        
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
          return { x: x1 * scale + width / 2 + cameraOffsetRef.current.x * scale, y: y2 * scale + height / 2 + cameraOffsetRef.current.y * scale };
        });

        // Draw scan plane polygon
        ctx.fillStyle = `rgba(16, 185, 129, ${selectedLayer === "housekeeping" ? 0.06 : 0.015})`;
        ctx.strokeStyle = `rgba(16, 185, 129, ${selectedLayer === "housekeeping" ? 0.35 : 0.12})`;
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
        ctx.fillStyle = getLayerColor(node.type, active, alpha, node.building);

        // Core Node Circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Pulsing animation
        if (active && (node.pulse || selectedLayer === node.type)) {
          const pulseSize = size * (1.5 + Math.sin(frame * 0.1) * 0.4);
          ctx.strokeStyle = getLayerColor(node.type, active, 0.3 * depthOpacity, node.building);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw text labels for key nodes
        if (node.label && active && (selectedLayer === "all" || selectedLayer === node.type)) {
          ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
          ctx.font = `${Math.max(9, Math.min(11, 8 * node.scale))}px Plus Jakarta Sans`;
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

  return (
    <div ref={containerRef} className="w-full h-full relative flex flex-col items-center justify-center">
      {/* 3D Canvas - Interactive overlays removed for static auto-spinning graphic */}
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
