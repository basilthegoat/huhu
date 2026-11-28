nwcompat.patches.push({
    stage: "onload",
    target: "omori",
    name: "filtercon-arr-guard",
    patch: () => {
        const fix = (obj) => {
            if (!obj) return;
            if (!obj._filterconArr || typeof obj._filterconArr.forEach !== "function") {
                obj._filterconArr = [];
            }
        };

        const fixAll = (self) => {
            fix(self);
            fix(globalThis.$gameMap);
            fix(globalThis.$gameScreen);
        };

        const wrapProto = (cls, names) => {
            if (typeof cls === "undefined" || !cls || !cls.prototype) return;
            for (const name of names) {
                const orig = cls.prototype[name];
                if (typeof orig !== "function") continue;
                cls.prototype[name] = function () {
                    fixAll(this);
                    return orig.apply(this, arguments);
                };
            }
        };

        wrapProto(typeof Game_Map !== "undefined" ? Game_Map : undefined, [
            "initialize",
            "setup",
            "refresh",
            "update",
            "updateFilterconArr",
        ]);

        wrapProto(typeof Game_Screen !== "undefined" ? Game_Screen : undefined, [
            "initialize",
            "clear",
            "update",
        ]);

        if (typeof DataManager !== "undefined" && typeof DataManager.extractSaveContents === "function") {
            const oExtract = DataManager.extractSaveContents;
            DataManager.extractSaveContents = function (contents) {
                oExtract.apply(this, arguments);
                fixAll(null);
            };
        }
    },
});
