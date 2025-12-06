export type Playlist = {
  name: string;
  url: string;
};

export type User = {
  id: string;
  name: string;
  age: number;
  bio: string;
  images: string[];
  imageHints: string[];
  interests: string[];
  hobbies: string[];
  playlists: Playlist[];
  distance: string;
  gender: 'woman' | 'man' | 'non-binary';
  orientation: 'straight' | 'gay' | 'lesbian' | 'bisexual' | 'asexual' | 'pansexual';
  relationshipGoals: ('long-term' | 'short-term' | 'friendship' | 'casual')[];
  favoriteSong: {
    title: string;
    artist: string;
  };
  smoking: 'non-smoker' | 'smoker' | 'trying-to-quit';
  gym: 'regularly' | 'sometimes' | 'never';
  social: 'homebody' | 'outgoing' | 'both';
  job: string;
  location: string;
};

export const currentUser = {
    id: 'current-user',
    name: 'Chris',
    age: 28,
    bio: 'Software engineer who loves finding new music. From hip-hop to ambient electronic, I love it all. Looking for concert buddies and maybe more.',
    images: ['https://picsum.photos/seed/user11/800/1200'],
    imageHints: ['man piano'],
    interests: ['Hip-Hop', 'Electronic', 'Coding', 'Coffee', 'Indie'],
    hobbies: ['Playing piano', 'Hiking', 'Trying new recipes'],
    playlists: [{ name: 'Focus Flow', url: 'https://open.spotify.com/playlist/37i9dQZF1DXc5e2b0mBNI4' }],
    gender: 'man' as const,
    orientation: 'straight' as const,
    relationshipGoals: ['long-term' as const, 'friendship' as const],
    favoriteSong: { title: 'N.Y. State of Mind', artist: 'Nas' },
    smoking: 'non-smoker' as const,
    gym: 'sometimes' as const,
    social: 'both' as const,
    job: 'Software Engineer',
    location: 'San Francisco, CA',
};

export const users: User[] = [
  {
    id: 'user-2',
    name: 'Alex',
    age: 28,
    bio: 'Guitarist and songwriter. Looking for someone to harmonize with, on and off stage. Let\'s trade our favorite indie playlists.',
    images: ['https://picsum.photos/seed/user2/800/1200'],
    imageHints: ['man guitar'],
    interests: ['Indie', 'Songwriting', 'Live Gigs', 'Vinyl Collecting'],
    hobbies: ['Photography', 'Brewing beer'],
    playlists: [{ name: 'Indie Jams', url: '#' }],
    distance: '2 miles away',
    gender: 'man',
    orientation: 'bisexual',
    relationshipGoals: ['long-term', 'casual'],
    favoriteSong: { title: 'New Slang', artist: 'The Shins' },
    smoking: 'non-smoker',
    gym: 'regularly',
    social: 'outgoing',
    job: 'Musician',
    location: 'Oakland, CA',
  },
  {
    id: 'user-4',
    name: 'Chloe',
    age: 25,
    bio: 'My life has a soundtrack, and it\'s mostly lo-fi hip hop and R&B. Producer in my spare time. Looking for a creative soul.',
    images: ['https://picsum.photos/seed/user4/800/1200'],
    imageHints: ['woman headphones'],
    interests: ['Lo-fi', 'R&B', 'Music Production', 'Art Galleries', 'Hip-Hop'],
    hobbies: ['Digital art', 'Skateboarding'],
    playlists: [{ name: 'Late Night Beats', url: '#' }, { name: 'Focus Flow', url: '#' }],
    distance: '5 miles away',
    gender: 'woman',
    orientation: 'straight',
    relationshipGoals: ['long-term'],
    favoriteSong: { title: 'Affection', artist: 'Jinsang' },
    smoking: 'smoker',
    gym: 'sometimes',
    social: 'homebody',
    job: 'Producer',
    location: 'San Francisco, CA',
  },
  {
    id: 'user-5',
    name: 'Marcus',
    age: 30,
    bio: 'DJ by night, graphic designer by day. My sets are all about house and techno. Let\'s find a festival to get lost in.',
    images: ['https://picsum.photos/seed/user5/800/1200'],
    imageHints: ['man dj'],
    interests: ['Techno', 'House', 'DJing', 'Festivals', 'Electronic'],
    hobbies: ['Graphic Design', 'Traveling'],
    playlists: [{ name: 'Deep House Vibes', url: '#' }],
    distance: '8 miles away',
    gender: 'man',
    orientation: 'gay',
    relationshipGoals: ['casual', 'short-term'],
    favoriteSong: { title: 'Losing It', artist: 'FISHER' },
    smoking: 'non-smoker',
    gym: 'regularly',
    social: 'outgoing',
    job: 'Graphic Designer',
    location: 'San Jose, CA',
  },
  {
    id: 'user-1',
    name: 'Jenna',
    age: 26,
    bio: 'Pop enthusiast with a soft spot for 90s rock. If you can handle my carpool karaoke, we\'ll get along just fine.',
    images: ['https://picsum.photos/seed/user1/800/1200'],
    imageHints: ['woman smiling'],
    interests: ['Pop', '90s Rock', 'Karaoke', 'Concerts'],
    hobbies: ['Baking', 'Karaoke'],
    playlists: [{ name: 'Feel-Good Pop', url: '#' }],
    distance: '1 mile away',
    gender: 'woman',
    orientation: 'straight',
    relationshipGoals: ['long-term', 'friendship'],
    favoriteSong: { title: '...Baby One More Time', artist: 'Britney Spears' },
    smoking: 'trying-to-quit',
    gym: 'never',
    social: 'outgoing',
    job: 'Marketing Manager',
    location: 'San Francisco, CA',
  },
  {
    id: 'user-8',
    name: 'Sofia',
    age: 27,
    bio: 'Dance is my love language. Salsa, bachata, or just vibing to some electronic beats. Need a dance partner for life.',
    images: ['https://picsum.photos/seed/user8/800/1200'],
    imageHints: ['woman dancing'],
    interests: ['Electronic', 'Salsa', 'Dance', 'Travel'],
    hobbies: ['Dancing', 'Learning languages'],
    playlists: [{ name: 'Dance All Night', url: '#' }],
    distance: '3 miles away',
    gender: 'woman',
    orientation: 'pansexual',
    relationshipGoals: ['short-term', 'friendship'],
    favoriteSong: { title: 'Danza Kuduro', artist: 'Don Omar' },
    smoking: 'non-smoker',
    gym: 'regularly',
    social: 'outgoing',
    job: 'Dance Instructor',
    location: 'Berkeley, CA',
  },
  {
    id: 'user-7',
    name: 'Liam',
    age: 29,
    bio: 'Classic rock and blues are what feed my soul. I can be found at a local bar listening to a live band or browsing a record store.',
    images: ['https://picsum.photos/seed/user7/800/1200'],
    imageHints: ['man smiling'],
    interests: ['Classic Rock', 'Blues', 'Live Music', 'Whiskey Bars'],
    hobbies: ['Playing guitar', 'Reading history'],
    playlists: [{ name: 'Rock Classics', url: '#' }],
    distance: '6 miles away',
    gender: 'man',
    orientation: 'straight',
    relationshipGoals: ['long-term'],
    favoriteSong: { title: 'Stairway to Heaven', artist: 'Led Zeppelin' },
    smoking: 'smoker',
    gym: 'never',
    social: 'homebody',
    job: 'Historian',
    location: 'Oakland, CA',
  },
   {
    id: 'user-9',
    name: 'Kai',
    age: 24,
    bio: 'Exploring identity through art and music. Non-binary and pansexual. Let\'s talk about weird music and deep thoughts.',
    images: ['https://picsum.photos/seed/user9/800/1200'],
    imageHints: ['person painting'],
    interests: ['Experimental', 'Art', 'Philosophy', 'Indie'],
    hobbies: ['Painting', 'Meditation'],
    playlists: [{ name: 'Mind-Benders', url: '#' }],
    distance: '4 miles away',
    gender: 'non-binary',
    orientation: 'pansexual',
    relationshipGoals: ['friendship', 'casual'],
    favoriteSong: { title: 'Pyramid Song', artist: 'Radiohead' },
    smoking: 'non-smoker',
    gym: 'sometimes',
    social: 'both',
    job: 'Artist',
    location: 'Berkeley, CA',
  },
];

export const matches: (User & { id: string })[] = [
  { ...users[1], id: 'match-1' },
  { ...users[2], id: 'match-2' },
  { ...users[4], id: 'match-3' },
];

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  date: Date;
  read?: boolean;
};

export type ChatThread = {
  messages: Message[];
  lastMessageAt: Date;
};


export const chats: Record<string, ChatThread> = {
  'match-1': {
    lastMessageAt: new Date(new Date().setHours(new Date().getHours() - 1)),
    messages: [
      { id: 'msg-1-1', senderId: 'current-user', text: 'Hey Chloe! Love your taste in music. That lo-fi playlist is fire.', timestamp: '10:30 AM', date: new Date(new Date().setHours(10, 30, 0)), read: true },
      { id: 'msg-1-2', senderId: 'match-1', text: 'Hey! Thanks so much! Glad you like it :) You\'ve got some great indie picks on yours!', timestamp: '10:32 AM', date: new Date(new Date().setHours(10, 32, 0)) },
      { id: 'msg-1-3', senderId: 'current-user', text: 'For sure! We should trade some more recommendations.', timestamp: '10:35 AM', date: new Date(new Date().setHours(10, 35, 0)), read: false },
    ],
  },
  'match-2': {
    lastMessageAt: new Date(new Date().setDate(new Date().getDate() - 2)),
     messages: [
       { id: 'msg-2-1', senderId: 'match-2', text: 'A fellow DJ! We should spin together sometime.', timestamp: '2 days ago', date: new Date(new Date().setDate(new Date().getDate() - 2)) },
       { id: 'msg-2-2', senderId: 'current-user', text: 'For sure! I\'m always down for a b2b session.', timestamp: '2 days ago', date: new Date(new Date().setDate(new Date().getDate() - 2)), read: true },
    ],
  },
  'match-3': {
    lastMessageAt: new Date(new Date().setDate(new Date().getDate() - 5)),
     messages: [
       { id: 'msg-3-1', senderId: 'match-3', text: 'Hey! Ready to dance?', timestamp: '5 days ago', date: new Date(new Date().setDate(new Date().getDate() - 5)) },
    ],
  },
};

export type Moment = {
  id: string;
  userId: string;
  userImage: string;
  userName: string;
  momentImage: string;
  momentImageHint: string;
  timestamp: string;
  likes: number;
};

export const moments: Moment[] = [
    {
        id: 'moment-1',
        userId: 'match-1',
        userName: 'Chloe',
        userImage: 'https://picsum.photos/seed/user4/800/1200',
        momentImage: 'https://picsum.photos/seed/moment1/800/1000',
        momentImageHint: 'concert crowd',
        timestamp: '2h ago',
        likes: 15,
    },
    {
        id: 'moment-2',
        userId: 'match-2',
        userName: 'Marcus',
        userImage: 'https://picsum.photos/seed/user5/800/1200',
        momentImage: 'https://picsum.photos/seed/moment2/800/1000',
        momentImageHint: 'dj setup',
        timestamp: '8h ago',
        likes: 22,
    },
     {
        id: 'moment-3',
        userId: 'match-3',
        userName: 'Sofia',
        userImage: 'https://picsum.photos/seed/user8/800/1200',
        momentImage: 'https://picsum.photos/seed/moment3/800/1000',
        momentImageHint: 'sunset beach',
        timestamp: 'Yesterday',
        likes: 31,
    }
]
