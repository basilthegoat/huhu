nwcompat.patches.push({
    stage: "onload",
    target: "omori",
    name: "filtercon-arr-guard-brutal",
    patch: () => {
        // Matikan fungsi updateFilterconArr kalau bikin error
        if (typeof Game_Map !== "undefined" && Game_Map.prototype) {
            Game_Map.prototype.updateFilterconArr = function() {
                if (!Array.isArray(this._filterconArr)) {
                    this._filterconArr = [];
                }
                try {
                    this._filterconArr.forEach(function(filter) {
                        if (filter && typeof filter.update === 'function') {
                            filter.update();
                        }
                    });
                } catch (e) {
                    this._filterconArr = [];
                }
            };
        }

        if (typeof Game_Screen !== "undefined" && Game_Screen.prototype) {
            const oUpdate = Game_Screen.prototype.update;
            Game_Screen.prototype.update = function() {
                if (globalThis.$gameMap && !Array.isArray(globalThis.$gameMap._filterconArr)) {
                    globalThis.$gameMap._filterconArr = [];
                }
                if (this._filterconArr && !Array.isArray(this._filterconArr)) {
                    this._filterconArr = [];
                }
                return oUpdate.apply(this, arguments);
            };
        }
    },
});
