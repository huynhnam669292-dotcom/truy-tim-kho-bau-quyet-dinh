import { EventBus } from "../js/eventBus.js";
import { GameEngine, normalizeScratchAnswer } from "../js/engine.js";
import {
  SCRIPT_CHEST,
  SCRIPT_DAO_KIEM,
  SCRIPT_GREEN_FLAG,
  STATIONS,
  VARIABLE_KEYS,
} from "../js/gameData.js";
import { StateStore } from "../js/stateStore.js";

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(
      `Assertion failed (${message}): expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
    );
  }
}

function assertDeepEqual(actual, expected, message) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    throw new Error(`Assertion failed (${message}): expected ${e}, got ${a}`);
  }
}

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Điều khiển engine đi qua toàn bộ 20 trạm bằng cách phản hồi mỗi khi phase là SAY hoặc ASK.
 */
async function driveFullGame(engine, store, answerSelector, { useSkip = false } = {}) {
  const visitedStations = [];
  const startPromise = engine.start();

  for (let guard = 0; guard < 500; guard += 1) {
    await sleep(0);
    const snap = store.getSnapshot();
    if (snap.phase === "CERTIFICATE") {
      break;
    }
    if (snap.phase === "SAY" && useSkip) {
      engine.skipCurrentWait();
    } else if (snap.phase === "ASK" && snap.activePrompt && !snap.activePrompt.answered) {
      const { stationId, promptToken, station } = snap.activePrompt;
      visitedStations.push(stationId);
      const ans = answerSelector(station);
      const accepted = engine.submitAnswer(promptToken, ans);
      assert(accepted, `Expected submitAnswer to succeed at station ${stationId}`);
    }
  }

  await startPromise;
  return { snap: store.getSnapshot(), visitedStations };
}

test("1. Dữ liệu nguồn Scratch bảo toàn đầy đủ 20 trạm và các quy tắc đặc biệt", async () => {
  const ids = Object.keys(STATIONS).map(Number).sort((a, b) => a - b);
  assertDeepEqual(
    ids,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    "Station IDs 1..20"
  );

  assertEqual(VARIABLE_KEYS.challenge, "Thử thách (1-24)", "Variable name preserved");
  assertEqual(STATIONS[1].type, "OK", "Station 1 is OK");
  assertEqual(STATIONS[5].type, "OK", "Station 5 is OK");
  assertEqual(STATIONS[12].type, "ORDER", "Station 12 is ORDER");
  assertEqual(STATIONS[12].correctAnswer, "2 4 1 3", "Station 12 order answer");

  // Lưu ý bắt buộc: Trạm 14 giữ nguyên đáp án C theo NCKH.sb3
  assertEqual(STATIONS[14].correctAnswer, "C", "Station 14 answer must stay C");
  assertEqual(
    STATIONS[14].options[1].text,
    "Lợi ích học tập và rủi ro về dữ liệu cá nhân.",
    "Station 14 option B text intact"
  );

  // Trạm 15 nguyên văn không có tiền tố "Trạm 15:"
  assert(
    STATIONS[15].stem.startsWith("Quyết định nào thể hiện trách nhiệm hơn?"),
    "Station 15 raw stem intact"
  );

  // Kiểm tra không phân biệt hoa/thường kiểu Scratch
  assertEqual(normalizeScratchAnswer("  C "), "c", "Case-insensitive Scratch compare");
  assert(SCRIPT_GREEN_FLAG.length > 0 && SCRIPT_DAO_KIEM.length > 0 && SCRIPT_CHEST.length > 0, "Scripts loaded");
});

test("2. Chạy toàn bộ 20 trạm — nhánh ĐÚNG HẾT đạt 180 điểm, 6 chìa khóa, 7 vật phẩm, tới Chứng chỉ", async () => {
  const store = new StateStore();
  const bus = new EventBus();
  const engine = new GameEngine(store, bus, { timeScale: 0 });

  const { snap, visitedStations } = await driveFullGame(engine, store, (station) =>
    station.type === "OK" ? "OK" : station.correctAnswer
  );

  assertDeepEqual(
    visitedStations,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    "Visited all 20 stations in order"
  );
  assertEqual(snap.variables[VARIABLE_KEYS.score], 180, "Max score 180");
  assertEqual(snap.variables[VARIABLE_KEYS.challenge], 20, "Final challenge counter 20");
  assertEqual(snap.variables[VARIABLE_KEYS.powerKeys], 6, "Total 6 power keys");
  assertDeepEqual(
    snap.treasureList,
    [
      "Chìa khoá DỪNG ",
      "Kính lúp tìm thông tin",
      "CHÌA KHOÁ TÌM",
      "CHÌA KHOÁ KIỂM ",
      "CHÌA KHOÁ CÂN ",
      "CHÌA KHOÁ CHỌN",
      "CHÌA KHOÁ NHÌN LẠI",
    ],
    "Exact 7 treasure list items from Scratch"
  );
  assertEqual(snap.phase, "CERTIFICATE", "Ended at CERTIFICATE");
  assertEqual(snap.backdrop, "CHỨNG CHỈ", "Backdrop is CHỨNG CHỈ");
  assertEqual(snap.hudVisible, false, "HUD hidden on certificate");
  assertEqual(snap.hero.visible, false, "Hero hidden on certificate");
  assertEqual(snap.chest.visible, false, "Chest hidden on certificate");
});

test("3. Chạy toàn bộ 20 trạm — nhánh SAI HẾT (kèm Skip thoại) vẫn 0 điểm, đủ 6 chìa khóa, tới Chứng chỉ", async () => {
  const store = new StateStore();
  const bus = new EventBus();
  const engine = new GameEngine(store, bus, { timeScale: 1 });

  const { snap, visitedStations } = await driveFullGame(
    engine,
    store,
    (station) => {
      if (station.type === "OK") return "OK";
      if (station.type === "ORDER") return "1 2 3 4";
      // Ở Trạm 14 chọn 'B' (sai theo mã Scratch đang chấm 'C')
      return normalizeScratchAnswer(station.correctAnswer) === "a" ? "D" : station.stationId === 14 ? "B" : "A";
    },
    { useSkip: true }
  );

  assertEqual(visitedStations.length, 20, "All 20 stations visited");
  assertEqual(snap.variables[VARIABLE_KEYS.score], 0, "Wrong answers give 0 score");
  assertEqual(snap.variables[VARIABLE_KEYS.powerKeys], 6, "Still receives 6 keys");
  assertEqual(snap.treasureList.length, 7, "Still receives 7 list items");
  assertEqual(snap.phase, "CERTIFICATE", "Reaches CERTIFICATE even with 0 score");
});

async function waitUntilStation(store, stationId) {
  for (let i = 0; i < 200; i += 1) {
    const snap = store.getSnapshot();
    if (
      snap.phase === "ASK" &&
      snap.activePrompt &&
      !snap.activePrompt.answered &&
      snap.activePrompt.stationId === stationId
    ) {
      return snap;
    }
    await sleep(0);
  }
  throw new Error(`Timed out waiting for station ${stationId}`);
}

test("4. Chống bấm nhiều lần (double-click) và chống nhận vật phẩm trùng lặp", async () => {
  const store = new StateStore();
  const bus = new EventBus();
  const engine = new GameEngine(store, bus, { timeScale: 0 });

  const runPromise = engine.start();

  // Tiến tới Trạm 1 (OK)
  const snap1 = await waitUntilStation(store, 1);
  const p1 = snap1.activePrompt;
  assertEqual(p1.stationId, 1, "Reached station 1");
  assertEqual(engine.submitAnswer(p1.promptToken, "OK"), true, "First OK accepted");
  assertEqual(engine.submitAnswer(p1.promptToken, "OK"), false, "Second OK rejected");

  // Tiến tới Trạm 2 (MCQ)
  const snap2 = await waitUntilStation(store, 2);
  const p2 = snap2.activePrompt;
  assertEqual(p2.stationId, 2, "Reached station 2");

  // Spam click 5 lần liên tiếp vào đáp án B
  const results = [
    engine.submitAnswer(p2.promptToken, "B"),
    engine.submitAnswer(p2.promptToken, "B"),
    engine.submitAnswer(p2.promptToken, "B"),
    engine.submitAnswer(p2.promptToken, "C"),
    engine.submitAnswer(p2.promptToken, "B"),
  ];
  assertDeepEqual(results, [true, false, false, false, false], "Only first click accepted");

  // Tiến tới Trạm 3 để kiểm tra không nhảy cóc và điểm chỉ +10
  const snapAt3 = await waitUntilStation(store, 3);
  assertEqual(snapAt3.activePrompt.stationId, 3, "Advanced cleanly to station 3");
  assertEqual(snapAt3.variables[VARIABLE_KEYS.score], 10, "Score incremented only once (+10)");

  // Kiểm tra chống nhận trùng lặp vật phẩm trong cùng 1 lượt chơi
  const dupAdded = store.addTreasureItem("Chìa khoá DỪNG ", "key_dung");
  assertEqual(dupAdded, false, "Duplicate rewardId blocked");
  assertEqual(store.getSnapshot().treasureList.length, 1, "Inventory still has 1 item");

  // Dọn sạch lượt chơi
  engine.cancelPendingOperations();
  engine.runId += 1;
  await runPromise;
});

test("5. Hủy timer sạch sẽ khi Chơi lại (Replay) giữa lúc đang chờ thoại", async () => {
  const store = new StateStore();
  const bus = new EventBus();
  const engine = new GameEngine(store, bus, { timeScale: 0.05 });

  // Bắt đầu lượt 1: đang ở lời chào 8 giây (0.4s với timeScale=0.05)
  engine.start();
  await sleep(15);
  const firstRunSnap = store.getSnapshot();
  assertEqual(firstRunSnap.phase, "SAY", "Run 1 is waiting on SAY timer");
  const firstRunId = firstRunSnap.runId;

  // Giả lập chỉnh điểm tạm để kiểm tra reset khi Chơi lại
  store.changeVariable(VARIABLE_KEYS.score, 50);
  store.addTreasureItem("TestItem", "test_item");

  // Nhấn Chơi lại ngay khi timer của lượt 1 chưa xong
  engine.start();
  await sleep(15);
  const secondRunSnap = store.getSnapshot();

  assertEqual(secondRunSnap.runId, firstRunId + 1, "Run ID incremented");
  assertEqual(secondRunSnap.variables[VARIABLE_KEYS.score], 0, "Score reset to 0 on replay");
  assertDeepEqual(secondRunSnap.treasureList, [], "Treasure list cleared on replay");
  assertEqual(secondRunSnap.backdrop, "Đảo bắt đầu", "Backdrop reset to start island");
  assertEqual(
    secondRunSnap.speech.text,
    "Xin chào , mình là thợ săn kho báu RA QUYẾT ĐỊNH CÓ TRÁCH NHIỆM ",
    "First greeting active in new run"
  );

  // Chờ qua mốc thời gian timer cũ có thể kích hoạt, xác nhận lượt 2 không bị nhảy sai
  await sleep(120);
  const afterOldWindow = store.getSnapshot();
  assertEqual(afterOldWindow.runId, firstRunId + 1, "Still in run 2");

  // Hủy timer dọn dẹp để tiến trình test kết thúc ngay
  engine.cancelPendingOperations();
  engine.runId += 1;
});

const log = (...args) => (typeof console !== "undefined" && console.log ? console.log(...args) : print(...args));
const logErr = (...args) => (typeof console !== "undefined" && console.error ? console.error(...args) : print(...args));

async function runAll() {
  let passed = 0;
  for (const t of tests) {
    try {
      await t.fn();
      passed += 1;
      log(`PASS: ${t.name}`);
    } catch (err) {
      logErr(`FAIL: ${t.name}`);
      logErr(err && err.stack ? err.stack : err);
      throw err;
    }
  }
  log(`\nALL ${passed}/${tests.length} TESTS PASSED`);
}

await runAll();
