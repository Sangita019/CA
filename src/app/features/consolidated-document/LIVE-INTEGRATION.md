# Phase 1 live integration

In the main application, pass a stable ConsolidatedLiveContext to the existing component's liveContext input. Supply the actual CustomerDetailsTabService and TabContractService instances, current leadId and workflow step editability. Do not construct a new context on every change detection. Replace the context when lead or editability changes.

No HTTP endpoints or mock APIs are added. The connected feature repository does not contain the main application's services or build configuration. The host binding and live test must be performed in the main application.

Live mode is deliberately read-only for this phase: categories and document options are loaded, but document selection/upload/OCR/save/CRIF are not enabled against live leads because those operations are still local/mock and browser storage is not lead-isolated. Existing demo mode remains available without liveContext, for synthetic data only.

The adapter accepts only a single FILE_UPLOAD group requiring exactly one document; other contract shapes fail closed. Confirm CA category scope, tabName, document option flags and selection counts with actual test responses. Mandatory tab flags and saved document prefill are not yet represented in the current UI model. No live completion is inferred from local records. Existing services handle authentication and transport.
