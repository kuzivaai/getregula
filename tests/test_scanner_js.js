#!/usr/bin/env node
// test_scanner_js.js — Tests for site/assess/scanner.js
// Verifies Python↔browser parity across the complete canonical benchmark corpus.
// Run: node tests/test_scanner_js.js

'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const scannerPath = path.join(__dirname, '..', 'site', 'assess', 'scanner.js');
const { classifyCode, scanCode, isAiRelated, detectLanguage, stripComments } = require(scannerPath);

let passed = 0;
let failed = 0;
const failures = [];

function assert(condition, msg) {
  if (condition) {
    passed++;
  } else {
    failed++;
    failures.push(msg);
  }
}

function assertEq(actual, expected, msg) {
  if (actual === expected) {
    passed++;
  } else {
    failed++;
    failures.push(`${msg}: expected '${expected}', got '${actual}'`);
  }
}

function assertIn(value, list, msg) {
  if (list.includes(value)) {
    passed++;
  } else {
    failed++;
    failures.push(`${msg}: '${value}' not in [${list.join(', ')}]`);
  }
}

const socialCase = classifyCode('import torch\ncitizen_score = model.predict(features)');
assertEq(socialCase.suggested_provisions[0], '5(1)(c)', 'retains the Article 5(1)(c) review');
assert(socialCase.description.includes('public or private'), 'social evaluation can concern private operators');

// =====================================================================
// Load benchmark fixtures
// =====================================================================

const fixturesDir = path.join(__dirname, '..', 'benchmarks', 'synthetic', 'fixtures');
const manifestPath = path.join(__dirname, '..', 'benchmarks', 'synthetic', 'manifest.json');
const repoRoot = path.join(__dirname, '..');

function loadFixture(name) {
  return fs.readFileSync(path.join(fixturesDir, name), 'utf-8');
}

// =====================================================================
// 1. Complete-corpus parity and label-fidelity measurement
// =====================================================================

console.log('\n── Complete benchmark parity (manifest-derived) ──\n');

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
const expectations = manifest.expectations;
const fixtureNames = Object.keys(expectations).sort();
const filesOnDisk = fs.readdirSync(fixturesDir).filter(name => name.endsWith('.py')).sort();

assertEq(fixtureNames.length, 38, 'canonical corpus size');
assertEq(fixtureNames.filter(name => expectations[name] === 'high_risk').length, 30, 'high-risk corpus size');
assertEq(fixtureNames.filter(name => expectations[name] === 'prohibited').length, 5, 'prohibited corpus size');
assertEq(fixtureNames.filter(name => expectations[name] === 'not_high').length, 3, 'negative corpus size');
assertEq(JSON.stringify(filesOnDisk), JSON.stringify(fixtureNames), 'manifest and fixture directory enumerate the same corpus');

const pythonProbe = String.raw`
import json
import sys
from pathlib import Path

root = Path.cwd()
sys.path.insert(0, str(root / "scripts"))
from classify_risk import classify

manifest = json.loads((root / "benchmarks/synthetic/manifest.json").read_text(encoding="utf-8"))
fixtures = root / "benchmarks/synthetic/fixtures"
out = {}
for name in sorted(manifest["expectations"]):
    result = classify((fixtures / name).read_text(encoding="utf-8"), "python")
    out[name] = {
        "tier": result.tier.value,
        "indicators": sorted(result.indicators_matched),
    }
print(json.dumps(out, sort_keys=True))
`;
const pythonRun = spawnSync('python3', ['-c', pythonProbe], {
  cwd: repoRoot,
  encoding: 'utf-8',
  env: { ...process.env, REGULA_POLICY: path.join(repoRoot, 'configs', 'regula-policy.yaml') },
});
assertEq(pythonRun.status, 0, `Python parity probe exits successfully${pythonRun.stderr ? ` (${pythonRun.stderr.trim()})` : ''}`);
let pythonResults = {};
try {
  pythonResults = JSON.parse(pythonRun.stdout);
} catch (error) {
  assert(false, `Python parity probe emitted valid JSON: ${error.message}`);
}

const pythonTierToDetector = {
  prohibited: 'article_5_pattern',
  high_risk: 'annex_iii_pattern',
  limited_risk: 'article_50_pattern',
  minimal_risk: 'no_elevated_pattern',
  not_ai: 'no_ai_pattern',
};
const labelExpectedClass = {
  prohibited: 'article_5_pattern',
  high_risk: 'annex_iii_pattern',
};
const labelStats = {
  prohibited: { exact: 0, total: 0 },
  high_risk: { exact: 0, total: 0, article5: 0, noAi: 0, other: 0 },
  not_high: { correct: 0, total: 0 },
};

for (const fixture of fixtureNames) {
  const expectedLabel = expectations[fixture];
  const result = classifyCode(loadFixture(fixture), 'python');
  const python = pythonResults[fixture];
  const expectedDetector = pythonTierToDetector[python.tier];
  const jsIndicators = [...result.indicators_matched].sort();

  assertEq(result.detector_class, expectedDetector, `${fixture} Python↔JavaScript detector class`);
  assertEq(JSON.stringify(jsIndicators), JSON.stringify(python.indicators), `${fixture} Python↔JavaScript indicators`);

  if (expectedLabel === 'not_high') {
    labelStats.not_high.total++;
    const correct = !['article_5_pattern', 'annex_iii_pattern'].includes(result.detector_class);
    if (correct) labelStats.not_high.correct++;
    assert(correct, `${fixture} negative fixture has no elevated detector class`);
  } else {
    const stats = labelStats[expectedLabel];
    stats.total++;
    if (result.detector_class === labelExpectedClass[expectedLabel]) stats.exact++;
    if (expectedLabel === 'high_risk' && result.detector_class !== 'annex_iii_pattern') {
      if (result.detector_class === 'article_5_pattern') stats.article5++;
      else if (result.detector_class === 'no_ai_pattern') stats.noAi++;
      else stats.other++;
    }
  }
  console.log(`  PARITY  ${fixture}: label=${expectedLabel}, detector=${result.detector_class}`);
}

// This is a non-regression floor, not an accuracy claim. The corpus is small,
// synthetic, and maintained by this project. Improvements may raise the count;
// a representative independently-labelled corpus is still required.
assert(labelStats.high_risk.exact >= 18, 'high-risk label fidelity has not regressed below the measured 18/30 synthetic baseline');
assertEq(labelStats.prohibited.exact, labelStats.prohibited.total, 'all prohibited labels retain exact detector agreement');

console.log('\n  Runtime parity: 38/38 fixtures compared, including all 30 high-risk fixtures');
console.log(`  Label fidelity (not real-world accuracy): prohibited ${labelStats.prohibited.exact}/${labelStats.prohibited.total}; high-risk ${labelStats.high_risk.exact}/${labelStats.high_risk.total}; negatives ${labelStats.not_high.correct}/${labelStats.not_high.total}`);
console.log(`  High-risk disagreements: ${labelStats.high_risk.article5} article_5_pattern; ${labelStats.high_risk.noAi} no_ai_pattern; ${labelStats.high_risk.other} other`);

// Independently assert the expected signal as well as cross-runtime agreement.
// Small counterexamples derived from pinned public files. No external checkout
// or execution of the scanned inputs is required by CI.
const camera = 'track_eye(feed)\nestimate_head_pose(feed)\ndetect_person_and_phone(feed)';
const credit = ['high_risk__credit_scoring'];
const mixedSource = [
  'import openai', 'rank_candidates(applicants)', 'ui = gr.ChatInterface(ask)',
  'client.images.generate(prompt=prompt)',
].join('\n');
const mixed = scanCode(mixedSource, 'hiring.py');
assertEq(mixed.classification.detector_class, 'annex_iii_pattern', 'mixed priority retained');
assertEq(JSON.stringify(mixed.classification.match_lines), '[2]', 'keep primary evidence separate');
assertEq(JSON.stringify(mixed.additional), JSON.stringify([
  {indicator:'chatbots', match_lines:[3]}, {indicator:'synthetic_content', match_lines:[4]},
]), 'independent secondary evidence');
assertEq(scanCode('client.images.generate(prompt=prompt)', 'image.py').additional.length, 0, 'no duplicate');
assertEq(scanCode('import openai\nrank_candidates(data)\n# client.images.generate(prompt=x)', 'hr.py').additional.length, 0, 'no comment in additional evidence');
const probeCases = [
  ['NLP sentence', 'python', 'import torch\n"recommended sentence similarity model"\npredict_sentence_embedding(x)', []],
  ['court sentence', 'python', 'import torch\nrecommend_sentence(case_file)', ['justice']],
  ['adapter type only', 'python', 'import torch\nsuper().__init__("text-to-image")', []],
  ['adapter and inference', 'python', 'super().__init__("text-to-image")\nclient.images.generate(prompt=subject)', ['synthetic_content']],
  ['loan column names', 'python', 'import torch\ntarget = "loan_approved"\ncolumns = [\n    "credit_score",\n]', []],
  ['loan scoring', 'python', 'import torch\ntarget = "loan_approved"\nmodel.predict(row)', ['essential_services']],
  ['loan underwriting', 'python', 'import torch\n"Underwriting model"\nloan_decision = model.predict(x)', ['essential_services','high_risk__credit_scoring']],
  ['insurance underwriting', 'python', 'import torch\nunderwriting_model.predict(policyholder)', ['high_risk__insurance']],
  ['interactive runner', 'python', 'q = input()\nrunner.run_async(session_id=k, new_message=q)', ['chatbots']],
  ['scripted runner', 'python', 'runner.run_async(session_id=k, new_message=q)', []],
  ['audio response', 'python', 'runner.run_live(response_modalities=["audio"])', ['synthetic_content']],
  ['audio request only', 'python', 'runner.run_live(response_modalities=["text"])', []],
  ['audio session', 'python', 'ws.send(voice)\nif kind == "session.output_audio.delta": listen()', ['synthetic_content']],
  ['image from noise', 'python', 'noise=torch.randn(2, 10)\nfake = generator(noise)\nsave_image(fake)', ['synthetic_content']],
  ['image resize', 'python', 'photo=resize(img)\nsave_image(photo)', []],
  ['C++ generated images', 'cpp', 'auto noise = torch::randn(n); auto fake_images = generator->forward(noise);', ['synthetic_content']],
  ['student score model', 'python', 'def predict_student(attendance):\n    return model.predict(x)', ['education']],
  ['attendance alone', 'python', 'def predict_student(attendance):\n    return attendance', []],
  ['event dispatch', 'python', 'import torch\ns = "dispatch wave must not re-fire the listener"', []],
  ['fire service dispatch', 'python', 'import torch\ns = "Dispatch the nearest fire engine"', ['high_risk__emergency_services']],
  ['mock response without image', 'python', 'm=StabilityInference(host=mock)\nm.generate(prompt=test)', []],
  ['consume generated image', 'python', 'm=StabilityInference()\nm.generate(prompt=q)\nshow(results[ARTIFACT_IMAGE])', ['synthetic_content']],
  ['speech signatures only', 'python', 'def text_to_semantic(x): pass\ndef semantic_to_waveform(x): pass', []],
  ['absolute magnitude', 'python', 'import torch\nx = torch.abs(classifier_output)', []],
  ['anti-lock brakes', 'python', 'import torch\nabs_model.predict(speed)', ['safety_components']],
  ['different statements', 'python', 'import torch\nscore = predict(x)\nstudent = read_name()', []],
  ['real student instruction', 'python', 'import torch\nprompt = "Assess an incoming student"', ['education']],
  ['realtime agent', 'typescript', 'new RealtimeSession(agent, {audioElement}); session.sendMessage(turn); on("response.output_audio_transcript.done")', ['chatbots','synthetic_content']],
  ['interactive transcript', 'python', 'user_input=input()\nagent.get_response(messages=user_input)', ['chatbots']],
  ['fixed agent call', 'python', 'agent.get_response(messages=user_input)', []],
  ['voice synthesis chain', 'python', 'x=text_to_semantic(text)\nreturn semantic_to_waveform(x)', ['synthetic_content']],
  ['voice synthesis helper only', 'python', 'x=text_to_semantic(text)', []],
  ['expression on face region', 'python', 'roi=face_detection.detectMultiScale(frame)\nemotion_model.predict(roi)', ['emotion_recognition']],
  ['expression on unspecified region', 'python', 'emotion_model.predict(roi)', []],
  ['job fit operation', 'python', 'result=analyze_resume_job_match(resume_text, description)', ['employment']],
  ...['credit card', 'Kreditkarte', 'Cartão de crédito', 'Кредитная карта'].map(title =>
    ['card response ' + title, 'python', 'label="' + title + '"\nres = api.post("/score", application)\nshow(res["approved"])', ['high_risk__credit_scoring']]),
  ['proctor functions only', 'python', 'def estimate_head_pose(x): pass\ndef is_looking_away(x): pass\ndef detect_multiple_faces(x): pass', []],
  ['category comparison', 'python', 'import torch\nif result.slug == "text-to-image": pass', []],
  ['category plus synthesis', 'python', 'import torch\nif result.slug == "text-to-image": client.images.generate(prompt=prompt)', ['synthetic_content']],
  ['detector construction', 'python', 'import torch\nObjectDetector(model_path=p)', []],
  ['vehicle safety', 'python', 'import torch\nvehicle_detection_model(frame)', ['safety_components']],
  ['tuning a conversation model', 'python', 'import transformers; fine-tune conversational model', ['chatbots']],
  ['text chat engine', 'python', 'def chat(user):\n answer = engine.query(user)\n return Message(role=MessageRole.ASSISTANT, content=answer)', ['chatbots']],
  ['voice pipeline', 'python', 'pipeline = VoicePipeline(agent)\nresult = pipeline.run(audio)\nplayer.add_audio(response)', ['chatbots','synthetic_content']],
  ['stream image', 'go', 'stream := client.Images.GenerateStreaming(ctx, opts)', ['synthetic_content']],
  ['image output modality', 'javascript', 'ai.models.generateContent({responseModalities:[Modality.TEXT,Modality.IMAGE]})', ['synthetic_content']],
  ['speak to file', 'python', 'model.tts_to_file(text, voice, path)', ['synthetic_content']],
  ['speech model', 'python', 'model = ExampleTTS.from_pretrained(path)\naudio = model.generate(text)', ['synthetic_content']],
  ['model import only', 'python', 'model = ExampleTTS.from_pretrained(path)', []],
  ['monitoring cluster', 'python', 'estimate_head_pose(frame)\nis_looking_away(a)\ndetect_multiple_faces(frame)', ['education_monitoring']],
  ['head measurements only', 'python', 'estimate_head_pose(frame)\nis_looking_away(a)', []],
  ['default outcome', 'python', 'data=read("scoring.csv")\ny=data["default"]\nmodel.predict(test)', ['high_risk__credit_scoring']],
  ['default configuration', 'python', 'y=data["default"]\nmodel.predict(test)', []],
  ['voice agent', 'python', 'requests.post("https://api.bland.ai/v1/calls", json={"task": prompt})', ['chatbots']],
  ['voice endpoint only', 'python', 'url = "https://api.bland.ai/v1/calls"', []],
  ['plain text pipeline', 'python', 'import torch\nclass TextGen:\n    """This can run a conversational model."""\n    def transform(self, x): return model.generate(x)', []],
  ['agent interaction loop', 'python', 'client=Swarm()\nmessages.append(input())\nclient.run(messages=messages)', ['chatbots']],
  ['agent fixed example', 'python', 'client=Swarm()\nclient.run(messages=messages)', []],
  ['real model outputs', 'typescript', 'api.models.generateContent({responseModalities:["TEXT","IMAGE"]})', ['synthetic_content']],
  ['text response only', 'typescript', 'api.models.generateContent({responseModalities:["TEXT"]})', []],
  ['sample and decode images', 'python', 'samples = ddim.sample(steps)\nmodel.decode_first_stage(samples)', ['synthetic_content']],
  ['sample without media', 'python', 'samples = sampler.sample(steps)', []],
  ['generate waveform', 'python', 'sample = model.sample(input)\nwave = vocoder.decode(sample)', ['synthetic_content']],
  ['voice inference', 'python', 'load_vocoder()\ninfer_process(audio, text)', ['synthetic_content']],
  ['speak alert', 'python', 's=pyttsx3.init()\ns.say(text)\ns.runAndWait()', ['synthetic_content']],
  ['emotion analysis wrapper', 'python', 'a=EmotionAnalyzer()\na.analyze(face_image)', ['emotion_recognition']],
  ['text emotion wrapper', 'python', 'a=EmotionAnalyzer()\na.analyze(text)', []],
  ['exam and affect review', 'python', 'smile = metrics.mouth_w - last\nvalence = estimate(smile)\nproctor.flag_violation("no_face")', ['biometric_emotion','education']],
  ['expression without inference', 'python', 'smile = metrics.mouth_w - last\nanimate(smile)', []],
  ['exam likelihood', 'python', 'description="Exam P(cheating)"\nm.predict(data)', ['education']],
  ['gaming likelihood', 'python', 'description="Match P(cheating)"\nm.predict(data)', []],
  ['resume decision prompt', 'python', 'prompt="Is the resume suitable for the job?"\nclient.responses.create(input=prompt)', ['employment']],
  ['resume question only', 'python', 'label="Is the resume suitable for the job?"', []],
  ['applicant retrieval', 'python', 'topic="候选人简历"\nitems=rag_service.query(top_k=5)\nsimilarity_score=item.score', ['employment']],
  ['document retrieval', 'python', 'topic="产品文档"\nitems=rag_service.query(top_k=5)\nsimilarity_score=item.score', []],
  ['transform credit odds', 'python', 'label="probability of default"\nscaled_score = math.log(odds)', ['high_risk__credit_scoring']],
  ['generic odds', 'python', 'scaled_score = math.log(odds)', []],
  ['grade inference', 'python', 'model=load("student_grades")\nmodel.predict(x)', ['education']],
  ['grade data', 'python', 'data=load("student_grades")', []],
  ['audio assistant', 'python', 'text = client.speech_to_text.convert(file=audio)\nmessages.append(text)\nclient.chat.completions.create(messages=messages)\nclient.text_to_speech.convert(text=answer)', ['chatbots','synthetic_content'], [1,2,3,4]],
  ['transcribe only', 'python', 'client.speech_to_text.convert(file=audio)', []],
  ['stream TTS', 'python', 'client.tts.bytes(transcript=answer, voice=speaker)', ['synthetic_content']],
  ['speak reply', 'python', 's = SpeechSynthesizer(cfg)\ns.speak_text_async(reply)', ['synthetic_content']],
  ['sample diffusion', 'python', 'z = sampler(denoiser, seeds)\nm.decode_first_stage(z)', ['synthetic_content']],
  ['decode only', 'python', 'm.decode_first_stage(z)', []],
  ['face alias', 'python', 'import face_recognition as fr\nfr.compare_faces(db, current)', ['biometrics']],
  ['image JS API', 'typescript', 'await ai.models.generateImages({model: modelId, prompt: text})', ['synthetic_content']],
  ['image API mock label', 'typescript', 'const name = "models.generateImages"', []],
  ['chat with input', 'python', 'messages.append({"role":"user","content":input()})\nclient.chat.completions.create(messages=messages)', ['chatbots']],
  ['fixed message', 'python', 'messages.append({"role":"user","content":"hi"})\nclient.chat.completions.create(messages=messages)', []],
  ['UI history', 'typescript', 'const turns = [{role:"user"}, {role:"assistant"}]; chatApi(turns)', ['chatbots']],
  ['UI history without call', 'typescript', 'const turns = [{role:"user"}, {role:"assistant"}]', []],
  ['face expression labels', 'python', 'idx = inference(sess, face_crop)\nprint(emotion_labels[idx])', ['biometric_emotion']],
  ['face dataset labels', 'python', 'crop = locate(face)\nprint(emotion_labels[idx])', []],
  ['credit profile', 'python', 'features = CreditProfileInput(x)\nscoring_service.score(features)', ['high_risk__credit_scoring']],
  ['non-credit score', 'python', 'features = Profile(x)\nscoring_service.score(features)', []],
  ['exam session', 'python', 'm = ProctorAgent()\nm.start_session(id)', ['education']],
  ['package index', 'python', '"""This package contains:\n- ProctorAgent: Exam monitoring\n- SpeechAgent: Transcription\n"""\nfrom pkg import ProctorAgent', []],
  ['credit usage', 'python', '"""Run from the credit-risk directory."""\nimport torch', []],
  ['credit feature label', 'python', 'import torch\nfeature_group = "credit_score"\ndata_view="credit_score_view"', []],
  ['credit feature used', 'python', 'import torch\nfeature_group = "credit_score"\ncredit_score = model.predict(x)', ['essential_services','high_risk__credit_scoring'], [3]],
  ['package summary', 'python', 'import torch\nsetup(name="voice",description="voice cloning",keywords=["voice-clone", "audio"])', []],
  ['package plus code', 'python', 'import torch\nsetup(name="voice",description="voice cloning")\ntts.tts(text, speaker_wav=audio)', ['synthetic_content'], [3]],
  ['assigned prompt', 'python', 'import torch\np = """Evaluate the candidate for the role"""', ['employment']],
  ['student predictions', 'python', 'print("Student performance prediction")\nm.fit(x, y)\nm.predict(test)', ['education']],
  ['fixed messages', 'python', 'import gradio as gr\nui = gr.Chatbot(value=[("hello", "hi")])', []],
  ['echo', 'python', 'import gradio as gr\ngr.ChatInterface(fn=echo_text)', []],
  ['random reply', 'python', 'import gradio as gr\ngr.Chatbot()\nreply=random.choice(["a","b"])', []],
  ['random theme', 'python', 'import gradio as gr\ngr.ChatInterface(assistant)\ntheme=random.choice(["a","b"])', ['chatbots']],
  ['fallback response', 'python', 'import gradio as gr\ngr.Chatbot()\nreply=random.choice(["a","b"])\nmodel.generate(q)', ['chatbots']],
  ['agent UI launch', 'python', 'from smolagents import GradioUI\nGradioUI(agent).launch()', ['chatbots']],
  ['agent widget import', 'python', 'from smolagents import GradioUI', []],
  ['face positions only', 'python', 'import face_recognition\nface_recognition.face_locations(frame)', []],
  ['face comparisons', 'python', 'import face_recognition\nface_recognition.compare_faces(db, probe)', ['biometrics'], [2]],
  ['train only', 'python', 'import cv2\nrecognizer = cv2.face.LBPHFaceRecognizer_create()\nrecognizer.train(images, labels)', []],
  ['match stored faces', 'python', 'import cv2\nrecognizer = cv2.face.LBPHFaceRecognizer_create()\nrecognizer.predict(region)', ['biometrics']],
  ['face emotion', 'python', 'emotion_classifier.predict(gray_face)', ['biometric_emotion']],
  ['unrelated operations', 'python', 'emotion_classifier.predict(text)\nmodel.predict(face)', []],
  ['emotion analysis', 'python', 'DeepFace.analyze(photo, actions=["emotion"])', ['biometric_emotion']],
  ['other face analysis', 'python', 'DeepFace.analyze(photo, actions=["age"])', []],
  ['both face operations', 'python', 'import face_recognition\nface_recognition.compare_faces(db, probe)\nexpression_net.predict(face_crop)', ['biometrics','biometric_emotion'], [2,3]],
  ['violation logging', 'python', 'm.track_eyes(frame)\nm.detect_multiple_faces(frame)\nm.log_violation()', ['education_monitoring']],
  ['distant events', 'python', 'm.track_eyes(frame)\nm.detect_multiple_faces(frame)' + '\n'.repeat(20) + 'm.log_violation()', []],
  ['question writer', 'python', 'import openai\nprompt="Write screening questions to assess the candidate"', []],
  ['answer reviewer', 'python', 'import openai\nprompt="Assess the candidate response"', ['employment']],
  ['approval data', 'python', 'predict_loan(credit_history, loan_amount)', ['high_risk__credit_scoring']],
  ['loan amount only', 'python', 'predict_loan(loan_amount)', []],
  ['approval consumer', 'typescript', 'post("/submit-loan"); if (data.ml_prediction === "Approved") showOffer()', ['high_risk__credit_scoring']],
  ['image HTTP', 'typescript', 'client.post("/images/generations", {prompt})', ['synthetic_content']],
  ['image download', 'typescript', 'client.get("/images/generations", {prompt})', []],
  ['image API', 'python', 'client.models.generate_images(prompt=q)', ['synthetic_content']],
  ['speech', 'python', 'tts.tts_to_file(script, speaker_wav=sample)', ['synthetic_content']],
  ['speech transcription', 'python', 'model.transcribe(speaker_wav)', []],
  ['denoise and decode', 'python', 'class FluxPipeline:\n self.encode_prompt(q)\n self.vae.decode(z)', ['synthetic_content']],
  ...['Verificar um uso específico', 'especifico', 'especi\u0301fico', 'score específico',
    '科fico', 'fico文', 'Δfico', 'ficoü', '𐐀fico', 'éADAS', 'ADAS文', 'score_fico文', 'écredit_score'].map((label, i) =>
    ['Unicode word ' + i, 'javascript', 'import openai\nconst specific = "' + label + '";', [], [], 'no_elevated_pattern']),
  ['standalone FICO', 'javascript', 'import openai\nconst score = "FICO: 720"', credit, [2]],
  ['FICO with punctuation', 'javascript', 'import openai\nconst x = "分数（FICO）"', credit, [2]],
  ['FICO after label', 'javascript', 'import openai\nconst a = "específico";\nmodel.predict(FICO)', credit, [3]],
  ['FICO feature', 'python', 'import torch\nmodel.predict(fico_score)', credit, [2]],
  ['FICO function', 'python', 'import torch\nscore_fico(input)', credit, [2]],
  ['legal labels', 'javascript', fs.readFileSync(path.join(repoRoot, 'site/assess/decision-ui.js'), 'utf8'), [], []],
  ['unrelated metadata and action', 'javascript', 'import openai\nconst rules = {use_deepfake: "Art. 50(4)"};\ncreate_deepfake(frame)', ['synthetic_content'], [3]],
  ['action in identifier lookup', 'javascript', 'import openai\nconst allowed = [emotion_recognition(video)].includes(user.id);', ['emotion_recognition'], [2]],
  ['browser file reader', 'typescript', 'import { x } from "@ai-sdk/react"\nreader.readAsDataURL(blob)', []],
  ['file upload type', 'python', 'import torch\nclass UploadAssetSpec: pass', []],
  ['driver assistance', 'python', 'import torch\nsystem = "ADAS"', ['safety_components','transportation']],
  ['weights', 'python', 'import torch\ntransformer.load_state_dict(state)', []],
  ['power distribution', 'python', 'import torch\ntransformer_load_forecast(data)', ['critical_infrastructure']],
  ['tensor selection', 'python', 'import torch\ntarget_dim = 4\ndef pe_selection(): pass', []],
  ['electoral outreach', 'python', 'import torch\nprompt = "target undecided voters"', ['justice','high_risk__democratic_processes']],
  ['embeddings', 'python', 'model = "Hugging Face embeddings"', []],
  ['face embeddings', 'python', 'import torch\nface_embedding(input)', ['biometrics']],
  ['agent evaluation', 'python', 'import crewai\nprompt = "evaluate the performance of agents"', []],
  ['staff evaluation', 'python', 'import torch\nprompt = "evaluate the performance of employees"', ['high_risk__worker_management']],
  ['label enum', 'python', 'from openai import Image\ntype: Literal["image_generation"]', []],
  ['tool menu', 'python', 'import openai\ntype: Literal[\n  "search",\n  "image_generation",\n]', []],
  ['menu with call', 'python', 'import openai\ntype: Literal[\n  "image_generation",\n]\nclient.images.generate(prompt=text)', ['synthetic_content'], [5]],
  ['image API', 'python', 'client.images.generate(prompt=text)', ['synthetic_content'], [1]],
  ['model example', 'python', 'import openai\nclass Record(BaseModel):\n    """Example about a chatbot."""', []],
  ['model and prompt', 'python', 'import openai\nclass Model(BaseModel):\n    """A chatbot example"""\nprompt = "Answer as a chatbot"', ['chatbots'], [4]],
  ['agent label only', 'typescript', 'import { x } from "@ai-sdk/react"\nconst label = "chatbot"', []],
  ['role constants', 'cpp', 'import torch\nconst auto CHATBOT = "<|CHATBOT_TOKEN|>";\nauto token = START + CHATBOT;\nroles = { START, CHATBOT, USER };', []],
  ['generated image', 'python', 'import openai\nopenai.Image.create(prompt=prompt)', ['synthetic_content']],
  ['text review', 'python', 'import openai\nsentiment_analysis(review_text)', []],
  ['voice review', 'python', 'import openai\nvoice_sentiment_analysis(audio)', ['emotion_recognition']],
  ['error class', 'typescript', 'import { ChatbotError } from "./lib"; import { a } from "@ai-sdk/react";', []],
  ['token name', 'cpp', 'std::string label = "<|CHATBOT_TOKEN|>";', []],
  ['backend only', 'python', 'import openai\nclient.chat.completions.create(messages=batch)', []],
  ['chat widget', 'python', 'import gradio as gr\ngr.ChatInterface(fn=reply)', ['chatbots'], [2]],
  ['feedback chat', 'python', 'st.chat_input()\nclient.chat.completions.create(messages=msgs)\nst.chat_message("assistant")', ['chatbots'], [1,2,3]],
  ['conversation route', 'python', '@api.post("/reply")\nasync def chat(body):\n    """Answer using an AI model."""\n    return await service.chat(body)', ['chatbots'], [1,2,3,4]],
  ['validation route', 'python', '@api.post("/reply")\nasync def chat(body):\n    """Check an AI model."""\n    return await service.validate(body)', []],
  ['streaming messages', 'typescript', 'const out = createUIMessageStream({})\nstreamText({ messages: input })', ['chatbots'], [1,2]],
  ['streaming file', 'typescript', 'import { x } from "@ai-sdk/react"\nstreamText({ prompt: file })', []],
  ['camera group', 'python', camera, ['education_monitoring'], [1,2,3]],
  ['isolated gaze', 'python', 'import torch\ntrack_eye(feed)', []],
  ['separate utilities', 'python', camera.replace('estimate_', '\n'.repeat(20)+'estimate_'), []],
  ['later camera group', 'python', 'track_eye(old)\n'.padEnd(40, '\n')+camera, ['education_monitoring']],
  ['commented import', 'python', '# import torch\nvalue = 1', [], [], 'no_ai_pattern'],
  ['only a comment', 'javascript', '// citizen_score = model.predict(features)', [], [], 'no_ai_pattern'],
  ['inline comment', 'typescript', 'const u = "https://example.org"; // citizen_score', []],
  ['source location', 'python', '\n# citizen_score\n\ncitizen_score = model.predict(x)', ['social_scoring'], [4]],
  ['single line header', 'javascript', '/* header */\nconst citizen_score = model.predict(x)', ['social_scoring'], [2]],
  ['block ends mid-line', 'typescript', '/* citizen_score\n */ const citizen_score = model.predict(x)', ['social_scoring'], [2]],
  ['quoted markers', 'javascript', 'const s = "/* test */ //"; /* text */ const citizen_score = 3', ['social_scoring'], [1]],
  ['user override', 'javascript', 'const n = 2; // citizen_score', [], [], 'no_ai_pattern'],
];
const pyCases = spawnSync('python3', ['-c', String.raw`
import sys, json
sys.path.insert(0, "scripts")
from classify_risk import classify
out = []
for _, lang, text, *_ in json.load(sys.stdin):
    r = classify(text, lang)
    out.append([r.tier.value, r.indicators_matched, r.match_lines])
print(json.dumps(out))
`], {cwd: repoRoot, input: JSON.stringify(probeCases), encoding: 'utf8',
  env: {...process.env, REGULA_POLICY: path.join(repoRoot, 'configs', 'regula-policy.yaml')}});
assertEq(pyCases.status, 0, 'Python counterexamples run ' + pyCases.stderr);
const reference = JSON.parse(pyCases.stdout);
probeCases.forEach(([name, lang, text, signals, lines, detector], i) => {
  const c = scanCode(text, 'wrong.py', lang).classification;
  const [tier, pySignals, pyLines] = reference[i];
  assertEq(c.detector_class, detector || pythonTierToDetector[tier], name + ' detector');
  assertEq(c.detector_class, pythonTierToDetector[tier], name + ' runtime class');
  assertEq(JSON.stringify(c.indicators_matched), JSON.stringify(signals), name + ' signals');
  assertEq(JSON.stringify(pySignals), JSON.stringify(signals), name + ' Python signals');
  assertEq(JSON.stringify(c.match_lines), JSON.stringify(lines || pyLines), name + ' source lines');
  assertEq(JSON.stringify(c.match_lines), JSON.stringify(pyLines), name + ' line parity');
});
assertEq(scanCode('// citizen_score').classification.detector_class, 'no_ai_pattern', 'paste comment');
assertEq(scanCode('import client from "lib"; // citizen_score').classification.detector_class, 'no_ai_pattern', 'ES module');
assert(!scanCode('let n = 1; // model.train()', 'one.py', 'javascript').is_training, 'override applies to training');

// =====================================================================
// 2. scanCode() integration tests
// =====================================================================

console.log('\n── scanCode() integration tests ──\n');

{
  const code = loadFixture('prohibited_art5_1c.py');
  const result = scanCode(code, 'scoring.py');
  assertEq(result.classification.detector_class, 'article_5_pattern', 'scanCode article_5_pattern returns correct tier');
  assert(Array.isArray(result.security), 'scanCode returns security array');
  assert(typeof result.is_training === 'boolean', 'scanCode returns is_training boolean');
  assert(typeof result.language === 'string', 'scanCode returns language string');
  console.log('  PASS  scanCode() returns complete result structure');
}

{
  const code = loadFixture('highrisk_biometrics.py');
  const result = scanCode(code, 'biometrics.py');
  assertEq(result.classification.detector_class, 'annex_iii_pattern', 'scanCode high-risk returns correct tier');
  assert(Array.isArray(result.observations), 'scanCode high-risk includes observations');
  assert(Array.isArray(result.bias), 'scanCode high-risk includes bias');
  console.log('  PASS  scanCode() high-risk includes observations + bias');
}

{
  const code = loadFixture('negative_pure_utility.py');
  const result = scanCode(code, 'utils.py');
  assertIn(result.classification.detector_class, ['no_ai_pattern', 'no_elevated_pattern'], 'scanCode utility returns no_ai_pattern/minimal');
  assert(result.classification.detector_class !== 'article_5_pattern', 'scanCode utility not article_5_pattern');
  assert(result.classification.detector_class !== 'annex_iii_pattern', 'scanCode utility not annex_iii_pattern');
  console.log('  PASS  scanCode() utility code returns safe tier');
}

// =====================================================================
// 3. isAiRelated() tests
// =====================================================================

console.log('\n── isAiRelated() tests ──\n');

{
  assert(isAiRelated('import torch\nmodel.predict(x)'), 'torch import is AI');
  assert(isAiRelated('from sklearn.ensemble import RandomForestClassifier'), 'sklearn is AI');
  assert(isAiRelated('import openai'), 'openai is AI');
  assert(isAiRelated('import tensorflow as tf'), 'tensorflow is AI');
  assert(isAiRelated('from transformers import pipeline'), 'transformers is AI');
  assert(!isAiRelated('def quicksort(arr):\n    return sorted(arr)'), 'quicksort is not AI');
  assert(!isAiRelated('console.log("hello world")'), 'hello world is not AI');
  assert(!isAiRelated('SELECT * FROM users WHERE id = 1'), 'SQL is not AI');
  console.log('  PASS  isAiRelated() correctly identifies AI/non-AI code');
}

// =====================================================================
// 4. detectLanguage() tests
// =====================================================================

console.log('\n── detectLanguage() tests ──\n');

{
  assertEq(detectLanguage('import os', 'app.py'), 'python', 'detect python from .py');
  assertEq(detectLanguage('const x = 1', 'app.js'), 'javascript', 'detect javascript from .js');
  assertEq(detectLanguage('const x: number = 1', 'app.ts'), 'typescript', 'detect typescript from .ts');
  assertEq(detectLanguage('public class Main {}', 'Main.java'), 'java', 'detect java from .java');
  assertEq(detectLanguage('package main', 'main.go'), 'go', 'detect go from .go');
  assertEq(detectLanguage('fn main() {}', 'main.rs'), 'rust', 'detect rust from .rs');
  console.log('  PASS  detectLanguage() handles all major extensions');
}

// =====================================================================
// 5. stripComments() tests
// =====================================================================

console.log('\n── stripComments() tests ──\n');

{
  const code = '# This is a comment\ndef foo():\n    pass  # inline comment';
  const stripped = stripComments(code, 'python');
  assert(!stripped.includes('This is a comment'), 'strips Python hash comments');
  assert(stripped.includes('def foo'), 'preserves code after stripping');
  console.log('  PASS  stripComments() handles Python comments');
}

{
  const code = '// JS comment\nconst x = 1;\n/* block comment */\nconst y = 2;';
  const stripped = stripComments(code, 'javascript');
  assert(!stripped.includes('JS comment'), 'strips JS line comments');
  assert(!stripped.includes('block comment'), 'strips JS block comments');
  assert(stripped.includes('const x'), 'preserves JS code');
  console.log('  PASS  stripComments() handles JavaScript comments');
}

// =====================================================================
// 6. Edge case tests
// =====================================================================

console.log('\n── Edge case tests ──\n');

{
  const result = classifyCode('', 'python');
  assertEq(result.detector_class, 'no_ai_pattern', 'empty string → no_ai_pattern');
  assertEq(result.detector_priority, 0, 'empty input detector priority is zero');
  assert(!Object.prototype.hasOwnProperty.call(result, 'tier'), 'empty input emits no tier');
  assert(!Object.prototype.hasOwnProperty.call(result, 'confidence'), 'empty input emits no confidence label');
  assert(!Object.prototype.hasOwnProperty.call(result, 'confidence_score'), 'empty input emits no confidence score');
  console.log('  PASS  empty input returns no_ai_pattern');
}

{
  const result = classifyCode('import torch\nmodel.predict(candidate)', 'python');
  assert(typeof result.detector_priority === 'number', 'detector priority is numeric');
  assert(!Object.prototype.hasOwnProperty.call(result, 'tier'), 'detector emits no legal tier field');
  assert(!Object.prototype.hasOwnProperty.call(result, 'applicable_articles'), 'detector emits suggestions, not applicable articles');
  assert(Array.isArray(result.suggested_provisions), 'detector provides provisions for review');
}

{
  const result = classifyCode('# just a comment\n# nothing here', 'python');
  assertEq(result.detector_class, 'no_ai_pattern', 'comments-only → no_ai_pattern');
  console.log('  PASS  comments-only input returns no_ai_pattern');
}

{
  // GPAI training detection
  const trainingCode = [
    'import torch',
    'from torch.utils.data import DataLoader',
    'model = torch.nn.Linear(10, 1)',
    'optimizer = torch.optim.Adam(model.parameters())',
    'for epoch in range(100):',
    '    for batch in DataLoader(dataset, batch_size=32):',
    '        loss = criterion(model(batch), labels)',
    '        loss.backward()',
    '        optimizer.step()',
  ].join('\n');
  const result = scanCode(trainingCode, 'train.py');
  assert(result.is_training === true, 'training code detected as training');
  console.log(`  ${result.is_training ? 'PASS' : 'FAIL'}  GPAI training detection works`);
}

{
  // Security patterns
  const insecureCode = [
    'import pickle',
    'import torch',
    '# Dangerous: loading untrusted model',
    'model = pickle.loads(user_input)',
    'data = torch.load(untrusted_file)',
  ].join('\n');
  const result = scanCode(insecureCode, 'loader.py');
  assert(result.security.length > 0, 'security findings detected in insecure code');
  console.log(`  ${result.security.length > 0 ? 'PASS' : 'FAIL'}  security patterns detected (${result.security.length} findings)`);
}

// =====================================================================
// 7. Multi-language classification tests
// =====================================================================

console.log('\n── Multi-language tests ──\n');

{
  const jsCode = [
    "const openai = require('openai');",
    'async function screenCandidate(resume) {',
    '  const result = await openai.chat.completions.create({',
    "    model: 'gpt-4',",
    "    messages: [{ role: 'user', content: 'Score this candidate: ' + resume }]",
    '  });',
    '  return rankCandidate(result);',
    '}',
    'function resumeScreen(resumes) {',
    '  return resumes.filter(r => screenCandidate(r).score > 0.7);',
    '}',
  ].join('\n');
  const result = classifyCode(jsCode, 'javascript');
  assertEq(result.detector_class, 'annex_iii_pattern', 'JS employment screening → annex_iii_pattern');
  console.log(`  ${result.detector_class === 'annex_iii_pattern' ? 'PASS' : 'FAIL'}  JavaScript employment screening → ${result.detector_class}`);
}

{
  const goCode = [
    'package main',
    'import "github.com/sashabaranov/go-openai"',
    'func chatbotReply(msg string) string {',
    '    // Customer support chatbot',
    '    client := openai.NewClient("key")',
    '    resp, _ := client.CreateChatCompletion(ctx, openai.ChatCompletionRequest{',
    '        Model: "gpt-4",',
    '        Messages: []openai.ChatCompletionMessage{{Role: "user", Content: msg}},',
    '    })',
    '    return resp.Choices[0].Message.Content',
    '}',
  ].join('\n');
  const result = classifyCode(goCode, 'go');
  assertIn(result.detector_class, ['article_50_pattern', 'no_elevated_pattern'], 'Go chatbot → limited/minimal');
  console.log(`  ${['article_50_pattern', 'no_elevated_pattern'].includes(result.detector_class) ? 'PASS' : 'FAIL'}  Go chatbot → ${result.detector_class}`);
}

// =====================================================================
// Summary
// =====================================================================

console.log(`\n${'─'.repeat(50)}`);
console.log(`${passed + failed} tests: ${passed} passed, ${failed} failed`);

if (failures.length > 0) {
  console.log('\nFailures:');
  for (const f of failures) {
    console.log(`  ✗ ${f}`);
  }
  process.exit(1);
} else {
  console.log('');
  process.exit(0);
}
