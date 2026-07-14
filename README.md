# 澳门慢游宣传站

一个零框架、可直接部署的澳门旅游宣传单页。视觉方向来自葡式瓷砖、旧城纸张与澳门朱红，包含响应式布局、三日路线切换、景点图集、移动端导航、滚动动画和图片授权清单。

## 本地运行

```bash
node server.mjs
```

然后打开 `http://127.0.0.1:4173`。

## 素材

实景图通过 Wikimedia Commons API 自动检索并下载到 `assets/images/`。作者、许可证与来源保存在 `assets/images/credits.json`，页面底部也提供了可点击的授权信息。

重新下载素材：

```bash
node work/download-assets.mjs
```

检查脚本与本地资源：

```bash
node --check script.js
node work/validate-site.mjs
```
