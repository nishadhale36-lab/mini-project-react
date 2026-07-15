# WORKFLOW.md

## 1. Feature Selected
We built a React-based **Weather Search Box** component utilizing Material-UI components.
* **Round One Branch:** `feat/searchbox-vague`
* **Round Two Branch:** `feat/searchbox-precise`

---

## 2. Comparative Analysis

| Metric / Dimension | Round One (Vague Prompt) | Round Two (Precise Prompt) |
| :--- | :--- | :--- |
| **Development & Review Time** | **15 minutes** (required manual fixing and debugging) | **5 minutes** (compiled and worked immediately) |
| **Correctness & Compilation** | **Failed to compile.** Omitted crucial React imports. | **Compiled perfectly.** All imports explicitly declared. |
| **Edge Cases Handled** | None. Accepted completely empty inputs and spaces. | Trims input values and displays validation errors. |
| **Accessibility (a11y)** | Ignored. Standard inputs with no ARIA states. | Implemented `aria-invalid` and `aria-label` dynamically. |

---

## 3. Specific Diffs & Code Quality

Comparing the git diffs between the two branches reveals critical code quality differences:

* **Compilation Errors:** The Round One prompt resulted in a component utilizing `useState("")` but forgot to include `import { useState } from "react";` at the top of the file. This caused an immediate runtime crash upon launching Vite.
* **Typo Prop Bugs:** Round One passed `varient="outlined"` to the Material-UI `<TextField>`. Because the Material-UI API expects the spelling `variant`, this created a silent rendering bug. Round Two successfully outputted `variant="outlined"`.
* **Validation & Edge Cases:** In Round One, a user could submit an empty input or multiple spaces (`"   "`), which would falsely log to the console. In Round Two, the form evaluates `city.trim() === ""` to trigger a red error outline and display an on-screen warning message.

---

## 4. AI Mistake Caught & Review Effort

The most glaring AI mistake in Round One was generating React hook code without importing the hook itself, followed by misspelling the Material-UI API props. 

Catching these issues in Round One required manual, active debugging. In contrast, by providing strict constraints in the Round Two prompt, the AI-generated code required zero physical review effort other than simple code verification.