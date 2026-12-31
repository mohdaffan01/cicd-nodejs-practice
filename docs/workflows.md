# GitHub Actions Workflows

## Remote Ubuntu (`remote.yml`)

- **File:** `.github/workflows/remote.yml`
- **Trigger:** `workflow_dispatch` (manual run from the GitHub Actions tab)
- **Runner:** `ubuntu-latest`
- **Action:** `mxschmitt/action-tmate@v3`

### How to run

1. Open the repository on GitHub and go to the **Actions** tab.
2. Select **Remote Ubuntu** from the workflow list.
3. Click **Run workflow** and select the branch.
4. Open the running job logs to connect to the temporary SSH session.
