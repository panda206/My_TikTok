import { getUserLevel } from './utils';

export function bindEvents(
    tiktokConnection: any,
    WebcastEvent: any,
    log: (msg: any) => void
)  {

    tiktokConnection.on(WebcastEvent.ROOM_USER, (data: any) => {

        const ranks = data.ranksList || [];

        console.log("\n🏆 前五贡献");
        const topList = ranks.slice(0, 5).map((item: any) => {

            const user = item.user;
            const level = getUserLevel(user);

            return {
                rank: item.rank,
                user: user.uniqueId,
                level,
                coin: item.coinCount
            };
        });
        // 🏆 一次性输出排行榜（关键）
        log({
            type: 'rank',
            list: topList
        });
        // 👇 在线人数单独发
        log({
            type: 'viewer',
            value: data.viewerCount
        });

        console.log(` [日常同步] 在线人数: [${data.viewerCount}]`);
        //log(`[日常同步] 在线人数: [${data.viewerCount}]`);
    });

    tiktokConnection.on(WebcastEvent.CHAT, (data: any) => {
        console.log(`💬 CHAT_____${data.user?.uniqueId}: ${data.comment}`);
        log({
            type: "chat",
            user: data.user?.uniqueId,
            message: data.comment
        });
    });

    tiktokConnection.on(WebcastEvent.GIFT, (data: any) => {
        if (data.repeatEnd) {
            console.log(`🎁 GIFT_____${data.user?.uniqueId} ${data.giftDetails.giftName}`);
            log({
                type: "gift",
                user: data.user?.uniqueId,
                gift: data.giftDetails.giftName
            });
        }
    });

    tiktokConnection.on(WebcastEvent.LIKE, (data: any) => {
        console.log(`❤️ LIKE_____${data.user?.uniqueId}`);
        log({
            type: "like",
            user: data.user?.uniqueId,
            count: data.likeCount
        });
    });

    tiktokConnection.on(WebcastEvent.MEMBER, (data: any) => {
        console.log(`🚪 IN_____${data.user?.uniqueId}`);
        log({
            type: "member",
            user: data.user?.uniqueId
        });
    });

    tiktokConnection.on(WebcastEvent.STREAM_END, () => {
        console.log(`🛑 直播结束`);
        log({
            type: "stream_end"
        });
    });
}