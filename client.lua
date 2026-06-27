--[[
    lwk_loadingscreen — shutdown handler

    The manifest sets `loadscreen_manual_shutdown 'yes'`, which means the engine
    will NOT auto-dismiss the loading screen. That is deliberate: on frameworks
    that don't use the built-in spawn manager (e.g. qbx_core + multicharacter),
    nothing ever calls the auto-shutdown, so the screen would hang over the game
    forever. Instead we close it ourselves the moment the player is actually in
    the session, with framework events as safety nets.
]]

local closed = false

local function CloseLoadingScreen()
    if closed then return end
    closed = true
    ShutdownLoadingScreen()      -- tells the engine loading is done
    ShutdownLoadingScreenNui()   -- removes our NUI page
end

-- Primary trigger: the player has joined the session and the world is up.
CreateThread(function()
    while not NetworkIsSessionStarted() do
        Wait(200)
    end
    -- Small grace period so the area around the spawn streams in first,
    -- giving a clean hand-off instead of a flash of empty world.
    Wait(500)
    CloseLoadingScreen()
end)

-- Safety nets — whichever fires first wins, the rest no-op.
AddEventHandler('playerSpawned', CloseLoadingScreen)
RegisterNetEvent('QBCore:Client:OnPlayerLoaded', CloseLoadingScreen)
RegisterNetEvent('qbx_core:client:playerLoaded', CloseLoadingScreen)
RegisterNetEvent('esx:playerLoaded', CloseLoadingScreen)
