nwcompat.patches.push({
    stage: "onload",
    target: "omori",
    name: "strip-wordwrap",
    patch: () => {
        if (typeof Window_Base === "undefined") return;
        const oConvert = Window_Base.prototype.convertEscapeCharacters;
        Window_Base.prototype.convertEscapeCharacters = function(text) {
            let result = oConvert.call(this, text);
            result = result.replace(/<\s*WordWrap\s*>/gi, "");
            return result;
        };
    }
});
