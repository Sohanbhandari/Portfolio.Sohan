import * as THREE from 'three';
import type { ProjectRecord, SkillItem } from '../config/portfolio';
import { portfolioConfig } from '../config/portfolio';

export function createCuttingMatTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = '#185e49';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle matte surface grain
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  for (let i = 0; i < 1800; i += 1) {
    const gx = (i * 197) % canvas.width;
    const gy = (i * 313) % canvas.height;
    ctx.fillRect(gx, gy, 2, 2);
  }

  ctx.strokeStyle = 'rgba(235, 250, 244, 0.58)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  // Fine sub-grid + main 1-inch style grid
  ctx.strokeStyle = 'rgba(220, 246, 236, 0.14)';
  ctx.lineWidth = 1;
  const step = 48;
  for (let x = 32 + step / 2; x < canvas.width - 32; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 26);
    ctx.lineTo(x, canvas.height - 26);
    ctx.stroke();
  }
  for (let y = 32 + step / 2; y < canvas.height - 32; y += step) {
    ctx.beginPath();
    ctx.moveTo(26, y);
    ctx.lineTo(canvas.width - 26, y);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(220, 246, 236, 0.28)';
  ctx.lineWidth = 1.5;
  for (let x = 32; x <= canvas.width - 32; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 24);
    ctx.lineTo(x, canvas.height - 24);
    ctx.stroke();
  }
  for (let y = 32; y <= canvas.height - 32; y += step) {
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(canvas.width - 24, y);
    ctx.stroke();
  }

  // Diagonal angle guide lines (30/45/60 deg aesthetic)
  ctx.strokeStyle = 'rgba(220, 246, 236, 0.22)';
  ctx.beginPath();
  ctx.moveTo(80, canvas.height - 32);
  ctx.lineTo(540, 32);
  ctx.moveTo(940, canvas.height - 32);
  ctx.lineTo(480, 32);
  ctx.moveTo(32, canvas.height * 0.72);
  ctx.lineTo(canvas.width - 32, canvas.height * 0.28);
  ctx.stroke();

  ctx.fillStyle = 'rgba(240, 252, 247, 0.78)';
  ctx.font = 'bold 16px "IBM Plex Mono", monospace';
  for (let i = 1; i <= 18; i += 1) {
    const x = 32 + i * step;
    if (x < canvas.width - 48) {
      ctx.fillText(String(i + 4).padStart(2, '0'), x - 8, canvas.height - 34);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export interface MacIconDef {
  id: 'about' | 'work' | 'skills' | 'playground' | 'contact';
  label: string;
  y: number;
}

export const MAC_DESKTOP_ICONS: readonly MacIconDef[] = [
  { id: 'about', label: 'SohanHD', y: 42 },
  { id: 'work', label: 'Projects', y: 112 },
  { id: 'skills', label: 'Stack', y: 182 },
  { id: 'playground', label: 'DevLab', y: 252 },
  { id: 'contact', label: 'Contact', y: 318 },
] as const;

export interface TerminalCommandSpec {
  cmd: string;
  lines: string[];
}

export const TERMINAL_COMMANDS: readonly TerminalCommandSpec[] = [
  {
    cmd: 'whoami',
    lines: ['Sohan Bhandari', 'Full-Stack Developer', 'React · TS · FastAPI · PostgreSQL'],
  },
  {
    cmd: 'ls projects/',
    lines: ['01 ESTATEX     02 ROAMRADAR', '03 STACKVEDA   04 SPRINKSTER', '05 GPS_FINDER  06 ODOO_KAHE_ERP'],
  },
  {
    cmd: 'cat stack.json',
    lines: ['frontend : React, TS, Tailwind', 'backend  : Node, Python, FastAPI', 'database : PostgreSQL, Supabase'],
  },
  {
    cmd: 'open contact',
    lines: ['github   : github.com/Sohanbhandari', 'linkedin : in/sohan-bhandari-90b6912b1', 'status   : open to collaborations'],
  },
] as const;

export interface MacScreenOptions {
  activeSection: string;
  activeProject: ProjectRecord | null;
  terminalOpen: boolean;
  terminalCmdIndex: number;
  activeSkill: SkillItem;
  activeSkillImage: HTMLImageElement | null;
  activeContactTab: string;
}

export function createMacScreenTexture({
  activeSection,
  activeProject,
  terminalOpen,
  terminalCmdIndex,
  activeSkill,
  activeSkillImage,
  activeContactTab,
}: MacScreenOptions): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.save();
  ctx.scale(2, 2); // Crisp 2x System 7 rasterization on 512x384 virtual grid

  // Teal Macintosh desktop wallpaper
  ctx.fillStyle = '#2c7a78';
  ctx.fillRect(0, 0, 512, 384);

  // Subtle classic halftone speckle
  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  for (let y = 28; y < 384; y += 4) {
    for (let x = y % 8 === 0 ? 0 : 2; x < 512; x += 4) {
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // System 7 menu bar
  ctx.fillStyle = '#f7f4ea';
  ctx.fillRect(0, 0, 512, 26);
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 26, 512, 2);
  ctx.font = 'bold 13px "IBM Plex Mono", monospace';
  ctx.fillText('SB   File   Edit   View   Special', 14, 18);
  ctx.fillText('1997', 460, 18);

  // Left desktop icons (interactive targets mapped to e.uv in WorkshopDeskScene)
  const mappedSection =
    activeSection === 'more-work'
      ? 'work'
      : activeSection === 'experience'
        ? 'about'
        : activeSection;

  MAC_DESKTOP_ICONS.forEach((item) => {
    const isCurrent = mappedSection === item.id;
    const iy = item.y;
    ctx.fillStyle = isCurrent ? '#111111' : '#f7f4ea';
    ctx.fillRect(22, iy, 34, 30);
    ctx.strokeStyle = isCurrent ? '#5fb8b8' : '#111111';
    ctx.lineWidth = 2;
    ctx.strokeRect(22, iy, 34, 30);

    ctx.fillStyle = isCurrent ? '#5fb8b8' : '#007070';
    ctx.fillRect(27, iy + 5, 24, 14);
    ctx.fillStyle = '#111111';
    ctx.fillRect(31, iy + 22, 16, 4);

    if (isCurrent) {
      ctx.fillStyle = '#111111';
      ctx.fillRect(10, iy + 33, 62, 15);
    }
    ctx.fillStyle = isCurrent ? '#5fb8b8' : '#f7f4ea';
    ctx.font = 'bold 10px "IBM Plex Mono", monospace';
    ctx.fillText(item.label, 14, iy + 44);
  });

  // Trash can (bottom right)
  ctx.fillStyle = '#f7f4ea';
  ctx.fillRect(454, 316, 28, 32);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.strokeRect(454, 316, 28, 32);
  ctx.fillStyle = '#4a4744';
  ctx.fillRect(460, 323, 3, 18);
  ctx.fillRect(467, 323, 3, 18);
  ctx.fillRect(474, 323, 3, 18);
  ctx.fillStyle = '#f7f4ea';
  ctx.font = 'bold 10px "IBM Plex Mono", monospace';
  ctx.fillText('Trash', 452, 364);

  // Main desktop window
  const wx = 104;
  const wy = 52;
  const ww = 358;
  const wh = 248;

  ctx.fillStyle = '#000000';
  ctx.fillRect(wx + 4, wy + 4, ww, wh);
  ctx.fillStyle = terminalOpen ? '#111111' : '#f7f4ea';
  ctx.fillRect(wx, wy, ww, wh);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.strokeRect(wx, wy, ww, wh);

  // Window titlebar with classic stripes
  ctx.fillStyle = '#dddddd';
  ctx.fillRect(wx, wy, ww, 26);
  ctx.fillStyle = '#111111';
  for (let sy = wy + 6; sy <= wy + 20; sy += 4) {
    ctx.fillRect(wx + 32, sy, ww - 44, 1);
  }
  ctx.fillRect(wx, wy + 26, ww, 2);
  ctx.fillRect(wx + 8, wy + 6, 14, 14);
  ctx.fillStyle = '#f7f4ea';
  ctx.fillRect(wx + 10, wy + 8, 10, 10);

  const windowTitle = terminalOpen
    ? 'sohan@mac-classic:~'
    : activeProject
      ? `${activeProject.id}.app`
      : activeSection === 'skills'
        ? 'stack.app'
        : activeSection === 'playground'
          ? 'devlab.rom'
          : activeSection === 'contact'
            ? 'rolodex.app'
            : 'workshop_desk.sys';

  ctx.fillStyle = '#dddddd';
  ctx.fillRect(wx + 86, wy + 4, 188, 18);
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 12px "IBM Plex Mono", monospace';
  ctx.fillText(windowTitle.slice(0, 22), wx + 98, wy + 17);

  if (terminalOpen) {
    const spec = TERMINAL_COMMANDS[terminalCmdIndex % TERMINAL_COMMANDS.length] ?? {
      cmd: 'whoami',
      lines: ['Sohan Bhandari', 'Full-Stack Developer', 'React · TS · FastAPI · PostgreSQL'],
    };
    ctx.fillStyle = '#5fb8b8';
    ctx.font = 'bold 13px "IBM Plex Mono", monospace';
    ctx.fillText(`> ${spec.cmd}`, wx + 18, wy + 56);
    ctx.fillStyle = '#efeae0';
    ctx.font = '12px "IBM Plex Mono", monospace';
    spec.lines.forEach((line, idx) => {
      ctx.fillText(line, wx + 18, wy + 80 + idx * 22);
    });
    ctx.fillStyle = '#5fb8b8';
    ctx.fillText(
      `> section: ${activeSection} · disk: ${activeProject?.floppyLabel ?? '7'}`,
      wx + 18,
      wy + 162
    );
    ctx.fillStyle = '#f3c77a';
    ctx.font = 'bold 11px "IBM Plex Mono", monospace';
    ctx.fillText('Click keyboard: next cmd · Window: GUI _', wx + 18, wy + 210);
  } else if (activeProject) {
    // Showcase the active project inside the Macintosh CRT monitor!
    ctx.fillStyle = activeProject.floppyColor;
    ctx.fillRect(wx + 14, wy + 38, ww - 28, 52);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx + 14, wy + 38, ww - 28, 52);

    ctx.fillStyle = '#f7f4ea';
    ctx.font = 'bold 10px "IBM Plex Mono", monospace';
    ctx.fillText(
      `DISK ${activeProject.index} // ${activeProject.stageLabel.toUpperCase()}`,
      wx + 24,
      wy + 55
    );
    ctx.font = 'bold 18px "IBM Plex Mono", monospace';
    ctx.fillText(activeProject.title.slice(0, 24).toUpperCase(), wx + 24, wy + 78);

    ctx.fillStyle = '#2a2724';
    ctx.font = 'bold 11px "IBM Plex Mono", monospace';
    ctx.fillText(activeProject.subtitle.slice(0, 42), wx + 16, wy + 110);

    // 3-node architecture schematic pipeline inside CRT
    const nodes = activeProject.schematic.nodes.slice(0, 3);
    nodes.forEach((node, idx) => {
      const nx = wx + 16 + idx * 112;
      const ny = wy + 122;
      ctx.fillStyle = '#0f0e0d';
      ctx.fillRect(nx, ny, 100, 48);
      ctx.strokeStyle = '#007070';
      ctx.lineWidth = 2;
      ctx.strokeRect(nx, ny, 100, 48);

      ctx.fillStyle = '#5fb8b8';
      ctx.font = 'bold 10px "IBM Plex Mono", monospace';
      ctx.fillText(`0${idx + 1}`, nx + 8, ny + 16);
      ctx.fillStyle = '#f7f4ea';
      ctx.font = 'bold 10px "IBM Plex Mono", monospace';
      ctx.fillText(node.slice(0, 12), nx + 8, ny + 34);

      if (idx < nodes.length - 1) {
        ctx.fillStyle = '#007070';
        ctx.fillRect(nx + 101, ny + 22, 10, 4);
      }
    });

    // Action buttons at bottom of CRT project showcase
    ctx.fillStyle = '#007070';
    ctx.fillRect(wx + 16, wy + 188, 206, 36);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx + 16, wy + 188, 206, 36);
    ctx.fillStyle = '#f7f4ea';
    ctx.font = 'bold 12px "IBM Plex Mono", monospace';
    ctx.fillText('VIEW CASE STUDY ->', wx + 28, wy + 210);

    ctx.fillStyle = '#dddddd';
    ctx.fillRect(wx + 232, wy + 188, 110, 36);
    ctx.strokeRect(wx + 232, wy + 188, 110, 36);
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 11px "IBM Plex Mono", monospace';
    ctx.fillText('TERMINAL >_', wx + 244, wy + 210);
  } else if (activeSection === 'playground') {
    ctx.fillStyle = '#007070';
    ctx.font = 'bold 15px "IBM Plex Mono", monospace';
    ctx.fillText('DEVLAB.ROM // 5 CARTRIDGE SLOTS', wx + 18, wy + 56);
    portfolioConfig.playground.forEach((slot, idx) => {
      const sy = wy + 72 + idx * 28;
      ctx.fillStyle = slot.cartridgeTone;
      ctx.fillRect(wx + 18, sy, 14, 18);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(wx + 18, sy, 14, 18);
      ctx.fillStyle = '#111111';
      ctx.font = 'bold 11px "IBM Plex Mono", monospace';
      ctx.fillText(`${slot.slot} · ${slot.title.slice(0, 26)}`, wx + 42, sy + 13);
    });
    ctx.fillStyle = '#007070';
    ctx.font = 'bold 10px "IBM Plex Mono", monospace';
    ctx.fillText('Click window to open terminal >_', wx + 18, wy + 228);
  } else if (activeSection === 'contact') {
    ctx.fillStyle = '#007070';
    ctx.font = 'bold 16px "IBM Plex Mono", monospace';
    ctx.fillText('ROLODEX // CONTACT CARD', wx + 18, wy + 60);
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 13px "IBM Plex Mono", monospace';
    ctx.fillText(`Active Tab : ${activeContactTab.toUpperCase()}`, wx + 18, wy + 96);
    ctx.fillStyle = '#4a4744';
    ctx.font = '12px "IBM Plex Mono", monospace';
    const contactDisplay =
      activeContactTab === 'github'
        ? portfolioConfig.social.github.handle
        : activeContactTab === 'linkedin'
          ? portfolioConfig.social.linkedin.handle
          : activeContactTab === 'email'
            ? (portfolioConfig.contact.email ?? 'Configurable')
            : (portfolioConfig.contact.resumeUrl ? 'Sohan_Bhandari_Resume.pdf' : 'Configurable');
    ctx.fillText(contactDisplay.slice(0, 34), wx + 18, wy + 124);
    ctx.fillStyle = '#007070';
    ctx.fillRect(wx + 18, wy + 188, 202, 34);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx + 18, wy + 188, 202, 34);
    ctx.fillStyle = '#f7f4ea';
    ctx.font = 'bold 11px "IBM Plex Mono", monospace';
    ctx.fillText('OPEN TERMINAL SHELL ->', wx + 28, wy + 209);
  } else {
    ctx.fillStyle = '#007070';
    ctx.fillRect(wx + 18, wy + 190, 202, 34);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx + 18, wy + 190, 202, 34);
    ctx.fillStyle = '#f7f4ea';
    ctx.font = 'bold 11px "IBM Plex Mono", monospace';
    ctx.fillText('OPEN TERMINAL SHELL ->', wx + 28, wy + 211);

    if (activeSkillImage) {
      const bx = wx + 236;
      const by = wy + 106;
      ctx.fillStyle = '#0f0e0d';
      ctx.fillRect(bx, by, 102, 118);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, 102, 118);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(activeSkillImage, bx + 15, by + 10, 72, 72);
      ctx.imageSmoothingEnabled = true;
      ctx.fillStyle = '#5fb8b8';
      ctx.font = 'bold 11px "IBM Plex Mono", monospace';
      ctx.fillText(
        activeSkill.name.slice(0, 12).toUpperCase(),
        bx + 10,
        by + 104
      );
    }

    ctx.fillStyle = '#007070';
    ctx.font = 'bold 18px "IBM Plex Mono", monospace';
    ctx.fillText('SOHAN BHANDARI', wx + 18, wy + 64);
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 13px "IBM Plex Mono", monospace';
    ctx.fillText('Full-Stack Developer', wx + 18, wy + 88);
    ctx.fillStyle = '#4a4744';
    ctx.font = '12px "IBM Plex Mono", monospace';
    ctx.fillText(`Section : ${activeSection.toUpperCase()}`, wx + 18, wy + 126);
    ctx.fillText('Disks   : 7 MOUNTED', wx + 18, wy + 148);
    ctx.fillStyle = '#007070';
    ctx.font = 'bold 10px "IBM Plex Mono", monospace';
    ctx.fillText('Click icons/keys/disks', wx + 18, wy + 174);
  }

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createPosterTexture(
  variant: 'left' | 'center' | 'right'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  if (variant === 'left') {
    // Warm cream print with retro halftone mech/blueprint illustration
    ctx.fillStyle = '#f2ead9';
    ctx.fillRect(0, 0, 512, 640);
    ctx.fillStyle = '#162834';
    ctx.fillRect(34, 34, 444, 430);

    // Warm sunset bands + stylized retro bot illustration
    ctx.fillStyle = '#b34224';
    ctx.beginPath();
    ctx.arc(256, 220, 148, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ebb65e';
    ctx.beginPath();
    ctx.arc(256, 220, 102, 0, Math.PI * 2);
    ctx.fill();

    // Crisp mechanical visor & chassis lines
    ctx.fillStyle = '#18242e';
    ctx.fillRect(156, 152, 200, 180);
    ctx.fillStyle = '#d46a28';
    ctx.fillRect(174, 174, 164, 72);
    ctx.fillStyle = '#5fb8b8';
    ctx.fillRect(194, 194, 48, 28);
    ctx.fillRect(270, 194, 48, 28);
    ctx.fillStyle = '#eae2cf';
    ctx.fillRect(136, 336, 240, 88);
    ctx.fillStyle = '#162834';
    ctx.fillRect(176, 356, 160, 18);
    ctx.fillRect(206, 386, 100, 18);

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 34px "IBM Plex Mono", monospace';
    ctx.fillText('WORKSHOP', 162, 532);
    ctx.fillStyle = '#007070';
    ctx.font = 'bold 20px "IBM Plex Mono", monospace';
    ctx.fillText('SYSTEMS // CRAFT', 148, 574);
  } else if (variant === 'center') {
    // Classic clean engineering print inspired by the center quote poster
    ctx.fillStyle = '#f5eedc';
    ctx.fillRect(0, 0, 512, 640);
    ctx.strokeStyle = '#d4cbb5';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 464, 592);

    ctx.fillStyle = '#1a1816';
    ctx.font = 'bold 32px "IBM Plex Mono", monospace';
    ctx.fillText('Make it work.', 128, 102);

    // Vintage wireframe drafting diagram (exploded layers aesthetic)
    ctx.strokeStyle = '#2d2a26';
    ctx.lineWidth = 4;
    ctx.strokeRect(116, 152, 280, 92);
    ctx.strokeStyle = '#007070';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(116, 198);
    ctx.lineTo(396, 198);
    ctx.moveTo(206, 152);
    ctx.lineTo(206, 244);
    ctx.moveTo(306, 152);
    ctx.lineTo(306, 244);
    ctx.stroke();

    ctx.fillStyle = '#1a1816';
    ctx.font = 'bold 30px "IBM Plex Mono", monospace';
    ctx.fillText('Then,', 208, 326);
    ctx.fillText('make it clear.', 124, 372);

    // Warm dark coupe/hardware silhouette at bottom
    ctx.fillStyle = '#1e1c1a';
    ctx.fillRect(108, 434, 296, 76);
    ctx.fillStyle = '#d46a28';
    ctx.fillRect(148, 412, 198, 36);
    ctx.fillStyle = '#0f0e0d';
    ctx.beginPath();
    ctx.arc(176, 512, 28, 0, Math.PI * 2);
    ctx.arc(336, 512, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d4cbb5';
    ctx.beginPath();
    ctx.arc(176, 512, 12, 0, Math.PI * 2);
    ctx.arc(336, 512, 12, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Bold dark retro 8-BIT poster
    ctx.fillStyle = '#121110';
    ctx.fillRect(0, 0, 512, 640);
    ctx.strokeStyle = '#efeae0';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 456, 584);

    // Diagonal retro stripe
    ctx.fillStyle = '#b3261e';
    ctx.fillRect(54, 58, 404, 250);
    ctx.fillStyle = '#f3c77a';
    ctx.fillRect(54, 274, 404, 28);

    ctx.fillStyle = '#f7f4ea';
    ctx.fillRect(88, 92, 336, 152);
    ctx.fillStyle = '#111111';
    ctx.font = 'bold 48px "IBM Plex Mono", monospace';
    ctx.fillText('8-BIT', 180, 162);
    ctx.font = 'bold 34px "IBM Plex Mono", monospace';
    ctx.fillText('ARCADE', 190, 212);

    ctx.fillStyle = '#5fb8b8';
    ctx.font = 'bold 28px "IBM Plex Mono", monospace';
    ctx.fillText('EDITION // 1997', 124, 412);

    ctx.fillStyle = '#f3c77a';
    ctx.strokeStyle = '#f3c77a';
    ctx.lineWidth = 4;
    ctx.strokeRect(172, 466, 168, 84);
    ctx.font = 'bold 22px "IBM Plex Mono", monospace';
    ctx.fillText('SEAL OF CODE', 180, 515);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createFloppyLabelTexture(
  label: string,
  accentColor: string,
  index: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Cream label base
  ctx.fillStyle = '#f6f2e6';
  ctx.fillRect(0, 0, 512, 512);

  // Top colored header stripe
  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 0, 512, 92);

  ctx.fillStyle = '#f7f4ea';
  ctx.font = 'bold 34px "IBM Plex Mono", monospace';
  ctx.fillText(`DISK ${index}`, 32, 60);

  // Crisp ruled divider lines like real 3.5" labels
  ctx.fillStyle = 'rgba(0, 112, 112, 0.22)';
  ctx.fillRect(32, 260, 448, 3);
  ctx.fillRect(32, 336, 448, 3);
  ctx.fillRect(32, 412, 448, 3);

  // Retro badge icon box
  ctx.fillStyle = accentColor;
  ctx.fillRect(32, 128, 72, 72);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 128, 72, 72);
  ctx.fillStyle = '#f7f4ea';
  ctx.font = 'bold 36px "IBM Plex Mono", monospace';
  ctx.fillText(label.slice(0, 2), 45, 178);

  // Main label title
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 46px "IBM Plex Mono", monospace';
  ctx.fillText(label, 124, 180);

  ctx.fillStyle = '#3c3936';
  ctx.font = 'bold 26px "IBM Plex Mono", monospace';
  ctx.fillText('SOHAN BHANDARI', 32, 314);
  ctx.fillStyle = '#5c5852';
  ctx.font = '24px "IBM Plex Mono", monospace';
  ctx.fillText('3.5" HD // 1.44MB', 32, 390);
  ctx.fillText('CLICK TO INSPECT CASE ->', 32, 468);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createContactCardTexture(
  activeTab: 'linkedin' | 'github' | 'email' | 'resume',
  linkedinHandle: string,
  githubHandle: string,
  email: string | null,
  resumeUrl: string | null
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = '#f4efe1';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = 'rgba(80, 140, 200, 0.28)';
  for (let y = 78; y < 300; y += 34) {
    ctx.fillRect(16, y, 480, 2);
  }

  ctx.fillStyle = '#007070';
  ctx.fillRect(0, 0, 512, 14);

  ctx.fillStyle = '#4a4744';
  ctx.font = 'bold 16px "IBM Plex Mono", monospace';
  ctx.fillText('BHANDARI, Sohan', 24, 48);
  ctx.fillText(activeTab.toUpperCase(), 396, 48);

  let caption = 'Professional profile';
  let value = linkedinHandle;
  let cta = 'OPEN LINKEDIN ->';
  if (activeTab === 'github') {
    caption = 'Repositories & codebases';
    value = githubHandle;
    cta = 'OPEN GITHUB ->';
  } else if (activeTab === 'email') {
    caption = 'Direct email contact';
    value = email ?? 'Configure in portfolio.ts';
    cta = email ? 'WRITE EMAIL ->' : 'CONFIG SLOT';
  } else if (activeTab === 'resume') {
    caption = 'One-page PDF resume';
    value = resumeUrl ? 'Sohan_Bhandari_Resume.pdf' : 'Configure in portfolio.ts';
    cta = resumeUrl ? 'DOWNLOAD PDF ->' : 'CONFIG SLOT';
  }

  ctx.fillStyle = '#4a4744';
  ctx.font = '15px "IBM Plex Mono", monospace';
  ctx.fillText(caption, 24, 104);

  ctx.fillStyle = '#111111';
  ctx.font = value.length > 24 ? 'bold 18px "IBM Plex Mono", monospace' : 'bold 22px "IBM Plex Mono", monospace';
  ctx.fillText(value.slice(0, 36), 24, 142);
  ctx.fillStyle = '#007070';
  ctx.fillRect(24, 148, Math.min(460, value.length * (value.length > 24 ? 11 : 13)), 3);

  ctx.fillStyle = '#007070';
  ctx.fillRect(24, 188, 206, 44);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 188, 206, 44);
  ctx.fillStyle = '#f7f4ea';
  ctx.font = 'bold 16px "IBM Plex Mono", monospace';
  ctx.fillText(cta, 38, 216);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createCassetteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = '#d46a28';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#1a1816';
  ctx.fillRect(16, 16, 480, 12);

  ctx.fillStyle = '#f7f4ea';
  ctx.fillRect(28, 36, 456, 62);
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 34px "IBM Plex Mono", monospace';
  ctx.fillText('SOHAN  C-60', 48, 78);
  ctx.font = 'bold 20px "IBM Plex Mono", monospace';
  ctx.fillText('TYPE II', 376, 76);

  // Center tape window + dual notched reels
  ctx.fillStyle = '#1c1b1a';
  ctx.fillRect(102, 122, 308, 88);
  ctx.fillStyle = '#332f2b';
  ctx.fillRect(190, 140, 132, 52);

  [154, 358].forEach((rx) => {
    ctx.fillStyle = '#f7f4ea';
    ctx.beginPath();
    ctx.arc(rx, 166, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c1b1a';
    ctx.beginPath();
    ctx.arc(rx, 166, 10, 0, Math.PI * 2);
    ctx.fill();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createRubiksFaceTexture(colors: string[]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = '#121212';
  ctx.fillRect(0, 0, 256, 256);
  const pad = 12;
  const cell = (256 - pad * 4) / 3;
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      ctx.fillStyle = colors[(r * 3 + c) % colors.length] ?? '#f7f4ea';
      ctx.fillRect(pad + c * (cell + pad), pad + r * (cell + pad), cell, cell);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createCrtTvTexture(
  channel: 'standby' | 'dev' | 'bars' = 'standby'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  if (channel === 'bars') {
    const colors = [
      '#e5e5e5',
      '#e5e500',
      '#00e5e5',
      '#00e500',
      '#e500e5',
      '#e50000',
      '#0000e5',
    ];
    const bw = 512 / colors.length;
    colors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(i * bw, 0, Math.ceil(bw), 300);
    });
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 300, 512, 84);
    ctx.fillStyle = '#5fb8b8';
    ctx.font = 'bold 26px "IBM Plex Mono", monospace';
    ctx.fillText('CH-03 // TEST PATTERN', 84, 352);
  } else if (channel === 'dev') {
    ctx.fillStyle = '#0b1824';
    ctx.fillRect(0, 0, 512, 384);
    ctx.fillStyle = '#5fb8b8';
    ctx.font = 'bold 46px "IBM Plex Mono", monospace';
    ctx.fillText('SOHAN', 184, 178);
    ctx.fillStyle = '#f3c77a';
    ctx.font = 'bold 24px "IBM Plex Mono", monospace';
    ctx.fillText('FULL-STACK // 97', 132, 224);
  } else {
    // Classic clean bouncing DVD-style dark CRT screen matching ref1 & ref4
    ctx.fillStyle = '#070a12';
    ctx.fillRect(0, 0, 512, 384);
    ctx.fillStyle = '#4c88c4';
    ctx.font = 'italic bold 66px sans-serif';
    ctx.fillText('DEV', 184, 198);
    ctx.beginPath();
    ctx.ellipse(256, 226, 86, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#070a12';
    ctx.font = 'bold 14px "IBM Plex Mono", monospace';
    ctx.fillText('SOHAN BHANDARI', 194, 231);
  }

  // CRT scanline sheen
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  for (let y = 0; y < 384; y += 6) {
    ctx.fillRect(0, y, 512, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
