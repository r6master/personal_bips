const menu = [
  {
    level_1_menus: [
      {
        feature_id: 6000,
        parent_feature_id: null,
        type: "MENU_L1",
        feature_name: "Process",
        is_sa_only: false,

        html_object_id: null,
        icon_name: "arc.svg",
        url: null,
      },
      {
        feature_id: 7000,
        parent_feature_id: null,
        type: "MENU_L1",
        feature_name: "Setting",
        is_sa_only: false,

        html_object_id: null,
        icon_name: "setting.svg",
        url: null,
      },
      {
        feature_id: 8000,
        parent_feature_id: null,
        type: "MENU_L1",
        feature_name: "My",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: null,
      },
    ],
    level_2_menus: [
      {
        feature_id: 7100,
        parent_feature_id: 7000,
        type: "MENU_L2",
        feature_name: "User",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/user/list",
      },
      {
        feature_id: 8100,
        parent_feature_id: 8000,
        type: "MENU_L2",
        feature_name: "Profile",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/profile/info",
      },

      {
        feature_id: 8300,
        parent_feature_id: 8000,
        type: "MENU_L2",
        feature_name: "Logout",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/api/logout",
      },
      {
        feature_id: 6100,
        parent_feature_id: 6000,
        type: "MENU_L2",
        feature_name: "Process",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/process/placement/product",
        // url: "/process/dataupload",
      },
    ],
    level_3_menus: [
      // {
      //   feature_id: 6102,
      //   parent_feature_id: 6100,
      //   type: "MENU_L3",
      //   feature_name: "OrderMaster",
      //   is_sa_only: false,

      //   html_object_id: null,
      //   icon_name: null,
      //   url: "/process/ordermaster",
      // },
      // {
      //   feature_id: 6103,
      //   parent_feature_id: 6100,
      //   type: "MENU_L3",
      //   feature_name: "Allocation",
      //   is_sa_only: false,

      //   html_object_id: null,
      //   icon_name: null,
      //   url: "/process/allocation",
      // },
      // {
      //   feature_id: 6104,
      //   parent_feature_id: 6100,
      //   type: "MENU_L3",
      //   feature_name: "Placement by Order",
      //   is_sa_only: false,

      //   html_object_id: null,
      //   icon_name: null,
      //   url: "/process/placement/order",
      // },
      {
        feature_id: 6101,
        parent_feature_id: 6100,
        type: "MENU_L3",
        feature_name: "LED Placement",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/process/placement/product",
      },
      {
        feature_id: 7101,
        parent_feature_id: 7100,
        type: "MENU_L3",
        feature_name: "User List",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/user/list",
      },
      {
        feature_id: 6102,
        parent_feature_id: 6100,
        type: "MENU_L3",
        feature_name: "Coordinates Upload",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/process/dataupload",
      },
      {
        feature_id: 6103,
        parent_feature_id: 6100,
        type: "MENU_L3",
        feature_name: "Coordinates Display",
        is_sa_only: false,

        html_object_id: null,
        icon_name: null,
        url: "/process/display",
      },
    ],
  },
];

module.exports = menu;
