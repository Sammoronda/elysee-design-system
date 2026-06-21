# shadcn Studio — Theme Tuning Workflow

Theme tuning workflow: open shadcn-studio.com, paste token values from the relevant theme CSS file (`registry/themes/crm-dark.css`, `investor-navy.css`, or `dd-cyan.css`), adjust in the visual editor, export the CSS, and save the result back here.

After updating a theme file, commit with `git commit -m "chore: update [theme-name] tokens"` and all three portals can pull the update via `npx shadcn add @elysee/[theme-name]`.
