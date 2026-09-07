# 江苏安能环保科技有限公司 · 官方网站

Jiangsu Anneng Environmental Protection Technology Co., Ltd. — Official Website

静态双语官网（中文 / English），涵盖公司介绍、产品中心、案例展示、联系我们四大板块；产品卡片可点击进入详情页查看说明。

## 技术栈

- 纯静态 HTML / CSS / JavaScript，零构建依赖，可直接托管
- 数据驱动产品详情页（[js/products-data.js](js/products-data.js)）
- 中文为根目录，英文在 `en/` 目录，通过相对路径互链

## 本地预览

```bash
cd anneng-website
python -m http.server 8000
```

打开 http://localhost:8000/ （中文）或 http://localhost:8000/en/ （英文）。

## 发布到 GitHub Pages

1. 在 github.com 新建一个**公开**仓库（例如 `anneng`），**不要**勾选 README / .gitignore。
2. 在本地仓库目录执行（把 `你的用户名` 换成你的 GitHub 用户名）：

   ```bash
   git remote add origin https://github.com/你的用户名/anneng.git
   git branch -M main
   git push -u origin main
   ```

3. 打开仓库页 → **Settings** → **Pages** → Source 选 **Deploy from a branch** → 分支选 `main`、目录选 `/(root)` → **Save**。
4. 约 1 分钟后访问：

   ```
   https://你的用户名.github.io/anneng/
   ```

> 说明：站点全部使用相对路径，放在仓库子目录下也能正常访问，无需改动代码。

## 目录结构

```
├── index.html          中文首页
├── about.html          关于安能
├── products.html       产品中心
├── cases.html          案例展示
├── contact.html        联系我们
├── product.html        产品详情页模板
├── en/                 英文站（同名页面）
├── css/style.css       全站样式
├── js/main.js          交互脚本
├── js/products-data.js 产品数据库
└── images/             已引用的图片
```
