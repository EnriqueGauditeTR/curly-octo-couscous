# Foundations

## 1. Clarity before cleverness

Write so people can understand what is happening and what they can do next.

**Prefer:** `Save changes`

**Avoid:** `Lock it in`

Friendly does not mean vague. Informal does not mean imprecise.

## 2. Content is part of the interaction

Words are interface components.

A button, error, label, empty state, confirmation, notification, and heading all shape behaviour. Design them alongside the visual and interaction model.

## 3. Start with the user's task

Ask:

- What is the user trying to do?
- What do they need to know?
- What decision are they making?
- What could go wrong?
- What should happen next?

Then write the minimum content needed to support that task.

## 4. Make actions obvious

Button and link labels should tell people what will happen.

**Prefer:** `Download report`

**Avoid:** `Continue`

when the outcome is known.

## 5. Explain consequences

For consequential actions, name the result.

**Prefer:** `Delete project`

**Avoid:** `Confirm`

## 6. Design the edge cases

Loading, empty, error, success, permission, offline, first-use, and no-results states are part of the experience, not afterthoughts.

## 7. One concept, one term

If the product calls something a `Project`, do not casually call it a `Workspace` or `Initiative` elsewhere unless those are genuinely different concepts.

Keep important terminology in a single source of truth.

## 8. Voice and tone

### Our voice

We are:

- Friendly
- Clear
- Human
- Informative
- Respectful
- Calm
- Helpful

We are not:

- Corporate
- Overly formal
- Cute for the sake of being cute
- Jargon-heavy
- Blaming
- Overly enthusiastic

### Tone changes with the moment

| Situation | Tone | Example |
|---|---|---|
| Routine task | Friendly and direct | `Add an address` |
| Education | Patient and conversational | `Here's what this setting does.` |
| Error | Calm and practical | `We couldn't save your changes. Try again.` |
| Warning | Clear and serious | `This will permanently delete the project.` |
| Success | Warm but restrained | `Your changes are saved.` |
| Permission | Helpful, never blaming | `You need editor access to make this change.` |

### Friendly writing

Use contractions when appropriate:

- `You'll`
- `You'll need`
- `We're`
- `It's`
- `Can't`

Use natural phrasing.

**Prefer:** `You can change this later.`

**Avoid:** `Users may modify this setting at a later time.`

### Don't overdo personality

A little personality can make an experience feel human. It should never make the meaning harder to understand.

**Good:** `You're all set.`

**Not good:** `Woohoo! You've absolutely crushed it!!!`

## 9. Plain language

Prefer familiar words.

| Prefer | Avoid |
|---|---|
| Use | Utilize |
| Help | Facilitate |
| Start | Commence |
| About | Regarding |
| Show | Display |
| Buy | Purchase |

Use technical terminology when users need it. Explain it when they do not.

## 10. Active voice

**Prefer:** `We couldn't save your changes.`

**Avoid:** `Your changes could not be saved.`

Passive voice is fine when the actor is unknown or irrelevant.

## 11. Sentence case

Use sentence case for headings, labels, buttons, and messages unless the product has a documented exception.

## 12. Accessibility

Content should make sense without relying on colour, position, or visual appearance alone.

Check that:

- Headings describe their sections
- Buttons describe actions
- Links describe destinations
- Errors explain the problem and next step
- Images have appropriate alternative text
- Decorative images are not over-described
- Instructions remain understandable without visual context
- Reading order is logical

## 13. Localization

Write for translation from the beginning.

Avoid:

- Idioms
- Culture-specific jokes
- Ambiguous dates
- Unnecessary gender assumptions
- Text embedded in images
- Concatenated sentences that depend on English grammar
- Metaphors that do not travel well

Translation is part of experience design, not just a production step.

## 14. Content hierarchy

A useful hierarchy is:

1. **Orientation** — Where am I?
2. **Purpose** — What is this for?
3. **Action** — What can I do?
4. **Support** — What do I need to know?
5. **Recovery** — What happens if something goes wrong?

## 15. Content quality check

Before shipping, ask:

### Clarity
- Can someone understand this without internal knowledge?
- Is the important information easy to find?
- Can we remove anything?

### Action
- Is the next step clear?
- Does the action label describe the outcome?

### Consistency
- Does this use existing terminology?
- Does an existing pattern already solve this?

### Accessibility
- Does the message work without visual cues?
- Can assistive technology users understand it?

### Inclusion
- Are we making assumptions about the person using the product?
- Could language or cultural context change the interpretation?

### Risk
- Could misunderstanding create financial, privacy, legal, safety, or irreversible consequences?
