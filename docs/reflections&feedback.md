# Reflections and Feedback
# Purpose of This Reflection

This document provides a detailed critical reflection on the LED Demo project, focusing on technical delivery, professional practice, and continuous improvement. It is written to an EPA-ready standard and demonstrates reflective thinking beyond task completion, highlighting learning, decision-making, and future development actions.

# What Went Well
## Hardware Safety and Validation

A major strength of the project was the consistent prioritisation of hardware safety. All LED control actions were gated behind explicit device validation checks, ensuring that no DLL calls were made unless the Raspberry Pi Pico was physically detected and confirmed as connected. The enforced “LED OFF on exit” behaviour further reduced risk, demonstrating defensive programming practices appropriate for real-world hardware integration.

This approach reflects an understanding that software interacting with physical components must account for failure states, not just happy paths. The resulting behaviour was predictable, safe, and repeatable across all tested scenarios.

## Clear Separation of Concerns

The layered architecture proved effective. Responsibilities were clearly divided between:

* CLI input handling

* Application logic and state management

* Native DLL interop

* Physical hardware execution

This separation made the code easier to reason about, debug, and test. It also reduced coupling between components, meaning changes in one layer did not cascade unnecessarily into others. This architectural clarity aligns well with industry best practice and assessment expectations.

## Reliable DLL Integration from Node.js

Successfully integrating a 64-bit AMF-generated DLL into Node.js using ffi-napi was a key technical achievement. The solution demonstrated a solid understanding of native bindings, data types, and the risks associated with unmanaged code.

The decision to treat the DLL as a black box and build robust validation and error handling around it showed maturity in working with third-party or legacy components where modification is not possible.

## Well-Defined and Executed Testing

The T1–T7 console-based test cases provided comprehensive coverage of both normal operation and failure scenarios. Each test had a clear purpose, expected outcome, and observable evidence through CLI output.

This structured testing approach ensured confidence in the system’s behaviour and provided clear, assessor-friendly evidence of correctness, robustness, and safety.

## Delivery Within the Planned Timeline

The project was completed successfully within the planned 14-week timeline. Progression through the Waterfall phases was controlled and deliberate, ensuring that design and testing were not rushed. This demonstrated effective planning and scope control for a solo technical project.

# Challenges Encountered
## Stateless DLL and Hardware State Management

One of the most significant technical challenges was managing LED state when the DLL itself did not persist state information. This required the application to maintain its own internal “source of truth” for the LED status.

Solving this reinforced the importance of explicit state management when working with limited or low-level APIs. It also highlighted the risk of assuming hardware or external libraries will manage state implicitly.

## USB Detection Across Multiple Pico Modes

Ensuring reliable USB detection across different Raspberry Pi Pico modes (bootloader and normal operation) required careful handling of Vendor ID and Product ID combinations. This introduced complexity but was necessary to avoid false negatives and unsafe behaviour.

The challenge improved my understanding of USB enumeration and reinforced the need for defensive checks when hardware may present itself differently depending on its state.

## Debugging Native Interop Issues

Debugging issues at the boundary between JavaScript and native code was inherently more difficult than standard application debugging. Without the ability to modify the DLL, errors had to be diagnosed through behaviour, return values, and controlled experimentation.

This required patience, structured testing, and disciplined isolation of variables, strengthening my problem-solving approach.

# What I Would Do Differently Next Time
## Git-First Development Approach

The GitHub repository was created after the project was completed. While this still provided a final code snapshot, it limited the visibility of incremental progress and decision-making.

In future projects, I will adopt a Git-first workflow, committing regularly from the start to provide better traceability, rollback capability, and professional version history.

## More Formal Task Tracking

A simple to-do list was sufficient for this project’s scope, but it lacked visibility into phase progression and task dependencies. For future projects, especially collaborative ones, I will use a lightweight project management tool such as Trello or GitHub Projects to better align tasks with SDLC phases.

## Earlier Automated Testing

Although functional testing was strong, automated unit tests could have been introduced earlier to validate logic such as USB detection and safe LED control. This would reduce reliance on manual testing and improve confidence during refactoring.

## Incremental Evidence Capture

Some evidence was collated retrospectively. Capturing screenshots, logs, and notes incrementally during development would reduce end-stage overhead and improve the clarity of the audit trail.

# Time Management Reflection

Using a simple to-do list allowed flexibility and minimal overhead, which worked well for a single-developer project. However, I recognise that this approach does not scale well. Visual task tracking and clearer phase alignment would support better forecasting and stakeholder communication in future work.

# User Experience Reflection

The CLI interface was intentionally chosen to focus on core functionality, robustness, and technical correctness. While effective for technical users, I recognise that a GUI would significantly improve accessibility for non-technical stakeholders.

This insight informs future enhancements, where a GUI could be layered on top of the existing architecture without altering the core safety and control logic.

# Version Control Reflection

Completing the repository post-project highlighted the importance of version control as a development tool rather than just a storage mechanism. Moving forward, incremental commits will form part of my standard workflow to support transparency and professional practice.

# Technical Depth Reflection

Managing application-side state due to a stateless DLL reinforced the importance of defining a single source of truth within the application. This experience has strengthened my understanding of system boundaries and responsibility ownership when integrating with constrained or external systems.

# Overall Reflection

The LED Demo project met all defined technical objectives and was delivered successfully. More importantly, it provided strong evidence of safe software-to-hardware integration, disciplined development practices, and reflective learning.

The lessons identified around version control, task management, testing strategy, and user experience will directly inform how I approach future projects, enabling continuous improvement and professional growth as a software developer.