# 🎬 Re Player (RP)

**Thư viện phương tiện dựa trên liên kết, xây dựng bằng Astro và Cloudflare Workers.**

## Giới thiệu

Quản trị viên gắn các liên kết video, âm thanh và hình ảnh bên ngoài dưới đường dẫn ảo `/root`. Khách truy cập duyệt cây thư mục và phát phương tiện trong trình duyệt. Dự án không kết nối trực tiếp nhà cung cấp lưu trữ và không cần máy chủ riêng.

## Bắt đầu nhanh

Cần Node.js 22 trở lên cùng npm hoặc pnpm.

```sh
npm install
npm run local
```

Dịch vụ cục bộ mặc định lắng nghe tại `http://127.0.0.1:12067`; đổi cổng bằng `RP_HTTP_PORT`. Mật khẩu quản trị mặc định là `masteradmin`; đổi bằng `P` và đăng nhập tại `/admin`. Triển khai lên Cloudflare Workers bằng `npm run cf:deploy`.

## Tính năng và đường dẫn

- Phát video, âm thanh, hình ảnh; tạo mount ảo dưới `/root`.
- Phụ đề ASS qua JASSUB/libass và lời bài hát LRC đồng bộ.
- 45 ngôn ngữ để chọn, năm giao diện và thống kê khách truy cập.
- `/` là trình phát chính; `/<thư-mục>/...` mở trực tiếp nội dung hoặc thư mục tương ứng.
- Lời bài hát hỗ trợ năm rãnh LRC: chính, bản dịch, phiên âm La Mã và hai ngôn ngữ khác. Tính năng gắn tệp không còn được hỗ trợ.
- `/Tree/...` phát nội dung `/root/tree`; `/admin` quản lý mount và cài đặt.
- `/table` hiển thị hoạt động khách truy cập và yêu cầu mật khẩu quản trị.
- `/302` khả dụng khi đặt `R302=1`; `/api/v1` quản lý mount từ xa.

## API

API được bật mặc định; `V1=false` sẽ tắt. `API` chứa các khóa phân tách bằng dấu phẩy, ví dụ `aress,oprt`. Nếu trống hoặc không được đặt, yêu cầu trả về HTTP 502. API hỗ trợ liệt kê, xem chi tiết, thêm và xóa bản ghi mount; xóa bản ghi không xóa tệp từ xa. Xem [hướng dẫn API](API_vi.md).

## Cloudflare và lưu trữ

`wrangler.toml` có binding D1 tên `D1`. Với tài khoản khác, hãy tạo cơ sở dữ liệu D1 và cấu hình KV namespace tên `KV`. `DB=d1` là mặc định; `DB=kv` dùng KV cho mount và giao diện khách truy cập. Nếu cả hai không khả dụng, dữ liệu được lưu trong bộ nhớ. Các bảng D1 cho mount, chuyển hướng, tiến độ phát, sự kiện khách truy cập, cài đặt và giao diện được tạo tự động.

## Biến môi trường

`A`/`B`/`C` điều khiển phương tiện mở đầu và thời lượng. `N`/`PI`/`VA` đặt tên, favicon, thương hiệu; `P` là mật khẩu quản trị. `V1`/`API` điều khiển API, `R302` điều khiển chuyển hướng, `T` điều khiển hành vi chuyển hướng của nhà cung cấp đám mây. `VP`/`AP` là ảnh nền; `VPS`/`APS` là độ mờ. `WM` đổi cỡ phụ đề Movi; `PBN` đổi độ trong suốt thanh điều khiển. `DB`/`D1`/`KV` chọn lưu trữ; `US`/`UI`/`UH`/`UD` cấu hình Umami. `RP_HTTP_PORT` mặc định là `12067`. Giá trị cụ thể có trong [README tiếng Anh](README.en.md).

## Phụ đề và ngôn ngữ

Có thể cung cấp URL HTTP(S) công khai cho tệp ASS. MKV mặc định dùng rãnh ASS nhúng đầu tiên; **H5 difficult playback** chuyển video đó sang Movi và cho phép chọn rãnh nhúng. Âm thanh hỗ trợ LRC đồng bộ; **Multilingual lyrics** cung cấp năm URL LRC: lời chính, bản dịch, phiên âm Latinh và hai ngôn ngữ bổ sung. Máy chủ chuyển tiếp yêu cầu phụ đề và lời bài hát để tránh giới hạn CORS thông thường của trình duyệt. Quốc gia hoặc ngôn ngữ trình duyệt có thể chọn ngôn ngữ; ngôn ngữ cổ và `lzh` cần chọn thủ công.

## Cấu trúc và giấy phép

Mã ứng dụng ở `src/`, tài nguyên tĩnh ở `public/`, tập lệnh ở `scripts/`. Mã gốc Re Player theo giấy phép MIT; các phần phụ thuộc giữ giấy phép riêng. Xem [thông báo bên thứ ba](../THIRD-PARTY-NOTICES.md), README [Latin](../README.md), [tiếng Anh](README.en.md), [tiếng Trung](README.zh.md) và [tiếng Nhật](README.ja.md).
