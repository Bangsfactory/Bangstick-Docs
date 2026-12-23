# config · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs config



```text
Usage: bangs config <command>
Read and change Bangstick settings.
Commands:
  ai          Read or change AI settings and agents using the Settings validation and revision.
  crawler     Use the existing Settings API for crawler.
  decision-model  Use the existing Settings API for decision model.
  executor    Use the existing Settings API for executor.
  keyboard    Use the existing Settings API for keyboard.
  language    Read or set the display language used by Settings and the desktop.
  local-model  Use the existing Settings API for local model.
  provider    Use the existing Settings API for provider.
  routing     Use the existing Settings API for routing.
  search-index  Use the existing Settings API for search index.
  storage     Use the existing Settings API for storage.
```



## bangs config ai



```text
Usage: bangs config ai <command>
Read or change AI settings and agents using the Settings validation and revision.
Commands:
- `bangs config ai agent-create --name "NAME" --expected-revision "EXPECTED-REVISION"` — Create an agent with the same defaults as Settings.
- `bangs config ai agent-default --agent-id "AGENT-ID" --expected-revision "EXPECTED-REVISION"` — Choose an enabled default agent.
- `bangs config ai agent-remove --agent-id "AGENT-ID" --expected-revision "EXPECTED-REVISION"` — Remove an agent while keeping another enabled agent.
- `bangs config ai agent-rename --agent-id "AGENT-ID" --name "NAME" --expected-revision "EXPECTED-REVISION"` — Change an agent's display name.
- `bangs config ai agents` — List agent IDs, names, and the revision.
- `bangs config ai get` — Read the complete AI configuration and revision.
- `bangs config ai set --expected-revision "EXPECTED-REVISION" --patch "PATCH"` — Patch AI configuration using the Settings validator.
```



## bangs config ai agent-create



```text
Usage: bangs config ai agent-create --name NAME --expected-revision EXPECTED-REVISION [--json JSON]
Create an agent with the same defaults as Settings.
Options:
  --name NAME  Agent display name.
  --expected-revision EXPECTED-REVISION  Revision returned by get or agents.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config ai agent-default



```text
Usage: bangs config ai agent-default --agent-id AGENT-ID --expected-revision EXPECTED-REVISION [--json JSON]
Choose an enabled default agent.
Options:
  --agent-id AGENT-ID  Stable agentId returned by agents.
  --expected-revision EXPECTED-REVISION  Revision returned by get or agents.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config ai agent-remove



```text
Usage: bangs config ai agent-remove --agent-id AGENT-ID --expected-revision EXPECTED-REVISION [--json JSON]
Remove an agent while keeping another enabled agent.
Options:
  --agent-id AGENT-ID  Stable agentId returned by agents.
  --expected-revision EXPECTED-REVISION  Revision returned by get or agents.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config ai agent-rename



```text
Usage: bangs config ai agent-rename --agent-id AGENT-ID --name NAME --expected-revision EXPECTED-REVISION [--json JSON]
Change an agent's display name.
Options:
  --agent-id AGENT-ID  Stable agentId returned by agents.
  --name NAME  Agent display name.
  --expected-revision EXPECTED-REVISION  Revision returned by get or agents.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config ai agents



```text
Usage: bangs config ai agents [--json JSON]
List agent IDs, names, and the revision.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config ai get



```text
Usage: bangs config ai get [--json JSON]
Read the complete AI configuration and revision.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config ai set



```text
Usage: bangs config ai set --expected-revision EXPECTED-REVISION --patch PATCH [--json JSON]
Patch AI configuration using the Settings validator.
Options:
  --expected-revision EXPECTED-REVISION  Revision returned by get or agents.
  --patch PATCH  JSON object of fields to change. Arrays replace the corresponding array.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler



```text
Usage: bangs config crawler <command>
Use the existing Settings API for crawler.
Commands:
- `bangs config crawler cancel` — crawler cancel through the Settings API.
- `bangs config crawler cleanup` — crawler cleanup through the Settings API.
- `bangs config crawler create` — crawler create through the Settings API.
- `bangs config crawler delete` — crawler delete through the Settings API.
- `bangs config crawler lens-collection-delete` — crawler lens_collection_delete through the Settings API.
- `bangs config crawler lens-collection-upsert` — crawler lens_collection_upsert through the Settings API.
- `bangs config crawler lens-export` — crawler lens_export through the Settings API.
- `bangs config crawler lens-extension-configure` — crawler lens_extension_configure through the Settings API.
- `bangs config crawler lens-extension-uninstall` — crawler lens_extension_uninstall through the Settings API.
- `bangs config crawler lens-import` — crawler lens_import through the Settings API.
- `bangs config crawler lens-preview` — crawler lens_preview through the Settings API.
- `bangs config crawler lens-retention` — crawler lens_retention through the Settings API.
- `bangs config crawler lens-rule-delete` — crawler lens_rule_delete through the Settings API.
- `bangs config crawler lens-rule-upsert` — crawler lens_rule_upsert through the Settings API.
- `bangs config crawler lens-snapshot` — crawler lens_snapshot through the Settings API.
- `bangs config crawler list` — crawler list through the Settings API.
- `bangs config crawler operation` — crawler operation through the Settings API.
- `bangs config crawler operations` — crawler operations through the Settings API.
- `bangs config crawler overview` — crawler overview through the Settings API.
- `bangs config crawler queue` — crawler queue through the Settings API.
- `bangs config crawler read` — crawler read through the Settings API.
- `bangs config crawler rebuild` — crawler rebuild through the Settings API.
- `bangs config crawler relevance-classifications` — crawler relevance_classifications through the Settings API.
- `bangs config crawler relevance-feedback` — crawler relevance_feedback through the Settings API.
- `bangs config crawler relevance-models` — crawler relevance_models through the Settings API.
- `bangs config crawler relevance-rollback` — crawler relevance_rollback through the Settings API.
- `bangs config crawler relevance-train` — crawler relevance_train through the Settings API.
- `bangs config crawler retry` — crawler retry through the Settings API.
- `bangs config crawler set-enabled` — crawler set_enabled through the Settings API.
- `bangs config crawler sync` — crawler sync through the Settings API.
- `bangs config crawler update` — crawler update through the Settings API.
```



## bangs config crawler cancel



```text
Usage: bangs config crawler cancel [--payload PAYLOAD] [--json JSON]
crawler cancel through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler cleanup



```text
Usage: bangs config crawler cleanup [--payload PAYLOAD] [--json JSON]
crawler cleanup through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler create



```text
Usage: bangs config crawler create [--payload PAYLOAD] [--json JSON]
crawler create through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler delete



```text
Usage: bangs config crawler delete [--payload PAYLOAD] [--json JSON]
crawler delete through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-collection-delete



```text
Usage: bangs config crawler lens-collection-delete [--payload PAYLOAD] [--json JSON]
crawler lens_collection_delete through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-collection-upsert



```text
Usage: bangs config crawler lens-collection-upsert [--payload PAYLOAD] [--json JSON]
crawler lens_collection_upsert through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-export



```text
Usage: bangs config crawler lens-export [--payload PAYLOAD] [--json JSON]
crawler lens_export through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-extension-configure



```text
Usage: bangs config crawler lens-extension-configure [--payload PAYLOAD] [--json JSON]
crawler lens_extension_configure through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-extension-uninstall



```text
Usage: bangs config crawler lens-extension-uninstall [--payload PAYLOAD] [--json JSON]
crawler lens_extension_uninstall through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-import



```text
Usage: bangs config crawler lens-import [--payload PAYLOAD] [--json JSON]
crawler lens_import through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-preview



```text
Usage: bangs config crawler lens-preview [--payload PAYLOAD] [--json JSON]
crawler lens_preview through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-retention



```text
Usage: bangs config crawler lens-retention [--payload PAYLOAD] [--json JSON]
crawler lens_retention through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-rule-delete



```text
Usage: bangs config crawler lens-rule-delete [--payload PAYLOAD] [--json JSON]
crawler lens_rule_delete through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-rule-upsert



```text
Usage: bangs config crawler lens-rule-upsert [--payload PAYLOAD] [--json JSON]
crawler lens_rule_upsert through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler lens-snapshot



```text
Usage: bangs config crawler lens-snapshot [--payload PAYLOAD] [--json JSON]
crawler lens_snapshot through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler list



```text
Usage: bangs config crawler list [--payload PAYLOAD] [--json JSON]
crawler list through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler operation



```text
Usage: bangs config crawler operation [--payload PAYLOAD] [--json JSON]
crawler operation through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler operations



```text
Usage: bangs config crawler operations [--payload PAYLOAD] [--json JSON]
crawler operations through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler overview



```text
Usage: bangs config crawler overview [--payload PAYLOAD] [--json JSON]
crawler overview through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler queue



```text
Usage: bangs config crawler queue [--payload PAYLOAD] [--json JSON]
crawler queue through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler read



```text
Usage: bangs config crawler read [--payload PAYLOAD] [--json JSON]
crawler read through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler rebuild



```text
Usage: bangs config crawler rebuild [--payload PAYLOAD] [--json JSON]
crawler rebuild through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler relevance-classifications



```text
Usage: bangs config crawler relevance-classifications [--payload PAYLOAD] [--json JSON]
crawler relevance_classifications through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler relevance-feedback



```text
Usage: bangs config crawler relevance-feedback [--payload PAYLOAD] [--json JSON]
crawler relevance_feedback through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler relevance-models



```text
Usage: bangs config crawler relevance-models [--payload PAYLOAD] [--json JSON]
crawler relevance_models through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler relevance-rollback



```text
Usage: bangs config crawler relevance-rollback [--payload PAYLOAD] [--json JSON]
crawler relevance_rollback through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler relevance-train



```text
Usage: bangs config crawler relevance-train [--payload PAYLOAD] [--json JSON]
crawler relevance_train through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler retry



```text
Usage: bangs config crawler retry [--payload PAYLOAD] [--json JSON]
crawler retry through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler set-enabled



```text
Usage: bangs config crawler set-enabled [--payload PAYLOAD] [--json JSON]
crawler set_enabled through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler sync



```text
Usage: bangs config crawler sync [--payload PAYLOAD] [--json JSON]
crawler sync through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config crawler update



```text
Usage: bangs config crawler update [--payload PAYLOAD] [--json JSON]
crawler update through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model



```text
Usage: bangs config decision-model <command>
Use the existing Settings API for decision model.
Commands:
- `bangs config decision-model activate` — decision_model activate through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; activate requires a registered target. Optional: mode (manual, shadow or assist, default shadow); assist requires existing approval. Example: bangs config decision-model activate --payload '{"operationId":"decision-load-01","modelId":"MODEL_ID","mode":"shadow"}'.
- `bangs config decision-model adopt` — decision_model adopt through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; adopt requires a managed Laya target. verify and remove can use the registered legacy model when modelId is omitted. Example: bangs config decision-model adopt --payload '{"operationId":"decision-model-01","modelId":"MODEL_ID"}'.
- `bangs config decision-model download` — decision_model download through the Settings API. Payload fields: This legacy operation returns model_hub_required. Use config local-model resolve and install instead.
- `bangs config decision-model get` — decision_model get through the Settings API. Payload fields: No payload fields are required. Example: bangs config decision-model get --payload '{}'.
- `bangs config decision-model import` — decision_model import through the Settings API. Payload fields: This legacy operation returns model_hub_required. Use config local-model resolve and install instead.
- `bangs config decision-model load` — decision_model load through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; activate requires a registered target. Optional: mode (manual, shadow or assist, default shadow); assist requires existing approval. Example: bangs config decision-model load --payload '{"operationId":"decision-load-01","modelId":"MODEL_ID","mode":"shadow"}'.
- `bangs config decision-model policy` — decision_model policy through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Optional: mode (manual or shadow, default shadow). Requires a loaded model. Example: bangs config decision-model policy --payload '{"operationId":"decision-policy-01","mode":"shadow"}'.
- `bangs config decision-model refresh` — decision_model refresh through the Settings API. Payload fields: No payload fields are required. Example: bangs config decision-model refresh --payload '{}'.
- `bangs config decision-model register` — decision_model register through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores), modelId (catalog target ID from decision-model get). Example: bangs config decision-model register --payload '{"operationId":"decision-register-01","modelId":"MODEL_ID"}'.
- `bangs config decision-model remove` — decision_model remove through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; adopt requires a managed Laya target. verify and remove can use the registered legacy model when modelId is omitted. Example: bangs config decision-model remove --payload '{"operationId":"decision-model-01","modelId":"MODEL_ID"}'.
- `bangs config decision-model test` — decision_model test through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). test requires a loaded model. Example: bangs config decision-model test --payload '{"operationId":"decision-operation-01"}'.
- `bangs config decision-model unload` — decision_model unload through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). test requires a loaded model. Example: bangs config decision-model unload --payload '{"operationId":"decision-operation-01"}'.
- `bangs config decision-model unregister` — decision_model unregister through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores), modelId (catalog target ID from decision-model get). Example: bangs config decision-model unregister --payload '{"operationId":"decision-register-01","modelId":"MODEL_ID"}'.
- `bangs config decision-model update` — decision_model update through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores), modelId (registered target), displayName (1-200 non-control characters). Optional: timeoutSeconds (integer 1-300, default 30), imageInputEnabled (boolean). Example: bangs config decision-model update --payload '{"operationId":"decision-update-01","modelId":"MODEL_ID","displayName":"Decision model","timeoutSeconds":30}'.
- `bangs config decision-model verify` — decision_model verify through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; adopt requires a managed Laya target. verify and remove can use the registered legacy model when modelId is omitted. Example: bangs config decision-model verify --payload '{"operationId":"decision-model-01","modelId":"MODEL_ID"}'.
```



## bangs config decision-model activate



```text
Usage: bangs config decision-model activate [--payload PAYLOAD] [--json JSON]
decision_model activate through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; activate requires a registered target. Optional: mode (manual, shadow or assist, default shadow); assist requires existing approval. Example: bangs config decision-model activate --payload '{"operationId":"decision-load-01","modelId":"MODEL_ID","mode":"shadow"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model adopt



```text
Usage: bangs config decision-model adopt [--payload PAYLOAD] [--json JSON]
decision_model adopt through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; adopt requires a managed Laya target. verify and remove can use the registered legacy model when modelId is omitted. Example: bangs config decision-model adopt --payload '{"operationId":"decision-model-01","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model download



```text
Usage: bangs config decision-model download [--payload PAYLOAD] [--json JSON]
decision_model download through the Settings API. Payload fields: This legacy operation returns model_hub_required. Use config local-model resolve and install instead.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model get



```text
Usage: bangs config decision-model get [--payload PAYLOAD] [--json JSON]
decision_model get through the Settings API. Payload fields: No payload fields are required. Example: bangs config decision-model get --payload '{}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model import



```text
Usage: bangs config decision-model import [--payload PAYLOAD] [--json JSON]
decision_model import through the Settings API. Payload fields: This legacy operation returns model_hub_required. Use config local-model resolve and install instead.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model load



```text
Usage: bangs config decision-model load [--payload PAYLOAD] [--json JSON]
decision_model load through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; activate requires a registered target. Optional: mode (manual, shadow or assist, default shadow); assist requires existing approval. Example: bangs config decision-model load --payload '{"operationId":"decision-load-01","modelId":"MODEL_ID","mode":"shadow"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model policy



```text
Usage: bangs config decision-model policy [--payload PAYLOAD] [--json JSON]
decision_model policy through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Optional: mode (manual or shadow, default shadow). Requires a loaded model. Example: bangs config decision-model policy --payload '{"operationId":"decision-policy-01","mode":"shadow"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model refresh



```text
Usage: bangs config decision-model refresh [--payload PAYLOAD] [--json JSON]
decision_model refresh through the Settings API. Payload fields: No payload fields are required. Example: bangs config decision-model refresh --payload '{}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model register



```text
Usage: bangs config decision-model register [--payload PAYLOAD] [--json JSON]
decision_model register through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores), modelId (catalog target ID from decision-model get). Example: bangs config decision-model register --payload '{"operationId":"decision-register-01","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model remove



```text
Usage: bangs config decision-model remove [--payload PAYLOAD] [--json JSON]
decision_model remove through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; adopt requires a managed Laya target. verify and remove can use the registered legacy model when modelId is omitted. Example: bangs config decision-model remove --payload '{"operationId":"decision-model-01","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model test



```text
Usage: bangs config decision-model test [--payload PAYLOAD] [--json JSON]
decision_model test through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). test requires a loaded model. Example: bangs config decision-model test --payload '{"operationId":"decision-operation-01"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model unload



```text
Usage: bangs config decision-model unload [--payload PAYLOAD] [--json JSON]
decision_model unload through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). test requires a loaded model. Example: bangs config decision-model unload --payload '{"operationId":"decision-operation-01"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model unregister



```text
Usage: bangs config decision-model unregister [--payload PAYLOAD] [--json JSON]
decision_model unregister through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores), modelId (catalog target ID from decision-model get). Example: bangs config decision-model unregister --payload '{"operationId":"decision-register-01","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model update



```text
Usage: bangs config decision-model update [--payload PAYLOAD] [--json JSON]
decision_model update through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores), modelId (registered target), displayName (1-200 non-control characters). Optional: timeoutSeconds (integer 1-300, default 30), imageInputEnabled (boolean). Example: bangs config decision-model update --payload '{"operationId":"decision-update-01","modelId":"MODEL_ID","displayName":"Decision model","timeoutSeconds":30}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config decision-model verify



```text
Usage: bangs config decision-model verify [--payload PAYLOAD] [--json JSON]
decision_model verify through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or underscores). Select modelId from decision-model get; adopt requires a managed Laya target. verify and remove can use the registered legacy model when modelId is omitted. Example: bangs config decision-model verify --payload '{"operationId":"decision-model-01","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config executor



```text
Usage: bangs config executor <command>
Use the existing Settings API for executor.
Commands:
- `bangs config executor catalog` — executor catalog through the Settings API. Payload fields: No payload fields are required. Example: bangs config executor catalog --payload '{}'.
- `bangs config executor lifecycle` — executor lifecycle through the Settings API. Payload fields: Required: executorId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config executor lifecycle --payload '{"executorId":"EXECUTOR_ID"}'.
- `bangs config executor manage` — executor manage through the Settings API. Payload fields: Required: executorId (string), action (string). Use an action offered by executor lifecycle. Optional: configuration (AI configuration object). Example: bangs config executor manage --payload '{"executorId":"EXECUTOR_ID","action":"install"}'.
- `bangs config executor probe` — executor probe through the Settings API. Payload fields: Required: executorId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config executor probe --payload '{"executorId":"EXECUTOR_ID"}'.
- `bangs config executor transports` — executor transports through the Settings API. Payload fields: No payload fields are required. Example: bangs config executor transports --payload '{}'.
```



## bangs config executor catalog



```text
Usage: bangs config executor catalog [--payload PAYLOAD] [--json JSON]
executor catalog through the Settings API. Payload fields: No payload fields are required. Example: bangs config executor catalog --payload '{}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config executor lifecycle



```text
Usage: bangs config executor lifecycle [--payload PAYLOAD] [--json JSON]
executor lifecycle through the Settings API. Payload fields: Required: executorId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config executor lifecycle --payload '{"executorId":"EXECUTOR_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config executor manage



```text
Usage: bangs config executor manage [--payload PAYLOAD] [--json JSON]
executor manage through the Settings API. Payload fields: Required: executorId (string), action (string). Use an action offered by executor lifecycle. Optional: configuration (AI configuration object). Example: bangs config executor manage --payload '{"executorId":"EXECUTOR_ID","action":"install"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config executor probe



```text
Usage: bangs config executor probe [--payload PAYLOAD] [--json JSON]
executor probe through the Settings API. Payload fields: Required: executorId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config executor probe --payload '{"executorId":"EXECUTOR_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config executor transports



```text
Usage: bangs config executor transports [--payload PAYLOAD] [--json JSON]
executor transports through the Settings API. Payload fields: No payload fields are required. Example: bangs config executor transports --payload '{}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config keyboard



```text
Usage: bangs config keyboard <command>
Use the existing Settings API for keyboard.
Commands:
- `bangs config keyboard capabilities` — keyboard capabilities through the Settings API.
- `bangs config keyboard commands` — keyboard commands through the Settings API.
- `bangs config keyboard get` — keyboard get through the Settings API.
- `bangs config keyboard reset` — keyboard reset through the Settings API.
- `bangs config keyboard update` — keyboard update through the Settings API.
```



## bangs config keyboard capabilities



```text
Usage: bangs config keyboard capabilities [--payload PAYLOAD] [--json JSON]
keyboard capabilities through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config keyboard commands



```text
Usage: bangs config keyboard commands [--payload PAYLOAD] [--json JSON]
keyboard commands through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config keyboard get



```text
Usage: bangs config keyboard get [--payload PAYLOAD] [--json JSON]
keyboard get through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config keyboard reset



```text
Usage: bangs config keyboard reset [--payload PAYLOAD] [--json JSON]
keyboard reset through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config keyboard update



```text
Usage: bangs config keyboard update [--payload PAYLOAD] [--json JSON]
keyboard update through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config language



```text
Usage: bangs config language <command>
Read or set the display language used by Settings and the desktop.
Commands:
- `bangs config language get` — Read the display locale and session revision.
- `bangs config language set --locale "LOCALE" --expected-revision N` — Set a supported display locale without changing other session settings.
```



## bangs config language get



```text
Usage: bangs config language get [--json JSON]
Read the display locale and session revision.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config language set



```text
Usage: bangs config language set --locale LOCALE --expected-revision N [--json JSON]
Set a supported display locale without changing other session settings.
Options:
  --locale LOCALE  ko-KR|en-US|ja-JP|zh-CN|es-ES|fr-FR|de-DE|it-IT|pt-BR|ru-RU
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model



```text
Usage: bangs config local-model <command>
Use the existing Settings API for local model.
Commands:
- `bangs config local-model accept-license` — local_model accept_license through the Settings API. Payload fields: Use operationId and resolutionId. Include runtimePlanId when accepting a reviewed runtime plan. Example: bangs config local-model accept-license --payload '{"operationId":"accept-license-01","resolutionId":"RESOLUTION_ID"}'.
- `bangs config local-model add-target` — local_model add_target through the Settings API. Payload fields: Required: operationId and installationId (strings). Optional: profile (runtime profile object), expectedConfigurationRevision and purpose (strings). Example: bangs config local-model add-target --payload '{"operationId":"add-target-01","installationId":"INSTALLATION_ID"}'.
- `bangs config local-model cancel-install` — local_model cancel_install through the Settings API. Payload fields: Required: operationId (new string), targetOperationId (string identifying the existing download operation). Example: bangs config local-model cancel-install --payload '{"operationId":"download-control-01","targetOperationId":"TARGET_OPERATION_ID"}'.
- `bangs config local-model clear-download-history` — local_model clear_download_history through the Settings API. Payload fields: Required: operationId (string), downloadIds (string array). Example: bangs config local-model clear-download-history --payload '{"operationId":"clear-history-01","downloadIds":["DOWNLOAD_ID"]}'.
- `bangs config local-model diagnostics` — local_model diagnostics through the Settings API. Payload fields: Optional: installationId (string from local-model list). Example: bangs config local-model diagnostics --payload '{"installationId":"INSTALLATION_ID"}'.
- `bangs config local-model engine` — local_model engine through the Settings API.
- `bangs config local-model files` — local_model files through the Settings API. Payload fields: Required: repositoryId (string). Optional: revision (string, default main), format (onnx or safetensors, default onnx), credentialRef (string), offset (integer, default 0), limit (integer, default 128). Example: bangs config local-model files --payload '{"repositoryId":"OWNER/REPOSITORY","revision":"main","format":"onnx","limit":20}'.
- `bangs config local-model hardware` — local_model hardware through the Settings API.
- `bangs config local-model install` — local_model install through the Settings API. Payload fields: Use operationId and resolutionId. Include runtimePlanId when returned by resolve. Optional fields are credentialRef, licenseAcceptanceId, downloadId and purpose. Example: bangs config local-model install --payload '{"operationId":"install-model-01","resolutionId":"RESOLUTION_ID"}'.
- `bangs config local-model list` — local_model list through the Settings API. Payload fields: Optional: recheckRecovery (boolean, default false). Example: bangs config local-model list --payload '{}'.
- `bangs config local-model remove` — local_model remove through the Settings API. Payload fields: Required: request (object containing operationId and installationId strings). Optional inside request: removeModelTargets (boolean); optional at the top level: expectedConfigurationRevision (string). Example: bangs config local-model remove --payload '{"request":{"operationId":"remove-model-01","installationId":"INSTALLATION_ID"}}'.
- `bangs config local-model resolve` — local_model resolve through the Settings API. Payload fields: Supply operationId and either repositoryId or workflowModelId. Set includeRuntime to true for a workflow model and pass the returned resolutionId and runtimePlanId to accept-license and install. Repository queries also accept revision, quantization, primaryFile, credentialRef, purpose, format, recipeId and files. Example: bangs config local-model resolve --payload '{"operationId":"resolve-model-01","workflowModelId":"MODEL_ID_FROM_WORKFLOW_MODELS","includeRuntime":true}'.
- `bangs config local-model retry-install` — local_model retry_install through the Settings API. Payload fields: Required: operationId (new string), targetOperationId (string identifying the existing download operation). Example: bangs config local-model retry-install --payload '{"operationId":"download-control-01","targetOperationId":"TARGET_OPERATION_ID"}'.
- `bangs config local-model search` — local_model search through the Settings API. Payload fields: Optional: query (object with query, repositoryId, quantization, purpose, format strings; compatibleOnly boolean; offset and limit integers), credentialRef (string). The search text is nested at query.query. Example: bangs config local-model search --payload '{"query":{"query":"MODEL_SEARCH","limit":10}}'.
- `bangs config local-model set-purpose` — local_model set_purpose through the Settings API. Payload fields: Required: operationId, installationId, purpose (strings), expectedPurposes (string array copied from local-model list). Example: bangs config local-model set-purpose --payload '{"operationId":"set-purpose-01","installationId":"INSTALLATION_ID","purpose":"download_only","expectedPurposes":[]}'.
- `bangs config local-model start` — local_model start through the Settings API. Payload fields: Required: request (object containing operationId and installationId strings). Optional inside request: profile (runtime profile object). Example: bangs config local-model start --payload '{"request":{"operationId":"start-model-01","installationId":"INSTALLATION_ID"}}'.
- `bangs config local-model status` — local_model status through the Settings API.
- `bangs config local-model stop` — local_model stop through the Settings API. Payload fields: Required: operationId and runtimeInstanceId (strings). Optional: cancelActiveRequests (boolean), preparationOperationId (string). Example: bangs config local-model stop --payload '{"operationId":"stop-model-01","runtimeInstanceId":"RUNTIME_ID"}'.
- `bangs config local-model task` — local_model task through the Settings API.
- `bangs config local-model update-profile` — local_model update_profile through the Settings API. Payload fields: Required: operationId and installationId (strings), profile (complete runtime profile object). Example: bangs config local-model update-profile --payload '{"operationId":"update-profile-01","installationId":"INSTALLATION_ID","profile":{}}'.
- `bangs config local-model voice` — local_model voice through the Settings API.
```



## bangs config local-model accept-license



```text
Usage: bangs config local-model accept-license [--payload PAYLOAD] [--json JSON]
local_model accept_license through the Settings API. Payload fields: Use operationId and resolutionId. Include runtimePlanId when accepting a reviewed runtime plan. Example: bangs config local-model accept-license --payload '{"operationId":"accept-license-01","resolutionId":"RESOLUTION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model add-target



```text
Usage: bangs config local-model add-target [--payload PAYLOAD] [--json JSON]
local_model add_target through the Settings API. Payload fields: Required: operationId and installationId (strings). Optional: profile (runtime profile object), expectedConfigurationRevision and purpose (strings). Example: bangs config local-model add-target --payload '{"operationId":"add-target-01","installationId":"INSTALLATION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model cancel-install



```text
Usage: bangs config local-model cancel-install [--payload PAYLOAD] [--json JSON]
local_model cancel_install through the Settings API. Payload fields: Required: operationId (new string), targetOperationId (string identifying the existing download operation). Example: bangs config local-model cancel-install --payload '{"operationId":"download-control-01","targetOperationId":"TARGET_OPERATION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model clear-download-history



```text
Usage: bangs config local-model clear-download-history [--payload PAYLOAD] [--json JSON]
local_model clear_download_history through the Settings API. Payload fields: Required: operationId (string), downloadIds (string array). Example: bangs config local-model clear-download-history --payload '{"operationId":"clear-history-01","downloadIds":["DOWNLOAD_ID"]}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model diagnostics



```text
Usage: bangs config local-model diagnostics [--payload PAYLOAD] [--json JSON]
local_model diagnostics through the Settings API. Payload fields: Optional: installationId (string from local-model list). Example: bangs config local-model diagnostics --payload '{"installationId":"INSTALLATION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model engine



```text
Usage: bangs config local-model engine [--payload PAYLOAD] [--json JSON]
local_model engine through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model files



```text
Usage: bangs config local-model files [--payload PAYLOAD] [--json JSON]
local_model files through the Settings API. Payload fields: Required: repositoryId (string). Optional: revision (string, default main), format (onnx or safetensors, default onnx), credentialRef (string), offset (integer, default 0), limit (integer, default 128). Example: bangs config local-model files --payload '{"repositoryId":"OWNER/REPOSITORY","revision":"main","format":"onnx","limit":20}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model hardware



```text
Usage: bangs config local-model hardware [--payload PAYLOAD] [--json JSON]
local_model hardware through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model install



```text
Usage: bangs config local-model install [--payload PAYLOAD] [--json JSON]
local_model install through the Settings API. Payload fields: Use operationId and resolutionId. Include runtimePlanId when returned by resolve. Optional fields are credentialRef, licenseAcceptanceId, downloadId and purpose. Example: bangs config local-model install --payload '{"operationId":"install-model-01","resolutionId":"RESOLUTION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model list



```text
Usage: bangs config local-model list [--payload PAYLOAD] [--json JSON]
local_model list through the Settings API. Payload fields: Optional: recheckRecovery (boolean, default false). Example: bangs config local-model list --payload '{}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model remove



```text
Usage: bangs config local-model remove [--payload PAYLOAD] [--json JSON]
local_model remove through the Settings API. Payload fields: Required: request (object containing operationId and installationId strings). Optional inside request: removeModelTargets (boolean); optional at the top level: expectedConfigurationRevision (string). Example: bangs config local-model remove --payload '{"request":{"operationId":"remove-model-01","installationId":"INSTALLATION_ID"}}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model resolve



```text
Usage: bangs config local-model resolve [--payload PAYLOAD] [--json JSON]
local_model resolve through the Settings API. Payload fields: Supply operationId and either repositoryId or workflowModelId. Set includeRuntime to true for a workflow model and pass the returned resolutionId and runtimePlanId to accept-license and install. Repository queries also accept revision, quantization, primaryFile, credentialRef, purpose, format, recipeId and files. Example: bangs config local-model resolve --payload '{"operationId":"resolve-model-01","workflowModelId":"MODEL_ID_FROM_WORKFLOW_MODELS","includeRuntime":true}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model retry-install



```text
Usage: bangs config local-model retry-install [--payload PAYLOAD] [--json JSON]
local_model retry_install through the Settings API. Payload fields: Required: operationId (new string), targetOperationId (string identifying the existing download operation). Example: bangs config local-model retry-install --payload '{"operationId":"download-control-01","targetOperationId":"TARGET_OPERATION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model search



```text
Usage: bangs config local-model search [--payload PAYLOAD] [--json JSON]
local_model search through the Settings API. Payload fields: Optional: query (object with query, repositoryId, quantization, purpose, format strings; compatibleOnly boolean; offset and limit integers), credentialRef (string). The search text is nested at query.query. Example: bangs config local-model search --payload '{"query":{"query":"MODEL_SEARCH","limit":10}}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model set-purpose



```text
Usage: bangs config local-model set-purpose [--payload PAYLOAD] [--json JSON]
local_model set_purpose through the Settings API. Payload fields: Required: operationId, installationId, purpose (strings), expectedPurposes (string array copied from local-model list). Example: bangs config local-model set-purpose --payload '{"operationId":"set-purpose-01","installationId":"INSTALLATION_ID","purpose":"download_only","expectedPurposes":[]}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model start



```text
Usage: bangs config local-model start [--payload PAYLOAD] [--json JSON]
local_model start through the Settings API. Payload fields: Required: request (object containing operationId and installationId strings). Optional inside request: profile (runtime profile object). Example: bangs config local-model start --payload '{"request":{"operationId":"start-model-01","installationId":"INSTALLATION_ID"}}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model status



```text
Usage: bangs config local-model status [--payload PAYLOAD] [--json JSON]
local_model status through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model stop



```text
Usage: bangs config local-model stop [--payload PAYLOAD] [--json JSON]
local_model stop through the Settings API. Payload fields: Required: operationId and runtimeInstanceId (strings). Optional: cancelActiveRequests (boolean), preparationOperationId (string). Example: bangs config local-model stop --payload '{"operationId":"stop-model-01","runtimeInstanceId":"RUNTIME_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model task



```text
Usage: bangs config local-model task [--payload PAYLOAD] [--json JSON]
local_model task through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model update-profile



```text
Usage: bangs config local-model update-profile [--payload PAYLOAD] [--json JSON]
local_model update_profile through the Settings API. Payload fields: Required: operationId and installationId (strings), profile (complete runtime profile object). Example: bangs config local-model update-profile --payload '{"operationId":"update-profile-01","installationId":"INSTALLATION_ID","profile":{}}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config local-model voice



```text
Usage: bangs config local-model voice [--payload PAYLOAD] [--json JSON]
local_model voice through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider



```text
Usage: bangs config provider <command>
Use the existing Settings API for provider.
Commands:
- `bangs config provider auth-methods` — provider auth_methods through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config provider auth-methods --payload '{"connectionId":"CONNECTION_ID"}'.
- `bangs config provider auth-revoke` — provider auth_revoke through the Settings API.
- `bangs config provider auth-start` — provider auth_start through the Settings API.
- `bangs config provider auth-status` — provider auth_status through the Settings API. Payload fields: Required: credentialRef (string from the connection configuration). Example: bangs config provider auth-status --payload '{"credentialRef":"CREDENTIAL_REF"}'.
- `bangs config provider credential-status` — provider credential_status through the Settings API. Payload fields: Required: credentialRef (string from the connection configuration). Example: bangs config provider credential-status --payload '{"credentialRef":"CREDENTIAL_REF"}'.
- `bangs config provider directory` — provider directory through the Settings API.
- `bangs config provider inspect-context` — provider inspect_context through the Settings API. Payload fields: Required: connectionId (string), modelId (string from provider models). Optional: configuration (AI configuration object). Example: bangs config provider inspect-context --payload '{"connectionId":"CONNECTION_ID","modelId":"MODEL_ID"}'.
- `bangs config provider model-catalog` — provider model_catalog through the Settings API. Payload fields: Optional: query (ProviderModelCatalogQuery object), configuration (AI configuration object). Example: bangs config provider model-catalog --payload '{}'.
- `bangs config provider models` — provider models through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config provider models --payload '{"connectionId":"CONNECTION_ID"}'.
- `bangs config provider ollama-delete` — provider ollama_delete through the Settings API. Payload fields: Required: operationId, connectionId, modelId (strings). Optional: configuration (AI configuration object). Example: bangs config provider ollama-delete --payload '{"operationId":"ollama-operation-01","connectionId":"CONNECTION_ID","modelId":"MODEL_ID"}'.
- `bangs config provider ollama-pull` — provider ollama_pull through the Settings API. Payload fields: Required: operationId, connectionId, modelId (strings). Optional: configuration (AI configuration object). Example: bangs config provider ollama-pull --payload '{"operationId":"ollama-operation-01","connectionId":"CONNECTION_ID","modelId":"MODEL_ID"}'.
- `bangs config provider refresh` — provider refresh through the Settings API.
- `bangs config provider test` — provider test through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config provider test --payload '{"connectionId":"CONNECTION_ID"}'.
```



## bangs config provider auth-methods



```text
Usage: bangs config provider auth-methods [--payload PAYLOAD] [--json JSON]
provider auth_methods through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config provider auth-methods --payload '{"connectionId":"CONNECTION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider auth-revoke



```text
Usage: bangs config provider auth-revoke [--payload PAYLOAD] [--json JSON]
provider auth_revoke through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider auth-start



```text
Usage: bangs config provider auth-start [--payload PAYLOAD] [--json JSON]
provider auth_start through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider auth-status



```text
Usage: bangs config provider auth-status [--payload PAYLOAD] [--json JSON]
provider auth_status through the Settings API. Payload fields: Required: credentialRef (string from the connection configuration). Example: bangs config provider auth-status --payload '{"credentialRef":"CREDENTIAL_REF"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider credential-status



```text
Usage: bangs config provider credential-status [--payload PAYLOAD] [--json JSON]
provider credential_status through the Settings API. Payload fields: Required: credentialRef (string from the connection configuration). Example: bangs config provider credential-status --payload '{"credentialRef":"CREDENTIAL_REF"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider directory



```text
Usage: bangs config provider directory [--payload PAYLOAD] [--json JSON]
provider directory through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider inspect-context



```text
Usage: bangs config provider inspect-context [--payload PAYLOAD] [--json JSON]
provider inspect_context through the Settings API. Payload fields: Required: connectionId (string), modelId (string from provider models). Optional: configuration (AI configuration object). Example: bangs config provider inspect-context --payload '{"connectionId":"CONNECTION_ID","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider model-catalog



```text
Usage: bangs config provider model-catalog [--payload PAYLOAD] [--json JSON]
provider model_catalog through the Settings API. Payload fields: Optional: query (ProviderModelCatalogQuery object), configuration (AI configuration object). Example: bangs config provider model-catalog --payload '{}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider models



```text
Usage: bangs config provider models [--payload PAYLOAD] [--json JSON]
provider models through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config provider models --payload '{"connectionId":"CONNECTION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider ollama-delete



```text
Usage: bangs config provider ollama-delete [--payload PAYLOAD] [--json JSON]
provider ollama_delete through the Settings API. Payload fields: Required: operationId, connectionId, modelId (strings). Optional: configuration (AI configuration object). Example: bangs config provider ollama-delete --payload '{"operationId":"ollama-operation-01","connectionId":"CONNECTION_ID","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider ollama-pull



```text
Usage: bangs config provider ollama-pull [--payload PAYLOAD] [--json JSON]
provider ollama_pull through the Settings API. Payload fields: Required: operationId, connectionId, modelId (strings). Optional: configuration (AI configuration object). Example: bangs config provider ollama-pull --payload '{"operationId":"ollama-operation-01","connectionId":"CONNECTION_ID","modelId":"MODEL_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider refresh



```text
Usage: bangs config provider refresh [--payload PAYLOAD] [--json JSON]
provider refresh through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config provider test



```text
Usage: bangs config provider test [--payload PAYLOAD] [--json JSON]
provider test through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional: configuration (AI configuration object). Example: bangs config provider test --payload '{"connectionId":"CONNECTION_ID"}'.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config routing



```text
Usage: bangs config routing <command>
Use the existing Settings API for routing.
Commands:
- `bangs config routing preview` — routing preview through the Settings API.
```



## bangs config routing preview



```text
Usage: bangs config routing preview [--payload PAYLOAD] [--json JSON]
routing preview through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config search-index



```text
Usage: bangs config search-index <command>
Use the existing Settings API for search index.
Commands:
- `bangs config search-index approve-workspace` — search_index approve_workspace through the Settings API.
- `bangs config search-index rebuild` — search_index rebuild through the Settings API.
- `bangs config search-index remove` — search_index remove through the Settings API.
- `bangs config search-index select-semantic-model` — search_index select_semantic_model through the Settings API.
- `bangs config search-index semantic-models` — search_index semantic_models through the Settings API.
- `bangs config search-index settings` — search_index settings through the Settings API.
```



## bangs config search-index approve-workspace



```text
Usage: bangs config search-index approve-workspace [--payload PAYLOAD] [--json JSON]
search_index approve_workspace through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config search-index rebuild



```text
Usage: bangs config search-index rebuild [--payload PAYLOAD] [--json JSON]
search_index rebuild through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config search-index remove



```text
Usage: bangs config search-index remove [--payload PAYLOAD] [--json JSON]
search_index remove through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config search-index select-semantic-model



```text
Usage: bangs config search-index select-semantic-model [--payload PAYLOAD] [--json JSON]
search_index select_semantic_model through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config search-index semantic-models



```text
Usage: bangs config search-index semantic-models [--payload PAYLOAD] [--json JSON]
search_index semantic_models through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config search-index settings



```text
Usage: bangs config search-index settings [--payload PAYLOAD] [--json JSON]
search_index settings through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config storage



```text
Usage: bangs config storage <command>
Use the existing Settings API for storage.
Commands:
- `bangs config storage cancel-measure` — storage cancel_measure through the Settings API.
- `bangs config storage execute` — storage execute through the Settings API.
- `bangs config storage export` — storage export through the Settings API.
- `bangs config storage measure` — storage measure through the Settings API.
- `bangs config storage plan` — storage plan through the Settings API.
- `bangs config storage snapshot` — storage snapshot through the Settings API.
- `bangs config storage update` — storage update through the Settings API.
```



## bangs config storage cancel-measure



```text
Usage: bangs config storage cancel-measure [--payload PAYLOAD] [--json JSON]
storage cancel_measure through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config storage execute



```text
Usage: bangs config storage execute [--payload PAYLOAD] [--json JSON]
storage execute through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config storage export



```text
Usage: bangs config storage export [--payload PAYLOAD] [--json JSON]
storage export through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config storage measure



```text
Usage: bangs config storage measure [--payload PAYLOAD] [--json JSON]
storage measure through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config storage plan



```text
Usage: bangs config storage plan [--payload PAYLOAD] [--json JSON]
storage plan through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config storage snapshot



```text
Usage: bangs config storage snapshot [--payload PAYLOAD] [--json JSON]
storage snapshot through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs config storage update



```text
Usage: bangs config storage update [--payload PAYLOAD] [--json JSON]
storage update through the Settings API.
Options:
  --payload PAYLOAD  JSON request for the selected Settings operation. Field names and nesting are operation-specific; see its help. The Settings API validates the request.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
