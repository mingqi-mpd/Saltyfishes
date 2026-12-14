// 四人の聖誕小屋 · 配置
// 把 Supabase 后台 → Project Settings → API 里的两个值填进来。
// 不填的话网站会以「演示模式」运行：数据只存在你自己的浏览器里，方便先看效果。
window.XIAOWU = {
  supabaseUrl: 'https://arzkxwipckegcducvcxn.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyemt4d2lwY2tlZ2NkdWN2Y3huIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNjM4MjYsImV4cCI6MjExMjgzOTgyNn0.2G5DPFEZqQ5LnZDngR_Dai9wdxrLFB3N-h5uc8hK5ck', // "anon public" 那个 key，可以公开

  // 四个人的登录邮箱后缀：小赵 = xz@4ren.house，机智 = jz@4ren.house …
  // 在 Supabase 建用户时用的就是这几个邮箱（不需要是真邮箱）
  emailDomain: '4ren.house',

  // 默认头像（自己没上传时显示）。把图片放进 img/avatars/ 再填路径，例：xz: 'img/avatars/xz.png'
  avatars: { xz: '', jz: '', am: '', lg: '' },

  // 音乐播放列表：把 mp3 放进 music/ 文件夹，再照下面的格式一行一首加进来
  // t 是播放器上显示的歌名，src 是文件路径（文件名建议用英文或拼音，不要有空格）
  // 按顺序循环播放，全部放完后会接一首自带的 8-bit Jingle Bells
  playlist: [
    { t: 'I miss you', src: 'music/song1.mp3' },
    { t: '爱的双重魔力', src: 'music/song2.mp3' },
    { t: '下雨天', src: 'music/song3.mp3' },
    { t: '左边', src: 'music/song4.mp3' },
    { t: '绿光', src: 'music/song5.mp3' },
    { t: '拾忆', src: 'music/song6.mp3' },
    { t: '星空物语', src: 'music/song7.mp3' },
    { t: '让我为你唱首歌', src: 'music/song8.mp3' },
    { t: '我要飞翔', src: 'music/song9.mp3' },
  ]
};
