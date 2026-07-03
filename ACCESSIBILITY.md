# Accessibility Statement for CCL 2: Connected World

This statement applies to the content published on the CCL 2: Connected World web application (deployed on the FHSTP Campus Cloud environment). It does not apply to external websites or third-party APIs linked from our platform.

This web application was developed as part of the Creative Code Lab 2 project. It is designed to be used by as many people as possible, including persons with visual, motor, and cognitive disabilities.

**You should be able to:**
* zoom up to 200% without problems or loss of functionality.
* navigate most of the website using just a keyboard (including custom shortcut keys).
- Alt + P (user profile page), Alt + B (add new brew log), Alt + H (home page)
* navigate the website using a modern screen reader (NVDA) thanks to semantic HTML and programmatic SPA route announcements.
* bypass repetitive navigation using a dedicated "Skip to main content" mechanism.

This website is designed to comply with the technical standard for websites and web applications, following **level ‘A’ of the Web Content Accessibility Guidelines (WCAG) version 2.1**.

### Compliance status
This website is **partially compliant** with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. See ‘Non-accessible content’ for more details.

The website was last tested on July 2, 2026.

### Preparation of this statement
This statement was prepared on July 2, 2026.
The statement is based on a comprehensive internal review and DOM audit by the developer, using a combination of manual testing (keyboard-only navigation, VoiceOver/NVDA screen readers) and automated testing against WCAG 4.1.2 and 2.1.1 criteria.

### Feedback
We welcome your feedback on the accessibility of the CCL 2 application. Please let us know if you encounter accessibility barriers:
* **GitLab Issues:** Please open a new issue in the project repository with the tag `accessibility`.

### Compatibility with browsers and assistive technology
The CCL 2 web application is designed to be compatible with the following most used assistive technologies:
* the latest version of Google Chrome, Mozilla Firefox browsers;
* in combination with the latest versions of NVDA (Windows).

### Technical specifications
The accessibility of this application relies on the following technologies to work with the particular combination of web browser and any assistive technologies installed on your computer:
* HTML (Semantic structural tags)
* WAI-ARIA (Specifically `aria-live`, `aria-label`, and `aria-describedby`)
* CSS (Tailwind CSS for visual hidden elements like `.sr-only`)
* JavaScript (React.js and Radix UI primitives)

### Non-accessible content
Despite our best efforts to ensure the accessibility of the CCL 2 application, we are aware of some limitations inherent to Single Page Applications (SPAs) and custom UI components. Below is a description of known limitations and potential solutions. Please open a GitLab issue if you encounter a barrier not listed below.

**Known limitations for the CCL 2 website:**

1. **Dynamic Page Transitions (SPA Routing):** * *Issue:* Because this is a React Single Page Application, navigating between routes (e.g., from Dashboard to Add Brew Log) does not trigger a native browser page reload.
    * *Solution applied:* We have implemented a global `RouteAnnouncer` component using an `aria-live="polite"` region to programmatically announce page changes. However, on older screen readers or during rapid navigation, these announcements might occasionally be skipped due to race conditions.
2. **`Custom Input Controls (Taste Rating Slider):**
    * *Issue:* The taste rating slider in the "Add Brew Log" form relies on custom Radix UI components. While it is keyboard navigable (using Arrow keys), certain screen readers might not immediately read the numeric value change out loud as the user drags the handle.
3. **Toast Notifications (Error Handling):**
    * *Issue:*  Asynchronous success or error notifications (Toasts) that appear after actions such as deleting a brewing record are not announced by screen readers. Users who use screen reader software will not hear a message indicating that the record was successfully created or that an error occurred.
4. **Keyboard Shortcuts:**
    * *Issue:* We provide global keyboard shortcuts (e.g., `Alt + P` for Profile, `Alt + H` for Home). While `event.preventDefault()` is used to prevent triggering browser defaults (like the Print menu), some specific browser configurations or heavy assistive tech overlays might intercept these commands.