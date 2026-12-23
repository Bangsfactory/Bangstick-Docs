# Validate a local AI workflow before running it

Check an existing .bflow document for missing models, ports and inputs before spending compute time.

> Can this machine run my workflow? List missing dependencies first.

## Check the graph

In Workflow Studio, inspect the graph and check unsaved edits. Replace PROJECT.bflow with the saved document. Use a session ID instead when validating a live draft.

```bash
bangs workflow sessions
bangs workflow models
bangs workflow validate --file "PROJECT.bflow"
```

Resolve missing inputs or unavailable models first. Check the model’s license, download size and device requirements before installing anything.

## Run once when ready

When the graph passes validation and the run is authorized, use one operation. If the connection drops, inspect the history before starting another job.

```bash
bangs workflow run --file "PROJECT.bflow" --wait
bangs workflow history --file "PROJECT.bflow"
```

Use the returned path to inspect the actual output. A saved workflow is the recipe, while the generated assets are separate files.
