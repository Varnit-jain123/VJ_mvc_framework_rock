window.vjmvc = {
    model: {}
};

function initFramework() {
    // 1. Call Bobby's initialization
    if (window.initializeModel) {
        window.initializeModel();
    }

    // 1.5. Parse {{xyz}} templates into HTML spans
    parseTemplates();

    // 2. Set up data binding for the model
    setupModelBinding();

    // 3. Set up events on the HTML controls
    setupControlEvents();

    // 4. Show initial values on the screen
    updateAllControls();
}

function parseTemplates() {
    var html = document.body.innerHTML;
    // Find all {{ anything }} and replace with a span
    var newHtml = html.replace(/\{\{(.*?)\}\}/g, function(match, propName) {
        var prop = propName.replace(/^\s+|\s+$/g, ''); // Trim spaces
        return '<span vjmvc-attribute="' + prop + '" vjmvc-is-template="true"></span>';
    });
    
    // Only update DOM if templates were found to avoid breaking unrelated things unnecessarily
    if (html !== newHtml) {
        document.body.innerHTML = newHtml;
    }
}

function setupModelBinding() {
    var originalModel = window.vjmvc.model;
    var newModel = {};

    // Loop through all properties in Bobby's model (e.g., ds.num)
    for (var propertyName in originalModel) {
        if (originalModel.hasOwnProperty(propertyName)) {
            
            // We use a simple closure to remember the property name and its value
            (function(prop) {
                var internalValue = originalModel[prop];

                // Object.defineProperty is the classic way to detect when a variable changes
                Object.defineProperty(newModel, prop, {
                    get: function() {
                        return internalValue;
                    },
                    set: function(newValue) {
                        internalValue = newValue;
                        // When value changes in code, automatically update the screen
                        updateControlsForProperty(prop, newValue);
                    }
                });
            })(propertyName);

        }
    }

    // Update the framework and Bobby's ds variable to use our new magic model
    window.vjmvc.model = newModel;
    if (window.ds) {
        window.ds = newModel;
    }
}

function updateControlsForProperty(propertyName, newValue) {
    // Find all controls that have vjmvc-attribute equal to our property name
    var elements = document.getElementsByTagName("*");
    
    for (var i = 0; i < elements.length; i++) {
        var el = elements[i];
        var attrValue = el.getAttribute("vjmvc-attribute");
        
        if (attrValue === propertyName) {
            var bindTo = el.getAttribute("vjmvc-bind-to");

            if (bindTo) {
                // If Bobby specified a specific property to bind to, use that
                el[bindTo] = newValue;
            } else {
                // Otherwise fallback to default logic
                if (el.type === "radio" || el.type === "checkbox") {
                    // For radio/checkbox, compare the model value with the input's value
                    if (typeof newValue === "boolean") {
                        el.checked = newValue;
                    } else {
                        el.checked = (el.value === String(newValue));
                    }
                } else if (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT") {
                    el.value = (newValue === undefined || newValue === null) ? "" : newValue;
                } else {
                    // Update normal text (like a span or div). If no value assigned, print blank
                    el.innerHTML = (newValue === undefined || newValue === null) ? "" : newValue;
                }
            }
        }
    }
}

function updateAllControls() {
    var elements = document.getElementsByTagName("*");
    
    for (var i = 0; i < elements.length; i++) {
        var el = elements[i];
        var propertyName = el.getAttribute("vjmvc-attribute");
        
        if (propertyName) {
            var exists = window.vjmvc.model.hasOwnProperty(propertyName);
            var isTemplate = el.getAttribute("vjmvc-is-template") === "true";

            if (!exists) {
                // If it doesn't exist in the model at all, print "null"
                if (isTemplate || el.tagName !== "INPUT") {
                    el.innerHTML = "null";
                }
            } else {
                // It exists, update it normally
                var val = window.vjmvc.model[propertyName];
                updateControlsForProperty(propertyName, val);
            }
        }
    }
}

function setupControlEvents() {
    var elements = document.getElementsByTagName("*");
    
    for (var i = 0; i < elements.length; i++) {
        var el = elements[i];
        var propertyName = el.getAttribute("vjmvc-attribute");
        
        if (propertyName) {
            // When user types in the textbox, update the model automatically
            el.onkeyup = function(e) {
                var target = e ? e.target : window.event.srcElement;
                var bindTo = target.getAttribute("vjmvc-bind-to");
                
                var value;
                if (bindTo) {
                    value = target[bindTo];
                } else if (target.type === "checkbox") {
                    value = target.checked ? target.value : "";
                } else {
                    value = target.value;
                }
                
                var prop = target.getAttribute("vjmvc-attribute");
                
                if (target.type === "number" && value !== "") {
                    value = Number(value);
                }
                
                window.vjmvc.model[prop] = value;
            };

            // Also listen for change (like losing focus)
            el.onchange = function(e) {
                var target = e ? e.target : window.event.srcElement;
                var bindTo = target.getAttribute("vjmvc-bind-to");
                
                var value;
                if (bindTo) {
                    value = target[bindTo];
                } else if (target.type === "checkbox") {
                    value = target.checked ? target.value : "";
                } else {
                    value = target.value;
                }

                var prop = target.getAttribute("vjmvc-attribute");
                
                // For radio buttons, we only update the model if this radio was the one checked
                if (target.type === "radio" && !target.checked) {
                    return; // Ignore the event for the radio button that just got unchecked
                }
                
                if (target.type === "number" && value !== "") {
                    value = Number(value);
                }
                
                window.vjmvc.model[prop] = value;
            };
        }
    }
}

// Start framework when page loads (using classic onload)
var oldOnload = window.onload;
window.onload = function() {
    if (oldOnload) {
        oldOnload();
    }
    initFramework();
};
