#!/usr/bin/env bash
# ينشر firestore.rules على مشروع vetmed-comments من غير أي مفتاح خاص.
# بيتشغل من Google Cloud Shell (shell.cloud.google.com) بحساب جوجل صاحب المشروع.
# الاستخدام: curl -sL <raw url of this file> | bash
set -euo pipefail

PROJECT="vetmed-comments"
RELEASE="projects/${PROJECT}/releases/cloud.firestore"
RULES_URL="${1:-https://raw.githubusercontent.com/amrvetmed/vet-medical-cases/main/firestore.rules}"

say() { printf '%s\n' "$*"; }

command -v gcloud >/dev/null 2>&1 || { say "gcloud مش موجود. شغّل الأمر من Cloud Shell."; exit 1; }

say "1/4 بتأكد إن الـ API شغال..."
gcloud services enable firebaserules.googleapis.com --project "$PROJECT" --quiet >/dev/null 2>&1 || true

say "2/4 بنزّل firestore.rules من المستودع..."
rules_file="$(mktemp)"
curl -fsSL "$RULES_URL" -o "$rules_file" || { say "مش قادر أنزّل الملف: $RULES_URL"; exit 1; }
grep -q "service cloud.firestore" "$rules_file" || { say "الملف اللي اتنزّل مش ملف قواعد Firestore."; exit 1; }

say "3/4 بنعمل نسخة قواعد جديدة..."
token="$(gcloud auth print-access-token)"
body="$(python3 - "$rules_file" <<'PY'
import json, sys
content = open(sys.argv[1], encoding='utf-8').read()
print(json.dumps({"source": {"files": [{"name": "firestore.rules", "content": content}]}}))
PY
)"
ruleset="$(curl -sS -X POST \
  -H "Authorization: Bearer $token" \
  -H "Content-Type: application/json" \
  "https://firebaserules.googleapis.com/v1/projects/${PROJECT}/rulesets" \
  -d "$body" | python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("name",""))')"

if [ -z "$ruleset" ]; then
  say "فشل إنشاء نسخة القواعد. غالبًا الصلاحية أو الـ API. ابعت الرسالة اللي فوق."
  exit 1
fi

say "4/4 بننشرها على Firestore..."
patch_body="$(python3 - "$RELEASE" "$ruleset" <<'PY'
import json, sys
print(json.dumps({"release": {"name": sys.argv[1], "rulesetName": sys.argv[2]}, "updateMask": "rulesetName"}))
PY
)"
if curl -sS -X PATCH \
  -H "Authorization: Bearer $token" \
  -H "Content-Type: application/json" \
  "https://firebaserules.googleapis.com/v1/${RELEASE}" \
  -d "$patch_body" | grep -q '"name"'; then
  say "تم ✅ القواعد اتنشرت على ${PROJECT}. ارجع للموقع وحدّث الصفحة."
else
  create_body="$(python3 - "$RELEASE" "$ruleset" <<'PY'
import json, sys
print(json.dumps({"name": sys.argv[1], "rulesetName": sys.argv[2]}))
PY
)"
  if curl -sS -X POST \
    -H "Authorization: Bearer $token" \
    -H "Content-Type: application/json" \
    "https://firebaserules.googleapis.com/v1/projects/${PROJECT}/releases" \
    -d "$create_body" | grep -q '"name"'; then
    say "تم ✅ القواعد اتنشرت على ${PROJECT}. ارجع للموقع وحدّث الصفحة."
  else
    say "فشل النشر. ابعت الرسالة اللي فوق."
    exit 1
  fi
fi
