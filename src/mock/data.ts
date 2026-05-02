import type { Song, Playlist, Album, Artist, MV, User } from '@/types'

export const mockUser: User = {
  id: 'user_001',
  nickname: '音乐爱好者',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20cartoon%20style%20music%20lover&image_size=square',
  level: 10,
  signature: '音乐是生活的调味剂'
}

export const mockSongs: Song[] = [
  {
    id: 'song_001',
    name: '夜曲',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '十一月的萧邦',
    albumId: 'album_001',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20night%20romantic%20piano&image_size=square',
    duration: 223,
    url: 'https://example.com/song1.mp3',
    lyricUrl: 'https://example.com/lyric1.lrc',
    mvId: 'mv_001'
  },
  {
    id: 'song_002',
    name: '晴天',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '叶惠美',
    albumId: 'album_002',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20sunny%20day%20blue%20sky&image_size=square',
    duration: 269,
    url: 'https://example.com/song2.mp3',
    mvId: 'mv_002'
  },
  {
    id: 'song_003',
    name: '稻香',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '魔杰座',
    albumId: 'album_003',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20rice%20field%20sunset%20warm&image_size=square',
    duration: 223,
    url: 'https://example.com/song3.mp3',
    mvId: 'mv_003'
  },
  {
    id: 'song_004',
    name: '七里香',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '七里香',
    albumId: 'album_004',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20gardenia%20flowers%20spring&image_size=square',
    duration: 299,
    url: 'https://example.com/song4.mp3',
    mvId: 'mv_004'
  },
  {
    id: 'song_005',
    name: '青花瓷',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '我很忙',
    albumId: 'album_005',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20chinese%20porcelain%20blue%20white&image_size=square',
    duration: 239,
    url: 'https://example.com/song5.mp3',
    mvId: 'mv_005'
  },
  {
    id: 'song_006',
    name: '告白气球',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '周杰伦的床边故事',
    albumId: 'album_006',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20balloon%20romantic%20pink&image_size=square',
    duration: 215,
    url: 'https://example.com/song6.mp3',
    mvId: 'mv_006'
  },
  {
    id: 'song_007',
    name: '简单爱',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '范特西',
    albumId: 'album_007',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20simple%20love%20sweet&image_size=square',
    duration: 270,
    url: 'https://example.com/song7.mp3'
  },
  {
    id: 'song_008',
    name: '双截棍',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '范特西',
    albumId: 'album_007',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20nunchucks%20kung%20fu&image_size=square',
    duration: 200,
    url: 'https://example.com/song8.mp3'
  },
  {
    id: 'song_009',
    name: '龙卷风',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: 'Jay',
    albumId: 'album_008',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20tornado%20storm&image_size=square',
    duration: 255,
    url: 'https://example.com/song9.mp3'
  },
  {
    id: 'song_010',
    name: '烟花易冷',
    artist: '周杰伦',
    artistId: 'artist_001',
    album: '跨时代',
    albumId: 'album_009',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20album%20cover%20fireworks%20ancient%20city&image_size=square',
    duration: 305,
    url: 'https://example.com/song10.mp3'
  }
]

export const mockPlaylists: Playlist[] = [
  {
    id: 'playlist_001',
    name: '华语经典金曲',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playlist%20cover%20chinese%20classic%20music%20golden%20oldies&image_size=square',
    creator: '音乐达人',
    creatorId: 'user_001',
    playCount: 1234567,
    description: '精选华语乐坛经典歌曲，让你重温那些年的美好时光',
    songs: mockSongs.slice(0, 6),
    tags: ['华语', '经典', '回忆'],
    createTime: '2024-01-15'
  },
  {
    id: 'playlist_002',
    name: '深夜治愈系',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playlist%20cover%20late%20night%20healing%20peaceful%20moonlight&image_size=square',
    creator: '深夜电台',
    creatorId: 'user_002',
    playCount: 987654,
    description: '夜深人静时，让这些温柔的旋律陪伴你入眠',
    songs: mockSongs.slice(2, 8),
    tags: ['治愈', '深夜', '安静'],
    createTime: '2024-02-20'
  },
  {
    id: 'playlist_003',
    name: '运动健身必备',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playlist%20cover%20workout%20fitness%20energetic%20gym&image_size=square',
    creator: '健身教练',
    creatorId: 'user_003',
    playCount: 567890,
    description: '充满节奏感的音乐，让你的运动更有动力',
    songs: mockSongs.slice(4, 10),
    tags: ['运动', '健身', '节奏'],
    createTime: '2024-03-10'
  },
  {
    id: 'playlist_004',
    name: '学习工作专注',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playlist%20cover%20study%20work%20focus%20concentration&image_size=square',
    creator: '学霸笔记',
    creatorId: 'user_004',
    playCount: 456789,
    description: '帮助你专注学习和工作的背景音乐',
    songs: mockSongs.slice(0, 5),
    tags: ['学习', '工作', '专注'],
    createTime: '2024-03-25'
  },
  {
    id: 'playlist_005',
    name: '浪漫情歌精选',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playlist%20cover%20romantic%20love%20song%20hearts&image_size=square',
    creator: '爱情故事',
    creatorId: 'user_005',
    playCount: 789012,
    description: '那些让人心动的情歌，唱尽爱情的甜蜜与苦涩',
    songs: mockSongs.slice(5, 10),
    tags: ['浪漫', '情歌', '爱情'],
    createTime: '2024-04-05'
  },
  {
    id: 'playlist_006',
    name: '怀旧金曲回忆',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=playlist%20cover%20nostalgic%20oldies%20memories%20vintage&image_size=square',
    creator: '时光机',
    creatorId: 'user_006',
    playCount: 345678,
    description: '回首过去，那些陪伴我们成长的歌曲',
    songs: mockSongs.slice(0, 8),
    tags: ['怀旧', '回忆', '经典'],
    createTime: '2024-04-18'
  }
]

export const mockAlbums: Album[] = [
  {
    id: 'album_001',
    name: '十一月的萧邦',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=album%20cover%20november%20chopin%20piano%20autumn&image_size=square',
    artist: '周杰伦',
    artistId: 'artist_001',
    publishTime: '2005-11-01',
    songs: mockSongs.slice(0, 2),
    description: '周杰伦2005年发行的专辑，收录了夜曲等经典歌曲'
  },
  {
    id: 'album_002',
    name: '叶惠美',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=album%20cover%20yeh%20hui%20mei%20style%20creative&image_size=square',
    artist: '周杰伦',
    artistId: 'artist_001',
    publishTime: '2003-07-31',
    songs: mockSongs.slice(1, 3),
    description: '周杰伦第四张专辑，以母亲名字命名'
  },
  {
    id: 'album_003',
    name: '魔杰座',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=album%20cover%20magic%20capricorn%20zodiac%20mystery&image_size=square',
    artist: '周杰伦',
    artistId: 'artist_001',
    publishTime: '2008-10-15',
    songs: mockSongs.slice(2, 4),
    description: '周杰伦以魔术为主题的专辑'
  }
]

export const mockArtists: Artist[] = [
  {
    id: 'artist_001',
    name: '周杰伦',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=jay%20chou%20portrait%20musician%20singer&image_size=square',
    albumCount: 15,
    songCount: 300,
    description: '华语乐坛天王级歌手，创作才子，以独特的音乐风格征服了无数听众',
    hotSongs: mockSongs.slice(0, 6),
    albums: mockAlbums
  },
  {
    id: 'artist_002',
    name: '林俊杰',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=jj%20lin%20portrait%20musician%20singer&image_size=square',
    albumCount: 14,
    songCount: 250,
    description: '新加坡创作歌手，音乐才子，温暖的嗓音治愈人心',
    hotSongs: mockSongs.slice(4, 8),
    albums: []
  },
  {
    id: 'artist_003',
    name: '陈奕迅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=eason%20chan%20portrait%20musician%20singer&image_size=square',
    albumCount: 20,
    songCount: 400,
    description: '香港实力派歌手，歌神接班人，深情的歌声打动无数人',
    hotSongs: mockSongs.slice(6, 10),
    albums: []
  }
]

export const mockMVs: MV[] = [
  {
    id: 'mv_001',
    name: '夜曲',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20video%20cover%20nocturne%20night%20romantic&image_size=landscape_16_9',
    artist: '周杰伦',
    artistId: 'artist_001',
    duration: 250,
    playCount: 12345678,
    publishTime: '2005-11-01',
    description: '周杰伦经典歌曲夜曲的官方MV'
  },
  {
    id: 'mv_002',
    name: '晴天',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20video%20cover%20sunny%20day%20school%20romance&image_size=landscape_16_9',
    artist: '周杰伦',
    artistId: 'artist_001',
    duration: 300,
    playCount: 9876543,
    publishTime: '2003-07-31',
    description: '青春回忆满满的晴天MV'
  },
  {
    id: 'mv_003',
    name: '稻香',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20video%20cover%20rice%20field%20countryside%20warm&image_size=landscape_16_9',
    artist: '周杰伦',
    artistId: 'artist_001',
    duration: 260,
    playCount: 8765432,
    publishTime: '2008-10-15',
    description: '鼓励人们追求简单快乐的稻香MV'
  }
]

export const mockLyrics = `[00:00.00]夜曲 - 周杰伦
[00:15.00]一群嗜血的蚂蚁
[00:18.00]被腐肉所吸引
[00:21.00]我面无表情
[00:24.00]看孤独的风景
[00:27.00]失去你
[00:30.00]爱恨开始分明
[00:33.00]失去你
[00:36.00]还有什么事好关心
[00:39.00]当鸽子不再象征和平
[00:42.00]我终于被提醒
[00:45.00]广场上喂食的是秃鹰
[00:48.00]我用漂亮的押韵
[00:51.00]形容被掠夺一空的爱情
[00:54.00]啊 乌云开始遮蔽
[00:57.00]夜色不干净
[01:00.00]公园里 葬礼的回音
[01:03.00]在漫天飞行
[01:06.00]送你的 白色玫瑰
[01:09.00]在纯黑的环境凋零
[01:12.00]乌鸦在树枝上诡异的很安静
[01:15.00]静静听 我黑色的大衣
[01:18.00]想温暖你
[01:21.00]日渐冰冷的回忆
[01:24.00]走过的 走过的 生命
[01:27.00]啊 四周弥漫雾气
[01:30.00]我在空旷的墓地
[01:33.00]老去后还爱你
[01:36.00]为你弹奏肖邦的夜曲
[01:42.00]纪念我死去的爱情
[01:48.00]跟夜风一样的声音
[01:54.00]心碎的很好听
[01:57.00]手在键盘敲很轻
[02:03.00]我给的思念很小心
[02:09.00]你埋葬的地方叫幽冥
[02:15.00]为你弹奏肖邦的夜曲
[02:21.00]纪念我死去的爱情
[02:27.00]而我为你隐姓埋名
[02:33.00]在月光下弹琴
[02:36.00]对你心跳的感应
[02:42.00]还是如此温热亲近
[02:48.00]怀念你那鲜红的唇印`
