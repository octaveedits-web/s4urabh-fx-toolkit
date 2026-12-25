/*
    Muse Toolkit for After Effects
    Made for Saurabh (@s4urabh.fx)

    INSTALL (permanent panel):
      Windows: C:\Program Files\Adobe\Adobe After Effects [year]\Support Files\Scripts\ScriptUI Panels\
      Mac:     /Applications/Adobe After Effects [year]/Scripts/ScriptUI Panels/
    Then restart After Effects and open it from the Window menu.

    OR run it once: File > Scripts > Run Script File...

    Also enable: Preferences > Scripting & Expressions >
                 "Allow Scripts to Write Files and Access Network"
*/

(function (thisObj) {

    function getActiveComp() {
        var comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem)) {
            alert("Muse Toolkit: Open / select a composition first.");
            return null;
        }
        return comp;
    }

    function getSelectedLayers(comp) {
        var layers = comp.selectedLayers;
        if (!layers || layers.length === 0) {
            alert("Muse Toolkit: Select at least one layer first.");
            return null;
        }
        return layers;
    }

    function createComp(name, width, height, duration, fps) {
        app.beginUndoGroup("Muse: Create " + name);
        var comp = app.project.items.addComp(name, width, height, 1, duration, fps);
        comp.openInViewer();
        app.endUndoGroup();
    }

    function fitLayersToComp(fill) {
        var comp = getActiveComp();
        if (!comp) return;
        var layers = getSelectedLayers(comp);
        if (!layers) return;

        app.beginUndoGroup(fill ? "Muse: Fit Layer (Fill)" : "Muse: Fit Layer (Fit)");
        for (var i = 0; i < layers.length; i++) {
            var layer = layers[i];
            var srcW = layer.width;
            var srcH = layer.height;
            if (!srcW || !srcH) continue;

            var scaleX = comp.width / srcW;
            var scaleY = comp.height / srcH;
            var s = (fill ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY)) * 100;

            layer.property("ADBE Transform Group").property("ADBE Scale").setValue([s, s]);
            layer.property("ADBE Transform Group").property("ADBE Position")
                 .setValue([comp.width / 2, comp.height / 2]);
        }
        app.endUndoGroup();
    }

    function centreLayers() {
        var comp = getActiveComp();
        if (!comp) return;
        var layers = getSelectedLayers(comp);
        if (!layers) return;

        app.beginUndoGroup("Muse: Centre Layers");
        for (var i = 0; i < layers.length; i++) {
            layers[i].property("ADBE Transform Group").property("ADBE Position")
                     .setValue([comp.width / 2, comp.height / 2]);
        }
        app.endUndoGroup();
    }

    function addCentredText() {
        var comp = getActiveComp();
        if (!comp) return;

        var text = prompt("Text for the new layer:", "Your text here");
        if (text === null || text === "") return;

        app.beginUndoGroup("Muse: Add Centred Text");
        var layer = comp.layers.addText(text);
        var doc = layer.property("ADBE Text Properties")
                       .property("ADBE Text Document").value;
        doc.fontSize = Math.round(comp.width / 15);
        doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        doc.fillColor = [1, 1, 1];
        layer.property("ADBE Text Properties")
             .property("ADBE Text Document").setValue(doc);

        var rect = layer.sourceRectAtTime(comp.time, false);
        layer.property("ADBE Transform Group").property("ADBE Anchor Point")
             .setValue([rect.left + rect.width / 2, rect.top + rect.height / 2]);
        layer.property("ADBE Transform Group").property("ADBE Position")
             .setValue([comp.width / 2, comp.height / 2]);
        app.endUndoGroup();
    }

    function addAdjustmentLayer() {
        var comp = getActiveComp();
        if (!comp) return;

        app.beginUndoGroup("Muse: Add Adjustment Layer");
        var layer = comp.layers.addSolid([1, 1, 1], "Adjustment Layer",
                                         comp.width, comp.height, 1, comp.duration);
        layer.adjustmentLayer = true;
        layer.moveToBeginning();
        app.endUndoGroup();
    }

    function addReelSafeGuides() {
        var comp = getActiveComp();
        if (!comp) return;

        app.beginUndoGroup("Muse: Reel Safe Guides");
        var layer = comp.layers.addSolid([1, 0, 0], "REEL SAFE GUIDES (guide layer)",
                                         comp.width, comp.height, 1, comp.duration);
        layer.guideLayer = true;
        layer.property("ADBE Transform Group").property("ADBE Opacity").setValue(18);

        // Instagram Reels UI zones, scaled from a 1080x1920 reference:
        // top ~250px (profile/title), bottom ~420px (caption/buttons),
        // right ~140px (like/comment/share rail).
        var sx = comp.width / 1080;
        var sy = comp.height / 1920;
        var zones = [
            [0, 0, comp.width, 250 * sy],
            [0, comp.height - 420 * sy, comp.width, 420 * sy],
            [comp.width - 140 * sx, comp.height * 0.45, 140 * sx, comp.height * 0.40]
        ];

        for (var i = 0; i < zones.length; i++) {
            var z = zones[i];
            var mask = layer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var shape = new Shape();
            shape.vertices = [
                [z[0], z[1]],
                [z[0] + z[2], z[1]],
                [z[0] + z[2], z[1] + z[3]],
                [z[0], z[1] + z[3]]
            ];
            shape.closed = true;
            mask.property("ADBE Mask Shape").setValue(shape);
            if (i > 0) mask.maskMode = MaskMode.ADD;
        }
        layer.moveToBeginning();
        app.endUndoGroup();
        alert("Red zones = where Instagram UI covers your reel.\n" +
              "It's a guide layer, so it won't render.");
    }

    function addMarkersEverySecond() {
        var comp = getActiveComp();
        if (!comp) return;

        var input = prompt("Add a comp marker every how many seconds?", "1");
        if (input === null) return;
        var step = parseFloat(input);
        if (isNaN(step) || step <= 0) {
            alert("Muse Toolkit: Enter a number greater than 0.");
            return;
        }

        app.beginUndoGroup("Muse: Add Markers");
        var n = 1;
        for (var t = 0; t < comp.duration; t += step) {
            comp.markerProperty.setValueAtTime(t, new MarkerValue("Beat " + n));
            n++;
        }
        app.endUndoGroup();
    }

    function duplicateCompVersion() {
        var comp = getActiveComp();
        if (!comp) return;

        app.beginUndoGroup("Muse: Duplicate Comp (next version)");
        var copy = comp.duplicate();
        var match = comp.name.match(/^(.*?)(?:_v(\d+))?$/);
        var base = match[1];
        var version = match[2] ? parseInt(match[2], 10) + 1 : 2;
        var pad = version < 10 ? "0" + version : "" + version;
        copy.name = base + "_v" + pad;
        copy.openInViewer();
        app.endUndoGroup();
    }

    function addToRenderQueue() {
        var comp = getActiveComp();
        if (!comp) return;
        app.project.renderQueue.items.add(comp);
        alert("Added \"" + comp.name + "\" to the Render Queue.\n" +
              "Set your output module / destination, then hit Render.");
    }

    function buildUI(thisObj) {
        var panel = (thisObj instanceof Panel)
            ? thisObj
            : new Window("palette", "Muse Toolkit", undefined, { resizeable: true });

        panel.orientation = "column";
        panel.alignChildren = ["fill", "top"];
        panel.spacing = 6;
        panel.margins = 10;

        function section(title) {
            var label = panel.add("statictext", undefined, title);
            label.graphics.font = ScriptUI.newFont("dialog", "BOLD", 11);
            return label;
        }

        function button(label, helpTip, onClick) {
            var btn = panel.add("button", undefined, label);
            btn.helpTip = helpTip;
            btn.onClick = onClick;
            return btn;
        }

        section("New comp");
        button("Reel 1080 x 1920 (30fps, 30s)", "Vertical comp for Instagram Reels",
               function () { createComp("Reel_1080x1920", 1080, 1920, 30, 30); });
        button("YouTube 1920 x 1080 (30fps)", "Horizontal 16:9 comp",
               function () { createComp("YouTube_1920x1080", 1920, 1080, 30, 30); });
        button("Square 1080 x 1080 (30fps)", "Square comp for feed posts",
               function () { createComp("Square_1080x1080", 1080, 1080, 30, 30); });

        section("Selected layers");
        button("Fit to comp (Fill / crop)", "Scale selected layers to fill the comp, centred",
               function () { fitLayersToComp(true); });
        button("Fit to comp (Fit / no crop)", "Scale selected layers to fit inside the comp, centred",
               function () { fitLayersToComp(false); });
        button("Centre in comp", "Move selected layers to the centre of the comp",
               centreLayers);

        section("Add");
        button("Centred text layer", "New text layer, centred with a centred anchor point",
               addCentredText);
        button("Adjustment layer", "Full-comp adjustment layer on top",
               addAdjustmentLayer);
        button("Reel safe-area guides", "Guide layer showing where Instagram UI covers a reel",
               addReelSafeGuides);
        button("Markers every X seconds", "Beat markers across the comp",
               addMarkersEverySecond);

        section("Comp");
        button("Duplicate as next version (_v02)", "Duplicate the comp and bump the version number",
               duplicateCompVersion);
        button("Add comp to Render Queue", "Queue the active comp for rendering",
               addToRenderQueue);

        panel.layout.layout(true);
        panel.layout.resize();
        panel.onResizing = panel.onResize = function () { this.layout.resize(); };

        return panel;
    }

    var musePanel = buildUI(thisObj);
    if (musePanel instanceof Window) {
        musePanel.center();
        musePanel.show();
    }

})(this);
