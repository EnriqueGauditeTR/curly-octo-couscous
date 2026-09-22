# Notification

> **Status:** Recommended

## Purpose

Communicate a meaningful status change.

## Anatomy

- Message
- Optional action
- Severity

## When to use

- The user needs to know about a meaningful event outside the immediate interaction.

## When not to use

- Routine information that does not require attention.

## Good example

> - `Your report is ready. View report.`

## Avoid

> - `Hey! Something happened!`

## Accessibility

- Ensure notifications can be announced appropriately without trapping focus. Do not communicate severity by colour alone.

## Localization

- Keep the message self-contained because users may encounter it out of context.

## Figma / Storybook mapping

- Map to Toast, Banner, or Notification components and define when each is appropriate.

## Content checklist

- Is this worth interrupting the user?
- Does it explain what happened?
- Is any action clear?
