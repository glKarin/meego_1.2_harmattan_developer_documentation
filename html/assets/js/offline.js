/* setups jquery ui tabs for offline version (treeview) */
function setupPage() {
    var p = relpath + "/assets/ui_images/tabs/";
    $("#tabs").tabs({
            images: { 
                "select-services": [p + "topics.png", p + "topics_hover.png", p + "topics_active.png"],
                "select-libraries": [p + "libraries.png", p + "libraries_hover.png", p + "libraries_active.png"],
                "select-guide": [p + "developer_library.png", p + "developer_library_hover.png", p + "developer_library_active.png"]
            },
            tabShow: function(index) {        
                if (tabs[index] == undefined) {
                    treeInit(index);
                }
            },
            selected: getTabIndex()
    });
}
