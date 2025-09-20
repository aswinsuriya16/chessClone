import { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8082 });
wss.on("connection", (msg) => {
    console.log("User Connected !");
});
//# sourceMappingURL=index.js.map