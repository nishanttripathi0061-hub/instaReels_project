const reelsData = [
  {
    username: "nature.clicks",
    likeCount: 1243,
    isLiked: false,
    commentCount: 312,
    shareCount: 145,
    caption: "Morning sunlight hitting the mountains 🌄 Pure peace.",
    video: "./reels/1.mp4",
    userProfile: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
    isFollowed: false
  },
  {
    username: "urban.vibes",
    likeCount: 892,
    isLiked: true,
    commentCount: 120,
    shareCount: 64,
    caption: "City nights and neon lights ✨",
    video: "./reels/2.mp4",
    userProfile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
    isFollowed: true
  },
  {
    username: "fit.with.raj",
    likeCount: 2310,
    isLiked: false,
    commentCount: 540,
    shareCount: 210,
    caption: "Consistency beats motivation 💪",
    video: "./reels/3.mp4",
    userProfile: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=500",
    isFollowed: false
  },
  {
    username: "foodie.life",
    likeCount: 1780,
    isLiked: true,
    commentCount: 423,
    shareCount: 198,
    caption: "Cheesy pasta made with love 🍝❤️",
    video: "./reels/4.mp4",
    userProfile: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=500",
    isFollowed: true
  },
  {
    username: "travel.with.me",
    likeCount: 3421,
    isLiked: false,
    commentCount: 870,
    shareCount: 430,
    caption: "Exploring hidden waterfalls 🌊",
    video: "./reels/5.mp4",
    userProfile: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    isFollowed: false
  },
  {
    username: "tech.daily",
    likeCount: 956,
    isLiked: false,
    commentCount: 188,
    shareCount: 77,
    caption: "Minimal desk setup for max productivity 🖥️",
    video: "./reels/6.mp4",
    userProfile: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=500",
    isFollowed: true
  },
  {
    username: "music.junkie",
    likeCount: 4102,
    isLiked: true,
    commentCount: 1023,
    shareCount: 540,
    caption: "Late night guitar sessions 🎸",
    video: "./reels/7.mp4",
    userProfile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    isFollowed: false
  },
  {
    username: "coding.world",
    likeCount: 765,
    isLiked: false,
    commentCount: 98,
    shareCount: 34,
    caption: "Debugging at 2AM like a warrior 💻🔥",
    video: "./reels/8.mp4",
    userProfile: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
    isFollowed: false
  },
  {
    username: "pet.lovers",
    likeCount: 2890,
    isLiked: true,
    commentCount: 640,
    shareCount: 320,
    caption: "Golden retriever being extra cute 🐶❤️",
    video: "./reels/9.mp4",
    userProfile: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
    isFollowed: true
  },
  {
    username: "sunset.magic",
    likeCount: 1987,
    isLiked: false,
    commentCount: 377,
    shareCount: 156,
    caption: "Every sunset brings a new hope 🌅",
    video: "./reels/10.mp4",
    userProfile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
    isFollowed: false
  }
];

let sum = "";

reelsData.forEach(function(elem){
    
    sum = sum + `        <div class="reels">
          <video id="reel-video" src="${elem.video}" muted autoplay loop></video>
            <div class="bottom">
                <div class="user">
                    <img src="${elem.userProfile}" alt="">
                    <h3>${elem.username}</h3>
                    <button>${elem.isFollowed ? "Following" : "Follow"}</button>
             

    
                </div>
                <div class="caption">
                    <p>${elem.caption}</p>

                </div>
            </div>

            <div class="right">
                <div class="icons">
                    <h4>${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
                    <p>${elem.likeCount}</p>
                </div>
                <div class="icons">
                    <h4><i class="ri-chat-3-line"></i></h4>
                    <p>${elem.commentCount}</p>
                </div>
                <div class="icons">
                    <h4><i class="ri-share-forward-line"></i></h4>
                    <p>${elem.shareCount}</p>
                </div>
                <div class="icons">
                    <h6><i class="ri-bookmark-line"></i></h6>
                    <p>Save</p>
                </div>

                <div class="icon">
                    <h4><i class="ri-more-2-line"></i></h4>

                </div>
            </div>
          
        </div>`
    
})





let allReels = document.querySelector(".all-reels");
allReels.innerHTML = sum;