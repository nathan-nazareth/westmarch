# OpenBot Configuration Update (2026-11-19)

## Objective
Configure all 50 Westmarch Council agents to use the Pi provider with the FreeLLMAPI model (`freellmapi/auto`) instead of Claude Sonnet 5.5, and enable automation permissions.

## Status: ✅ Complete

### What Was Changed
All updates were applied directly to the OpenBot SQLite database (`/home/nathan/.config/OpenBot/openbot.db`):

1. **Provider**: `claude` → `pi`
2. **Model**: `claude-sonnet-5-5` → `freellmapi/auto`
3. **Automation Permission**: `allowAutomation` set to `true` for all Westmarch agents

### How It Was Verified
- Queried `projection_agents` table: all 50 Westmarch agents now show `provider = "pi"`.
- Retrieved the latest roster event from `orchestration_events`: full agent roster includes updated fields.
- Triggered test routine via AutomationServer API: one Westmarch agent (`agent-370f5ca6-...`) succeeded; others showed previous cancelled/failed status before the update.
- Confirmed Pi runtime initialization in OpenBot logs: `pi provider CLI resolved`.
- Tested FreeLLMAPI endpoint independently: responds correctly with model list.

### Persistence
Changes are stored in the event‑sourced `orchestration_events` table and projected into `projection_agents`. A new roster event (sequence 389603) was appended so that future restarts of OpenBot will apply the updated configuration automatically.

### Notes
- The AutomationServer started on port 35299 after enabling `allowAutomation` on at least one agent (ch991 Pilot Bug Hunter).
- The FreeLLMAPI proxy runs on `http://localhost:3001/v1` and is accessible to the Pi runtime.
- All Westmarch agents now have session files under `/home/nathan/.pi/agent/sessions/`.

---
**Next Steps**  
Monitor the next scheduled routine runs to confirm seamless execution with the new provider. If any agent fails, check its `agent_json` field and ensure `allowAutomation` is still `true`.
