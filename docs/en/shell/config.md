# bangs config

Read and change individual settings sections. Keep the current revision for change checks.

```bash
bangs config --help
```



## Reference



### config


| Command | Access | Purpose |
| --- | --- | --- |
| [`config`](../../../reference/config.md#bangs-config) | See help | Read and change Bangstick settings. |



### config ai


| Command | Access | Purpose |
| --- | --- | --- |
| [`config ai`](../../../reference/config.md#bangs-config-ai) | See help | Read or change AI settings and agents using the Settings validation and revision. |
| [`config ai agent-create`](../../../reference/config.md#bangs-config-ai-agent-create) | See help | Create an agent with the same defaults as Settings. |
| [`config ai agent-default`](../../../reference/config.md#bangs-config-ai-agent-default) | See help | Choose an enabled default agent. |
| [`config ai agent-remove`](../../../reference/config.md#bangs-config-ai-agent-remove) | See help | Remove an agent while keeping another enabled agent. |
| [`config ai agent-rename`](../../../reference/config.md#bangs-config-ai-agent-rename) | See help | Change an agent's display name. |
| [`config ai agents`](../../../reference/config.md#bangs-config-ai-agents) | See help | List agent IDs, names, and the revision. |
| [`config ai get`](../../../reference/config.md#bangs-config-ai-get) | See help | Read the complete AI configuration and revision. |
| [`config ai set`](../../../reference/config.md#bangs-config-ai-set) | See help | Patch AI configuration using the Settings validator. |



### config crawler


| Command | Access | Purpose |
| --- | --- | --- |
| [`config crawler`](../../../reference/config.md#bangs-config-crawler) | See help | Use the existing Settings API for crawler. |
| [`config crawler cancel`](../../../reference/config.md#bangs-config-crawler-cancel) | See help | crawler cancel through the Settings API. |
| [`config crawler cleanup`](../../../reference/config.md#bangs-config-crawler-cleanup) | See help | crawler cleanup through the Settings API. |
| [`config crawler create`](../../../reference/config.md#bangs-config-crawler-create) | See help | crawler create through the Settings API. |
| [`config crawler delete`](../../../reference/config.md#bangs-config-crawler-delete) | See help | crawler delete through the Settings API. |
| [`config crawler lens-collection-delete`](../../../reference/config.md#bangs-config-crawler-lens-collection-delete) | See help | crawler lens_collection_delete through the Settings API. |
| [`config crawler lens-collection-upsert`](../../../reference/config.md#bangs-config-crawler-lens-collection-upsert) | See help | crawler lens_collection_upsert through the Settings API. |
| [`config crawler lens-export`](../../../reference/config.md#bangs-config-crawler-lens-export) | See help | crawler lens_export through the Settings API. |
| [`config crawler lens-extension-configure`](../../../reference/config.md#bangs-config-crawler-lens-extension-configure) | See help | crawler lens_extension_configure through the Settings API. |
| [`config crawler lens-extension-uninstall`](../../../reference/config.md#bangs-config-crawler-lens-extension-uninstall) | See help | crawler lens_extension_uninstall through the Settings API. |
| [`config crawler lens-import`](../../../reference/config.md#bangs-config-crawler-lens-import) | See help | crawler lens_import through the Settings API. |
| [`config crawler lens-preview`](../../../reference/config.md#bangs-config-crawler-lens-preview) | See help | crawler lens_preview through the Settings API. |
| [`config crawler lens-retention`](../../../reference/config.md#bangs-config-crawler-lens-retention) | See help | crawler lens_retention through the Settings API. |
| [`config crawler lens-rule-delete`](../../../reference/config.md#bangs-config-crawler-lens-rule-delete) | See help | crawler lens_rule_delete through the Settings API. |
| [`config crawler lens-rule-upsert`](../../../reference/config.md#bangs-config-crawler-lens-rule-upsert) | See help | crawler lens_rule_upsert through the Settings API. |
| [`config crawler lens-snapshot`](../../../reference/config.md#bangs-config-crawler-lens-snapshot) | See help | crawler lens_snapshot through the Settings API. |
| [`config crawler list`](../../../reference/config.md#bangs-config-crawler-list) | See help | crawler list through the Settings API. |
| [`config crawler operation`](../../../reference/config.md#bangs-config-crawler-operation) | See help | crawler operation through the Settings API. |
| [`config crawler operations`](../../../reference/config.md#bangs-config-crawler-operations) | See help | crawler operations through the Settings API. |
| [`config crawler overview`](../../../reference/config.md#bangs-config-crawler-overview) | See help | crawler overview through the Settings API. |
| [`config crawler queue`](../../../reference/config.md#bangs-config-crawler-queue) | See help | crawler queue through the Settings API. |
| [`config crawler read`](../../../reference/config.md#bangs-config-crawler-read) | See help | crawler read through the Settings API. |
| [`config crawler rebuild`](../../../reference/config.md#bangs-config-crawler-rebuild) | See help | crawler rebuild through the Settings API. |
| [`config crawler relevance-classifications`](../../../reference/config.md#bangs-config-crawler-relevance-classifications) | See help | crawler relevance_classifications through the Settings API. |
| [`config crawler relevance-feedback`](../../../reference/config.md#bangs-config-crawler-relevance-feedback) | See help | crawler relevance_feedback through the Settings API. |
| [`config crawler relevance-models`](../../../reference/config.md#bangs-config-crawler-relevance-models) | See help | crawler relevance_models through the Settings API. |
| [`config crawler relevance-rollback`](../../../reference/config.md#bangs-config-crawler-relevance-rollback) | See help | crawler relevance_rollback through the Settings API. |
| [`config crawler relevance-train`](../../../reference/config.md#bangs-config-crawler-relevance-train) | See help | crawler relevance_train through the Settings API. |
| [`config crawler retry`](../../../reference/config.md#bangs-config-crawler-retry) | See help | crawler retry through the Settings API. |
| [`config crawler set-enabled`](../../../reference/config.md#bangs-config-crawler-set-enabled) | See help | crawler set_enabled through the Settings API. |
| [`config crawler sync`](../../../reference/config.md#bangs-config-crawler-sync) | See help | crawler sync through the Settings API. |
| [`config crawler update`](../../../reference/config.md#bangs-config-crawler-update) | See help | crawler update through the Settings API. |



### config decision-model


| Command | Access | Purpose |
| --- | --- | --- |
| [`config decision-model`](../../../reference/config.md#bangs-config-decision-model) | See help | Use the existing Settings API for decision model. |
| [`config decision-model activate`](../../../reference/config.md#bangs-config-decision-model-activate) | See help | decision_model activate through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model adopt`](../../../reference/config.md#bangs-config-decision-model-adopt) | See help | decision_model adopt through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model download`](../../../reference/config.md#bangs-config-decision-model-download) | See help | decision_model download through the Settings API. Payload fields: This legacy operation returns model_hub_required. Use config… |
| [`config decision-model get`](../../../reference/config.md#bangs-config-decision-model-get) | See help | decision_model get through the Settings API. Payload fields: No payload fields are required. Example: bangs config… |
| [`config decision-model import`](../../../reference/config.md#bangs-config-decision-model-import) | See help | decision_model import through the Settings API. Payload fields: This legacy operation returns model_hub_required. Use config… |
| [`config decision-model load`](../../../reference/config.md#bangs-config-decision-model-load) | See help | decision_model load through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model policy`](../../../reference/config.md#bangs-config-decision-model-policy) | See help | decision_model policy through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model refresh`](../../../reference/config.md#bangs-config-decision-model-refresh) | See help | decision_model refresh through the Settings API. Payload fields: No payload fields are required. Example: bangs config… |
| [`config decision-model register`](../../../reference/config.md#bangs-config-decision-model-register) | See help | decision_model register through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model remove`](../../../reference/config.md#bangs-config-decision-model-remove) | See help | decision_model remove through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model test`](../../../reference/config.md#bangs-config-decision-model-test) | See help | decision_model test through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model unload`](../../../reference/config.md#bangs-config-decision-model-unload) | See help | decision_model unload through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model unregister`](../../../reference/config.md#bangs-config-decision-model-unregister) | See help | decision_model unregister through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens… |
| [`config decision-model update`](../../../reference/config.md#bangs-config-decision-model-update) | See help | decision_model update through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |
| [`config decision-model verify`](../../../reference/config.md#bangs-config-decision-model-verify) | See help | decision_model verify through the Settings API. Payload fields: Required: operationId (8-100 ASCII letters, digits, hyphens or… |



### config executor


| Command | Access | Purpose |
| --- | --- | --- |
| [`config executor`](../../../reference/config.md#bangs-config-executor) | See help | Use the existing Settings API for executor. |
| [`config executor catalog`](../../../reference/config.md#bangs-config-executor-catalog) | See help | executor catalog through the Settings API. Payload fields: No payload fields are required. Example: bangs config executor… |
| [`config executor lifecycle`](../../../reference/config.md#bangs-config-executor-lifecycle) | See help | executor lifecycle through the Settings API. Payload fields: Required: executorId (string), copied from config ai get. Optional:… |
| [`config executor manage`](../../../reference/config.md#bangs-config-executor-manage) | See help | executor manage through the Settings API. Payload fields: Required: executorId (string), action (string). Use an action offered… |
| [`config executor probe`](../../../reference/config.md#bangs-config-executor-probe) | See help | executor probe through the Settings API. Payload fields: Required: executorId (string), copied from config ai get. Optional:… |
| [`config executor transports`](../../../reference/config.md#bangs-config-executor-transports) | See help | executor transports through the Settings API. Payload fields: No payload fields are required. Example: bangs config executor… |



### config keyboard


| Command | Access | Purpose |
| --- | --- | --- |
| [`config keyboard`](../../../reference/config.md#bangs-config-keyboard) | See help | Use the existing Settings API for keyboard. |
| [`config keyboard capabilities`](../../../reference/config.md#bangs-config-keyboard-capabilities) | See help | keyboard capabilities through the Settings API. |
| [`config keyboard commands`](../../../reference/config.md#bangs-config-keyboard-commands) | See help | keyboard commands through the Settings API. |
| [`config keyboard get`](../../../reference/config.md#bangs-config-keyboard-get) | See help | keyboard get through the Settings API. |
| [`config keyboard reset`](../../../reference/config.md#bangs-config-keyboard-reset) | See help | keyboard reset through the Settings API. |
| [`config keyboard update`](../../../reference/config.md#bangs-config-keyboard-update) | See help | keyboard update through the Settings API. |



### config language


| Command | Access | Purpose |
| --- | --- | --- |
| [`config language`](../../../reference/config.md#bangs-config-language) | See help | Read or set the display language used by Settings and the desktop. |
| [`config language get`](../../../reference/config.md#bangs-config-language-get) | See help | Read the display locale and session revision. |
| [`config language set`](../../../reference/config.md#bangs-config-language-set) | See help | Set a supported display locale without changing other session settings. |



### config local-model


| Command | Access | Purpose |
| --- | --- | --- |
| [`config local-model`](../../../reference/config.md#bangs-config-local-model) | See help | Use the existing Settings API for local model. |
| [`config local-model accept-license`](../../../reference/config.md#bangs-config-local-model-accept-license) | See help | local_model accept_license through the Settings API. Payload fields: Use operationId and resolutionId. Include runtimePlanId… |
| [`config local-model add-target`](../../../reference/config.md#bangs-config-local-model-add-target) | See help | local_model add_target through the Settings API. Payload fields: Required: operationId and installationId (strings). Optional:… |
| [`config local-model cancel-install`](../../../reference/config.md#bangs-config-local-model-cancel-install) | See help | local_model cancel_install through the Settings API. Payload fields: Required: operationId (new string), targetOperationId… |
| [`config local-model clear-download-history`](../../../reference/config.md#bangs-config-local-model-clear-download-history) | See help | local_model clear_download_history through the Settings API. Payload fields: Required: operationId (string), downloadIds (string… |
| [`config local-model diagnostics`](../../../reference/config.md#bangs-config-local-model-diagnostics) | See help | local_model diagnostics through the Settings API. Payload fields: Optional: installationId (string from local-model list).… |
| [`config local-model engine`](../../../reference/config.md#bangs-config-local-model-engine) | See help | local_model engine through the Settings API. |
| [`config local-model files`](../../../reference/config.md#bangs-config-local-model-files) | See help | local_model files through the Settings API. Payload fields: Required: repositoryId (string). Optional: revision (string, default… |
| [`config local-model hardware`](../../../reference/config.md#bangs-config-local-model-hardware) | See help | local_model hardware through the Settings API. |
| [`config local-model install`](../../../reference/config.md#bangs-config-local-model-install) | See help | local_model install through the Settings API. Payload fields: Use operationId and resolutionId. Include runtimePlanId when… |
| [`config local-model list`](../../../reference/config.md#bangs-config-local-model-list) | See help | local_model list through the Settings API. Payload fields: Optional: recheckRecovery (boolean, default false). Example: bangs… |
| [`config local-model remove`](../../../reference/config.md#bangs-config-local-model-remove) | See help | local_model remove through the Settings API. Payload fields: Required: request (object containing operationId and installationId… |
| [`config local-model resolve`](../../../reference/config.md#bangs-config-local-model-resolve) | See help | local_model resolve through the Settings API. Payload fields: Supply operationId and either repositoryId or workflowModelId. Set… |
| [`config local-model retry-install`](../../../reference/config.md#bangs-config-local-model-retry-install) | See help | local_model retry_install through the Settings API. Payload fields: Required: operationId (new string), targetOperationId… |
| [`config local-model search`](../../../reference/config.md#bangs-config-local-model-search) | See help | local_model search through the Settings API. Payload fields: Optional: query (object with query, repositoryId, quantization,… |
| [`config local-model set-purpose`](../../../reference/config.md#bangs-config-local-model-set-purpose) | See help | local_model set_purpose through the Settings API. Payload fields: Required: operationId, installationId, purpose (strings),… |
| [`config local-model start`](../../../reference/config.md#bangs-config-local-model-start) | See help | local_model start through the Settings API. Payload fields: Required: request (object containing operationId and installationId… |
| [`config local-model status`](../../../reference/config.md#bangs-config-local-model-status) | See help | local_model status through the Settings API. |
| [`config local-model stop`](../../../reference/config.md#bangs-config-local-model-stop) | See help | local_model stop through the Settings API. Payload fields: Required: operationId and runtimeInstanceId (strings). Optional:… |
| [`config local-model task`](../../../reference/config.md#bangs-config-local-model-task) | See help | local_model task through the Settings API. |
| [`config local-model update-profile`](../../../reference/config.md#bangs-config-local-model-update-profile) | See help | local_model update_profile through the Settings API. Payload fields: Required: operationId and installationId (strings), profile… |
| [`config local-model voice`](../../../reference/config.md#bangs-config-local-model-voice) | See help | local_model voice through the Settings API. |



### config provider


| Command | Access | Purpose |
| --- | --- | --- |
| [`config provider`](../../../reference/config.md#bangs-config-provider) | See help | Use the existing Settings API for provider. |
| [`config provider auth-methods`](../../../reference/config.md#bangs-config-provider-auth-methods) | See help | provider auth_methods through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get.… |
| [`config provider auth-revoke`](../../../reference/config.md#bangs-config-provider-auth-revoke) | See help | provider auth_revoke through the Settings API. |
| [`config provider auth-start`](../../../reference/config.md#bangs-config-provider-auth-start) | See help | provider auth_start through the Settings API. |
| [`config provider auth-status`](../../../reference/config.md#bangs-config-provider-auth-status) | See help | provider auth_status through the Settings API. Payload fields: Required: credentialRef (string from the connection… |
| [`config provider credential-status`](../../../reference/config.md#bangs-config-provider-credential-status) | See help | provider credential_status through the Settings API. Payload fields: Required: credentialRef (string from the connection… |
| [`config provider directory`](../../../reference/config.md#bangs-config-provider-directory) | See help | provider directory through the Settings API. |
| [`config provider inspect-context`](../../../reference/config.md#bangs-config-provider-inspect-context) | See help | provider inspect_context through the Settings API. Payload fields: Required: connectionId (string), modelId (string from… |
| [`config provider model-catalog`](../../../reference/config.md#bangs-config-provider-model-catalog) | See help | provider model_catalog through the Settings API. Payload fields: Optional: query (ProviderModelCatalogQuery object),… |
| [`config provider models`](../../../reference/config.md#bangs-config-provider-models) | See help | provider models through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional:… |
| [`config provider ollama-delete`](../../../reference/config.md#bangs-config-provider-ollama-delete) | See help | provider ollama_delete through the Settings API. Payload fields: Required: operationId, connectionId, modelId (strings).… |
| [`config provider ollama-pull`](../../../reference/config.md#bangs-config-provider-ollama-pull) | See help | provider ollama_pull through the Settings API. Payload fields: Required: operationId, connectionId, modelId (strings). Optional:… |
| [`config provider refresh`](../../../reference/config.md#bangs-config-provider-refresh) | See help | provider refresh through the Settings API. |
| [`config provider test`](../../../reference/config.md#bangs-config-provider-test) | See help | provider test through the Settings API. Payload fields: Required: connectionId (string), copied from config ai get. Optional:… |



### config routing


| Command | Access | Purpose |
| --- | --- | --- |
| [`config routing`](../../../reference/config.md#bangs-config-routing) | See help | Use the existing Settings API for routing. |
| [`config routing preview`](../../../reference/config.md#bangs-config-routing-preview) | See help | routing preview through the Settings API. |



### config search-index


| Command | Access | Purpose |
| --- | --- | --- |
| [`config search-index`](../../../reference/config.md#bangs-config-search-index) | See help | Use the existing Settings API for search index. |
| [`config search-index approve-workspace`](../../../reference/config.md#bangs-config-search-index-approve-workspace) | See help | search_index approve_workspace through the Settings API. |
| [`config search-index rebuild`](../../../reference/config.md#bangs-config-search-index-rebuild) | See help | search_index rebuild through the Settings API. |
| [`config search-index remove`](../../../reference/config.md#bangs-config-search-index-remove) | See help | search_index remove through the Settings API. |
| [`config search-index select-semantic-model`](../../../reference/config.md#bangs-config-search-index-select-semantic-model) | See help | search_index select_semantic_model through the Settings API. |
| [`config search-index semantic-models`](../../../reference/config.md#bangs-config-search-index-semantic-models) | See help | search_index semantic_models through the Settings API. |
| [`config search-index settings`](../../../reference/config.md#bangs-config-search-index-settings) | See help | search_index settings through the Settings API. |



### config storage


| Command | Access | Purpose |
| --- | --- | --- |
| [`config storage`](../../../reference/config.md#bangs-config-storage) | See help | Use the existing Settings API for storage. |
| [`config storage cancel-measure`](../../../reference/config.md#bangs-config-storage-cancel-measure) | See help | storage cancel_measure through the Settings API. |
| [`config storage execute`](../../../reference/config.md#bangs-config-storage-execute) | See help | storage execute through the Settings API. |
| [`config storage export`](../../../reference/config.md#bangs-config-storage-export) | See help | storage export through the Settings API. |
| [`config storage measure`](../../../reference/config.md#bangs-config-storage-measure) | See help | storage measure through the Settings API. |
| [`config storage plan`](../../../reference/config.md#bangs-config-storage-plan) | See help | storage plan through the Settings API. |
| [`config storage snapshot`](../../../reference/config.md#bangs-config-storage-snapshot) | See help | storage snapshot through the Settings API. |
| [`config storage update`](../../../reference/config.md#bangs-config-storage-update) | See help | storage update through the Settings API. |
