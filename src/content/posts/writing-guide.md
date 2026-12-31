---
title: "Mẫu bài viết: công thức, code, hình và bảng"
date: 2027-01-01
lang: vi
topic: C++
tags: ["c++", "template"]
description: "Bài mẫu để chép khi viết bài mới. Bài này là bản nháp nên chỉ hiện khi chạy local."
draft: true
---

Chép file này, đổi tên thành slug của bài mới, rồi xoá dòng `draft: true` khi muốn đăng.

## Công thức

Viết công thức trong dòng như $O(n \log n)$, hoặc để riêng một khối:

$$
T(n) = 2\,T\!\left(\frac{n}{2}\right) + O(n)
$$

## Code

```cpp
#include <algorithm>
#include <vector>

template <typename T>
void merge_sort(std::vector<T>& v, std::size_t lo, std::size_t hi) {
    if (hi - lo < 2) return;
    const auto mid = lo + (hi - lo) / 2;
    merge_sort(v, lo, mid);
    merge_sort(v, mid, hi);
    std::inplace_merge(v.begin() + lo, v.begin() + mid, v.begin() + hi);
}
```

## Hình

Phần chữ mô tả ảnh sẽ thành chú thích và được đánh số tự động.

![Cây gọi hàm trong pprof](../../assets/posts/pprof_web.webp)

## Bảng và chú thích

| Thuật toán | Trung bình | Xấu nhất | Ổn định |
| --- | --- | --- | --- |
| Merge sort | $O(n \log n)$ | $O(n \log n)$ | Có |
| Quicksort | $O(n \log n)$ | $O(n^2)$ | Không |

Chú thích cuối trang viết như thế này.[^1]

[^1]: Nội dung chú thích nằm ở cuối bài.
