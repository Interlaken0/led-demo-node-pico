# LED Demo – Node.js to Raspberry Pi Pico via DLL

## Project Overview

This project is a Windows 64-bit **Node.js command-line application** that controls an external LED connected to a Raspberry Pi Pico via an existing AMF-generated C/C++ DLL (`LEDDemo64.dll`).

The purpose of the project is to demonstrate **safe, robust software-to-hardware integration**, focusing on defensive programming, reliable device detection, structured testing, and predictable shutdown behaviour. The project was completed successfully as part of a Level 4 Software Developer apprenticeship and is suitable for EPA assessment evidence.

---

## Key Objectives

* Safely integrate Node.js with a native 64-bit DLL
* Detect Raspberry Pi Pico hardware before any hardware interaction
* Control an external LED (ON / OFF) via CLI commands
* Prevent unsafe states through validation and error handling
* Ensure the LED is always forced OFF on application exit
* Provide clear console-based testing evidence

---

## Technology Stack

* **Node.js** (Windows 64-bit)
* **ffi-napi** – Native DLL bindings
* **usb** – USB device detection
* **AMF-generated C/C++ DLL** (`LEDDemo64.dll`)
* **Raspberry Pi Pico** with external LED hardware

---

## Architecture Overview

The application follows a **layered architecture** to ensure separation of concerns and safe hardware access:

* **Presentation Layer** – Node.js CLI (`readline`)
* **Application Layer** – State management, validation, async flow
* **Interop Layer** – Native DLL bindings
* **Hardware Layer** – Raspberry Pi Pico + LED

All hardware actions are gated behind a single safety check to prevent invalid states from reaching the DLL or hardware.

---

## Features

* USB-based Pico detection (bootloader and normal modes)
* Safe DLL loading and invocation
* Internal LED state tracking (DLL is stateless)
* Clear CLI commands and feedback
* Defensive error handling
* Guaranteed safe shutdown

---

## Command-Line Usage

Once the application is running, the following commands are available:

```
on      -> Turn LED ON
off     -> Turn LED OFF
status  -> Display current LED state
exit    -> Turn LED OFF and exit safely
```

---

## Testing Strategy

Testing was performed using **console-based functional tests (T1–T7)** to validate both normal operation and failure scenarios.

| Test ID | Scenario                | Expected Result            |
| ------: | ----------------------- | -------------------------- |
|      T1 | DLL missing or misnamed | Clear load error           |
|      T2 | Pico disconnected       | Connection error           |
|      T3 | Pico connected          | Device detected            |
|      T4 | `on` command            | LED turns ON               |
|      T5 | `off` command           | LED turns OFF              |
|      T6 | `status` command        | Correct state shown        |
|      T7 | `exit` command          | LED forced OFF, clean exit |

Console output logs were captured as evidence.

---

## Safety Considerations

* No DLL calls are made unless the Pico is detected via USB and confirmed connected
* All hardware access passes through a single validation gateway
* LED state is explicitly forced OFF during shutdown
* Defensive programming is used throughout to handle error conditions predictably

---

## Limitations

* Windows 64-bit only
* Command-line interface only (no GUI)
* Single LED control (ON / OFF only)
* Relies on an existing, unmodified DLL and firmware

---

## Project Management Notes

* Task tracking was managed using a simple personal to-do list
* A GitHub repository was created at project completion to store final code and documentation
* These decisions were appropriate for the project scope and are reflected on as learning points for future projects

---

## Future Enhancements

* LED blink and pattern commands
* External configuration via `.env`
* Expanded DLL error reporting
* Multi-LED support
* Optional GUI front-end for non-technical users
* Automated unit testing

---

## License

MIT License free to use, modify, and remix for educational or portfolio purposes.
