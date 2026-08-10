# 桂昊 & 冷月霜 · Wedding H5

第二版婚礼 H5，按 [婚礼电子请柬_需求文档.md](婚礼电子请柬_需求文档.md) 实现，已包含：

- 封面（Canva 整图）
- 婚礼倒计时（目标日期见 `public/index.html` 中 `#countdown` 的 `data-target`）
- 婚礼指南 + 流程（合并为一个 section，Canva 整图）
- 婚纱照左右滑动展示（原生 scroll-snap + 圆点指示器 + 箭头按钮）
- 交通 / 住宿信息（Canva 整图）
- RSVP：跳转腾讯问卷外链按钮（不再是自建表单/数据库）
- 微信分享卡片 meta 标签（`og:title` / `og:description` / `og:image`）
- 悬浮背景音乐开关（首次触屏尝试自动播放）
- 各 section 滚动淡入动效

## 本地预览

需要 Node.js 18+：

```bash
npm install
npm start
```

浏览器打开 `http://localhost:3000`

## 本次改动涉及的文件

- `public/index.html`：重排 section 顺序，新增倒计时、婚纱照轮播、微信分享 meta；移除旧的姓名/出席/住宿表单
- `public/app.js`：新增倒计时、轮播、悬浮音乐按钮逻辑；移除旧的表单提交与打开请柬按钮逻辑
- `public/style.css`：新增轮播/倒计时/音乐按钮/RSVP 按钮样式；移除旧表单样式
- `server.js`：移除 `/api/rsvp` 接口，现在只做静态文件服务
- `data/`：已删除（不再需要本地 RSVP 存储）
- `public/assets/`：`cover.png`、`guide-schedule.png`、`transport.png`、`accommodation.png` 来自 `materials/canva images/`；`wedding/photo-1~10.jpg`（共 10 张）来自 `materials/wedding images/`；`music/wedding-music.mp3` 来自 `materials/music/Maybe.mp3`

## 待你后续替换的占位素材

- `public/index.html` 中 `#countdown` 的 `data-target`：当前写的是 `2026-10-06T00:00:00+08:00`（婚礼当天 00:00），如有具体仪式时间请调整
- `og:image` 目前是相对路径 `/assets/cover.png`，部署上线、有正式域名后需换成绝对 URL，微信分享卡片才能正确取图

## 下一步正式部署

正式发布前建议：
1. 根据中国大陆宾客的访问情况选择国内服务器/CDN（当前 `style.css` 仍从 Google Fonts 加载字体，国内访问可能失败/缓慢，建议自托管字体文件）；
2. 绑定婚礼专属域名，并把 `og:image` 换成绝对 URL；
3. 真机（iOS/Android 微信）测试分享卡片效果与背景音乐自动播放。

上传素材信息：
- 封面图片：1366 × 2048
- 音乐文件：3.7 MB

注意：Yiruma 的音乐作品可能受版权保护。私人婚礼邀请使用与公开商业传播的版权要求不同；正式公开部署前建议确认你对该音频的使用权限。
