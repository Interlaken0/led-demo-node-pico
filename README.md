# LED Demo Project: Native Node.js Hardware Bridge
### Node.js to Raspberry Pi Pico via 64-bit Native DLL

## Overview
This project is a high-integrity Windows 64-bit **Node.js command-line application** designed to control external hardware via a native C bridge. It serves as a vertical slice proof-of-concept for **JJ Confederation Ltd**, demonstrating the safe integration of managed JavaScript runtimes with unmanaged legacy drivers (`LEDDemo64.dll`).

The project prioritises **Operational Safety** and **Defensive Programming**, ensuring that hardware actuation is gated by rigorous USB "handshake" validation.

---

## Getting Started

### Prerequisites
- **Node.js v18.x+** (64-bit Windows)
- **Windows 64-bit** OS
- **Raspberry Pi Pico** with LED hardware connected

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/Interlaken0/led-demo-node-pico.git
cd led-demo-node-pico
```

2. **Install dependencies:**
```bash
npm install
```

3. **Connect hardware:**
   - Ensure your Raspberry Pi Pico is connected via USB
   - Verify the device appears in Windows Device Manager

### Running the Application

```bash
node src/main.js
```

The CLI will start and prompt for commands. Available commands: `on`, `off`, `status`, `exit`.

---

## Technology Stack
* **Environment:** Node.js (v18.x+) 64-bit.
* **Interoperability:** `ffi-napi` – Native DLL bindings.
* **Hardware Abstraction:** `usb` – USB device detection.
* **Target Hardware:** Raspberry Pi Pico with external LED hardware.
* **Driver Layer:** AMF-generated 64-bit C System Communications Driver.

---

## Architecture Overview
The application follows a **layered architecture** to ensure separation of concerns and protected hardware access:

* **Presentation Layer:** Node.js CLI (`readline`).
* **Application Layer:** State management, validation, and asynchronous flow.
* **Interop Layer:** Native DLL bindings via FFI.
* **Hardware Layer:** Raspberry Pi Pico + External LED.

> **Safety Design:** All hardware actions are gated behind a single validation gateway to prevent invalid states from reaching the native layer.

---

## Command-Line Usage
Once the application is running via `node src/main.js`, the following commands are available:

| Command | Action | Technical Impact |
| :--- | :--- | :--- |
| `on` | Toggle LED ON | Sends integer `1` to native driver. |
| `off` | Toggle LED OFF | Sends integer `0` to native driver. |
| `status` | Report State | Returns value from **Synthetic State Mirror**. |
| `exit` | Safe Shutdown | Forces LED `OFF` and terminates process. |

---

## Testing Strategy (T1–T7)
Testing was performed using **console-based functional tests** to validate both normal operation and critical failure scenarios.

| Test ID | Scenario | Expected Result |
| :--- | :--- | :--- |
| **T1** | Run with Raspberry Pi Pico unplugged | CLI returns error: "Device not found". |
| **T2** | Run with device connected | CLI returns "Device Detected" and unlocks controls. |
| **T3** | `on` command sent to Hardware | LED physically illuminates. |
| **T4** | `off` command sent to Hardware | LED physically extinguishes. |
| **T5** | Toggle state: `on` -> `off` -> `status` | CLI matches physical reality via the State Mirror. |
| **T6** | Terminate session via `exit` | LED forced OFF; process terminates with Code 0. |
| **T7** | Hot-unplug USB during operation | App catches FFI exception and exits gracefully. |

---

## Safety & Defensive Considerations
* **Handshake Validation:** No DLL calls are made unless the Pico 2 is detected via USB.
* **Statelessness Compensation:** The software maintains a **Local State Mirror** to track hardware status.
* **Guaranteed Cleanup:** LED state is explicitly forced `OFF` during the shutdown routine.
* **Exception Handling:** Comprehensive `try/catch` blocks wrap native calls to handle hardware interruptions predictably.

---

## Documentation & Future Roadmap
* **Pseudocode:** High-level logic flow available in `/docs/pseudocode.md`.
* **Test Logs:** Full console evidence captured in `/docs/testing_evidence.md`.

**Planned Enhancements:**
* Implementation of asynchronous blinking patterns.
* External configuration via `.env` files.
* Transition to a GUI front-end (Electron/React) using the existing driver module.

---

## License
This project is licensed under the MIT License - free to use and modify for educational or portfolio purposes.