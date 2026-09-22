# Form field

> **Status:** Recommended

## Purpose

Help people provide the right information with as little friction as possible.

## Anatomy

- Label
- Input
- Optional helper text
- Validation or error

## When to use

- The system needs structured information from the user.

## When not to use

- When information can be inferred safely or collected another way.

## Good example

> - **Postal code** — `A1A 1A1`

## Avoid

> - `Enter correctly`

## Accessibility

- Labels must be programmatically associated with controls. Errors should identify the affected field and explain how to fix it.

## Localization

- Give format examples that work for the target locale. Avoid embedding locale-specific assumptions in generic guidance.

## Figma / Storybook mapping

- Map label, input, helper, and error states to their corresponding visual components.

## Content checklist

- Is the label always visible?
- Are requirements clear before submission?
- Can the user recover from invalid input?
