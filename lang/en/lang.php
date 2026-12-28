<?php

return [
    'plugin' => [
        'name' => 'Mercator Backend Skin',
        'description' => 'Backend skin in the style of the Winter UI kit, based on Winter.TailwindUI',
    ],

    'branding' => [
        'background_image' => [
            'label' => 'Background Image',
            'comment' => 'The background image used on the Split Layout for the login screen.',
        ],
        'auth_layout' => [
            'label' => 'Authentication Layout',
            'simple' => 'Simple (Centred)',
            'split' => 'Left sidebar (Split)',
        ],
        'menu_location' => [
            'label' => 'Menu Location',
            'top' => 'Top',
            'side' => 'Side',
        ],
        'menu_icons' => [
            'label' => 'Icon Location',
            'tile' => 'Above',
            'inline' => 'Beside',
            'hidden' => 'Hidden (text only)',
            'only' => 'Only (no text)',
        ],
    ],

    'permissions' => [
        'manage_own_appearance' => [
            'dark_mode' => 'Change own dark mode preference',
            'menu_location' => 'Change own menu location',
            'item_location' => 'Change own menu item icon location',
        ],
    ],

    'preferences' => [
        'appearance' => 'Appearance',
        'dark_mode' => [
            'label' => 'Dark mode',
            'auto' => 'Follow system preferences',
            'light' => 'Light theme',
            'dark' => 'Dark theme',
        ],
    ],
];
