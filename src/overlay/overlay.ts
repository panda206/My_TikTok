console.log("🔥 overlay.ts 已启动");

// ======================
// DOM
// ======================
const container = document.getElementById("gift") as HTMLDivElement;

// ======================
// WebSocket
// ======================
const ws = new WebSocket("ws://localhost:3001");

ws.onopen = () => {
    console.log("✅ OBS Overlay 已连接");
};

ws.onerror = (err) => {
    console.log("❌ WS错误", err);
};

ws.onmessage = (event) => {

    const data = JSON.parse(event.data);

    console.log("📩 收到数据:", data);

    handleMessage(data);

};

// ======================
// 消息分发器（核心）
// ======================
function handleMessage(data: any) {

    switch (data.type) {

        case "chat":
            addChat(data);
            //console.log("🟢🟢🟢🟢 创建DOM弹幕");
            break;

        case "gift":
            addGift(data);
            break;

        case "like":
            addLike(data);
            break;

        case "member":
            addMember(data);
            break;

        case "rank":
            updateRank(data);
            break;

        case "viewer":
            updateViewer(data);
            //console.log("🟢🟢🟢🟢 更新直播间人数");
            break;

        case "stream_end":
            showEnd();
            break;

    }

}

// ======================
// 弹幕（聊天）
// ======================
function addChat(data: any) {
    console.log("🗨🗨🗨 弹出🗨🗨🗨动态");
    const el = document.createElement("div");

    el.innerText = `${data.user}: ${data.message}`;

    el.style.position = "absolute";
    el.style.right = "-300px";
    el.style.top = Math.random() * 80 + "%";
    el.style.color = "white";
    el.style.fontSize = "22px";
    el.style.whiteSpace = "nowrap";

    document.getElementById("overlay")!.appendChild(el);

    let x = -300;

    const timer = setInterval(() => {

        x += 2;
        el.style.transform = `translateX(${x}px)`;

        if (x > window.innerWidth + 300) {
            clearInterval(timer);
            el.remove();
        }

    }, 16);
}

// ======================
// 礼物
// ======================
function addGift(data: any) {
    console.log("🎁🎁🎁 弹出🎁🎁🎁动态");
    const el = document.createElement("div");

    el.innerText = `🎁 ${data.user} 送出 ${data.gift}`;

    el.style.color = "gold";
    el.style.fontSize = "26px";
    el.style.position = "absolute";
    el.style.top = "20%";

    document.body.appendChild(el);

    setTimeout(() => el.remove(), 3000);
}

// ======================
// 点赞
// ======================
function addLike(data: any) {
    console.log("❤️❤️❤️ 弹出(❤️start❤️)动态");
    const el = document.createElement("div");

    el.innerText = `❤️ ${data.user} x${data.count}`;

    el.style.position = "absolute";
    el.style.bottom = "20%";
    el.style.color = "red";

    document.body.appendChild(el);

    setTimeout(() => el.remove(), 2000);
}

// ======================
// 进房
// ======================
function addMember(data: any) {
    console.log("👨👨👨 弹出👨👨👨动态");
    const el = document.createElement("div");

    el.innerText = `🚪 ${data.user} 进入直播间`;

    el.style.position = "absolute";
    el.style.top = "10%";
    el.style.color = "cyan";

    document.body.appendChild(el);

    setTimeout(() => el.remove(), 2000);
}

// ======================
// 排行榜
// ======================
function updateRank(data: any) {
    //console.log("🏆 排行榜:", data.list);
}

// ======================
// 在线人数
// ======================
function updateViewer(data: any) {
    //console.log("👥 在线人数:", data.value);
}

// ======================
// 直播结束
// ======================
function showEnd() {
    console.log("🛑 直播结束");
}