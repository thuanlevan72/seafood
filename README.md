# Hải Sản Yến Hải

Ứng dụng cửa hàng hải sản dùng Next.js App Router, React, TypeScript và Tailwind CSS.

## Chạy dự án

Yêu cầu Node.js 22 trở lên.

```sh
npm ci
npm run dev
```

Mở `http://localhost:3000`. Tạo `.env.local` từ `.env.example` khi cần cấu hình URL chính thức, Google Analytics hoặc Search Console. Để trống `APP_URL` khi muốn URL canonical dùng địa chỉ đang truy cập.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

Khi máy chủ đã chạy, dùng `STORE_TEST_ORIGIN=http://localhost:3000 npm test` để kiểm tra HTML và SEO của cả 17 URL hiện có. Xóa `APP_URL` khỏi môi trường test nếu cần kiểm tra canonical tại localhost.

## Kiến trúc và dữ liệu

| URL | Nội dung |
| --- | --- |
| `/` | Trang chủ, danh mục, tìm kiếm, hình ảnh, video, đánh giá, FAQ và bản đồ |
| `/danh-muc/[slug]` | Danh mục tươi sống, đông lạnh và đồ khô |
| `/san-pham/[slug]` | Chi tiết, quy cách, sơ chế, số lượng và đặt hàng |
| `/cam-nang`, `/cam-nang/[slug]` | Danh sách cẩm nang và bài viết |
| `/api/products` | Đọc và cập nhật danh sách sản phẩm |
| `/robots.txt`, `/sitemap.xml` | Quy tắc lập chỉ mục và sitemap ảnh |

`app/(store)` giữ giỏ hàng và trạng thái tìm kiếm khi điều hướng. Các trang cung cấp metadata và JSON-LD ở phía máy chủ. `src/lib/store-logic.ts` chứa logic giá, tìm kiếm, giỏ hàng, kiểm tra dữ liệu và nội dung báo giá Zalo. `proxy.ts` giữ chuyển hướng URL cũ. Dữ liệu và tài nguyên ảnh, video được chuyển từ commit React `3e130f4`.

API cập nhật ghi vào `src/data/products.json` như bản Express. Khi triển khai tính năng ghi, chạy Node.js với quyền ghi vào đường dẫn này trên ổ đĩa bền vững. Hệ thống tệp chỉ đọc của các nền tảng serverless chỉ phù hợp với luồng đọc theo cấu hình hiện tại.

Theme nằm ở `app/globals.css`. Font Be Vietnam Pro được đóng gói bằng `next/font/local` để build không cần truy cập Google Fonts. Component dùng Lucide và Next Image. Dự án dùng Webpack và plugin PostCSS chính thức của Tailwind.

<details>
<summary>Yêu cầu migration ban đầu</summary>

# MIGRATE REACTJS TO NEXT.JS & REDESIGN UI/UX

Bạn là một Senior Full-stack Developer kiêm Senior UI/UX Designer, có kinh nghiệm chuyên sâu về ReactJS, Next.js, TypeScript, Tailwind CSS và Design System.

Hãy phân tích toàn bộ source code của dự án ReactJS hiện tại, sau đó thực hiện chuyển đổi toàn bộ dự án sang Next.js, đồng thời tái thiết kế và nâng cấp giao diện theo các yêu cầu dưới đây.

## 1. Mục tiêu chính

- Chuyển đổi toàn bộ dự án ReactJS sang Next.js phiên bản stable mới nhất tương thích với dự án.
- Sử dụng Next.js App Router.
- Sử dụng TypeScript.
- Giữ nguyên 100% các chức năng nghiệp vụ hiện tại.
- Giữ nguyên dữ liệu, API, logic xử lý, phân quyền và luồng hoạt động.
- Cải thiện kiến trúc source code.
- Tối ưu hiệu năng, SEO và trải nghiệm người dùng.
- Nâng cấp toàn bộ UI/UX theo hướng chuyên nghiệp, hiện đại, tối giản và có tính nhất quán cao.
- Loại bỏ cảm giác giao diện được tạo tự động bởi AI.

## 2. Phân tích dự án hiện tại

Trước khi thực hiện chuyển đổi, hãy kiểm tra toàn bộ:

- Cấu trúc thư mục và source code.
- Components và pages.
- React Router và hệ thống routing.
- API services.
- Authentication và Authorization.
- State management.
- Context, hooks và utilities.
- Form, validation và xử lý dữ liệu.
- LocalStorage, SessionStorage và Cookies.
- Các thư viện đang sử dụng.
- Các biến môi trường.
- Hình ảnh, icon và tài nguyên tĩnh.
- Các chức năng nghiệp vụ hiện có.

Lập danh sách đầy đủ các chức năng cần bảo toàn và kế hoạch migration trước khi chỉnh sửa source code.

Không được tự ý loại bỏ chức năng hoặc thay đổi nghiệp vụ.

## 3. Chuyển đổi sang Next.js

Sử dụng công nghệ:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- CSS Variables.
- Lucide React cho hệ thống icon.
- Shadcn UI nếu phù hợp với dự án, nhưng phải tùy chỉnh lại giao diện.
- Giữ lại các thư viện hiện tại nếu tương thích và thực sự cần thiết.

Thực hiện:

- Chuyển React Router sang Next.js App Router.
- Chuyển toàn bộ routes, nested routes và dynamic routes.
- Sử dụng next/link thay cho các liên kết nội bộ phù hợp.
- Sử dụng next/navigation thay cho React Router hooks.
- Sử dụng next/image cho hình ảnh khi phù hợp.
- Phân chia Server Components và Client Components hợp lý.
- Chỉ sử dụng "use client" khi thực sự cần thiết.
- Xử lý SSR, CSR và hydration đúng cách.
- Chuyển đổi các biến môi trường sang chuẩn Next.js.
- Bảo toàn cơ chế authentication, session và authorization.
- Không làm thay đổi API contract hiện tại.
- Không tự ý thay đổi backend hoặc database.
- Tối ưu metadata, title, description và SEO cho các trang public.

## 4. Kiến trúc thư mục

Tổ chức source code theo hướng dễ bảo trì và mở rộng:

```text
src/
├── app/
│   ├── (auth)/
│   ├── (main)/
│   ├── api/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── loading.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── common/
│   ├── layout/
│   └── shared/
├── features/
├── hooks/
├── services/
├── providers/
├── stores/
├── lib/
├── types/
├── utils/
├── constants/
├── config/
└── styles/
```

Đây là cấu trúc tham khảo. Điều chỉnh phù hợp với quy mô và nghiệp vụ thực tế của dự án, không tạo thư mục hoặc abstraction không cần thiết.

## 5. Đồng bộ Typography – Be Vietnam Pro

Toàn bộ website chỉ được sử dụng duy nhất font chữ **Be Vietnam Pro**.

Sử dụng `next/font/google` để quản lý và tối ưu font chữ. Nếu môi trường build không thể tải Google Fonts, sử dụng `next/font/local` với các tệp font hợp lệ có sẵn.

Yêu cầu bắt buộc:

- Font family: Be Vietnam Pro.
- Font style: normal.
- Không sử dụng font chữ in nghiêng.
- Không sử dụng italic hoặc oblique.
- Không sử dụng font serif.
- Không sử dụng font trang trí.
- Không kết hợp nhiều font chữ.
- Hỗ trợ đầy đủ tiếng Việt.
- Áp dụng đồng nhất cho tất cả components, buttons, inputs, tables, modals, dropdowns, tooltips, charts và notifications.
- Các thư viện UI bên thứ ba cũng phải kế thừa font chữ này.

Quy chuẩn font weight:

- 400: Nội dung thông thường.
- 500: Labels, buttons và navigation.
- 600: Tiêu đề và nội dung cần nhấn mạnh.
- 700: Tiêu đề chính khi thực sự cần thiết.

Không lạm dụng chữ đậm, chữ in hoa hoặc tiêu đề có kích thước quá lớn.

## 6. Định hướng thiết kế UI/UX

Thiết kế theo phong cách:

**Modern Minimalism + Editorial Design + Professional Interface.**

Giao diện cần mang lại cảm giác:

- Chuyên nghiệp.
- Tinh tế.
- Có tính thực tế cao.
- Được thiết kế bởi một UI/UX Designer có kinh nghiệm.
- Hiện đại nhưng không phô trương.
- Dễ sử dụng trong thời gian dài.
- Phù hợp với nghiệp vụ thực tế của website.

Không thiết kế lại một cách máy móc theo các mẫu dashboard AI phổ biến.

### Hạn chế các đặc điểm thiết kế AI

- Không lạm dụng gradient.
- Không sử dụng hiệu ứng glow.
- Không lạm dụng glassmorphism.
- Không sử dụng quá nhiều màu sắc.
- Không sử dụng các khối card bo tròn quá mức.
- Không biến mọi thành phần thành card.
- Không sử dụng quá nhiều badge dạng viên thuốc.
- Không lạm dụng shadow.
- Không thêm các icon trang trí không có chức năng.
- Không sử dụng các hình khối trang trí ngẫu nhiên.
- Không sử dụng animation quá mức.
- Không thêm nội dung marketing sáo rỗng.
- Không tự ý thêm các chức năng giả hoặc dữ liệu giả.

Ưu tiên bố cục rõ ràng, đường phân cách nhẹ, khoảng trắng hợp lý, typography tốt và hệ thống phân cấp thị giác nhất quán.

## 7. Border Radius

Giảm độ bo tròn của toàn bộ giao diện.

Quy chuẩn đề xuất:

- Button: 4–6px.
- Input: 4–6px.
- Select: 4–6px.
- Card: 6–8px.
- Modal: 8px.
- Dropdown: 4–6px.
- Table container: 4–6px.
- Tooltip: 4px.
- Badge: 2–4px.

Không sử dụng `rounded-full` cho button, input, card hoặc các thành phần thông thường.

Chỉ sử dụng hình tròn cho avatar, radio button hoặc thành phần có yêu cầu đặc thù.

## 8. Xây dựng Design System và Theme

Tạo hệ thống theme tập trung bằng CSS Variables và semantic design tokens.

Bao gồm:

- Background.
- Foreground.
- Primary.
- Primary foreground.
- Secondary.
- Accent.
- Muted.
- Border.
- Surface.
- Card.
- Input.
- Ring.
- Success.
- Warning.
- Error.
- Info.

Yêu cầu:

- Giữ lại màu sắc nhận diện thương hiệu hiện tại nếu phù hợp.
- Chuẩn hóa lại bảng màu để tạo sự đồng nhất.
- Chỉ sử dụng một màu chủ đạo.
- Sử dụng màu trung tính cho phần lớn giao diện.
- Màu sắc trạng thái phải có ý nghĩa rõ ràng.
- Không hardcode màu sắc rải rác trong components.
- Có thể hỗ trợ Light Mode và Dark Mode nếu phù hợp với sản phẩm.
- Đảm bảo độ tương phản và khả năng đọc.
- Đồng bộ spacing, typography, border radius và shadow thông qua design tokens.

Nếu sử dụng theme hoặc UI library có sẵn, phải tùy chỉnh lại để phù hợp với nhận diện của dự án, không sử dụng nguyên giao diện mặc định.

## 9. Cải thiện toàn bộ Components

Kiểm tra và thiết kế lại các thành phần đang tồn tại:

- Header.
- Sidebar.
- Navbar.
- Footer.
- Breadcrumb.
- Button.
- Input.
- Select.
- Checkbox.
- Radio.
- Switch.
- Search.
- Filter.
- Table.
- Pagination.
- Card.
- Modal.
- Dialog.
- Dropdown.
- Tabs.
- Tooltip.
- Toast.
- Loading.
- Skeleton.
- Empty State.
- Error State.

Các components phải có đầy đủ trạng thái default, hover, focus, active, disabled, loading và error khi phù hợp.

Ưu tiên tái sử dụng components thay vì viết lại nhiều phiên bản khác nhau.

## 10. Cải thiện Layout

- Thiết kế bố cục rõ ràng, có hệ thống.
- Đồng bộ khoảng cách giữa các thành phần.
- Sử dụng spacing system dựa trên đơn vị 4px.
- Tận dụng không gian hiển thị hiệu quả.
- Không để khoảng trắng dư thừa không có mục đích.
- Không nhồi nhét quá nhiều thông tin.
- Hạn chế các card lồng trong card.
- Ưu tiên sử dụng section và divider để phân chia nội dung.
- Cải thiện khả năng đọc của bảng dữ liệu và biểu mẫu.
- Tối ưu trải nghiệm điều hướng giữa các trang.
- Giữ nguyên cấu trúc nghiệp vụ và nội dung quan trọng.

## 11. Responsive Design

Đảm bảo website hoạt động tốt trên:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Kiểm tra các kích thước màn hình phổ biến: 360px, 390px, 768px, 1024px, 1440px và 1920px.

Không để xảy ra tình trạng tràn màn hình, vỡ layout, chữ bị cắt, button chồng lên nhau hoặc modal vượt quá viewport.

## 12. Animation và Interaction

Chỉ sử dụng animation khi giúp cải thiện trải nghiệm người dùng.

- Transition nhẹ từ 150–250ms.
- Hover tinh tế.
- Dropdown và modal xuất hiện tự nhiên.
- Không sử dụng hiệu ứng bay nhảy hoặc phóng to quá mức.
- Không tạo animation gây mất tập trung.
- Hỗ trợ prefers-reduced-motion.
- Ưu tiên hiệu năng và sự ổn định.

## 13. Bảo toàn chức năng

Đây là yêu cầu có mức độ ưu tiên cao nhất.

- Không xóa bất kỳ chức năng hiện có nào.
- Không thay đổi business logic.
- Không thay đổi API endpoint hoặc request/response schema.
- Không làm mất dữ liệu.
- Không thay đổi quyền truy cập của người dùng.
- Không làm hỏng authentication.
- Không thay thế dữ liệu thật bằng mock data.
- Không tạo button chỉ để trang trí mà không có chức năng.
- Không bỏ qua các trường hợp lỗi hoặc edge cases.
- Bảo toàn URL hiện tại hoặc thiết lập redirect phù hợp nếu bắt buộc phải thay đổi.

Nếu phát hiện chức năng cũ có lỗi, hãy phân tích và sửa lỗi mà không làm thay đổi mục đích nghiệp vụ. Nếu việc sửa lỗi yêu cầu thay đổi nghiệp vụ, cần báo cáo trước.

## 14. Tối ưu hiệu năng và chất lượng code

- Loại bỏ code trùng lặp.
- Loại bỏ dependencies không còn sử dụng sau khi xác minh.
- Tối ưu bundle size.
- Lazy loading khi phù hợp.
- Tối ưu hình ảnh và font chữ.
- Hạn chế re-render không cần thiết.
- Sử dụng caching phù hợp với từng loại dữ liệu.
- Không cache nhầm dữ liệu riêng tư của người dùng.
- Xử lý lỗi API đầy đủ.
- Không để lộ API keys hoặc thông tin nhạy cảm ở client.
- Không sử dụng TypeScript any tùy tiện.
- Không bỏ qua lỗi TypeScript hoặc ESLint chỉ để build thành công.
- Cải thiện accessibility và keyboard navigation.

## 15. Quy trình thực hiện

Thực hiện theo từng giai đoạn:

1. Phân tích source code hiện tại.
2. Thống kê routes, components và chức năng.
3. Lập kế hoạch migration.
4. Tạo branch hoặc bản sao an toàn trước khi chỉnh sửa.
5. Thiết lập kiến trúc Next.js.
6. Chuyển đổi routing và layout.
7. Chuyển đổi API, authentication và state management.
8. Chuyển đổi toàn bộ pages và components.
9. Xây dựng Design System.
10. Đồng bộ font Be Vietnam Pro.
11. Redesign toàn bộ giao diện.
12. Kiểm tra responsive.
13. Kiểm thử toàn bộ chức năng.
14. Kiểm tra TypeScript, ESLint và production build.
15. Cập nhật README và tài liệu hướng dẫn chạy dự án.

## 16. Tiêu chí nghiệm thu

Dự án chỉ được xem là hoàn thành khi:

- Toàn bộ chức năng cũ vẫn hoạt động.
- Tất cả routes hoạt động chính xác.
- Không còn phụ thuộc vào React Router hoặc cấu hình build cũ không cần thiết.
- Không có lỗi hydration.
- Không có lỗi TypeScript.
- Không có lỗi ESLint nghiêm trọng.
- Production build thành công.
- Font Be Vietnam Pro được áp dụng trên toàn bộ website.
- Không còn font chữ in nghiêng.
- Giao diện không bo tròn quá mức.
- UI đồng bộ, chuyên nghiệp và không mang cảm giác AI-generated.
- Responsive hoạt động tốt.
- Không có chức năng giả hoặc dữ liệu giả.

## 17. Yêu cầu đầu ra

Hãy trực tiếp thực hiện chỉnh sửa source code, không chỉ đưa ra hướng dẫn hoặc đoạn code minh họa.

Sau khi hoàn thành, cung cấp báo cáo gồm:

- Danh sách chức năng đã chuyển đổi.
- Danh sách routes đã chuyển đổi.
- Các file đã tạo, chỉnh sửa và loại bỏ.
- Những thay đổi về kiến trúc.
- Những cải tiến về UI/UX.
- Các dependencies đã thay đổi.
- Kết quả kiểm thử.
- Kết quả production build.
- Các vấn đề còn tồn tại nếu có.
- Hướng dẫn cài đặt và chạy dự án.

Không tuyên bố hoàn thành nếu chưa kiểm tra đầy đủ.

Ưu tiên theo thứ tự: Bảo toàn chức năng → Tính ổn định → Chất lượng giao diện → Hiệu năng → Khả năng mở rộng.

Bắt đầu bằng việc đọc và phân tích toàn bộ repository hiện tại, sau đó tiến hành migration và redesign.

</details>
# seafood
