# 0001 · Keep web, app, shared code and backend in one repository

**Task:** [E0.1 · Create the monorepo](../tasks/E0.1-create-the-monorepo.md)

## Context
 
Bookworm is made of four parts:
 
1. A website for desktop and mobile browsers
2. An app for iOS and Android
3. Shared logic both of them need:
   - what a book, shelf or reading session looks like (data types)
   - validation rules (a rating is 1–5, a page number can't exceed the book's page count)
   - how data is fetched and cached
   - the Portuguese and English translations
   - the design tokens (colours, type, spacing)
4. **The backend**: the database schema, its privacy rules, and server functions on Supabase

Almost every feature touches several of these at once. Take a small example, "let readers mark a book as a reread":
 
- a database migration adds a `is_reread` column
- the generated types change to include it
- the shared data hooks read and write it
- the website shows a "Reread" badge and a filter
- the app shows the same badge and filter

If these live in different places, one feature becomes five changes that have to be coordinated, released in the right order, and kept in sync forever.

## Decision
 
I keep everything in one Git repository, organized into separate workspaces:
 
```
apps/web          the website
apps/mobile       the iOS and Android app
packages/shared   logic shared by both apps
packages/config   shared tool configuration
supabase/         database schema, policies and server functions
```
 
Each workspace has its own `package.json`, its own dependencies and its own scripts, so the website never accidentally loads React Native, and the app never loads browser-only code. But they live side by side: a feature that touches all five is one branch, one pull request and one CI run.