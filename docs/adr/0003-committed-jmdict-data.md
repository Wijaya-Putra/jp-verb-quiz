# Committed JMdict-generated data with hand-curated overrides

A script builds the Word data from one pinned JMdict version and commits the output to the repo (about 10–20 MB). Hand-curated data (JLPT Levels, notes, meaning fixes, Example Sentences) is applied on top of the JMdict data as overrides, so a new JMdict version never erases a hand fix. Committed data means the build needs no network, the same input always gives the same output, and every data change is reviewable in a diff.

## Consequences

- To update JMdict, change the pinned version, run the script and review the diff.
- Never edit the generated files by hand; edit the overrides.
