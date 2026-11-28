nwcompat.patches.push({
    stage: "onload",
    target: "omori",
    name: "filtercon-arr-guard-hard",
    patch: () => {
        // Force conversion to array if it's a broken object-based array
        const forceArray = (val) => {
            if (!val || Array.isArray(val)) return val;
            if (typeof val === 'object') {
                if (val.hasOwnProperty('@a')) return val['@a']; // Handle the specific broken format
                return Object.values(val); 
            }
            return [];
        };

        // Hook DataManager untuk membersihkan data save tepat saat di-load
        if (typeof DataManager !== "undefined") {
            const oExtract = DataManager.extractSaveContents;
            DataManager.extractSaveContents = function (contents) {
                oExtract.apply(this, arguments);
                if (globalThis.$gameMap) globalThis.$gameMap._filterconArr = forceArray(globalThis.$gameMap._filterconArr);
                if (globalThis.$gameScreen) globalThis.$gameScreen._filterconArr = forceArray(globalThis.$gameScreen._filterconArr);
            };
        }

        // Hook global untuk jaga-jaga
        const fix = (obj) => {
            if (!obj) return;
            if (obj._filterconArr && !Array.isArray(obj._filterconArr)) {
                obj._filterconArr = forceArray(obj._filterconArr);
            }
        };

        const wrap = (obj, name) => {
            if (!obj || !obj[name]) return;
            const orig = obj[name];
            obj[name] = function() {
                fix(globalThis.$gameMap);
                fix(globalThis.$gameScreen);
                return orig.apply(this, arguments);
            };
        };

        wrap(Game_Map.prototype, 'updateFilterconArr');
        wrap(Game_Screen.prototype, 'update');
    },
});
