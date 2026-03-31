# 🚀 Induwara Thathsara Portfolio

<div align="center">

<img src="https://img.shields.io/badge/Portfolio-Website-00e5ff?style=for-the-badge&logo=google-chrome&logoColor=white" />
<img src="https://img.shields.io/badge/Status-Live-00c853?style=for-the-badge&logo=vercel&logoColor=white" />
<img src="https://img.shields.io/badge/Responsive-Yes-ff9100?style=for-the-badge&logo=css3&logoColor=white" />
<img src="https://img.shields.io/badge/Design-Premium-7c4dff?style=for-the-badge&logo=figma&logoColor=white" />

<br><br>

<h2>💻 Personal Portfolio Website</h2>
<p>
A premium personal portfolio website created to showcase my skills, services, brokers, prop firms, projects, and contact details with a clean modern interface.
</p>

</div>

---

## ✨ About This Project

This is my personal portfolio website built with a modern dark theme, smooth animations, responsive layouts, premium UI styling, and a fully working contact form.

The website is designed to create a professional online presence and provide visitors with a clean experience across desktop and mobile devices.

---

## 🌟 Features

- 🎨 Premium modern dark UI
- 📱 Fully responsive design
- ⚡ Smooth animations and transitions
- 🧊 Glassmorphism style cards
- 🧠 Skills section
- 💼 Services section
- 📂 Projects showcase
- 🏦 Brokers & Prop Firms section
- 📩 Contact form with FormSubmit integration
- ✅ Custom Thank You page
- 🌐 Easy deployment with GitHub Pages / Netlify / Vercel

---

## 🛠️ Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript**
- **Boxicons**
- **FormSubmit**

---

## 📁 Project Files

```bash
portfolio/
│
├── index.html
├── index1.html
├── stylesheet.css
├── style1.css
├── script.js
├── script1.js
├── sript1.js
├── thankyou.html
├── ty.html
├── README.md
│
├── cp.png
├── 11.png
├── 12.png
├── 13.png
├── 14.png
├── 17.png
├── 20.png
│
└── cv.pdf


## TikTok Watermark Media Setup

Main page සහ second page දෙකටම TikTok watermark preview layer එක add කරලා තියෙනවා.

### TikTok video link දාන හැටි
`script.js`, `script1.js`, `sript1.js` files තුනේම `tiktokItems` array එකේ item එකක් මේ විදියට update කරන්න:

```javascript
{
  type: "video",
  title: "My TikTok Video",
  caption: "Small description",
  thumb: "4174812.jpg",
  embed: "https://www.tiktok.com/embed/v3/VIDEO_ID"
}
```

### සාමාන්‍ය TikTok URL එකෙන් embed URL එක හදාගන්න හැටි
සාමාන්‍ය URL:

```text
https://www.tiktok.com/@username/video/7519294685367731474
```

මෙහි අවසාන අංකය `VIDEO_ID`.
එතකොට embed URL එක:

```text
https://www.tiktok.com/embed/v3/7519294685367731474
```

### TikTok image / photo post add කරන හැටි

```javascript
{
  type: "image",
  title: "My TikTok Image Post",
  caption: "Swipe gallery preview",
  thumb: "5467393_1687 (1).jpg",
  images: ["5467393_1687 (1).jpg", "5757453.jpg", "4174812.jpg"]
}
```

### කොතැනට දාන්න ඕනද?
- `index.html` සහ `index1.html` දෙකේම hero section එක ඇතුලේ watermark preview already add කරලා තියෙනවා.
- links / images change කරන්න ඕනේ `script.js`, `script1.js`, `sript1.js` files වල `tiktokItems` array එක edit කරලා.
- `thumb` සහ `images` වල use කරන image files project folder එකේ same location එකේ තියෙන්න ඕන.
