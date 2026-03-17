import type { BuildPieceType, MaterialType } from './types';

export interface HudSnapshot {
  health: number;
  maxHealth: number;
  weaponName: string;
  ammoInMag: number;
  ammoReserve: number;
  aliveCount: number;
  eliminationCount: number;
  materials: Record<MaterialType, number>;
  stormText: string;
  bannerText: string;
  buildMode: boolean;
  buildPieceType: BuildPieceType;
  pointerLocked: boolean;
}

export class FortliteHud {
  private readonly root: HTMLDivElement;
  private readonly topLeft: HTMLDivElement;
  private readonly topRight: HTMLDivElement;
  private readonly banner: HTMLDivElement;
  private readonly endScreen: HTMLDivElement;
  private readonly endTitle: HTMLHeadingElement;
  private readonly endBody: HTMLParagraphElement;
  private readonly restartButton: HTMLButtonElement;
  private readonly crosshair: HTMLDivElement;
  private readonly help: HTMLDivElement;

  constructor(parent: HTMLElement, helpText: string) {
    this.root = document.createElement('div');
    this.root.className = 'hud-root';

    this.topLeft = document.createElement('div');
    this.topLeft.className = 'hud-card hud-top-left';

    this.topRight = document.createElement('div');
    this.topRight.className = 'hud-card hud-top-right';

    this.banner = document.createElement('div');
    this.banner.className = 'hud-banner';

    this.crosshair = document.createElement('div');
    this.crosshair.className = 'hud-crosshair';

    this.help = document.createElement('div');
    this.help.className = 'hud-help';
    this.help.textContent = helpText;

    this.endScreen = document.createElement('div');
    this.endScreen.className = 'hud-end';

    const endCard = document.createElement('div');
    endCard.className = 'hud-end-card';

    this.endTitle = document.createElement('h1');
    this.endBody = document.createElement('p');
    this.restartButton = document.createElement('button');
    this.restartButton.type = 'button';
    this.restartButton.textContent = 'Start Another Match';

    endCard.append(this.endTitle, this.endBody, this.restartButton);
    this.endScreen.append(endCard);

    this.root.append(this.topLeft, this.topRight, this.banner, this.crosshair, this.help, this.endScreen);
    parent.append(this.root);
  }

  setRestartHandler(handler: () => void): void {
    this.restartButton.onclick = handler;
  }

  render(snapshot: HudSnapshot): void {
    this.topLeft.innerHTML = `
      <div class="hud-title">Loadout</div>
      <div class="hud-value">${Math.max(0, Math.ceil(snapshot.health))} HP</div>
      <div class="hud-line">${snapshot.weaponName}</div>
      <div class="hud-line">Ammo ${snapshot.ammoInMag} / ${snapshot.ammoReserve}</div>
      <div class="hud-line">Wood ${snapshot.materials.wood} | Stone ${snapshot.materials.stone} | Metal ${snapshot.materials.metal}</div>
    `;

    const buildLabel = snapshot.buildMode ? `Build: ${snapshot.buildPieceType}` : 'Build: off';
    const lockLabel = snapshot.pointerLocked ? 'Mouse captured' : 'Click the world to capture mouse';

    this.topRight.innerHTML = `
      <div class="hud-title">Match</div>
      <div class="hud-value">${snapshot.aliveCount} Alive</div>
      <div class="hud-line">Elims ${snapshot.eliminationCount}</div>
      <div class="hud-line">${snapshot.stormText}</div>
      <div class="hud-line">${buildLabel}</div>
      <div class="hud-line">${lockLabel}</div>
    `;

    this.banner.textContent = snapshot.bannerText;
    this.crosshair.style.display = snapshot.pointerLocked ? 'block' : 'none';
  }

  showEndScreen(title: string, body: string): void {
    this.endTitle.textContent = title;
    this.endBody.textContent = body;
    this.endScreen.classList.add('visible');
  }

  hideEndScreen(): void {
    this.endScreen.classList.remove('visible');
  }
}
