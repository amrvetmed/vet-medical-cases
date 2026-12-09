#!/usr/bin/env bash
# Publish firestore.rules to project vetmed-comments from Google Cloud Shell.
# Uses only the owner's existing gcloud login. No service account, no key.
# Run:  curl -sL <raw url of this file> | bash
# Output is ASCII only on purpose: Arabic renders badly in this terminal.

set -uo pipefail

PROJECT="vetmed-comments"
RULES_URL="${1:-https://raw.githubusercontent.com/amrvetmed/vet-medical-cases/main/firestore.rules}"

command -v gcloud >/dev/null 2>&1 || { echo "STOPPED: gcloud not found. Run this in shell.cloud.google.com"; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "STOPPED: python3 not found. Run this in shell.cloud.google.com"; exit 1; }

TOKEN="$(gcloud auth print-access-token 2>/dev/null | tr -d '\r\n')"
if [ -z "$TOKEN" ]; then
  echo "STOPPED: gcloud gave no access token. Open shell.cloud.google.com and sign in first."
  exit 1
fi

ACCOUNT="$(gcloud config get-value account 2>/dev/null | tr -d '\r\n')"
NUMBER="$(gcloud projects describe "$PROJECT" --format='value(projectNumber)' 2>/dev/null | tr -d '\r\n')"

export TOKEN ACCOUNT NUMBER PROJECT RULES_URL
python3 - <<'PY'
import json, os, sys, urllib.request, urllib.error

PROJECT = os.environ["PROJECT"]
RULES_URL = os.environ["RULES_URL"]
TOKEN = os.environ["TOKEN"]
NUMBER = os.environ.get("NUMBER", "")
ACCOUNT = os.environ.get("ACCOUNT", "")
API = "https://firebaserules.googleapis.com/v1"
WEB_KEY = "AIzaSyCUQqlc-YFOUWOERO3NkwcXNPB0mJyCDg8"

def say(*a):
    print(*a, flush=True)

def rule():
    say("-" * 60)

def stop(msg):
    say("")
    say("STOPPED: " + msg)
    say("")
    sys.exit(1)

def call(method, url, body=None, auth=True):
    data = None
    headers = {"Accept": "application/json"}
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        headers["Content-Type"] = "application/json"
    if auth:
        headers["Authorization"] = "Bearer " + TOKEN
        # Required on every call made with the owner's gcloud user token.
        # Without it the API answers 400 INVALID_ARGUMENT with no details.
        # A service account does not need it.
        headers["X-Goog-User-Project"] = PROJECT
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace")
    except Exception as e:
        return 0, "transport error: %r" % (e,)

def show(status, text):
    say("--- HTTP %s" % status)
    if text:
        say(text[:700])

rule()
say("STEP 0  sign in")
say("signed in as: " + (ACCOUNT or "unknown"))
say("project: %s   project number: %s" % (PROJECT, NUMBER or "unknown"))
say("token length: %d" % len(TOKEN))

rule()
say("STEP 1  download firestore.rules")
try:
    req = urllib.request.Request(RULES_URL, headers={"User-Agent": "vetmed-rules/1"})
    with urllib.request.urlopen(req, timeout=60) as r:
        rules = r.read().decode("utf-8")
except Exception as e:
    stop("could not download the rules file: %r" % (e,))
say("downloaded bytes: %d" % len(rules.encode("utf-8")))
if "service cloud.firestore" not in rules:
    stop("the downloaded file is not a Firestore rules file.")

rule()
say("STEP 2  build the request body")
body = {"source": {"files": [{"name": "firestore.rules", "content": rules}]}}
encoded = json.dumps(body)
json.loads(encoded)
say("body bytes: %d" % len(encoded.encode("utf-8")))
say("body starts: " + encoded[:60])

rule()
say("STEP 3  compile check, nothing is published by this step")
status, text = call("POST", API + "/projects/" + PROJECT + ":test", body)
show(status, text)
if status == 200:
    say("the rules compile cleanly")
elif status in (401, 403):
    stop("the API says you are not allowed. Sign in as the owner of " + PROJECT + ".")
else:
    say("compile check did not pass; still trying to create the ruleset")

rule()
say("STEP 4  create a ruleset")
status, text = call("POST", API + "/projects/" + PROJECT + "/rulesets", body)
show(status, text)

if status != 200 and NUMBER:
    say("")
    say("retrying with the database attachment point")
    body2 = dict(body)
    body2["attachmentPoint"] = "firestore.googleapis.com/projects/%s/databases/(default)" % NUMBER
    status, text = call("POST", API + "/projects/" + PROJECT + "/rulesets", body2)
    show(status, text)

if status != 200 and NUMBER:
    say("")
    say("retrying with the snake_case field name the official CLI sends")
    body3 = dict(body)
    body3["attachment_point"] = "firestore.googleapis.com/projects/%s/databases/(default)" % NUMBER
    status, text = call("POST", API + "/projects/" + PROJECT + "/rulesets", body3)
    show(status, text)

if status != 200:
    stop("could not create a ruleset. Send main every HTTP line and body printed above.")
try:
    ruleset = json.loads(text).get("name", "")
except Exception:
    ruleset = ""
if not ruleset:
    stop("the API answered 200 but gave no ruleset name.")
say("ruleset: " + ruleset)

rule()
say("STEP 5  publish the ruleset to the cloud.firestore release")
release = "projects/%s/releases/cloud.firestore" % PROJECT
status, text = call("PATCH", API + "/" + release,
                    {"release": {"name": release, "rulesetName": ruleset},
                     "updateMask": "rulesetName"})
show(status, text)
if status != 200:
    say("")
    say("update failed, trying to create the release instead")
    status, text = call("POST", API + "/projects/" + PROJECT + "/releases",
                        {"name": release, "rulesetName": ruleset})
    show(status, text)
if status != 200:
    stop("the ruleset exists but publishing it failed. Send main the lines above.")

rule()
say("STEP 6  confirm what the release points at")
status, text = call("GET", API + "/" + release)
if status == 200:
    try:
        say("release ruleset: " + str(json.loads(text).get("rulesetName")))
    except Exception:
        show(status, text)

rule()
say("STEP 7  check that a visitor can read comments")
url = ("https://firestore.googleapis.com/v1/projects/%s/databases/(default)"
       "/documents/comments?pageSize=1&key=%s" % (PROJECT, WEB_KEY))
status, text = call("GET", url, auth=False)
show(status, text)

rule()
if status == 200:
    say("DONE. Rules are live and the site can read comments.")
else:
    say("Rules are published, but a public read still says no.")
    say("Wait one minute, reload a case page on the site, and tell main if it still")
    say("shows the red line.")
say("")
PY
