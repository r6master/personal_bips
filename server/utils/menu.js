const menu = [{
    "level_1_menus": [{
            "feature_id": 6000,
            "parent_feature_id": null,
            "type": "MENU_L1",
            "feature_name": "TestMenu",
            "is_sa_only": false,
            
            "html_object_id": null,
            "icon_name": 'arc.svg',
            "url": null
        },
        {
            "feature_id": 8000,
            "parent_feature_id": null,
            "type": "MENU_L1",
            "feature_name": "My",
            "is_sa_only": false,
            
            "html_object_id": null,
            "icon_name": null,
            "url": null
        }
    ],
    "level_2_menus": [{
            "feature_id": 6100,
            "parent_feature_id": 6000,
            "type": "MENU_L2",
            "feature_name": "TestMiddleMenu",
            "is_sa_only": false,
            
            "html_object_id": null,
            "icon_name": null,
            "url": "/test/testpage"
        },
        {
            "feature_id": 8100,
            "parent_feature_id": 8000,
            "type": "MENU_L2",
            "feature_name": "Profile",
            "is_sa_only": false,
            
            "html_object_id": null,
            "icon_name": null,
            "url": "/profile/info"
        },

        {
            "feature_id": 8300,
            "parent_feature_id": 8000,
            "type": "MENU_L2",
            "feature_name": "Logout",
            "is_sa_only": false,
            
            "html_object_id": null,
            "icon_name": null,
            "url": "/api/logout"
        }
    ],
    "level_3_menus": [{
        "feature_id": 6101,
        "parent_feature_id": 6100,
        "type": "MENU_L3",
        "feature_name": "TestPage",
        "is_sa_only": false,
        
        "html_object_id": null,
        "icon_name": null,
        "url": "/test/testpage"
    }, ]
}]

module.exports = menu;