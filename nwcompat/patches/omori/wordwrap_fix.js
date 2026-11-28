nwcompat.patches.push({
    stage: "onload",
    target: "omori",
    name: "wordwrap-fix",
    patch: () => {
        if (typeof Window_Message === "undefined") return;
        const oConvert = Window_Message.prototype.convertEscapeCharacters;
        Window_Message.prototype.convertEscapeCharacters = function(text) {
            let res = oConvert.call(this, text);
            if (typeof res === "string") {
                res = res.replace(/<WordWrap>/gi, "").replace(/<\/WordWrap>/gi, "");
            }
            return res;
        };
    }
});
