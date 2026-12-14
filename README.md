# 四人の聖誕小屋 ❄

古早 QQ 空间风格的朋友小屋（圣诞版）。小赵、机智、阿煤、老郭四个人在这里：

- 主页还有**日历**（生日、节日、组会、行程自动标出来）
- 发**说说**（可以互相回复，带像素小表情）、挂**最近在看**（剧 / 综艺 / 电影 / 书，推荐 / 不推荐 / 再看看）、在**日程**里挂旅游行程
- 写**生日礼物清单**：每人最多 10 项，文字必填，图片可选。**只能改自己的**，别人的只能看
- **约组会**：选日期和时间发起，原因可填可不填，另外三人回复参加 / 不参加 / 待定
- 改自己的**头像和个性签名**
- 8-bit 音乐播放器

网页放在 GitHub Pages（免费），数据放在 Supabase（免费）。

---

## 先看效果（不用配置）

直接双击打开 `index.html`，会进入**演示模式**：点任意头像、密码随便填就能进去。演示模式的数据只存在你自己的浏览器里，不会共享。

---

## 正式上线：大约 15 分钟

### 第 1 步：建 Supabase 数据库

1. 打开 https://supabase.com ，用 GitHub 账号登录，点 **New project**。
   - Region 选 **Frankfurt (eu-central-1)**，离意大利近。
   - Database Password 随便设一个强密码并记下来（网站用不到，只是数据库的管理密码）。
2. 等项目建好后，左侧点 **SQL Editor** → **New query**，把 `supabase/schema.sql` 的全部内容粘进去，点 **Run**，看到 Success 就行。
   （如果你之前已经运行过旧版 schema.sql，就不要再运行它了，改为运行 `supabase/update-1-replies.sql`，给说说加上回复功能。）

### 第 2 步：给四个人建账号

左侧点 **Authentication** → **Users** → **Add user** → **Create new user**，一共建 4 次：

| 谁 | Email（照抄） | 密码 |
|---|---|---|
| 小赵 | `xz@4ren.house` | 你来定 |
| 机智 | `jz@4ren.house` | 你来定 |
| 阿煤 | `am@4ren.house` | 你来定 |
| 老郭 | `lg@4ren.house` | 你来定 |

每次都要勾上 **Auto Confirm User**。这些邮箱不用是真的，大家登录时只要点自己的头像再输密码，不需要输邮箱。

> 「只能改自己的东西」就是靠这个邮箱前缀实现的，所以邮箱一定要照抄。

### 第 3 步：填 config.js

左侧点 **Project Settings** → **API**（新版界面在 **Data API** / **API Keys** 里），复制两个值填进 `config.js`：

- **Project URL** → `supabaseUrl`
- **anon public** key → `supabaseAnonKey`

这个 anon key 本来就是给网页用的，可以公开放在 GitHub 上。数据库的权限规则（每个人只能改自己的）在服务器端执行，拿到这个 key 也绕不过去。
⚠️ 千万不要填 **service_role** 那个 key。

### 第 4 步：传到 GitHub 并开启 Pages

1. GitHub 上点 **New repository**，起个名字，例如 `xiaowu`，选 **Public**，创建。
2. 在仓库页面点 **Add file** → **Upload files**，把这个文件夹里的**所有文件和文件夹**拖进去（`index.html`、`app.js`、`config.js`、`supabase/`、`img/`、`music/`），点 **Commit changes**。
3. 进入 **Settings** → **Pages**，Source 选 **Deploy from a branch**，Branch 选 `main`、`/ (root)`，点 Save。
4. 等一两分钟，网址就是 `https://你的GitHub用户名.github.io/xiaowu/`。

把网址和各自的密码发给另外三个人就行了。

---

## 换头像 / 加音乐

- **默认头像**：把图片放进 `img/avatars/`（例如 `xz.png`），再在 `config.js` 的 `avatars` 里填 `xz: 'img/avatars/xz.png'`。每个人登录后也可以在「个人档」里自己换头像，自己换的优先显示。
- **音乐**：
  1. 把 mp3 文件放进 `music/` 文件夹，文件名用英文或拼音、不要有空格，例如 `music/song1.mp3`。
  2. 打开 `config.js`，在 `playlist` 里照格式加一行：`{ t: '显示的歌名', src: 'music/song1.mp3' },`（把前面的 `//` 删掉）。
  3. 大家输入密码进入小屋后会自动开始播放，按列表顺序循环，最后接一首自带的 8-bit Jingle Bells。谁按了暂停，下次进来就不会再自动播。
  ⚠️ 仓库是公开的，放进去的 mp3 谁都能下载。

## 改了文件之后

在 GitHub 上打开对应文件 → 点铅笔图标编辑，或者重新 Upload files 覆盖，Commit 后一两分钟网站就会更新。

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构和样式 |
| `app.js` | 页面逻辑（登录、说说、礼物清单、组会、音乐） |
| `config.js` | Supabase 配置、默认头像、播放列表 |
| `supabase/schema.sql` | 数据库结构和权限规则，只需运行一次 |
| `supabase/update-1-replies.sql` | 旧版升级用：给说说加回复 |
| `img/bg.png` `img/hero.jpg` `img/tree.png` | 雪夜背景、标题背景、像素大圣诞树 |
| `img/stickers/` | 随机点缀的像素贴纸 |
| `img/dolls/` | 右下角 5 个 QQ秀女孩（透明 PNG） |
