# decision · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs decision



```text
Usage: bangs decision <command>
Decision model: choose (text), inspect (app UI), vision (screenshot) return a choice only; route recommends command help. These commands do not execute UI actions.
Commands:
  choose      Choose using supplied text; returns choice/probabilities without executing actions. Example: bangs decision choose 'Which action?' 'Read notes.txt' read 'Read file' edit 'Edit file'. Use -- before QUESTION for values starting with '-'.
  inspect     Read one compact inspect page into STATE, then choose from your options; no execution or loop. If inspection_has_more, use --cursor next_cursor; unseen content is unknown. Returns choice/probabilities, inspect_ref and timings. Example: bangs decision inspect 'Browser/1' 'Next step?' 'Search for cats' input 'Enter query' submit 'Submit filled query'.
  route       Find command help for the current next step. Read-only; never executes it. Use known commands directly.
  vision      Capture TARGET once and choose; no actions or loop. Default scale 0.5; --scale 1 for small text. Text-only models use one inspect page and report observation_mode=inspect, not visual evidence. Unknown image support or capture/model failures return an error. Returns choice/probabilities, observation reference and timings. Example: bangs decision vision 'Browser/1' 'Which move?' 'Clear a line' left 'Move left' right 'Move right'.
```



## bangs decision choose



```text
Usage: bangs decision choose QUESTION STATE KEY DESC [KEY DESC ...] [--json JSON]
Choose using supplied text; returns choice/probabilities without executing actions. Example: bangs decision choose 'Which action?' 'Read notes.txt' read 'Read file' edit 'Edit file'. Use -- before QUESTION for values starting with '-'.
Arguments:
  QUESTION  The question or decision instruction for this call.
  STATE  Text to judge. Include only the context needed to answer the question.
  KEY DESC [KEY DESC ...]  2-26 unique KEY DESC pairs (Laya: up to 32); quote spaces. Direct JSON: [{id,description}]. Short descriptions; model token/byte limits also apply. Probabilities use these IDs.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs decision inspect



```text
Usage: bangs decision inspect TARGET QUESTION STATE KEY DESC [KEY DESC ...] [--cursor CURSOR] [--maxchars N] [--json JSON]
Read one compact inspect page into STATE, then choose from your options; no execution or loop. If inspection_has_more, use --cursor next_cursor; unseen content is unknown. Returns choice/probabilities, inspect_ref and timings. Example: bangs decision inspect 'Browser/1' 'Next step?' 'Search for cats' input 'Enter query' submit 'Submit filled query'.
Arguments:
  TARGET  Exact running app target from bangs ps; never active/latest, a file path or URL.
  QUESTION  The question or decision instruction for this call.
  STATE  Text to judge. Include only the context needed to answer the question.
  KEY DESC [KEY DESC ...]  2-26 unique KEY DESC pairs (Laya: up to 32); quote spaces. Direct JSON: [{id,description}]. Short descriptions; model token/byte limits also apply. Probabilities use these IDs.
Options:
  --cursor CURSOR  Optional next_cursor from the previous result for the same target. Omit for a fresh inspection.
  --maxchars N  512..16000  Inspection page character budget, not tokens (default 6000). Model input limits still apply.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs decision route



```text
Usage: bangs decision route --intent INTENT [--parent PARENT] [--json JSON]
Find command help for the current next step. Read-only; never executes it. Use known commands directly.
Options:
  --intent INTENT  Current next-step goal. Do not include secrets or full documents.
  --parent PARENT  Canonical command path, such as bangs or bangs search.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs decision vision



```text
Usage: bangs decision vision TARGET QUESTION STATE KEY DESC [KEY DESC ...] [--scale 0.1..1] [--json JSON]
Capture TARGET once and choose; no actions or loop. Default scale 0.5; --scale 1 for small text. Text-only models use one inspect page and report observation_mode=inspect, not visual evidence. Unknown image support or capture/model failures return an error. Returns choice/probabilities, observation reference and timings. Example: bangs decision vision 'Browser/1' 'Which move?' 'Clear a line' left 'Move left' right 'Move right'.
Arguments:
  TARGET  Exact running application target from bangs ps, including Browser or internal apps. Never active/latest, a file path or URL. Captures its current viewport once.
  QUESTION  The question or decision instruction for this call.
  STATE  Text to judge. Include only the context needed to answer the question.
  KEY DESC [KEY DESC ...]  2-26 unique KEY DESC pairs (Laya: up to 32); quote spaces. Direct JSON: [{id,description}]. Short descriptions; model token/byte limits also apply. Probabilities use these IDs.
Options:
  --scale 0.1..1  Image width and height multiplier, 0.1..1 (default 0.5). If small text is unclear, retry with --scale 1; do not guess.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
