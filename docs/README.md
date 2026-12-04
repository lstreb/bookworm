# 🪱 Bookworm documentation

This folder is the written memory of the project.

## How the documentation is organised

The docs are split by the question they answer:

| Folder                              | Answers                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------ |
| [`decisions/`](decisions/README.md) | Why this technology, this structure, this rule, and what else we considered          |
| [`tasks/`](tasks/)                  | Exactly what was done in each roadmap task, step by step, and how to check it worked |
| [`design/`](design/README.md)       | Screenshots of the prototype that the UI tasks are built from                        |

## Conventions

1. **Docs ship with the code.** A task isn't done until its task document is in the same PR.
2. **One task document per roadmap task**, named after its ID: `tasks/E0.1-create-the-monorepo.md`.
3. **One decision per file**, numbered in order and never renumbered: `decisions/0005-....md`. If a decision is replaced, the old file stays and is marked _Superseded by 00XX_.

## Where things are tracked outside this folder

| What                               | Where                                                       |
| ---------------------------------- | ----------------------------------------------------------- |
| The roadmap                        | [GitHub Issues](https://github.com/lstreb/bookworm/issues)  |
| What's being worked on now         | [Project board](https://github.com/users/lstreb/projects/2) |
| How to install and run the project | The [root README](../README.md)                             |
