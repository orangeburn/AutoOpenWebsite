# ⏰ Chrome 定时自动打开网站插件 | Chrome Auto Website Opener

一个简单易用的 Chrome 扩展，可以在每天的指定时间，自动打开目标网站。  
A simple and easy-to-use Chrome extension that automatically opens websites at specified times every day.  

---

<details>
<summary>📖 中文说明 (Chinese)</summary>

## ✨ 功能特性
- ✅ 支持添加多个定时任务  
- ✅ 每个任务可设置 **任务名 / 网站地址 / 指定时间**  
- ✅ 同一时间可自动打开多个网站（同一窗口多个标签页）  
- ✅ 任务可手动启用 / 禁用  
- ✅ 支持任务删除 / 一键清空所有任务  
- ✅ 自动保存任务，关闭浏览器后仍然生效  
- ✅ 简洁美观的 UI，支持任务名过长提示  

---

## 📦 安装方法
1. 下载本项目到本地  
   ```bash
   git clone https://github.com/your-username/chrome-auto-open-website.git
   cd chrome-auto-open-website
   ```
2. 打开 Chrome 浏览器，进入扩展程序管理页面  
   - 地址栏输入：`chrome://extensions/`  
   - 打开右上角 **开发者模式**  
3. 点击 **“加载已解压的扩展程序”**  
   - 选择本项目目录（包含 `manifest.json` 的文件夹）  
4. 安装完成 🎉  

---

## 🚀 使用方法
1. 打开插件 popup 页面  
2. 输入 **任务名称**、**网站地址（需 http/https 前缀）**  
3. 选择 **执行时间（时:分）**  
4. 点击 **添加任务**  
5. 添加成功后，任务会出现在下方列表中  

### 任务列表支持：
- **启用/禁用任务**：使用开关按钮控制  
- **删除任务**：点击垃圾桶图标  
- **一键清除全部任务**：点击任务列表底部「全部清除」  

---

## 🛠 开发说明
```
chrome-auto-open-website/
├── manifest.json   # 插件配置文件
├── background.js   # 后台脚本，负责定时任务
├── popup.html      # 插件界面
├── popup.js        # 界面逻辑
└── icons/          # 插件图标
```

- 修改代码后，在 `chrome://extensions/` 页面点击 **刷新插件** 即可生效。  

---

## 📌 注意事项
- 定时任务依赖 Chrome **后台运行**，如果电脑关机或 Chrome 关闭，任务不会触发  
- 如果 **启动 Chrome 的时间晚于任务设定时间**，该次任务会跳过，等待下一天的执行  

---

## 📄 License
[MIT License](LICENSE)

</details>

---

<details>
<summary>📖 English Description</summary>

## ✨ Features
- ✅ Support multiple scheduled tasks  
- ✅ Each task can be configured with **task name / website URL / execution time**  
- ✅ Supports opening multiple websites at the same time (multiple tabs)  
- ✅ Enable/disable tasks with a toggle switch  
- ✅ Delete single task or clear all tasks  
- ✅ Tasks are automatically saved and persist after browser restart  
- ✅ Simple and clean UI with task name tooltip when truncated  

---

## 📦 Installation
1. Clone the repository:  
   ```bash
   git clone https://github.com/your-username/chrome-auto-open-website.git
   cd chrome-auto-open-website
   ```
2. Open Chrome and go to Extensions:  
   - Navigate to `chrome://extensions/`  
   - Enable **Developer mode** (top right corner)  
3. Click **“Load unpacked”**  
   - Select the project folder (must include `manifest.json`)  
4. Done 🎉  

---

## 🚀 Usage
1. Open the extension popup  
2. Enter **task name**, **website URL (http/https required)**  
3. Choose **execution time (HH:MM)**  
4. Click **Add Task**  
5. The task will appear in the task list  

### Task list supports:
- **Enable/disable task**: toggle switch  
- **Delete task**: trash icon  
- **Clear all tasks**: "Clear All" button at the bottom  

---

## 🛠 Development
```
chrome-auto-open-website/
├── manifest.json   # Extension config
├── background.js   # Background service worker for scheduling
├── popup.html      # Popup UI
├── popup.js        # Popup logic
└── icons/          # Extension icons
```

- After editing code, refresh the extension at `chrome://extensions/`.  

---

## 📌 Notes
- Scheduled tasks require Chrome to be running in the background  
- If Chrome starts **after the scheduled time**, the task will be skipped and wait until the next day  

---

## 🤝 Contribution
Feel free to open an Issue or submit a Pull Request 🙌  

---

## 📄 License
[MIT License](LICENSE)

</details>
