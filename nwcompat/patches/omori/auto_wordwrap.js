nwcompat.patches.push({
    stage: "onload",
    target: "omori",
    name: "auto-wordwrap",
    patch: () => {
        if (typeof Window_Message === "undefined") return;
        const proto = Window_Message.prototype;
        const oProcess = proto.processNormalCharacter;
        if (typeof oProcess !== "function") return;

        proto.processNormalCharacter = function (textState) {
            if (!this.contents || !this.contents.width || !textState) {
                return oProcess.call(this, textState);
            }
            const c = textState.text[textState.index];
            if (c === undefined) return oProcess.call(this, textState);

            const right = this.contents.width;
            let w;
            try {
                w = this.textWidth(c);
            } catch (e) {
                return oProcess.call(this, textState);
            }
            if (!isFinite(w)) return oProcess.call(this, textState);

            const atLineStart = textState.x <= textState.left;
            if (!atLineStart && textState.x + w > right) {
                if (c === " ") {
                    textState.index++;
                    return;
                }
                textState.x = textState.left;
                textState.y += textState.height;
                textState.height = this.calcTextHeight(textState, false);
            }
            oProcess.call(this, textState);
        };
    },
});
