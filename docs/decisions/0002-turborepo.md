# 0002 · Why I chose Turborepo

**Task:** [E0.1 · Create the monorepo](../tasks/E0.1-create-the-monorepo.md)

## The problem
 
Bookworm is a monorepo ([0001](0001-monorepo.md)) with several packages that depend on each other:
 
```
@bookworm/config ──► @bookworm/shared ──┬──► @bookworm/web
                                        └──► @bookworm/mobile
```
 
Every package has the same commands: `build`, `dev`, `lint`, `typecheck` and `test`. Running them across the whole repository raises three problems that npm alone doesn't solve:
 
1. **Order.** `shared` must be built before `web` and `mobile` can be built or type-checked. `npm run build --workspaces` runs packages in the order they're listed, not the order they depend on each other.
2. **Repeated work.** If I only change the website, there's no reason to rebuild and retest the app. npm runs everything, every time.
3. **CI time.** GitHub Actions will run checks on every push. Running every check for every package, every time, wastes minutes and the free CI quota.

## The decision
 
I use **Turborepo** to run commands across the repository. All its rules live in one small file, `turbo.json`, and the root scripts call it:
 
```json
"build": "turbo run build"
```

## References
 
- [Turborepo: Configuring tasks](https://turborepo.com/docs/crafting-your-repository/configuring-tasks)
- [Turborepo: Caching](https://turborepo.com/docs/crafting-your-repository/caching)
- [Turborepo: Running tasks](https://turborepo.com/docs/crafting-your-repository/running-tasks)