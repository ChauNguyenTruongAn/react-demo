# 🎬 Movie Finder

Ứng dụng React giúp bạn **xem danh sách phim**, **xem phim top trending** và **tìm kiếm phim** theo tên.  
Sử dụng API từ [The Movie Database (TMDB)](https://www.themoviedb.org/) để lấy dữ liệu phim mới nhất.

---

## 📖 Giới thiệu
Movie Finder là một ứng dụng web đơn giản nhưng đầy đủ tính năng:
- Hiển thị danh sách **Top Trending Movies**.
- Tìm kiếm phim theo tên với cơ chế **debounce** để tối ưu số lần gọi API.
- Xem poster, tiêu đề và thông tin tóm tắt phim.
- Giao diện hiện đại, **responsive** cho cả desktop và mobile.

---

## ✨ Tính năng
- 📌 Hiển thị **Top Trending Movies** theo ngày/tuần.
- 🔍 Tìm kiếm phim theo tên (real-time search với debounce).
- 🖼️ Xem poster, tiêu đề, và nội dung tóm tắt.
- ⚡ Giao diện đẹp và tối ưu cho mọi thiết bị.

---

## 🌐 Demo
🔗 **Truy cập tại:** [Movie Finder Live](https://react-demo-bice-nine.vercel.app/)

---

## 🛠️ Công nghệ sử dụng
- **React 19**
- **Vite** – build tool nhanh và nhẹ.
- **Tailwind CSS** – CSS framework tiện lợi và responsive.
- **react-use** – thư viện hỗ trợ debounce.
- **TMDB API** – nguồn dữ liệu phim.

---

## 🚀 Cài đặt & chạy dự án

### 1. Clone repository
```bash
git clone https://github.com/ChauNguyenTruongAn/react-demo
cd react-demo

VITE_TMDB_API_KEY=<your_tmdb_access_token>

npm install

npm run dev
