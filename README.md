# hieu-newblog

Blog cá nhân, dựng bằng [Astro](https://astro.build) và chạy trên GitHub Pages (HTML tĩnh, không cần server).

```sh
npm install
npm run dev      # http://localhost:4321, hiện cả bài nháp
npm run build    # xuất HTML ra dist/, bỏ bài nháp
```

- **Viết bài:** thêm file `.md` vào `src/content/posts/`. Tên file là URL. Xem mẫu ở `writing-guide.md`.
- **Đăng bài:** bỏ `draft: true` rồi push lên `main`. GitHub Actions tự build và deploy.
- **Thêm paper:** tạo file `.md` trong `src/content/papers/` theo mẫu `sample.md`, PDF đặt trong `public/papers/`.
- **Thêm dự án:** sửa `projects` trong `src/site.ts`, icon `.png` đặt trong `src/assets/projects/`.
- **Số bài mỗi trang:** `pageSize` trong `src/site.ts`.
- **Ảnh:** đặt trong `src/assets/posts/`.
- **Thông tin cá nhân, link, project:** `src/site.ts`.
- **Màu và font:** đầu file `src/styles/global.css`.
