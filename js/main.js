import { SoundManager } from "./audio.js";
import { GameEngine } from "./engine.js";
import { EventBus } from "./eventBus.js";
import { StateStore } from "./stateStore.js";
import { GameUI } from "./ui.js";

/**
 * Điểm khởi chạy ứng dụng web Truy tìm kho báu quyết định.
 */
function bootstrap() {
  const store = new StateStore();
  const eventBus = new EventBus();
  const engine = new GameEngine(store, eventBus);
  const sound = new SoundManager();
  const ui = new GameUI(engine, store, sound);

  // Gắn tham chiếu debug ở chế độ chỉ đọc nếu cần kiểm tra trên trình duyệt
  if (typeof window !== "undefined") {
    window.__TREASURE_GAME__ = { engine, store, ui };
  }
}

bootstrap();
