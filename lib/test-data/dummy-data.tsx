import MRJupiter from "@/lib/test-data/Mr_Jupiter.png"


export const feedPosts= [
  {
    "postId": "post-101",
    "authorId": "user-8812",
    "authorPic": "/profile-pics/PsycoMike.jpg",
    "content": "Just launched the first build of my new app! Excited to share updates as we keep testing features.",
    "tags": ["#launch", "#app", "#testing"],
    "timestamp": "2026-08-02T14:32:00Z",
    "likes": 24,
    "comments": [
      {
        "commentId": "comment-301",
        "authorId": "user-4402",
        "content": "Congrats! Looking forward to trying it out.",
        "commentLikes": 5,
        "timestamp": "2026-08-02T14:45:12Z",
        "commentReplies": [
          {
            "replyId": "reply-401",
            "authorId": "user-8812",
            "content": "Thanks! I'll be posting a beta link soon.",
            "replyLikes": 2,
            "timestamp": "2026-08-02T15:15:00Z"
          },
        ]

      },
      {
        "commentId": "comment-302",
        "authorId": "user-9120",
        "content": "Awesome progress. Is there a beta link available?",
        "tags": ["#launch", "#app", "#testing"],
        "commentLikes": 15,
        "timestamp": "2026-08-02T15:10:05Z"
,
        "commentReplies": [
          {
            "replyId": "reply-401",
            "authorId": "user-8812",
            "content": "Yes, I'll send it out soon!",
            "replyLikes": 2,
            "timestamp": "2026-08-02T15:15:00Z"
          }
        ]
      }
    ],
    "media": [{
      "mediaId": "media-201",
      "type": "video",
      "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    }]
  },
  {
    "postId": "post-102",
    "authorId": "user-3319",
    "authorPic": "/profile-pics/unimpressedfox.jpg",
    "content": "Spent the whole morning setting up new database schemas. Always satisfying when everything compiles without a hitch.",
    "tags": ["#launch", "#app", "#testing"],
    "timestamp": "2026-08-01T09:15:30Z",
    "likes": 12,
    "comments": [
      {
        "commentId": "comment-303",
        "authorId": "user-8812",
        "content": "Clean schemas are a luxury! What ORM/database are you using?",
        "commentLikes": 3,
        "timestamp": "2026-08-01T09:40:00Z",
        "commentReplies": [
          {
            "replyId": "reply-401",
            "authorId": "user-8812",
            "content": "Currently using Drizzle with Supabase!",
            "replyLikes": 2,
            "timestamp": "2026-08-02T15:15:00Z"
          }
        ]

      }
    ],
    "media": [{
      "mediaId": "media-202",
      "type": "image",
      "url": ""
    }]
  },
  {
    "postId": "post-103",
    "authorId": "user-5541",
    "authorPic": "/profile-pics/GustavProto.png",
    "content": "Made some progress on the audio processing module. Still need to optimize the filters, but it's getting there.",
    "tags": ["#launch", "#app", "#testing"],
    "timestamp": "2026-07-31T18:20:00Z",
    "likes": 7,
    "comments": [],
    "media": [{
      "mediaId": "media-203",
      "type": "audio",
      "url": ""
    }]
  }
]

export const profileFeed = [
  {
    "postId": "post-101",
    "authorId": "Mr. Jupiter",
    "authorPic": "/profile-pics/Mr_Jupiter.png",
    "content": "Just launched the first build of my new app! Excited to share updates as we keep testing features.",
    "tags": ["#launch", "#app", "#testing"],
    "timestamp": "2026-08-02T14:32:00Z",
    "likes": 24,
    "comments": [
      {
        "commentId": "comment-301",
        "authorId": "user-4402",
        "content": "Congrats! Looking forward to trying it out.",
        "commentLikes": 5,
        "timestamp": "2026-08-02T14:45:12Z",
        "commentReplies": [
          {
            "replyId": "reply-401",
            "authorId": "Mr. Jupiter",
            "content": "Thanks! I'll be posting a beta link soon.",
            "replyLikes": 2,
            "timestamp": "2026-08-02T15:15:00Z"
          }
        ]
      },
      {
        "commentId": "comment-302",
        "authorId": "user-9120",
        "content": "Awesome progress. Is there a beta link available?",
        "commentLikes": 15,
        "timestamp": "2026-08-02T15:10:05Z",
        "commentReplies": [
          {
            "replyId": "reply-401",
            "authorId": "Mr. Jupiter",
            "content": "Yes, I'll send it out soon!",
            "replyLikes": 2,
            "timestamp": "2026-08-02T15:15:00Z"
          }
        ]
      }
    ],
    "media": [{
      "mediaId": "media-201",
      "type": "video",
      "url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    }]
  },
  {
    "postId": "post-102",
    "authorId": "Mr. Jupiter",
    "authorPic": "/profile-pics/Mr_Jupiter.png",
    "content": "Spent the whole morning setting up new database schemas. Always satisfying when everything compiles without a hitch.",
    "tags": ["#launch", "#app", "#testing"],
    "timestamp": "2026-08-01T09:15:30Z",
    "likes": 12,
    "comments": [
      {
        "commentId": "comment-303",
        "authorId": "uesr-1082",
        "content": "Clean schemas are a luxury! What ORM/database are you using?",
        "commentLikes": 3,
        "timestamp": "2026-08-01T09:40:00Z",
        "commentReplies": [
          {
            "replyId": "reply-401",
            "authorId": "Mr. Jupiter",
            "content": "Currently using Drizzle with Supabase!",
            "replyLikes": 2,
            "timestamp": "2026-08-02T15:15:00Z"
          }
        ]
      }
    ],
    "media": [{
      "mediaId": "media-202",
      "type": "image",
      "url": ""
    }]
  },
  {
    "postId": "post-103",
    "authorId": "Mr. Jupiter",
    "authorPic": "/profile-pics/Mr_Jupiter.png",
    "content": "Made some progress on the audio processing module. Still need to optimize the filters, but it's getting there.",
    "tags": ["#launch", "#app", "#testing"],
    "timestamp": "2026-07-31T18:20:00Z",
    "likes": 7,
    "comments": [],
    "media": [{
      "mediaId": "media-203",
      "type": "audio",
      "url": ""
    }]
  }
]

export const accountInfo = {
    "id":"user123",
    "email": "matt.means@example.com",
    "password": "securepassword",
    "createdAt": "2023-01-01",
    "fName": "Matt",
    "lName": "Means",
    "userName": "Mr. Jupiter",
    "userId": "user123",
    "profilePic": "@/lib/test-data/Mr_Jupiter.png",
    "bio": "just a test bio for the user profile page. Now we're extending the ammount of text to make sure the scroll works and that it doesn't make the box grow too much.",
    "primaryRole": "Game Developer",
    "skills": ["Blender", "Unity", "Godot Engine", "GDScript", "Krita", "Bandlab"],
    "goals": ["Become a better developer", "Learn new technologies", "Contribute to open source"],
    "projects": ["UnderGroundIndie", "Game Zone", "Project Zero"],
    "studios": ["Jupiter Studios"],
    "age": 33,
    "country": "USA",
    "state": "New Mexico",
    "tier": "Premium",
    "followers": ["user456", "user789"],
}

export const projects =
  [
    {
      "id": "project001",
      "ownerId": "studio002",
      "title": "Project Zero",
      "image": "/project-pics/PZ.png",
      "member_role": [{ "user": "user123", "role": "Lead Developer" }],
      "status": "In Progress",
      "description": "Work together with your crew to bring a space station back online while fending off waves of alien invaders in this cooperative space shooter."
    },
    {
      "id": "project002",
      "ownerId": "studio001",
      "title": "GameZone",
      "image": "/project-pics/GameZone.png",
      "member_role": [{ "user": "user123", "role": "Lead Developer" }],
      "status": "In Progress",
      "description": "A fast-paced multiplayer game where players compete in various challenges and tournaments."
    }
   
  ]

export const studios = [
  {
    "id": "studio001",
    "name": "Jupiter-Studios",
    "image": "/project-pics/Jupiter_Studios.png",
    "members": [{"user": "user123", "role": "Founder / Lead Developer"}, {"user": "user456", "role": "3D Artist"}, {"user": "user789", "role": "Game Designer"}],
    "description": "A collaborative studio for indie game developers to share ideas, resources, and support each other's projects.",
    "available_roles": ["3D Artist", "Game Designer", "Sound Engineer", "Marketing Specialist"],
    "projects": ["project002"]
  },
  { 
    "id": "studio002",
    "name": "UnderGroundIndie",
    "image": "/project-pics/UGI.png",
    "members": [{"user": "user123", "role": "Founder / Lead Developer"}, {"user": "user456", "role": "3D Artist"}, {"user": "user789", "role": "Game Designer"}],
    "description": "A platform for indie developers to showcase their games and connect with players.",
    "available_roles": ["Music Composer", "Level Designer", "Community Manager", "QA Tester"],
    "projects": ["project001"]
  }
]
  
export const messages = [
  {
    "id": "message001",
    "sender": "user123",
    "recipient": "user456",
    "content": "Hey, how's it going?",
    "timestamp": "2026-08-02T14:32:00Z",
    "status": "unread"
  },
  {
    "id": "message002",
    "sender": "user456",
    "recipient": "user123",
    "content": "Not bad, just working on a new project. How about you?",
    "timestamp": "2026-08-02T14:35:00Z",
    "status": "read"
  },
  {
    "id": "message003", 
    "sender": "user123",
    "recipient": "user456",
    "content": "Same here! Just trying to get some coding done before the weekend.",
    "timestamp": "2026-08-02T14:40:00Z",
    "status": "archived"
  },
  {
    "id": "message004",
    "sender": "user456",
    "recipient": "user123",
    "content": "Sounds like a plan!",
    "timestamp": "2026-08-02T14:45:00Z",
    "status": "trash"
  }
]