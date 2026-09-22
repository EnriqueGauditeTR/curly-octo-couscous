# Button

> **Status:** Recommended

## Purpose

Trigger an action.

## Anatomy

- Label
- Optional leading/trailing icon
- Interaction state

## When to use

- The user is changing something, submitting something, creating something, or starting an action.

## When not to use

- Navigation to another destination. Use a link for that.

## Good example

> - `Download report`

## Avoid

> - `Continue` when the actual outcome is known

## Accessibility

- The label must communicate the action without relying on the icon. Do not use colour alone to communicate destructive intent.

## Localization

- Keep labels short enough to translate comfortably. Avoid idioms.

## Figma / Storybook mapping

- Map to the visual Button component. Content guidance should live with the component in Storybook.

## Content checklist

- Does the label describe the outcome?
- Is the action distinct from nearby actions?
- Is destructive intent explicit?
