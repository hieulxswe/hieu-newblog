# hieu-newblog

Blog cá nhân, dựng bằng [Astro](https://astro.build) và chạy trên GitHub Pages (HTML tĩnh, không cần server).

```sh
npm install
npm run dev      # http://localhost:4321, hiện cả bài nháp
npm run build    # xuất HTML ra dist/, bỏ bài nháp
```

## Admin

Mở `/admin/` trên web, chọn **Sign In Using Access Token** và dán GitHub token (fine-grained, chỉ repo này, quyền Contents: Read and write). Bấm Save là GitHub tự build và deploy, không cần chạy lệnh nào.

Khi chạy local, mở `http://localhost:4321/admin/index.html` bằng Chrome và chọn **Work with Local Repository** để sửa thẳng file trên máy, không cần token.

- **Bật/tắt tab:** mục Cài đặt trong admin, hoặc `src/settings.json`. Tab tắt thì trang không được tạo ra.
- Repo đang public, nên bài nháp và mục đã tắt vẫn đọc được trong source trên GitHub.

## Sửa bằng file

- **Viết bài:** thêm file `.md` vào `src/content/posts/`. Tên file là URL. Xem mẫu ở `writing-guide.md`.
- **Code:** ` ```swift title="Cache.swift" {2,5-7} ` hiện tên file và tô đậm dòng 2, 5 đến 7. Nút chép có sẵn.
- **Highlight:** `==chữ cần tô==`.
- **Đăng bài:** bỏ `draft: true` rồi push lên `main`. GitHub Actions tự build và deploy.
- **Thêm paper:** tạo file `.md` trong `src/content/papers/` theo mẫu `sample.md`, PDF đặt trong `public/papers/`.
- **Viết về dự án:** tạo file `.md` trong `src/content/projects/` theo mẫu `project-template.md`. App chưa có bài thì liệt kê ở `apps` trong `src/settings.json`.
- **Ảnh:** đặt trong `src/assets/posts/`.
- **Thông tin cá nhân, link:** `src/site.ts`.
- **Màu và font:** đầu file `src/styles/global.css`.
