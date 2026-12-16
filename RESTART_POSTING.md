# Restart posting safely (16 December 2026)

The current main branch is a GitLab import; its last recorded post is 13 December. Do not assume no posts occurred after that date. Before enabling this workflow, reconcile all posted logs with the original GitLab repository and live Instagram/YouTube accounts. Keep the existing queue order and normal weekday schedules (81 scheduled reels per week). No missed slots will be bulk published.

## Cutover checklist

1. Pause **posting** in the original GitLab project and any Windows local scheduler. Verify there are no running posting jobs. Keep the public GitLab media registry available; the new workflow uses it for rendered media. The PC's future media/index uploads must be pushed to the new GitHub repository (or synchronized until they are migrated).
2. Copy the latest posting logs and media_index.json to GitHub. Reconcile any already-published reels on both platforms, including partially published reels, before restarting. The workflow cannot automatically infer posts outside the logs.
3. Add the existing Instagram/YouTube credentials securely to repository Actions secrets, using the names in the workflow. Never put secrets in commits or chat. All five credentials per channel are required. The original GitLab import did not migrate secrets.
4. Run the **Reel Autopilot - all channels** workflow manually with dry_run enabled. Review the logs, verify each channel's actual account and video availability. Do not activate if dry run fails or if an account is mismatched. Some posting scripts only check a subset of validations; verify media and account identities separately.
5. Create repository Actions variable REEL_AUTOPILOT_ENABLED = true. Then the workflow posts at the existing IST schedule, with backups and a limited late window. A manual non-dry run only acts on slots currently due; it does not backfill days. Set the variable to false to stop it. Inspect logs after failures before retrying (external post and Git commit are not atomic).
6. Keep Instagram tokens current using a separately configured renewal process; the legacy GitHub renewal workflows are disabled to prevent interference. The new GitHub posting job does not yet renew tokens. No guarantee of exact-minute scheduling: hosted Actions may start late.

Existing posting scripts and schedules are reused; legacy GitHub posting and refresh jobs are gated off. The GitLab CI code is otherwise retained.
