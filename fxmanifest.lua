fx_version 'cerulean'
game 'gta5'

name        'lwk_loadingscreen'
description 'LWK Loading Screen — monochrome loading screen with live progress, music player, rotating tips and socials'
author      'LWK'
version     '1.0.0'

-- Loading screens are pure NUI: client/server Lua does not run while this page
-- is shown, so all configuration lives in html/js/config.js
loadscreen 'html/index.html'

-- We dismiss the screen ourselves (see client.lua) so it reliably closes on
-- frameworks where no spawn-manager spawn happens (e.g. qbx_core multichar).
loadscreen_manual_shutdown 'yes'

client_scripts {
    'client.lua',
}

files {
    'html/index.html',
    'html/css/style.css',
    'html/js/config.js',
    'html/js/app.js',
    'html/img/*.png',
    'html/img/bg/*.jpg',
    'html/img/bg/*.png',
    'html/audio/*.mp3',
    'html/audio/*.ogg',
}

lua54 'yes'
