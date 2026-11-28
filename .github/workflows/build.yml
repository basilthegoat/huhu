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

        const installMapGuard = () => {
            if (typeof Game_Map === "undefined" || !Game_Map.prototype) return;
            const proto = Game_Map.prototype;
            const cur = proto.updateFilterconArr;
            if (typeof cur !== "function" || cur.__fcGuard) return;
            const wrapped = function () {
                fixAll(this);
                return cur.apply(this, arguments);
            };
            wrapped.__fcGuard = true;
            proto.updateFilterconArr = wrapped;
        };

        const wrapProto = (cls, names) => {
            if (typeof cls === "undefined" || !cls || !cls.prototype) return;
            for (const name of names) {
                const orig = cls.prototype[name];
                if (typeof orig !== "function") continue;
                cls.prototype[name] = function () {
                    installMapGuard();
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
        ]);

        wrapProto(typeof Game_Screen !== "undefined" ? Game_Screen : undefined, [
            "initialize",
            "clear",
            "update",
        ]);

        wrapProto(typeof Scene_Map !== "undefined" ? Scene_Map : undefined, ["update"]);

        if (typeof DataManager !== "undefined" && typeof DataManager.extractSaveContents === "function") {
            const oExtract = DataManager.extractSaveContents;
            DataManager.extractSaveContents = function (contents) {
                oExtract.apply(this, arguments);
                fixAll(null);
            };
        }

        installMapGuard();
    },
});
