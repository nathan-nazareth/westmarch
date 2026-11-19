# Riddle Generator

Automatically generates Tolkien-themed riddles using LLMs, following the exact style of existing riddles in `data/riddles.md`.

## Usage

```bash
bun run riddle
```

## Prerequisites

The riddle generator requires an LLM API key. Supported providers:

| Provider | Environment Variable | Default Model |
|----------|---------------------|---------------|
| OpenAI | `OPENAI_API_KEY` | `gpt-4o-mini` |
| Anthropic | `ANTHROPIC_API_KEY` | `claude-3-5-haiku-20241022` |
| Google | `GEMINI_API_KEY` | Uses `RIDDLE_MODEL` |

### Setting the API Key

**OpenAI:**
```bash
export OPENAI_API_KEY=sk-your-openai-key
```

**Anthropic:**
```bash
export ANTHROPIC_API_KEY=sk-ant-your-key
```

**Google:**
```bash
export GEMINI_API_KEY=AIza-your-key
```

## Scheduling

### Cron (every 15 minutes)

```bash
# Add to crontab (crontab -e)
*/15 * * * * OPENAI_API_KEY=sk-... /path/to/westmarch/scripts/generate-riddle.cron
```

### Systemd Timer

Edit the service file to set your API key and paths, then:

```bash
sudo cp scripts/riddle-generator.{service,timer} /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now riddle-generator.timer
```

### Manual Run

```bash
# Set API key and run
OPENAI_API_KEY=sk-... bun run riddle
```

## Style Requirements

Riddles must follow these rules:

1. **Format:**
   ```markdown
   ### Riddle N

   Four lines of verse, AABB couplets or ABCB ballad meter,
   Specific book facts in each line,
   Archaic language ("hath", "ere", "'twas"),

   *Exact Canonical Name*
   ```

2. **Content:**
   - Subject must be from Tolkien's works (The Hobbit, LOTR, Silmarillion, Letters)
   - No movie inventions or meta references
   - No anachronisms or forced rhymes
   - Answer: exact canonical name (e.g., *Glorfindel*, not *Glorfindel of Gondolin*)

3. **Verse:**
   - 4-8 rhymed lines
   - Each line references a specific book fact
   - Use archaic voice

## Validation

The generator validates:
- ✅ Header: `### Riddle N` (N = current count + 1)
- ✅ 4-8 verse lines with rhyme
- ✅ Answer line: `*Name*`
- ✅ Subject exists in Tolkien's books
- ✅ No movie content or anachronisms

If validation fails, the riddle is NOT appended and an error is logged.

## Example

```bash
$ bun run riddle
Generating riddle #155...
✓ Added Riddle 155: *Telchar*
```

## API Call Structure

The LLM receives:
- Current riddle count
- Next riddle number
- Last 5 riddles for style reference
- Detailed style instructions

The expected output is plain markdown matching the existing format.

## Troubleshooting

**No API key error:**
```
Error: No API key found. Set OPENAI_API_KEY, ANTHROPIC_API_KEY, or GEMINI_API_KEY.
```
→ Set one of the environment variables above.

**Invalid riddle format:**
The generator validates the output. If an invalid riddle is generated, it won't be appended and you'll see an error message.

**Rate limiting:**
If you hit rate limits, wait and retry, or use a different model via `RIDDLE_MODEL` environment variable.