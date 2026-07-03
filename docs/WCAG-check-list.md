# WCAG check-list (A level)

---
### Tools:
https://www.w3.org/WAI/eval/report-tool/evaluation/audit-sample
Color contrast cheker
LightHouse
---
### TODOs:
- [X] 1.1.1 Non-text Content (A)
- [X] 1.4.1 Use of Color (A)
- [X] 2.1.1 Keyboard (A)
- [X] 2.1.2 No Keyboard Trap (A)
- [X] 2.1.4 Character Key Shortcuts (A)
- [X] 2.4.1 Bypass Blocks (A)
- [X] 2.4.2 Page Titled (A)
- [X] 2.4.3 Focus Order (A)
- [X] 2.4.4 Link Purpose (In Context) (A)
- [X] 3.1.1 Language of Page (A)
- [X] 3.2.1 On Focus (A)
- [X] 3.3.2 Labels or Instructions (A)
- [X] 3.3.7 Redundant Entry (A)
- [X] 4.1.2 Name, Role, Value (A)

---

### 1.1 Text Alternatives
#### 1.1.1 Non-text Content (A)  
* “All non-text content that is presented to the user has a text alternative…”

### 1.4 Distinguishable
#### 1.4.1 Use of Color (A)
* “Color is not used as the only visual means…”

### 2.1.1 Keyboard (A)  
* “All functionality… operable through a keyboard interface…”

### 2.1.2 No Keyboard Trap (A)  
* “If keyboard focus can be moved… focus can be moved away…”

### 2.1.4 Character Key Shortcuts (A)  
* “If a keyboard shortcut is implemented… then at least one… is true.”

### 2.4.1 Bypass Blocks (A)  
* “A mechanism is available to bypass blocks of content…”

### 2.4.2 Page Titled (A)  
* “Web pages have titles that describe topic or purpose.”

### 2.4.3 Focus Order (A)  
* “Focusable components receive focus in an order that preserves meaning…”

### 2.4.4 Link Purpose (In Context) (A)  
* “The purpose of each link can be determined…”

### 3.1 Readable
#### 3.1.1 Language of Page (A)  
* “The default human language… can be programmatically determined.”

### 3.2.1 On Focus (A)  
* “When any user interface component receives focus, it does not initiate a change…”

### 3.3.2 Labels or Instructions (A)  
* “Labels or instructions are provided when content requires user input.”

### 3.3.7 Redundant Entry (A)  
* “Information previously entered… is either…”

### 4.1.2 Name, Role, Value (A)  
* “For all user interface components… the name and role can be programmatically determined…”

---
Among the accessibility criteria (WCAG) you listed, the requirements for **valid tags and semantic structure in the DOM** form the basis for meeting most of them.

They can be divided into three categories: those that **directly require specific tags/attributes**, those that **are based on tag semantics**, and those that **are critically dependent on tag selection** for native functionality.

---

### 1. Criteria that explicitly and strictly require specific tags or attributes in the DOM

-[X] 2.4.2 Page Titled (A)**
* **DOM Requirement:** The `<title>` tag must be present inside the `<head>` element. Without this tag, the page will not pass the automatic accessibility check at all.

-[X] 3.1.1 Language of Page (A)**
* **DOM Requirement:** Requires that the `lang` attribute be present in the top-level `<html>` tag (for example, `<html lang="uk">`). This is necessary so that screen readers can correctly load the speech engines needed to read the content aloud.

-[X] 3.3.2 Labels or Instructions (A)**
* **DOM Requirement:** Input fields must have labels. The most correct way to implement this in the DOM is to use the `<label>` tag with a `for` attribute that is explicitly linked to the `id` of the corresponding `<input>`, `<textarea>`, or `<select>` tag.

-[X] 4.1.2 Name, Role, Value (A)**
* **DOM Requirement:** This is the **primary "DOM criterion"** on the entire list. It requires that assistive technologies (screen readers) be able to clearly identify the name, role, and value of any element. The best and easiest way to meet this requirement is to use **correct semantic HTML tags** (for example, `<button>` instead of `<div>`, `<select>` instead of a custom list of `span` elements, etc.). If the wrong tag is chosen, you have to manually add ARIA attributes (`role="..."`, `aria-checked`, etc.).

---

### 2. Criteria whose fulfillment is directly based on correct tags

-[X] 1.1.1 Non-text Content (A)**
* **DOM Requirement:** Non-text content must have a text alternative. For the `<img>` tag, the `alt` attribute is required. For more complex objects (such as icons in the `<svg>` format), proper nested `<title>` tags or `aria-label` attributes are required.

-[X] 2.4.1 Bypass Blocks (A)**
* **DOM Requirement:** The user must be able to skip repeating blocks (such as the site header or menu). The modern and standard way to implement this in the DOM is to use **HTML5 landmark tags**: `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`. Screen readers allow users to instantly navigate between these tags.

-[X] 2.4.4 Link Purpose (In Context) (A)**
* **DOM Requirement:** Applies exclusively to links—that is, the `<a>` tag. This tag must contain clear text (or alternative text within the tag itself) in the DOM that explains where the link leads, even if it is taken out of the page's context.

---

### 3. Criteria that are functionally dependent on the choice of tags (Native accessibility)

These criteria check the site's behavior, but if incorrect tags are used in the DOM, implementing them becomes extremely difficult:

-[X] 2.1.1 Keyboard (A)** та **2.4.3 Focus Order (A)**
* **DOM Requirement:** All functionality must be accessible via the keyboard, and focus must move logically. Browsers automatically add only certain **native interactive tags** to the keyboard focus (Tab) order: `<a>`, `<button>`, `<input>`, `<textarea>`, `<select>`.
* *Why this is important for the DOM:* If you create a button using the `<div>` or `<span>` tag, it will not receive keyboard focus by default and will not respond to the *Enter* or *Space* keys. This will automatically fail both criteria unless the developer adds the `tabindex="0"` attribute to the DOM and a bunch of JavaScript code to handle key presses.

---