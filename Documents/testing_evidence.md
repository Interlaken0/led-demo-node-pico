# Test Evidence Logs (T1–T7)

## T1: Hardware Detection (Negative Test)
Scenario: Run application with Raspberry Pi Pico 2 unplugged.

Input: node main.js

Console Output:

![Negative test case showing LED control failure](screenshots/NegativeTest.png)

## T2: Hardware Detection (Positive Test)
Scenario: Run application with device connected.

Input: node main.js

Console Output:

![Positive test case showing successful LED control via Node.js and DLL](screenshots/Positive.png)

## T3: LED Control (On)
Scenario: Verify physical illumination.on

Input: on.

Console Output:

![LED switched ON via Node.js calling the DLL function](screenshots/On.png)
![Physical LED illuminated to confirm successful hardware control](screenshots/LightOn.jpg)

## T4: LED Control (Off)
Scenario: Verify physical extinguishment.

Input: off.

Console Output:

![LED switched OFF via Node.js calling the DLL function](screenshots/Off.png)

## T5: State Reporting (Persistence Test)
Scenario: Toggle state and query status to verify "Single Source of Truth".

Input Sequence: on → status and off → status

Console Output:

![Persistence test showing status-on and status-off states toggling correctly](screenshots/PersistenceTest.png)

## T6: Safe Exit (Success Path)
Scenario: Terminate session via command.

Input: exit.

Console Output:

![Graceful shutdown showing LED turned off and device disconnected safely](screenshots/SuccessPath.png)

## T7: Error Handling (Edge Case)
Scenario: Physically unplug the USB cable while the application is running and then attempt a command.

Action: Disconnect USB → Input on.

Console Output:

![Edge case error showing Raspberry Pi Pico not detected; USB cable must be connected](screenshots/EdgeCase.png)