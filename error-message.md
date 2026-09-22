# Error message

> **Status:** Recommended

## Purpose

Help people understand what went wrong and recover.

## Anatomy

- What happened
- Recovery action

## When to use

- The system cannot complete the user's intended action.

## When not to use

- When the interface can prevent the error or when there is no useful information to add.

## Good example

> - `We couldn't save your changes. Check your connection and try again.`

## Avoid

> - `Something went wrong.`

## Accessibility

- Programmatically associate the error with the relevant control where appropriate. Do not rely on colour alone.

## Localization

- Avoid idioms and blame. Keep the recovery action understandable after translation.

## Figma / Storybook mapping

- Map to inline, page-level, or notification error components.

## Content checklist

- Is the problem specific?
- Is there a useful next step?
- Does the message avoid blaming the user?
