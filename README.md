# 旅程本

[打开新疆 8 日公开共编行程](https://jimmy-hu-323.github.io/travel-planner/#/trip/mwm1ppa57ix0x/plan)

任何人都可以通过链接查看和修改这份行程，包括每日安排、预算、支出和备忘。页面显示“已同步”后，修改已保存到共享服务；其他访客重新打开页面即可看到。遇到多人同时修改时，页面会提示冲突，并保留一份本机草稿。

其他行程仍保存在各自的浏览器中。公开行程的照片和视频按访问者自己的媒体服务连接及权限读取。此版本已停用豆包。

## 本地运行和发布

解压仓库中的 `travel-planner-source.zip`，进入 `travel-planner` 目录。使用 Node.js 22.12 或以上版本运行 `npm ci` 和 `npm run dev`。同一浏览器使用 `http://localhost:5173` 可继续读取该地址保存的私人行程。

共享服务的公开访问地址由 `VITE_SHARED_TRIP_API` 指定。发布源码包的 `.env.production` 只包含此地址。开发时如需连接该服务，可设置同名环境变量；只做本地测试时使用独立的测试服务，避免改动公开行程。

运行 `npm run build -- --assetsDir ''`，即可在 `dist/` 生成可上传至 GitHub Pages 根目录的网页文件。站点使用相对资源路径和哈希路由。源码包中 `apps-script/Code.gs` 是该共享服务的实现。
