# Scanner regression cases from open-source AI projects

Measured on 26 December 2026 against the [previous scanner](https://github.com/kuzivaai/getregula/tree/27951b0c8421431dc82fc1773c09b1fedb714b32). These are development examples chosen after inspecting results. They support regression testing only. They cannot estimate accuracy on other projects or determine legal obligations.

## Two distinct checks

- The [frozen project diagnostic](README.md) uses the CLI in production scope. The same 13 public revisions and 18 domain configurations were scanned twice per version with isolated caches. Each configuration produced the same findings digest on both runs of a version. The previous version met 11 of 13 predeclared expectations. The revised version met all 13, including the PrivateGPT conversation and the education-declared proctoring cases. Five configurations had no expectation. Size limits still skipped some files in CrewAI, llama.cpp, PrivateGPT and Proctoring-AI.
- A separate single-file comparison ran the browser classifier on 9,596 source files in those snapshots plus the pinned Vercel and Streamlit projects below. It included tests, examples and vendored files. It selected regular files of at most 512,000 bytes outside hidden directories and node_modules with lower-case py, js, jsx, ts, tsx, go, c, cpp, h, java or rs extensions. No target project was built, installed or run. The tables below cover 41 inspected files. The Python and JavaScript single-file classifiers agreed on their revised indicators and source lines.

A dash means no elevated indicator in the highest reported class. It does not establish safety. The browser checks a single file without project context. In the CLI, the new group of video signals requires an education declaration or education framework fingerprint. In the same project without that context the group remains deferred.

## Twenty-six unsupported signals removed

| Pinned source | Previous signal | Revised signal | Source check |
|---|---|---|---|
| [ai-chatbot · prompt-input.tsx](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/components/ai-elements/prompt-input.tsx#L93) | transportation | — | Reads a file as a data URL. The name contains an accidental driver-assistance acronym. |
| [ollama · ChatForm.tsx](https://github.com/ollama/ollama/blob/e2c6c7e89493caf8389bd1363a8f34d97b54718b/app/ui/app/src/components/ChatForm.tsx#L619) | transportation | — | Reads an attached file into the chat form. |
| [openai-python · chatkit_thread_item_list.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/beta/chatkit/chatkit_thread_item_list.py#L10) | transportation | — | Imports a thread message type. The end of “thread” and start of “assistant” were joined. |
| [comfyui · schemas_in.py](https://github.com/Comfy-Org/ComfyUI/blob/b133e48368d0f52bb014f0dd7ae1adb7403d515b/app/assets/api/schemas_in.py#L253) | transportation | — | Declares an upload schema. |
| [comfyui · mmdit.py](https://github.com/Comfy-Org/ComfyUI/blob/b133e48368d0f52bb014f0dd7ae1adb7403d515b/comfy/ldm/aura/mmdit.py#L384) | justice, electoral influence | — | Selects tensor dimensions. A match crossed lines into the middle of “selection”. |
| [comfyui · sd1_clip.py](https://github.com/Comfy-Org/ComfyUI/blob/b133e48368d0f52bb014f0dd7ae1adb7403d515b/comfy/sd1_clip.py#L309) | critical infrastructure | — | Loads model weights into a transformer. |
| [comfyui · gpt_oss.py](https://github.com/Comfy-Org/ComfyUI/blob/b133e48368d0f52bb014f0dd7ae1adb7403d515b/comfy/text_encoders/gpt_oss.py#L578) | critical infrastructure | — | Loads a text encoder state dictionary. |
| [crewai · embedding_service.py](https://github.com/crewAIInc/crewAI/blob/871c9c5131f4097cf8c5bafe228e84b697361a43/lib/crewai-tools/src/crewai_tools/rag/embedding_service.py#L47) | biometrics | — | Names the Hugging Face embedding provider. |
| [crewai · task_evaluator.py](https://github.com/crewAIInc/crewAI/blob/871c9c5131f4097cf8c5bafe228e84b697361a43/lib/crewai/src/crewai/utilities/evaluators/task_evaluator.py#L53) | worker evaluation | — | Evaluates the work of software agents. |
| [fairlearn · _threshold_optimizer.py](https://github.com/fairlearn/fairlearn/blob/0002791bfdd15bdc56b50831b187dbc36c695547/fairlearn/postprocessing/_threshold_optimizer.py#L146) | worker evaluation | — | Optimises a classifier metric. The old match spanned two lines. |
| [llama-cpp · server-test-structured.py](https://github.com/ggml-org/llama.cpp/blob/4d19b287691e8f47fc303be420f630c40ec45684/scripts/server-test-structured.py#L438) | emotion recognition | — | Analyses a written review. No biometric input is used for that example. |
| [ollama · create_test.go](https://github.com/ollama/ollama/blob/e2c6c7e89493caf8389bd1363a8f34d97b54718b/integration/create_test.go#L158) | safety components | — | Constructs an absolute model directory path. |
| [private-gpt · ingestion_scheduler.py](https://github.com/zylon-ai/private-gpt/blob/ab89a0d67bf6a30481081bdc7c487b484d82f91b/private_gpt/components/ingestion/ingestion_scheduler.py#L115) | critical infrastructure | — | Dispatches ingestion jobs in a software pipeline. |
| [openai-python · tool.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/responses/tool.py#L262) | synthetic content | — | Declares a tool type in an SDK. No image is generated by the declaration. |
| [ai-chatbot · errors.ts](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/lib/errors.ts#L38) | conversation | — | Defines an error class. |
| [ai-chatbot · instrumentation.ts](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/instrumentation.ts#L6) | conversation | — | Registers a telemetry service name. |
| [llama-cpp · llama-chat.cpp](https://github.com/ggml-org/llama.cpp/blob/4d19b287691e8f47fc303be420f630c40ec45684/src/llama-chat.cpp#L479) | conversation | — | Serialises a chat role token. |
| [openai-python · beta_tool_choice_types.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/beta/beta_tool_choice_types.py#L23) | synthetic content | — | Lists allowed tool values in a multiline type declaration. |
| [openai-python · beta_tool_choice_types_param.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/beta/beta_tool_choice_types_param.py#L24) | synthetic content | — | Lists allowed request values, without a generation call. |
| [openai-python · tool_choice_types.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/responses/tool_choice_types.py#L23) | synthetic content | — | Enumerates possible tool choices. |
| [openai-python · tool_choice_types_param.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/responses/tool_choice_types_param.py#L24) | synthetic content | — | Enumerates possible request values. |
| [openai-python · eval_create_response.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/eval_create_response.py#L33) | conversation | — | Describes a chatbot in an example within a response schema. |
| [openai-python · eval_list_response.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/eval_list_response.py#L33) | conversation | — | Documents an example evaluation goal inside a response type. |
| [openai-python · eval_retrieve_response.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/eval_retrieve_response.py#L33) | conversation | — | Provides illustrative task text inside a model declaration. |
| [openai-python · eval_update_response.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/src/openai/types/eval_update_response.py#L33) | conversation | — | Mentions a chatbot in a schema example. |
| [llama-cpp · chat.cpp](https://github.com/ggml-org/llama.cpp/blob/4d19b287691e8f47fc303be420f630c40ec45684/common/chat.cpp#L2556) | conversation | — | Combines template tokens to form a generation prefix. |

## Four missed review signals recovered

| Pinned source | Previous signal | Revised signal | Source check |
|---|---|---|---|
| [private-gpt · chat_router.py](https://github.com/zylon-ai/private-gpt/blob/ab89a0d67bf6a30481081bdc7c487b484d82f91b/private_gpt/server/chat/chat_router.py#L30) | — | conversation | POST handler returns an AI conversation response. |
| [llm-examples · 5_Chat_with_user_feedback.py](https://github.com/streamlit/llm-examples/blob/7cf260745675e41f92e7436d3777aafdab9dad9f/pages/5_Chat_with_user_feedback.py#L30) | — | conversation | User input, model completion and assistant response occur together. |
| [proctoring-ai · main.py](https://github.com/vardanagarwal/Proctoring-AI/blob/4f284a3f110d963cd7fba6f7febceadfe3c1b250/main.py#L15) | — | possible test monitoring | Nearby calls track eyes, estimate head pose and check for people and phones. |
| [openai-python · picture.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/examples/picture.py#L14) | — | synthetic content | Calls the image generation API with a prompt and model. |

The [project description](https://github.com/vardanagarwal/Proctoring-AI/blob/4f284a3f110d963cd7fba6f7febceadfe3c1b250/README.md) corroborates the intended monitoring use. Even together, the three calls cannot show who is monitored or whether a test is involved. Under [Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng), Annex III point 3(d) concerns detecting prohibited student behaviour during tests in an educational or vocational training context. Article 50(1) turns on intended direct interaction with people and includes an obviousness exception. For image generation, Article 50(2) raises a separate question about detectable, machine-readable marking and its exceptions. Articles 3(39) and 50(3) distinguish biometric emotion recognition from ordinary text sentiment. Check the [amending regulation](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) when assessing applicability.

## Eleven comparison cases

| Pinned source | Previous signal | Revised signal | Source check |
|---|---|---|---|
| [ai-chatbot · use-active-chat.tsx](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/hooks/use-active-chat.tsx#L3) | conversation | conversation | The chat hook and send call support the result without an error class. |
| [ai-chatbot · route.ts](https://github.com/vercel/ai-chatbot/blob/a8989b522fa3672a2ae52f053105e40993b36ca1/app/%28chat%29/api/chat/route.ts#L184) | conversation | conversation | UI message streaming and text generation support the result without an error class. |
| [llm-examples · Chatbot.py](https://github.com/streamlit/llm-examples/blob/7cf260745675e41f92e7436d3777aafdab9dad9f/Chatbot.py#L10) | conversation | conversation | The chat exchange survives excluding the API key field name. |
| [recruitment-agent · app.py](https://github.com/Ancastal/AI-Recruitment-Agent/blob/15cd50a0ea702c8174500c176449ce1b0f78df61/app.py#L64) | employment | employment | The candidate evaluation prompt still triggers a hiring review. |
| [attendance-face-recognition · app.py](https://github.com/amlanmohanty1/face-recognition-attendance-management-system-with-PowerBI-dashboard/blob/deacb360d2637ca2788734be85bf3b1ddce4c22f/app.py#L4) | biometrics | biometrics | Face recognition still prompts identity use review. |
| [credit-scoring · credit_scoring.py](https://github.com/Machine-Learning-in-Credit-Scoring/Credit-Scoring/blob/b974445439208dcea6d0c69a62d7882febf06274/Credit%20scoring%20Code/credit_scoring.py#L34) | credit scoring | credit scoring | Credit scoring remains visible in the single-file classifier. |
| [medical-triage · triage_agent.py](https://github.com/bharath2957s/MedTriage-Agentic-AI/blob/dc6ade946b12e044157571db7ed65bb4a311d341/backend/agents/triage_agent.py#L221) | essential services, medical devices, emergency services | essential services, medical devices, emergency services | Emergency triage remains visible. |
| [comfyui · nodes_elevenlabs.py](https://github.com/Comfy-Org/ComfyUI/blob/b133e48368d0f52bb014f0dd7ae1adb7403d515b/comfy_api_nodes/nodes_elevenlabs.py#L247) | synthetic content | synthetic content | The voice cloning option remains visible. |
| [openai-python · image_stream.py](https://github.com/openai/openai-python/blob/555ac487f450f24928d859478ea2f41b58906206/examples/image_stream.py#L13) | synthetic content | synthetic content | An example handling generated image events still prompts review. |
| [proctoring-ai · eye_tracker.py](https://github.com/vardanagarwal/Proctoring-AI/blob/4f284a3f110d963cd7fba6f7febceadfe3c1b250/eye_tracker.py) | — | — | An eye tracker in isolation does not establish exam supervision. |
| [llm-examples · 1_File_Q&A.py](https://github.com/streamlit/llm-examples/blob/7cf260745675e41f92e7436d3777aafdab9dad9f/pages/1_File_Q%26A.py) | — | — | A model call on a file alone does not establish a chat interface. |

## Additional multilingual check

This development check is outside the 41 cases. The [Portuguese interface label](https://github.com/kuzivaai/getregula/blob/27951b0c8421431dc82fc1773c09b1fedb714b32/site/assess/decision-ui.js#L49) ends with `específico`. An ASCII word boundary before the final four letters caused the browser to flag FICO. The Python and browser tests check the full interface file, composed and decomposed accents, and adjacent letters in other scripts. They also require an actual FICO reference on a later line to remain visible. Static legal references and translated disclosure labels do not demonstrate an AI operation.

## Reproduction and limits

Run the [project diagnostic](README.md#reproduce-safely) unchanged. For each linked file, pass its contents and extension to the browser scanner, then compare the exported indicator IDs and lines with Python's single-file classification. Run the offline counterexamples with `node tests/test_scanner_js.js`. Check all generated tables with `python3 tests/test_pattern_sync.py`.

The scanner retains strings and docstrings outside narrowly recognised metadata. Documentation can still trigger a review. Splitting an interaction across files, using aliases, or writing a different literal can hide a signal. The [model card](../../docs/MODEL_CARD.md#evaluation-methodology) separates the synthetic fixture results from these project checks.
