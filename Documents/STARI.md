## Situation 

I was tasked with developing a 64-bit Node.js command-line application to control an external LED on a Raspberry Pi Pico. The project required safe software-to-hardware integration using an existing AMF-generated C/C++ DLL (LEDDemo64.dll).

## Task 

The objective was to create a robust, testable application that could detect the Pico via USB, load native DLL functions, and provide a reliable CLI for user interaction. I needed to ensure defensive programming was a priority, particularly regarding device validation and graceful shutdowns to prevent the LED from being left in an 'ON' state.

## Action

* Analysis & Design: I identified the specific Vendor and Product IDs (VID/PID) for the Pico to ensure accurate USB detection. I designed a layered architecture to separate the CLI presentation from the hardware interop layer.


* Development: I implemented the ffi-napi library to bridge the gap between JavaScript and the native C DLL. I developed an asynchronous initialise function that waits for USB enumeration before proceeding.


* Safety Implementation: I created a safeLEDCtrl function that acts as a gateway, verifying device connectivity before every hardware call.

* Project Management: I utilised a structured to-do list for time management and, upon completion, established a GitHub repository for version control and traceability.

## Result

The project was completed successfully. The application reliably detects the hardware, processes commands (on, off, status, exit), and handles errors gracefully. All functional tests (T1–T7) were passed, demonstrating a stable integration between native code and JavaScript.

## Impact

This project served as a successful proof-of-concept for native interop in Node.js. It demonstrated my ability to manage the SDLC using a Waterfall approach and validated my skills in defensive programming and hardware integration. Key learnings carried forward include earlier repository setup, more formal task tracking, and potential use of lightweight planning tools in future projects.