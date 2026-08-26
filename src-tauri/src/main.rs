#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::process::Command;

/// Launch the IRIS Widget app from the launcher (after a mode is selected).
///
/// Dev: spawns `npx tauri dev` in the widget root. Prod: launches the installed
/// widget executable (set IRIS_WIDGET_EXE). The launcher and widget are separate
/// Tauri apps that share the backend on :8090 for mode sync.
#[tauri::command]
fn launch_widget() {
    #[cfg(debug_assertions)]
    {
        // The launcher is a submodule at <widget_root>/iris-launcher, so from
        // iris-launcher/src-tauri the widget root is two levels up.
        let dir = std::env::var("IRIS_WIDGET_DIR").unwrap_or_else(|_| "../..".to_string());
        let _ = Command::new("cmd")
            .args(["/c", "npx", "tauri", "dev"])
            .current_dir(&dir)
            .spawn();
    }
    #[cfg(not(debug_assertions))]
    {
        if let Ok(exe) = std::env::var("IRIS_WIDGET_EXE") {
            let _ = Command::new(exe).spawn();
        }
    }
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![launch_widget])
        .build(tauri::generate_context!())
        .expect("error while building IRIS Launcher")
        .run(|_app, event| {
            if let tauri::RunEvent::ExitRequested { .. } = event {}
        });
}
