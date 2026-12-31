# Independent testing guide / Bağımsız test rehberi

Lernyva is a preview project. Help verify a reproducible behavior on your own phone or browser; you do not need a paid AI provider or a production owner account.

## Before testing

- Record the exact commit/version, Android version or browser, device class and screen size. Use a debug/preview build or local web fixture per the [setup guide](../README.md), not another person's deployment.
- Use synthetic study records and a short self-authored PDF. Do not upload private notes, credentials, personal information, real exam questions or recordings.
- Keep optional cloud AI off unless you operate a configured gateway and deliberately consent. Do not share signing keys, API keys or account credentials.

## Test scenarios

| Scenario | Steps | Expected observation |
|---|---|---|
| Local-first startup | Open preview with network off | Existing local study tools still work; online-only features disclose limits |
| Focus timer | Start, pause, resume and end a short session | Exactly one completed session is recorded, with expected elapsed time |
| PDF source | Import a self-authored PDF, reopen and add a bookmark | The source and saved progress remain available locally |
| Recall/review | Add sample questions and complete a review | Review status reflects the recorded result |
| Permissions | Deny microphone/notification permissions, then reopen relevant screen | No crash; clear fallback and user control |
| Accessibility | Try larger system text and screen reader | Navigation and critical controls remain understandable |

Report only what you observed. For physical-device or device-specific failures, state actual behavior, failure steps and whether the issue reproduces after restart. If you run automated checks, attach summaries rather than personal datasets.

Use the [independent test report form](https://github.com/cavusogluercument/lernyva/issues/new?template=independent_test.yml). The existing [release checklist](../mobile/RELEASE_CHECKLIST.md) remains the release gate; a contributed report is evidence, not certification.

Turkish and English reports are welcome. Cloud deployment, production signing and untested device behavior should remain marked as unverified.
