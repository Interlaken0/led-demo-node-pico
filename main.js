// ================
// LED Demo Node.js
// ================

// -------------------------
// Module Imports
// -------------------------
const ffi = require('ffi-napi');        // Enables calling native DLL functions from Node.js (C interop)
const path = require('path');           // Provides cross-platform path handling
const readline = require('readline');   // Provides command-line input/output interface
const usb = require('usb');             // Detects and interacts with connected USB devices

// -------------------------
// Constants and Configuration
// -------------------------
const DLL_NAME = 'LEDDemo64.dll';                     // Name of DLL containing LED functions
const dllPath = path.join(__dirname, DLL_NAME);       // Absolute path to DLL, ensures correct location across OS

// LED states for readability
const LED_OFF = 0;                                    // LED OFF constant
const LED_ON = 1;                                     // LED ON constant

// Known USB identifiers for Raspberry Pi Pico devices
// Multiple entries to account for bootloader and normal operation
const PICO_DEVICES = [
  { vid: 0x2E8A, pid: 0x000A }, // Bootloader mode
  { vid: 0x2E8A, pid: 0x000B }, // Normal operation alternative
  { vid: 0x2E8A, pid: 0x0003 }  // Normal operation (detected on system)
];

// -------------------------
// DLL Function Bindings
// -------------------------

// Bind native C DLL functions to JavaScript functions using ffi-napi
const ledLib = ffi.Library(dllPath, {
  LEDDemo_IsConnected: ['int', []],       // Returns 1 if Pico is connected, 0 if not
  LEDDemo_LEDCtrl: ['int', ['int']]       // Controls LED: accepts 0 (off) or 1 (on)
});

// -------------------------
// Internal State Tracking
// -------------------------
let ledState = LED_OFF; // Tracks current LED state because DLL does not persist state

// -------------------------
// Helper Functions
// -------------------------

// Sleep function: returns a Promise to create a delay without blocking Node.js event loop
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// -------------------------
// USB Device Detection
// -------------------------

// Checks if a Raspberry Pi Pico is connected via USB
function isPicoConnectedUSB() {
  // Get all connected USB devices and compare to known Pico VendorID/ProductID
  return usb.getDeviceList().some(device =>
    PICO_DEVICES.some(pico =>
      device.deviceDescriptor.idVendor === pico.vid &&   // Match vendor ID
      device.deviceDescriptor.idProduct === pico.pid    // Match product ID
    )
  );
}

// -------------------------
// Error Handling
// -------------------------

// Displays an error message and exits the program safely
function showError(message) {
  console.error(`\n✗ ERROR: ${message}`);                  // Print error with clear marker
  console.error("The USB cable must be connected to proceed.\n"); // Provide guidance for user
  process.exit(1);                                         // Exit program with error code 1
}

// -------------------------
// Device Safety Check
// -------------------------

// Ensures that the Pico is connected before performing any LED operation
function ensureDeviceConnected() {
  if (!isPicoConnectedUSB() || ledLib.LEDDemo_IsConnected() !== 1) {
    // If device not detected via USB or DLL, exit with error
    showError("Raspberry Pi Pico (labelled 3) not found.");
  }
}

// -------------------------
// LED Control
// -------------------------

// Safely control LED (turn on/off) and update internal state
function safeLEDCtrl(state) {
  ensureDeviceConnected();                                // Verify Pico is connected before action
  ledLib.LEDDemo_LEDCtrl(state);                          // Call DLL function to change LED state
  ledState = state;                                       // Update internal JS state
  console.log(`LED → ${state === LED_ON ? "ON" : "OFF"}`); // Display current LED state
}

// -------------------------
// CLI Setup
// -------------------------

// Create interactive command-line interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Listen for user input and map commands to LED actions
function listenForCommands() {
  rl.on('line', (input) => {                              // Triggered on each line of CLI input
    switch (input.trim().toLowerCase()) {                 // Normalize input: trim whitespace + lowercase
      case "on":                                          // Command to turn LED on
        safeLEDCtrl(LED_ON);
        break;
      case "off":                                         // Command to turn LED off
        safeLEDCtrl(LED_OFF);
        break;
      case "status":                                      // Command to show current LED state
        console.log(`Current LED state: ${ledState === LED_ON ? "ON" : "OFF"}`);
        break;
      case "exit":                                        // Command to safely exit the program
        console.log("Turning LED off before exit...");
        try { safeLEDCtrl(LED_OFF); } catch {}            // Ensure LED is off, even if device disconnected
        console.log("Disconnected safely");
        rl.close();                                       // Close CLI
        process.exit(0);                                  // Exit program successfully
        break;
      default:                                            // Unknown command
        console.log("Unknown command. Use: on | off | status | exit");
    }
  });
}

// -------------------------
// Startup Sequence
// -------------------------

async function initialise() {
  console.log("Checking hardware connection to Raspberry Pi Pico (labelled 3)..."); // Inform user
  await sleep(2000);                                       // Wait 2 seconds for USB device to initialize

  if (isPicoConnectedUSB() && ledLib.LEDDemo_IsConnected() === 1) {
    console.log("✓ Device detected.");                     // Confirm device is connected
    console.log("\nCommands: on | off | status | exit");   // Show available commands
    listenForCommands();                                   // Start CLI to receive user commands
  } else {
    showError("Raspberry Pi Pico (labelled 3) not found."); // Exit with helpful error if device not found
  }
}

// -------------------------
// Run Program
// -------------------------

initialise(); // Begin program startup sequence
