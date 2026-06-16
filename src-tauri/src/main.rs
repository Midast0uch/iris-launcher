#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri::Builder::default()
        .build(tauri::generate_context!())
        .expect("error while building IRIS Launcher")
        .run(|_app, event| {
            if let tauri::RunEvent::ExitRequested { .. } = event {}
        });
}
