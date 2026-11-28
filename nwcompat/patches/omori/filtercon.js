nwcompat.patches.push({
    stage: "onload",
    target: "omori",
    name: "filtercon-arr-guard",
    patch: () => {
        if (typeof Game_Map === "undefined") return;
        const oSetup = Game_Map.prototype.setup;
        Game_Map.prototype.setup = function(mapId) {
            oSetup.call(this, mapId);
            if (!Array.isArray(this._filterconArr)) {
                this._filterconArr = [];
            }
        };
    }
});
