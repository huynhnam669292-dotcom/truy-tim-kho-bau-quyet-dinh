/**
 * Hệ thống sự kiện Pub/Sub mô phỏng Broadcast và chuyển Backdrop của Scratch.
 */
export class EventBus {
  constructor() {
    this.listeners = new Map();
  }

  /**
   * Đăng ký lắng nghe một sự kiện.
   * @param {string} eventName
   * @param {(payload?: any) => void | Promise<void>} handler
   * @returns {() => void} Hàm hủy đăng ký
   */
  on(eventName, handler) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    const set = this.listeners.get(eventName);
    set.add(handler);
    return () => set.delete(handler);
  }

  /**
   * Phát sự kiện tới toàn bộ listener hiện có.
   * @param {string} eventName
   * @param {any} payload
   */
  async emit(eventName, payload) {
    const set = this.listeners.get(eventName);
    if (!set || set.size === 0) return;
    for (const handler of [...set]) {
      await handler(payload);
    }
  }

  /** Xóa toàn bộ listener khi khởi tạo lại. */
  clear() {
    this.listeners.clear();
  }
}
