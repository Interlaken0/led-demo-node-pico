# Pseudocode – LED Demo (Node.js to Raspberry Pi Pico via DLL)

## Purpose

This pseudocode describes the logical flow of the LED Demo project at a technology-agnostic level. It is intended for EPA assessor review to demonstrate structured thinking, defensive programming, and safe software-to-hardware interaction.

---

## High-Level Application Flow

```
START application

LOAD required Node.js modules
DEFINE constants (DLL name, LED states, Pico USB IDs)
BIND native DLL functions
INITIALISE internal LED state to OFF

CALL initialise()

END
```

---

## initialise()

```
PRINT "Checking hardware connection to Raspberry Pi Pico"
WAIT fixed delay to allow USB enumeration

IF Pico detected via USB AND DLL reports connected THEN
    PRINT "Device detected"
    PRINT available CLI commands
    START listening for CLI input
ELSE
    DISPLAY error message
    EXIT program with error code
END IF
```

---

## USB Detection Logic

```
FUNCTION isPicoConnectedUSB()
    GET list of connected USB devices

    FOR EACH device in USB list
        FOR EACH known Pico VID/PID pair
            IF device VID and PID match Pico values THEN
                RETURN true
            END IF
        END FOR
    END FOR

    RETURN false
END FUNCTION
```

---

## Device Safety Gateway

```
FUNCTION ensureDeviceConnected()
    IF Pico not detected via USB OR DLL reports not connected THEN
        DISPLAY error message
        EXIT program safely
    END IF
END FUNCTION
```

---

## LED Control Logic

```
FUNCTION safeLEDCtrl(desiredState)
    CALL ensureDeviceConnected()

    CALL DLL LED control function with desiredState
    UPDATE internal LED state to desiredState

    PRINT current LED state to CLI
END FUNCTION
```

---

## CLI Input Handling

```
FUNCTION listenForCommands()
    WHILE CLI is open
        READ user input
        NORMALISE input (trim + lowercase)

        IF input is "on" THEN
            CALL safeLEDCtrl(LED_ON)

        ELSE IF input is "off" THEN
            CALL safeLEDCtrl(LED_OFF)

        ELSE IF input is "status" THEN
            PRINT current internal LED state

        ELSE IF input is "exit" THEN
            PRINT "Turning LED off before exit"
            TRY to turn LED OFF
            CLOSE CLI
            EXIT program successfully

        ELSE
            PRINT "Unknown command"
        END IF
    END WHILE
END FUNCTION
```

---

## Error Handling Logic

```
FUNCTION showError(message)
    PRINT error message to CLI
    PROVIDE guidance to user
    EXIT program with error code
END FUNCTION
```

---

## Shutdown Behaviour

```
ON application exit request
    ATTEMPT to force LED OFF
    RELEASE resources
    TERMINATE process cleanly
END
```

---

## Key Design Principles Demonstrated

* Hardware safety before functionality
* Single validation gateway for hardware access
* Explicit state management within application logic
* Clear separation of concerns
* Predictable and testable program flow

---

## Mapping to Test Cases

```
T1: DLL missing → Error during DLL load
T2: Pico disconnected → ensureDeviceConnected fails
T3: Pico connected → CLI initialises
T4: "on" command → safeLEDCtrl(ON)
T5: "off" command → safeLEDCtrl(OFF)
T6: "status" command → internal state reported
T7: "exit" command → LED forced OFF, clean shutdown
```

---

## Summary

This pseudocode demonstrates a structured, defensive approach to controlling hardware from a high-level language, ensuring safety, clarity, and reliability throughout the application lifecycle.
