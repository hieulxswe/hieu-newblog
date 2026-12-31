import CMS from '@sveltia/cms';

// The repository follows the address of the site, so nothing changes here if the
// blog moves to hieulxswe.github.io.
const owner = 'hieulxswe';
const home = location.pathname.replace(/admin\/.*$/, '');
const live = location.hostname === `${owner}.github.io`;
const repo = !live ? 'hieu-newblog' : home === '/' ? `${owner}.github.io` : home.split('/')[1];

const draft = { name: 'draft', label: 'Bản nháp', widget: 'boolean', default: true, hint: 'Bật: chưa đăng lên web. Tắt: đăng khi bấm Save.' };
const lang = { name: 'lang', label: 'Ngôn ngữ', widget: 'select', options: [{ label: 'Tiếng Việt', value: 'vi' }, { label: 'English', value: 'en' }], default: 'en' };
const day = { name: 'date', label: 'Ngày', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', default: '{{now}}' };
const body = { name: 'body', label: 'Nội dung', widget: 'markdown', modes: ['raw', 'rich_text'], hint: 'Tô chữ: ==ý chính==. Tô dòng code: ghi {2,5-7} sau tên ngôn ngữ, ví dụ ```swift title="Cache.swift" {2,5-7}' };
const links = {
  name: 'links', label: 'Link', widget: 'list', required: false, collapsed: true, summary: '{{label}}',
  fields: [{ name: 'label', label: 'Tên', widget: 'string' }, { name: 'href', label: 'Địa chỉ', widget: 'string' }],
};
const slug = { template: '{{title}}', hint: 'Đây là đường dẫn của bài. Đổi sau khi đăng sẽ làm hỏng link cũ.' };
const images = { media_folder: '/src/assets/posts', public_folder: '../../assets/posts' };
const tab = (name, label) => ({ name, label, widget: 'boolean', default: true });

CMS.init({
  config: {
    load_config_file: false,
    backend: { name: 'github', repo: `${owner}/${repo}`, branch: 'main' },
    site_url: location.origin + home,
    media_folder: 'public/uploads',
    public_folder: `${home}uploads`,
    slug: { encoding: 'ascii', clean_accents: true, maxlength: 80 },
    output: { omit_empty_optional_fields: true },
    media_libraries: {
      all: { slugify_filename: true, transformations: { raster_image: { format: 'webp', quality: 86, width: 1800, height: 1800 } } },
    },
    collections: [
      {
        name: 'posts', label: 'Bài viết', label_singular: 'Bài viết', icon: 'article',
        folder: 'src/content/posts', create: true, slug, ...images,
        preview_path: `${home}{{slug}}/`,
        summary: "{{title}} {{draft | ternary('(nháp)', '')}}",
        sortable_fields: { fields: ['date', 'title'], default: { field: 'date', direction: 'descending' } },
        fields: [
          { name: 'title', label: 'Tiêu đề', widget: 'string' },
          draft, day, lang,
          { name: 'topic', label: 'Chủ đề', widget: 'select', options: ['iOS', 'Backend', 'C++', 'Life'], default: 'iOS' },
          { name: 'tags', label: 'Tag', widget: 'list', required: false, hint: 'Cách nhau bằng dấu phẩy.' },
          { name: 'description', label: 'Tóm tắt', widget: 'text', hint: 'Một hoặc hai câu, hiện ở trang chủ và Google.' },
          body,
        ],
      },
      {
        name: 'projects', label: 'Dự án', label_singular: 'Dự án', icon: 'construction',
        folder: 'src/content/projects', create: true, slug, ...images,
        preview_path: `${home}projects/{{slug}}/`,
        summary: "{{title}} {{draft | ternary('(nháp)', '')}}",
        fields: [
          { name: 'title', label: 'Tên', widget: 'string' },
          draft, lang,
          { name: 'period', label: 'Thời gian', widget: 'string', hint: 'Ví dụ: 2025 to 2026' },
          { name: 'role', label: 'Vai trò', widget: 'string' },
          { name: 'stack', label: 'Công nghệ', widget: 'list', hint: 'Cách nhau bằng dấu phẩy.' },
          { name: 'order', label: 'Thứ tự', widget: 'number', value_type: 'int', default: 0, hint: 'Số lớn đứng trước.' },
          { name: 'description', label: 'Tóm tắt', widget: 'text' },
          links, body,
        ],
      },
      {
        name: 'papers', label: 'Paper', label_singular: 'Paper', icon: 'school',
        folder: 'src/content/papers', create: true, slug, ...images,
        summary: "{{title}} {{draft | ternary('(nháp)', '')}}",
        fields: [
          { name: 'title', label: 'Tên', widget: 'string' },
          draft, day, lang,
          { name: 'authors', label: 'Tác giả', widget: 'list', hint: 'Cách nhau bằng dấu phẩy.' },
          { name: 'venue', label: 'Nơi công bố', widget: 'string' },
          { name: 'pdf', label: 'File PDF', widget: 'file', required: false, media_folder: '/public/papers', public_folder: 'papers' },
          links,
          { ...body, label: 'Abstract' },
        ],
      },
    ],
    singletons: [
      {
        name: 'settings', label: 'Cài đặt: bật/tắt tab', icon: 'toggle_on', file: 'src/settings.json',
        fields: [
          {
            name: 'tabs', label: 'Tab trên menu', widget: 'object', hint: 'Tab tắt sẽ không được tạo trang, kể cả khi có người biết link.',
            fields: [tab('papers', 'Papers'), tab('projects', 'Projects'), tab('tags', 'Tags'), tab('about', 'About')],
          },
          { name: 'pageSize', label: 'Số bài mỗi trang', widget: 'number', value_type: 'int', min: 1, max: 50, default: 5 },
          {
            name: 'apps', label: 'App trên App Store', widget: 'list', collapsed: true, summary: '{{name}}',
            fields: [
              { name: 'name', label: 'Tên', widget: 'string' },
              { name: 'visible', label: 'Hiện trên web', widget: 'boolean', default: true },
              { name: 'slug', label: 'Mã', widget: 'string', hint: 'Trùng tên file bài dự án thì app tự ẩn khỏi danh sách khi bài được đăng.' },
              { name: 'year', label: 'Năm', widget: 'number', value_type: 'int' },
              { name: 'href', label: 'Link', widget: 'string' },
              { name: 'text', label: 'Mô tả', widget: 'text' },
            ],
          },
        ],
      },
    ],
  },
});
