import {
  BROADCASTS,
  SCRIPT_CHEST,
  SCRIPT_DAO_KIEM,
  SCRIPT_GREEN_FLAG,
  STATIONS,
  VARIABLE_KEYS,
} from "./gameData.js";

/**
 * Chuẩn hóa chuỗi so sánh không phân biệt hoa/thường giống phép '=' trong Scratch VM.
 */
export function normalizeScratchAnswer(value) {
  return String(value ?? "").trim().toLowerCase();
}

/**
 * Bộ máy thực thi kịch bản Scratch tuyến tính.
 * Tách biệt hoàn toàn logic trò chơi khỏi hoạt ảnh, âm thanh và nút Skip UI.
 */
export class GameEngine {
  /**
   * @param {import('./stateStore.js').StateStore} store
   * @param {import('./eventBus.js').EventBus} eventBus
   * @param {{ timeScale?: number }} [options]
   */
  constructor(store, eventBus, options = {}) {
    this.store = store;
    this.eventBus = eventBus;
    this.timeScale = options.timeScale ?? 1;

    this.runId = 0;
    this.promptCounter = 0;
    this.activeWaitCancel = null;
    this.activePromptResolve = null;
    this.activePromptCancel = null;

    this.bindScratchEvents();
  }

  /** Đăng ký các trình lắng nghe Broadcast & Backdrop giống các Sprite trong NCKH.sb3. */
  bindScratchEvents() {
    this.eventBus.clear();

    this.eventBus.on("BACKDROP_SWITCHED", async ({ backdrop, runId }) => {
      if (!this.isActiveRun(runId)) return;
      if (backdrop === "đảo kiếm") {
        await this.executeSteps(SCRIPT_DAO_KIEM, runId);
      } else if (backdrop === "CHỨNG CHỈ") {
        // Sprite Rương ẩn khi backdrop chuyển thành CHỨNG CHỈ
        this.store.updateChest({ visible: false });
      }
    });

    this.eventBus.on(BROADCASTS.ALL_KEYS, async ({ runId }) => {
      if (!this.isActiveRun(runId)) return;
      await this.executeSteps(SCRIPT_CHEST, runId);
    });

    this.eventBus.on(BROADCASTS.CERTIFICATE, ({ runId }) => {
      if (!this.isActiveRun(runId)) return;
      // Stage chuyển backdrop 'CHỨNG CHỈ' & Normal ẩn nhân vật + toàn bộ biến/list
      this.store.patch({
        backdrop: "CHỨNG CHỈ",
        hudVisible: false,
        phase: "CERTIFICATE",
        speech: null,
        activePrompt: null,
      });
      this.store.updateHero({ visible: false });
    });
  }

  isActiveRun(runId) {
    return runId === this.runId;
  }

  /** Hủy toàn bộ timer và promise chờ từ lượt chơi trước. */
  cancelPendingOperations() {
    if (this.activeWaitCancel) {
      this.activeWaitCancel();
      this.activeWaitCancel = null;
    }
    if (this.activePromptCancel) {
      this.activePromptCancel();
      this.activePromptCancel = null;
    }
    this.activePromptResolve = null;
  }

  /** Bắt đầu hoặc chơi lại từ đầu (tương đương nhấn Cờ xanh). */
  start() {
    this.cancelPendingOperations();
    this.runId += 1;
    const currentRunId = this.runId;
    this.store.reset(currentRunId);

    const execution = this.executeSteps(SCRIPT_GREEN_FLAG, currentRunId).catch((err) => {
      if (err && err.name === "RunCancelledError") return;
      throw err;
    });

    return execution;
  }

  /** Bỏ qua thời gian chờ của bóng thoại hiện tại (không ảnh hưởng bất kỳ biến/điểm số nào). */
  skipCurrentWait() {
    if (this.activeWaitCancel) {
      const resolveWait = this.activeWaitCancel;
      this.activeWaitCancel = null;
      resolveWait("SKIPPED");
      return true;
    }
    return false;
  }

  /**
   * Nộp đáp án cho trạm hiện tại.
   * Có khóa promptToken + answered để chống bấm nhiều lần (double-click / spam click).
   * @param {number} promptToken
   * @param {string} rawAnswer
   * @returns {boolean} true nếu đáp án được chấp nhận xử lý; false nếu bị bỏ qua do trùng/hết hạn.
   */
  submitAnswer(promptToken, rawAnswer) {
    const snap = this.store.getSnapshot();
    const prompt = snap.activePrompt;
    if (!prompt || prompt.answered || prompt.promptToken !== promptToken) {
      return false;
    }
    if (!this.activePromptResolve) {
      return false;
    }

    const resolve = this.activePromptResolve;
    this.activePromptResolve = null;
    this.activePromptCancel = null;

    // Khóa ngay trạng thái đã trả lời để chặn hoàn toàn click thứ 2
    this.store.patch({
      activePrompt: {
        ...prompt,
        answered: true,
        selectedAnswer: rawAnswer,
      },
    });

    resolve(rawAnswer);
    return true;
  }

  async executeSteps(steps, runId) {
    for (const step of steps) {
      if (!this.isActiveRun(runId)) return;
      await this.executeSingleStep(step, runId);
    }
  }

  async executeSingleStep(step, runId) {
    if (!this.isActiveRun(runId)) return;

    switch (step.type) {
      case "SHOW_HUD":
        this.store.patch({ hudVisible: step.visible });
        return;

      case "HERO_VISIBLE":
        this.store.updateHero({ visible: step.visible });
        return;

      case "CHEST_VISIBLE":
        this.store.updateChest({ visible: step.visible });
        return;

      case "HERO_TRANSFORM":
        this.store.updateHero({ x: step.x, y: step.y, size: step.size });
        return;

      case "CHEST_TRANSFORM":
        this.store.updateChest({ x: step.x, y: step.y, size: step.size });
        return;

      case "HERO_COSTUME":
        this.store.updateHero({ costume: step.costume });
        return;

      case "CHEST_COSTUME":
        this.store.updateChest({ costume: step.costume });
        return;

      case "SET_VAR":
        this.store.setVariable(step.key, step.value);
        return;

      case "CHANGE_VAR":
        this.store.changeVariable(step.key, step.delta);
        return;

      case "CLEAR_LIST":
        this.store.clearTreasureList();
        return;

      case "ADD_ITEM":
        this.store.addTreasureItem(step.item, step.rewardId);
        return;

      case "SWITCH_BACKDROP":
        this.store.patch({ backdrop: step.backdrop });
        await this.eventBus.emit("BACKDROP_SWITCHED", {
          backdrop: step.backdrop,
          runId,
        });
        return;

      case "BROADCAST":
        await this.eventBus.emit(step.event, { runId });
        return;

      case "SAY":
        await this.runSay(step.speaker, step.text, step.secs, runId);
        return;

      case "ASK_STATION":
        await this.runStation(step.stationId, runId);
        return;

      default:
        throw new Error(`Unknown Scratch step type: ${step.type}`);
    }
  }

  async runSay(speaker, text, secs, runId) {
    if (!this.isActiveRun(runId)) return;

    this.store.patch({
      phase: "SAY",
      activePrompt: null,
      speech: {
        speaker,
        text,
        secs,
        startedAt: Date.now(),
      },
    });

    await this.waitSecondsOrSkip(secs, runId);
    if (!this.isActiveRun(runId)) return;

    this.store.patch({
      speech: null,
      phase: "RUNNING",
    });
  }

  waitSecondsOrSkip(secs, runId) {
    const durationMs = Math.max(0, Number(secs) * 1000 * this.timeScale);
    if (durationMs === 0) {
      return Promise.resolve("IMMEDIATE");
    }

    return new Promise((resolve) => {
      let settled = false;
      let timerId = null;

      const finish = (reason) => {
        if (settled) return;
        settled = true;
        if (timerId !== null) {
          if (typeof clearTimeout === "function") {
            clearTimeout(timerId);
          }
          timerId = null;
        }
        if (this.activeWaitCancel === cancelFn) {
          this.activeWaitCancel = null;
        }
        resolve(reason);
      };

      const cancelFn = (reason = "CANCELLED") => finish(reason);
      this.activeWaitCancel = cancelFn;

      timerId = setTimeout(() => {
        if (!this.isActiveRun(runId)) {
          finish("CANCELLED");
          return;
        }
        finish("TIMEOUT");
      }, durationMs);
    });
  }

  async runStation(stationId, runId) {
    const station = STATIONS[stationId];
    if (!station) {
      throw new Error(`Missing station ${stationId}`);
    }
    if (!this.isActiveRun(runId)) return;

    this.promptCounter += 1;
    const promptToken = this.promptCounter;

    this.store.patch({
      phase: "ASK",
      speech: null,
      activePrompt: {
        stationId,
        promptToken,
        station,
        answered: false,
        selectedAnswer: null,
        isCorrect: null,
      },
    });

    const userAnswer = await this.waitForAnswer(runId);
    if (!this.isActiveRun(runId)) return;

    // Trạm 1 và Trạm 5: nhận OK / bất kỳ phản hồi nào, không chấm điểm
    if (station.type === "OK") {
      this.store.patch({ activePrompt: null, phase: "RUNNING" });
      return;
    }

    const isCorrect =
      normalizeScratchAnswer(userAnswer) === normalizeScratchAnswer(station.correctAnswer);

    this.store.patch({
      activePrompt: {
        stationId,
        promptToken,
        station,
        answered: true,
        selectedAnswer: userAnswer,
        isCorrect,
      },
    });

    const branch = isCorrect ? station.onCorrect : station.onWrong;
    const speaker = "hero";

    if (isCorrect) {
      this.store.updateHero({ costume: branch.costume });
      if (branch.scoreBeforeSay) {
        this.store.changeVariable(VARIABLE_KEYS.score, branch.points);
        await this.runSay(speaker, branch.say, branch.secs, runId);
      } else {
        await this.runSay(speaker, branch.say, branch.secs, runId);
        if (!this.isActiveRun(runId)) return;
        this.store.changeVariable(VARIABLE_KEYS.score, branch.points);
      }
    } else {
      this.store.updateHero({ costume: branch.costume });
      await this.runSay(speaker, branch.say, branch.secs, runId);
    }

    if (!this.isActiveRun(runId)) return;
    if (branch.afterCostume) {
      this.store.updateHero({ costume: branch.afterCostume });
    }
  }

  waitForAnswer(runId) {
    return new Promise((resolve, reject) => {
      let settled = false;

      this.activePromptResolve = (answer) => {
        if (settled) return;
        settled = true;
        if (!this.isActiveRun(runId)) {
          const err = new Error("Run cancelled");
          err.name = "RunCancelledError";
          reject(err);
          return;
        }
        resolve(answer);
      };

      this.activePromptCancel = () => {
        if (settled) return;
        settled = true;
        const err = new Error("Run cancelled");
        err.name = "RunCancelledError";
        reject(err);
      };
    });
  }
}
