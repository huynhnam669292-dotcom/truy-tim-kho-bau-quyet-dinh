import { normalizeScratchAnswer } from "./engine.js";
import {
  BACKDROPS,
  CHEST_COSTUMES,
  HERO_COSTUMES,
  SCRATCH_STAGE,
  VARIABLE_KEYS,
} from "./gameData.js";

/**
 * Lớp trình bày UI/UX thuần túy: đọc snapshot từ StateStore và gửi thao tác vào GameEngine.
 * Không lưu hoặc sửa đổi trực tiếp điểm số, chìa khóa hay thứ tự trạm.
 */
export class GameUI {
  /**
   * @param {import('./engine.js').GameEngine} engine
   * @param {import('./stateStore.js').StateStore} store
   * @param {import('./audio.js').SoundManager} sound
   */
  constructor(engine, store, sound) {
    this.engine = engine;
    this.store = store;
    this.sound = sound;

    this.els = this.cacheElements();
    this.lastBackdrop = null;
    this.lastSpeechKey = null;
    this.lastPromptToken = null;
    this.lastEventTimestamp = null;
    this.lastScore = 0;
    this.lastChestVisible = false;
    this.lastPhase = "IDLE";
    this.orderSelection = [];

    this.bindStaticEvents();
    this.store.subscribe((snap) => this.render(snap));
  }

  cacheElements() {
    const byId = (id) => document.getElementById(id);
    return {
      appShell: byId("appShell"),
      hudBar: byId("hudBar"),
      varCurrentLand: byId("varCurrentLand"),
      varChallenge: byId("varChallenge"),
      varScore: byId("varScore"),
      varPowerKeys: byId("varPowerKeys"),
      bagCountBadge: byId("bagCountBadge"),
      btnToggleBag: byId("btnToggleBag"),
      btnToggleSound: byId("btnToggleSound"),
      soundIcon: byId("soundIcon"),
      backdropImg: byId("backdropImg"),
      heroAnchor: byId("heroAnchor"),
      heroImg: byId("heroImg"),
      chestAnchor: byId("chestAnchor"),
      chestImg: byId("chestImg"),
      fxLayer: byId("fxLayer"),
      startOverlay: byId("startOverlay"),
      btnStartGame: byId("btnStartGame"),
      interactionPanel: byId("interactionPanel"),
      speechCard: byId("speechCard"),
      speakerTag: byId("speakerTag"),
      speechText: byId("speechText"),
      speechTimerFill: byId("speechTimerFill"),
      btnSkipWait: byId("btnSkipWait"),
      promptCard: byId("promptCard"),
      stationTag: byId("stationTag"),
      promptStem: byId("promptStem"),
      promptControls: byId("promptControls"),
      idleCard: byId("idleCard"),
      certificateActions: byId("certificateActions"),
      btnReplay: byId("btnReplay"),
      drawerBackdrop: byId("drawerBackdrop"),
      btnCloseBag: byId("btnCloseBag"),
      inventoryListContainer: byId("inventoryListContainer"),
    };
  }

  bindStaticEvents() {
    this.els.btnStartGame.addEventListener("click", () => {
      this.sound.unlock();
      this.sound.playPop();
      this.engine.start();
    });

    this.els.btnReplay.addEventListener("click", () => {
      this.sound.unlock();
      this.sound.playPop();
      this.closeBagDrawer();
      this.engine.start();
    });

    this.els.btnSkipWait.addEventListener("click", () => {
      this.sound.playTap();
      this.engine.skipCurrentWait();
    });

    this.els.btnToggleSound.addEventListener("click", () => {
      this.sound.unlock();
      const isMuted = this.sound.toggleMute();
      this.els.soundIcon.textContent = isMuted ? "🔇" : "🔊";
      this.els.btnToggleSound.setAttribute("aria-pressed", String(isMuted));
    });

    this.els.btnToggleBag.addEventListener("click", () => {
      this.sound.playTap();
      this.openBagDrawer();
    });

    this.els.btnCloseBag.addEventListener("click", () => {
      this.closeBagDrawer();
    });

    this.els.drawerBackdrop.addEventListener("click", (e) => {
      if (e.target === this.els.drawerBackdrop) {
        this.closeBagDrawer();
      }
    });

    // Hỗ trợ phím tắt A/B/C/D và Enter/Space trên máy tính
    document.addEventListener("keydown", (e) => {
      if (!this.els.drawerBackdrop.hidden && e.key === "Escape") {
        this.closeBagDrawer();
        return;
      }
      const snap = this.store.getSnapshot();
      if (snap.phase === "SAY" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        this.engine.skipCurrentWait();
        return;
      }
      if (snap.phase === "ASK" && snap.activePrompt && !snap.activePrompt.answered) {
        const { station, promptToken } = snap.activePrompt;
        if (station.type === "OK" && e.key === "Enter") {
          e.preventDefault();
          this.handleSubmit(promptToken, "OK");
        } else if (station.type === "MCQ") {
          const upper = e.key.toUpperCase();
          if (["A", "B", "C", "D"].includes(upper)) {
            e.preventDefault();
            this.handleSubmit(promptToken, upper);
          }
        }
      }
    });
  }

  openBagDrawer() {
    this.els.drawerBackdrop.hidden = false;
    this.els.btnToggleBag.setAttribute("aria-expanded", "true");
  }

  closeBagDrawer() {
    this.els.drawerBackdrop.hidden = true;
    this.els.btnToggleBag.setAttribute("aria-expanded", "false");
  }

  /** Quy đổi tọa độ & kích thước từ Scratch 480x360 sang phần trăm khung 4:3. */
  applyScratchSpriteStyle(anchorEl, imgEl, spriteState, costumeMeta, animClass) {
    anchorEl.hidden = !spriteState.visible;
    if (!spriteState.visible || !costumeMeta) return;

    const leftPct = ((spriteState.x + SCRATCH_STAGE.width / 2) / SCRATCH_STAGE.width) * 100;
    const topPct = ((SCRATCH_STAGE.height / 2 - spriteState.y) / SCRATCH_STAGE.height) * 100;
    const widthPct =
      ((costumeMeta.logicalWidth * (spriteState.size / 100)) / SCRATCH_STAGE.width) * 100;
    const heightPct =
      ((costumeMeta.logicalHeight * (spriteState.size / 100)) / SCRATCH_STAGE.height) * 100;

    anchorEl.style.left = `${leftPct.toFixed(4)}%`;
    anchorEl.style.top = `${topPct.toFixed(4)}%`;
    anchorEl.style.width = `${widthPct.toFixed(4)}%`;
    anchorEl.style.height = `${heightPct.toFixed(4)}%`;

    if (imgEl.getAttribute("src") !== costumeMeta.src) {
      imgEl.setAttribute("src", costumeMeta.src);
    }

    imgEl.className = `sprite-img ${animClass}`;
  }

  render(snap) {
    const isCert = snap.phase === "CERTIFICATE";
    this.els.appShell.classList.toggle("is-certificate", isCert);
    this.els.hudBar.hidden = !snap.hudVisible;
    this.els.startOverlay.hidden = snap.phase !== "IDLE";

    this.renderHud(snap);
    this.renderStage(snap);
    this.renderInventory(snap.treasureList);
    this.renderInteractionPanel(snap);
    this.triggerEffects(snap);

    this.lastPhase = snap.phase;
  }

  renderHud(snap) {
    this.els.varCurrentLand.textContent = snap.variables[VARIABLE_KEYS.currentLand];
    this.els.varChallenge.textContent = String(snap.variables[VARIABLE_KEYS.challenge]);
    this.els.varPowerKeys.textContent = String(snap.variables[VARIABLE_KEYS.powerKeys]);
    this.els.bagCountBadge.textContent = String(snap.treasureList.length);

    const newScore = Number(snap.variables[VARIABLE_KEYS.score]);
    if (newScore !== this.lastScore) {
      this.els.varScore.textContent = String(newScore);
      if (newScore > this.lastScore) {
        this.els.varScore.classList.remove("is-pop");
        void this.els.varScore.offsetWidth;
        this.els.varScore.classList.add("is-pop");
      }
      this.lastScore = newScore;
    } else {
      this.els.varScore.textContent = String(newScore);
    }
  }

  renderStage(snap) {
    const bd = BACKDROPS[snap.backdrop];
    if (bd && this.lastBackdrop !== snap.backdrop) {
      this.els.backdropImg.setAttribute("src", bd.src);
      this.els.backdropImg.setAttribute("alt", bd.name);
      this.els.backdropImg.classList.remove("is-transitioning");
      void this.els.backdropImg.offsetWidth;
      this.els.backdropImg.classList.add("is-transitioning");
      this.lastBackdrop = snap.backdrop;
    }

    const heroMeta = HERO_COSTUMES[snap.hero.costume] || HERO_COSTUMES.Normal;
    const heroAnim = `anim-${heroMeta.name.toLowerCase()}`;
    this.applyScratchSpriteStyle(
      this.els.heroAnchor,
      this.els.heroImg,
      snap.hero,
      heroMeta,
      heroAnim
    );

    const chestMeta = CHEST_COSTUMES[snap.chest.costume] || CHEST_COSTUMES["Rương mở"];
    this.applyScratchSpriteStyle(
      this.els.chestAnchor,
      this.els.chestImg,
      snap.chest,
      chestMeta,
      "anim-chest"
    );
  }

  renderInventory(items) {
    const container = this.els.inventoryListContainer;
    if (!items || items.length === 0) {
      container.innerHTML =
        '<p class="inventory-empty">Chưa có bảo vật nào. Hãy vượt qua các thử thách trên đảo!</p>';
      return;
    }

    const ul = document.createElement("ul");
    ul.className = "inventory-list";
    items.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "inventory-item";
      const icon = item.toLowerCase().includes("kính") ? "🔍" : "🗝️";
      li.textContent = `${index + 1}. ${icon} ${item}`;
      ul.appendChild(li);
    });
    container.replaceChildren(ul);
  }

  renderInteractionPanel(snap) {
    this.els.idleCard.hidden = snap.phase !== "IDLE";
    this.els.speechCard.hidden = snap.phase !== "SAY" || !snap.speech;
    this.els.promptCard.hidden = snap.phase !== "ASK" || !snap.activePrompt;
    this.els.certificateActions.hidden = snap.phase !== "CERTIFICATE";

    if (snap.phase === "SAY" && snap.speech) {
      const speechKey = `${snap.runId}:${snap.speech.startedAt}:${snap.speech.text}`;
      if (this.lastSpeechKey !== speechKey) {
        this.lastSpeechKey = speechKey;
        this.els.speakerTag.textContent =
          snap.speech.speaker === "chest" ? "Rương Kho Báu" : "Thợ săn kho báu";
        this.els.speechText.textContent = snap.speech.text;

        const fill = this.els.speechTimerFill;
        fill.style.transition = "none";
        fill.style.transform = "scaleX(1)";
        void fill.offsetWidth;
        fill.style.transition = `transform ${snap.speech.secs}s linear`;
        fill.style.transform = "scaleX(0)";
        this.els.interactionPanel.scrollTop = 0;
      }
    } else {
      this.lastSpeechKey = null;
    }

    if (snap.phase === "ASK" && snap.activePrompt) {
      this.renderPrompt(snap.activePrompt);
    } else {
      this.lastPromptToken = null;
    }
  }

  renderPrompt(prompt) {
    if (this.lastPromptToken === prompt.promptToken) {
      // Nếu đã khóa trả lời thì chỉ vô hiệu hóa các nút hiện có
      if (prompt.answered) {
        this.disablePromptControls();
      }
      return;
    }

    this.lastPromptToken = prompt.promptToken;
    this.orderSelection = [];

    const { station, promptToken } = prompt;
    this.els.stationTag.textContent = `Thử thách ${station.stationId}`;
    this.els.promptStem.textContent = station.stem;
    this.els.promptControls.replaceChildren();
    this.els.interactionPanel.scrollTop = 0;

    if (station.type === "OK") {
      this.renderOkControls(station, promptToken);
    } else if (station.type === "MCQ") {
      this.renderMcqControls(station, promptToken);
    } else if (station.type === "ORDER") {
      this.renderOrderControls(station, promptToken);
    }
  }

  renderOkControls(station, promptToken) {
    const row = document.createElement("div");
    row.className = "ok-row";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "primary-btn ok-btn";
    btn.textContent = station.buttonLabel || "OK";
    btn.addEventListener("click", () => {
      this.handleSubmit(promptToken, "OK", btn);
    });
    row.appendChild(btn);
    this.els.promptControls.appendChild(row);
  }

  renderMcqControls(station, promptToken) {
    const grid = document.createElement("div");
    grid.className = "mcq-grid";

    for (const opt of station.options) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.key = opt.key;

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = opt.key;

      const textSpan = document.createElement("span");
      textSpan.textContent = opt.text;

      btn.append(keySpan, textSpan);
      btn.addEventListener("click", () => {
        this.handleSubmit(promptToken, opt.key, btn);
      });
      grid.appendChild(btn);
    }

    this.els.promptControls.appendChild(grid);
  }

  renderOrderControls(station, promptToken) {
    const slotsGrid = document.createElement("div");
    slotsGrid.className = "order-slots";

    const choicesGrid = document.createElement("div");
    choicesGrid.className = "order-choices";

    const actions = document.createElement("div");
    actions.className = "order-actions";

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "secondary-btn";
    resetBtn.textContent = "Làm lại";

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "primary-btn";
    confirmBtn.textContent = "Xác nhận đáp án";
    confirmBtn.disabled = true;

    const refreshOrderUI = () => {
      slotsGrid.replaceChildren();
      for (let i = 0; i < 4; i += 1) {
        const chosenId = this.orderSelection[i];
        const slotBtn = document.createElement("button");
        slotBtn.type = "button";
        slotBtn.className = `order-slot ${chosenId ? "is-filled" : ""}`;

        const idxLabel = document.createElement("span");
        idxLabel.className = "order-slot-index";
        idxLabel.textContent = `Bước ${i + 1}`;

        const valLabel = document.createElement("span");
        if (chosenId) {
          const found = station.items.find((it) => it.id === chosenId);
          valLabel.textContent = found ? found.label : chosenId;
          slotBtn.addEventListener("click", () => {
            this.sound.playTap();
            this.orderSelection.splice(i, 1);
            refreshOrderUI();
          });
        } else {
          valLabel.textContent = "Chạm thẻ bên dưới";
          slotBtn.disabled = true;
        }

        slotBtn.append(idxLabel, valLabel);
        slotsGrid.appendChild(slotBtn);
      }

      choicesGrid.replaceChildren();
      for (const item of station.items) {
        const used = this.orderSelection.includes(item.id);
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `order-chip ${used ? "is-used" : ""}`;
        chip.textContent = item.label;
        chip.disabled = used;
        chip.addEventListener("click", () => {
          if (this.orderSelection.length >= 4 || used) return;
          this.sound.playTap();
          this.orderSelection.push(item.id);
          refreshOrderUI();
        });
        choicesGrid.appendChild(chip);
      }

      confirmBtn.disabled = this.orderSelection.length !== 4;
    };

    resetBtn.addEventListener("click", () => {
      this.sound.playTap();
      this.orderSelection = [];
      refreshOrderUI();
    });

    confirmBtn.addEventListener("click", () => {
      if (this.orderSelection.length !== 4) return;
      this.handleSubmit(promptToken, this.orderSelection.join(" "), confirmBtn);
    });

    actions.append(resetBtn, confirmBtn);
    this.els.promptControls.append(slotsGrid, choicesGrid, actions);
    refreshOrderUI();
  }

  handleSubmit(promptToken, answer, clickedBtn = null) {
    const snap = this.store.getSnapshot();
    const prompt = snap.activePrompt;
    if (!prompt || prompt.answered || prompt.promptToken !== promptToken) {
      return;
    }

    if (clickedBtn) {
      clickedBtn.classList.add("is-selected");
    }
    this.disablePromptControls();

    const accepted = this.engine.submitAnswer(promptToken, answer);
    if (!accepted) return;

    if (prompt.station.type === "OK") {
      this.sound.playPop();
    } else if (
      normalizeScratchAnswer(answer) === normalizeScratchAnswer(prompt.station.correctAnswer)
    ) {
      this.sound.playCorrect();
    } else {
      this.sound.playHint();
    }
  }

  disablePromptControls() {
    const buttons = this.els.promptControls.querySelectorAll("button");
    buttons.forEach((b) => {
      b.disabled = true;
    });
  }

  triggerEffects(snap) {
    if (snap.lastEvent && snap.lastEvent.timestamp !== this.lastEventTimestamp) {
      this.lastEventTimestamp = snap.lastEvent.timestamp;
      if (snap.lastEvent.type === "SCORE_UP") {
        this.spawnSparkles(["✨", "⭐", "🌟"], 8);
      } else if (snap.lastEvent.type === "ITEM_ADDED") {
        this.sound.playReward();
        this.spawnSparkles(["🗝️", "✨", "💛"], 10);
      }
    }

    if (snap.chest.visible && !this.lastChestVisible) {
      this.sound.playVictory();
      this.spawnSparkles(["💎", "👑", "✨", "🪙"], 14);
    }
    this.lastChestVisible = snap.chest.visible;

    if (snap.phase === "CERTIFICATE" && this.lastPhase !== "CERTIFICATE") {
      this.sound.playVictory();
    }
  }

  spawnSparkles(symbols, count) {
    const layer = this.els.fxLayer;
    if (!layer) return;
    for (let i = 0; i < count; i += 1) {
      const span = document.createElement("span");
      span.className = "fx-sparkle";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${20 + Math.random() * 60}%`;
      span.style.top = `${30 + Math.random() * 40}%`;
      span.style.setProperty("--tx", `${(Math.random() - 0.5) * 140}px`);
      span.style.setProperty("--ty", `${-40 - Math.random() * 90}px`);
      layer.appendChild(span);
      setTimeout(() => span.remove(), 1050);
    }
  }
}
