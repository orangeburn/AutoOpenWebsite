let tasks = [];

function initSelectOptions() {
  const hourSelect = document.getElementById("hour");
  const minuteSelect = document.getElementById("minute");
  for (let h = 0; h < 24; h++) hourSelect.add(new Option(h.toString().padStart(2,"0"), h));
  for (let m = 0; m < 60; m++) minuteSelect.add(new Option(m.toString().padStart(2,"0"), m));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const row = document.createElement('div');
    row.className = 'task-row';

    // 左侧：任务名 + 时间
    const left = document.createElement('div');
    left.className = 'task-left';

    const nameEl = document.createElement('div');
    nameEl.className = 'task-name';
    nameEl.textContent = task.name || '未命名任务';
    nameEl.title = task.name || '未命名任务';  // 鼠标悬停显示完整任务名

    const timeEl = document.createElement('div');
    timeEl.className = 'task-time';
    timeEl.textContent = `${task.hour.toString().padStart(2,"0")}:${task.minute.toString().padStart(2,"0")}`;

    left.appendChild(nameEl);
    left.appendChild(timeEl);

    // 右侧：开关 + 删除按钮
    const controls = document.createElement('div');

    const switchLabel = document.createElement('label');
    switchLabel.className = 'switch';
    const switchInput = document.createElement('input');
    switchInput.type = 'checkbox';
    switchInput.checked = task.enabled !== false;
    const slider = document.createElement('span');
    slider.className = 'slider';
    switchInput.onchange = () => {
      tasks[index].enabled = switchInput.checked;
      saveTasks();
      showMessage(switchInput.checked ? '任务已启用' : '任务已禁用');
    };
    switchLabel.appendChild(switchInput);
    switchLabel.appendChild(slider);

    const delBtn = document.createElement('button');
    delBtn.className = 'icon-btn';
    delBtn.title = '删除任务';
    delBtn.onclick = () => {
      if (!confirm('确认删除该任务？')) return;
      tasks.splice(index, 1);
      saveTasks();
      showMessage('已删除任务');
    };
    delBtn.innerHTML = `<svg class="trash-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M9 3V4H4V6H5V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V6H20V4H15V3H9ZM7 6H17V19H7V6Z"/></svg>`;

    controls.appendChild(switchLabel);
    controls.appendChild(delBtn);

    row.appendChild(left);
    row.appendChild(controls);
    li.appendChild(row);

    const urlLine = document.createElement('div');
    urlLine.className = 'task-url';
    urlLine.textContent = shortenUrl(task.url, 80);
    li.appendChild(urlLine);

    list.appendChild(li);
  });
}

function saveTasks() {
  chrome.storage.sync.set({ tasks }, () => { renderTasks(); });
}

function shortenUrl(url, maxLen = 60) {
  if (!url) return '';
  if (url.length <= maxLen) return url;
  const start = url.slice(0, Math.ceil(maxLen / 2) - 3);
  const end = url.slice(-Math.floor(maxLen / 2) + 3);
  return `${start}...${end}`;
}

document.addEventListener("DOMContentLoaded", () => {
  initSelectOptions();
  chrome.storage.sync.get(["tasks"], (data) => {
    if (Array.isArray(data.tasks)) tasks = data.tasks;
    renderTasks();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.tasks) {
      tasks = Array.isArray(changes.tasks.newValue) ? changes.tasks.newValue : [];
      renderTasks();
    }
  });

  document.getElementById("add").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const url = document.getElementById("url").value;
    const hour = parseInt(document.getElementById("hour").value,10);
    const minute = parseInt(document.getElementById("minute").value,10);

    if (!url) { alert("请输入网址！"); return; }
    try { const u = new URL(url); if(!u.protocol.startsWith('http')) throw new Error(); } 
    catch(e){ alert('请输入有效网址（http://或https://）'); return; }

    tasks.push({ name, url, hour, minute, enabled:true });
    saveTasks();
    document.getElementById("url").value = "";
    document.getElementById("name").value = "";
    showMessage('任务已添加');
  });

  document.getElementById('clearAll').addEventListener('click', () => {
    if (!confirm('确认删除所有任务？')) return;
    tasks = [];
    saveTasks();
    showMessage('已清除所有任务');
  });
});

function showMessage(msg, timeout = 2500){
  const el = document.getElementById('msg');
  el.textContent = msg;
  setTimeout(()=>{ el.textContent=''; }, timeout);
}
