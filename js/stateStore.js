import { VARIABLE_KEYS } from "./gameData.js";

/**
 * Lưu trữ toàn bộ trạng thái trò chơi (4 biến Scratch, danh sách vật phẩm, sân khấu, thoại, câu hỏi).
 */
export class StateStore {
  constructor() {
    this.subscribers = new Set();
    this.grantedRewardIds = new Set();
    this.state = this.createInitialState();
  }

  /** Tạo trạng thái ban đầu trước khi bấm Cờ xanh. */
  createInitialState() {
    return {
      runId: 0,
      phase: "IDLE", // "IDLE" | "RUNNING" | "SAY" | "ASK" | "CERTIFICATE"
      hudVisible: true,
      backdrop: "Đảo bắt đầu",
      variables: {
        [VARIABLE_KEYS.score]: 0,
        [VARIABLE_KEYS.challenge]: 1,
        [VARIABLE_KEYS.powerKeys]: 0,
        [VARIABLE_KEYS.currentLand]: "ĐẢO DỪNG",
      },
      treasureList: [],
      hero: {
        visible: true,
        x: -109,
        y: -11,
        size: 40,
        costume: "Think",
      },
      chest: {
        visible: false,
        x: -64,
        y: -43,
        size: 60,
        costume: "Rương mở",
      },
      speech: null, // { speaker, text, secs, startedAt }
      activePrompt: null, // { stationId, promptToken, station, answered, selectedAnswer, isCorrect }
      lastEvent: null, // { type, key?, value?, timestamp } để UI kích hoạt hiệu ứng không ảnh hưởng logic
    };
  }

  /** Reset sạch sẽ cho một lượt chơi mới. */
  reset(nextRunId) {
    this.grantedRewardIds.clear();
    const fresh = this.createInitialState();
    fresh.runId = nextRunId;
    fresh.phase = "RUNNING";
    this.state = fresh;
    this.notify();
  }

  /** Trả về bản sao đọc chỉ để UI/tests dùng an toàn. */
  getSnapshot() {
    return {
      ...this.state,
      variables: { ...this.state.variables },
      treasureList: [...this.state.treasureList],
      hero: { ...this.state.hero },
      chest: { ...this.state.chest },
      speech: this.state.speech ? { ...this.state.speech } : null,
      activePrompt: this.state.activePrompt ? { ...this.state.activePrompt } : null,
      lastEvent: this.state.lastEvent ? { ...this.state.lastEvent } : null,
    };
  }

  subscribe(listener) {
    this.subscribers.add(listener);
    listener(this.getSnapshot());
    return () => this.subscribers.delete(listener);
  }

  notify() {
    const snap = this.getSnapshot();
    for (const listener of this.subscribers) {
      listener(snap);
    }
  }

  patch(partial) {
    this.state = { ...this.state, ...partial };
    this.notify();
  }

  setVariable(key, value) {
    this.state = {
      ...this.state,
      variables: { ...this.state.variables, [key]: value },
    };
    this.notify();
  }

  changeVariable(key, delta) {
    const current = Number(this.state.variables[key] ?? 0);
    const next = current + Number(delta);
    this.state = {
      ...this.state,
      variables: { ...this.state.variables, [key]: next },
      lastEvent:
        key === VARIABLE_KEYS.score && delta > 0
          ? { type: "SCORE_UP", delta, timestamp: Date.now() }
          : this.state.lastEvent,
    };
    this.notify();
  }

  clearTreasureList() {
    this.grantedRewardIds.clear();
    this.state = { ...this.state, treasureList: [] };
    this.notify();
  }

  /**
   * Thêm vật phẩm vào CHÌA KHOÁ KHO BÁU có bảo vệ chống trùng lặp theo rewardId trong cùng một lượt chơi.
   * @returns {boolean} true nếu đã thêm mới, false nếu đã tồn tại.
   */
  addTreasureItem(item, rewardId) {
    if (rewardId && this.grantedRewardIds.has(rewardId)) {
      return false;
    }
    if (rewardId) {
      this.grantedRewardIds.add(rewardId);
    }
    this.state = {
      ...this.state,
      treasureList: [...this.state.treasureList, item],
      lastEvent: { type: "ITEM_ADDED", item, rewardId, timestamp: Date.now() },
    };
    this.notify();
    return true;
  }

  updateHero(partial) {
    this.state = { ...this.state, hero: { ...this.state.hero, ...partial } };
    this.notify();
  }

  updateChest(partial) {
    this.state = { ...this.state, chest: { ...this.state.chest, ...partial } };
    this.notify();
  }
}
