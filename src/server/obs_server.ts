console.log("🔥 obs_server.ts 已加载");
import express from "express";
import path from "path";

const app: express.Express = express();

const overlayPath = path.join(__dirname, "../../dist/overlay");

app.use(express.static(overlayPath));

app.get("/", (req, res) => {
    res.sendFile(path.join(overlayPath, "index.html"));
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log("\n🚀 OBS Server 已启动");
    console.log(`👉 http://localhost:${PORT}`);
});