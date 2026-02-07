# Google TTS credentials: grant a role to the service account

The app uses **Application Default Credentials** and expects either `GOOGLE_APPLICATION_CREDENTIALS` (path to a service account JSON key) or `gcloud auth application-default login`. The service account must have a role that allows calling the Cloud Text-to-Speech API (e.g. `SynthesizeSpeech`).

---

## 1. Create the service account (if you haven’t yet)

1. Open [Google Cloud Console](https://console.cloud.google.com/) and select your project (or create one).
2. **Enable the API:**  
   **APIs & Services** → **Library** → search **“Cloud Text-to-Speech”** → open it → **Enable**.
3. Go to **IAM & Admin** → **Service Accounts**.
4. Click **+ Create Service Account**.
5. **Service account name:** e.g. `tts-app`.
6. **Service account ID:** auto-filled. Click **Create and Continue**.

---

## 2. Grant a role that includes TTS (Console)

Right after creating the account you’ll see **Grant this service account access to project (optional)**.

### Option A: On the “Grant access” step (recommended)

1. In **Grant this service account access to project**, click **Select a role** (dropdown).
2. In the search box, type **“Text-to-Speech”** or **“Cloud Text-to-Speech”**.
3. Choose one of:
   - **Cloud Text-to-Speech Editor** – full TTS (standard synthesize + long audio). Role ID: `roles/texttospeech.editor`.
   - **Cloud Text-to-Speech Viewer** – read-only TTS (may be enough for synthesize-only). Role ID: `roles/texttospeech.viewer`.
4. If none of the above appear, type **“Editor”** and select **Editor** (project-level; includes TTS and many other APIs). Prefer a TTS-specific role when possible.
5. Click **Continue** → **Done**.

### Option B: After the service account already exists

1. Go to **IAM & Admin** → **Service Accounts**.
2. Click the **email** of your service account (e.g. `tts-app@your-project.iam.gserviceaccount.com`).
3. Open the **Permissions** tab.
4. Click **+ Grant access** (or **Add principal** if you’re on the project IAM page).
5. **New principals:** enter the service account email (e.g. `tts-app@your-project.iam.gserviceaccount.com`).  
   - If you’re on the **service account’s** Permissions tab, the principal is already this account; you only need to add a role.
6. **Role:** click **Select a role** → search **“Text-to-Speech”** or **“Cloud Text-to-Speech”**.
7. Pick **Cloud Text-to-Speech Editor** or **Cloud Text-to-Speech Viewer** (or **Editor** as fallback).
8. Click **Save**.

---

## 3. Grant the same role via gcloud (alternative)

Replace `SERVICE_ACCOUNT_NAME` and `PROJECT_ID` with your values (e.g. `tts-app` and `my-project-123`).

**TTS-specific roles (preferred):**

```bash
# Editor: full TTS (synthesize + long audio)
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member="serviceAccount:SERVICE_ACCOUNT_NAME@PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/texttospeech.editor"
```

```bash
# Viewer: read-only TTS (may be enough for synthesize-only)
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member="serviceAccount:SERVICE_ACCOUNT_NAME@PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/texttospeech.viewer"
```

**Broad fallback (project Editor – includes TTS and other APIs):**

```bash
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member="serviceAccount:SERVICE_ACCOUNT_NAME@PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/editor"
```

---

## 4. Create a key and set credentials

1. **IAM & Admin** → **Service Accounts** → click the service account email.
2. **Keys** tab → **Add key** → **Create new key** → **JSON** → **Create**. The JSON file downloads.
3. Set the path for your app:
   - **Windows (PowerShell):**  
     `$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\path\to\your-key.json"`
   - **Linux/macOS:**  
     `export GOOGLE_APPLICATION_CREDENTIALS="/path/to/your-key.json"`
   - Or in `.env.local`:  
     `GOOGLE_APPLICATION_CREDENTIALS=C:\path\to\your-key.json`  
     (Ensure your server/process reads this; setting the env var in the shell is most reliable.)

---

## Summary

- **Where:** IAM & Admin → Service Accounts → [your account] → Permissions, or project IAM → Add principal.
- **Role to grant:** Prefer **Cloud Text-to-Speech Editor** (`roles/texttospeech.editor`) or **Cloud Text-to-Speech Viewer** (`roles/texttospeech.viewer`); if not listed, use project **Editor**.
- **Then:** Create a JSON key for the service account and set `GOOGLE_APPLICATION_CREDENTIALS` to that file path.
