// background.js - 支持多任务、多网站 & 错过时间补执行（Manifest V3 Service Worker）

const ALARM_NAME = 'auto_notify';

// 获取 YYYY-MM-DD 格式
function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2,'0')}-${d.getDate().toString().padStart(2,'0')}`;
}

// 确保 alarm 注册
function ensureAlarm() {
  chrome.alarms.create(ALARM_NAME, { periodInMinutes: 1 });
}

chrome.runtime.onInstalled.addListener(() => {
  ensureAlarm();
  console.log('[background] onInstalled - alarm ensured');
});

chrome.runtime.onStartup.addListener(() => {
  ensureAlarm();
  console.log('[background] onStartup - alarm ensured');
});

// 处理 alarm 触发
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name !== ALARM_NAME) return;

  chrome.storage.sync.get(['tasks'], (data) => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const todayStr = getTodayStr();

    const storedTasks = Array.isArray(data.tasks) ? data.tasks : [];

    storedTasks.forEach((task, idx) => {
      if (!task || task.enabled === false || !task.url) return;

      // 检查今天是否已执行
      if (task.lastRun === todayStr) return;

      // 当前时间 >= 任务时间，则执行
      if (currentHour > task.hour || (currentHour === task.hour && currentMinute >= task.minute)) {
        chrome.tabs.create({ url: task.url }, (tab) => {
          console.log('[background] opened tab for task', idx, task.url, 'tabId:', tab && tab.id);
        });

        // 更新 lastRun
        task.lastRun = todayStr;
      }
    });

    // 写回 storage
    chrome.storage.sync.set({ tasks: storedTasks });
  });
});

// 监听 popup 消息，更新任务
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'updateTasks') {
    const newTasks = Array.isArray(msg.tasks) ? msg.tasks : [];
    chrome.storage.sync.set({ tasks: newTasks }, () => sendResponse({ success: true }));
    console.log('[background] received updateTasks message', newTasks);
    return true; // 异步发送响应
  }
});

// 可选：通知点击打开任务（如果你在 popup.js 中发送通知）
chrome.notifications.onClicked.addListener((notifId) => {
  console.log('[background] notification clicked:', notifId);
  const parts = notifId.split('-');
  if (parts[0] === 'task') {
    const hour = parseInt(parts[1], 10);
    const minute = parseInt(parts[2], 10);
    const idx = parseInt(parts[3], 10);
    chrome.storage.sync.get(['tasks'], (data) => {
      const storedTasks = Array.isArray(data.tasks) ? data.tasks : [];
      const tasksToNotify = storedTasks.filter(t => t.hour === hour && t.minute === minute);
      const task = tasksToNotify[idx];
      if (task && task.url) chrome.tabs.create({ url: task.url });
    });
  }
});
