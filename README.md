# Ish Top

A Telegram bot and Mini App covering all 12 [Tashkent city districts](https://tashkent.uz/uz/city/districts), available in Uzbek, Russian, and English. Job seekers can search across the city or filter by district, monthly pay, and shift. Employers must choose a city district when publishing and can close their own listings. District labels are localized. Other listing details appear as entered by the employer.

## Run locally

Run the Mini App server from the project directory. It uses Python's standard library and SQLite, so there are no packages to install.

```powershell
$env:ISH_YAQIN_BOT_TOKEN = 'your-token'
python miniapp.py
```

Open `http://127.0.0.1:8000` in a browser to preview languages and job search. Profile settings, posting, and closing vacancies require a signed session from the Telegram Mini App.

## Deploy the Mini App on PythonAnywhere

1. Upload or clone the project to `/home/YOUR_USERNAME/ish-yaqin`. Keep `miniapp.py`, `job_store.py`, `districts.py`, `jobs.json`, and the `web/` directory together. If you already have vacancies in SQLite, copy a backup of that database to the server too.
2. In **Files**, create `/home/YOUR_USERNAME/.ish-yaqin-token` containing only your BotFather token. Keep this file outside the project and any static file mappings.
3. In **Web → Add a new web app**, choose **Manual configuration** and Python 3.10 or newer. In the new app's **Code** section, open the **WSGI configuration file** and replace its starter content with the following. Replace `YOUR_USERNAME` with your PythonAnywhere username in both paths.

   ```python
   import os
   import sys
   from pathlib import Path

   account_dir = Path('/home/YOUR_USERNAME')
   sys.path.insert(0, str(account_dir / 'ish-yaqin'))
   os.environ['ISH_YAQIN_BOT_TOKEN'] = (account_dir / '.ish-yaqin-token').read_text().strip()
   os.environ['ISH_YAQIN_DB'] = str(account_dir / 'ish_yaqin.sqlite3')

   from miniapp import application
   ```

4. Save the WSGI file and click **Reload** on the Web tab. Open the HTTPS URL shown there. To check the API, add `/api/districts` to the URL and confirm that it returns all 12 districts. If the site fails to load, check the error log linked from the Web tab. PythonAnywhere starts the WSGI application itself.
5. Set `ISH_YAQIN_APP_URL` to that HTTPS URL in the PowerShell session running the bot, then restart `python bot.py` and send `/start`.

The free web app needs periodic renewal from the Web tab. You can run the polling bot on your PC while PythonAnywhere hosts the Mini App. With `ISH_YAQIN_APP_URL` set and the same bot token on both sides, the bot uses the hosted app for vacancy searches, profile settings, and queued notifications. If PythonAnywhere's outbound proxy fails to reach Telegram, keep the bot running on a host that can reach `api.telegram.org`, such as your PC.

## Launch in Telegram

Create a bot through BotFather. Host `miniapp.py` behind a public HTTPS reverse proxy or hosting service and use persistent storage for SQLite. Configure the server's `ISH_YAQIN_BOT_TOKEN` with the same token as the polling bot. Set `PORT` or `ISH_YAQIN_HOST` if required by the platform. `ISH_YAQIN_DB` can point to a writable SQLite path on your persistent volume. Keep the token out of source files and the public frontend.

In a separate PowerShell session, run the bot using the public URL serving the Mini App:

```powershell
$env:ISH_YAQIN_BOT_TOKEN = 'your-token'
$env:ISH_YAQIN_APP_URL = 'https://your-app.example/'
python bot.py
```

With `ISH_YAQIN_APP_URL` set, starting `bot.py` registers Telegram’s **Open** button next to the message field. `/start` shows only **Open Mini App**. First-time users pick **Job seeker** or **Job poster** in Profile settings. Their choice is saved to their Telegram profile in SQLite. To change it later, tap **Profile** in the Mini App or send `/settings` to the bot.

Job seekers can save their display name, bio, residential district, experience, target job, profile photo (JPEG or PNG, up to 512 KB), and CV (PDF, up to 2 MB). Profiles are private by default. Enabling visibility shares the profile and uploads with signed-in users who choose the Job poster role. Job posters can save a company name and search shared profiles by target job, name, or experience. The directory shows up to 50 matches per search. Profile data and files are stored in the existing SQLite database.

The bot supports `/ish Chilonzor | 3000000 | kechki` for quick searches, `/language` and `/settings` to update account preferences directly in chat, and `/inbox` to open conversations. In the Mini App, a job seeker can apply to employer-posted vacancies with an optional note. This opens a private conversation with the job poster. The Inbox shows unread messages. The running bot forwards application and message notifications to each recipient’s Telegram chat. Recipients must first start the bot to receive its messages. Listings curated in `jobs.json` use their existing application contact.

Job cards show a preview. Open a card to read the full vacancy or apply. Job seekers can filter by multiple districts, experience requirement, employment type, pay, and shift. Job posters set the experience requirement, employment type, and description when posting. Older listings with no experience or employment type are included when that filter is set to Any. Applicants can open the company profile from the job or the related Inbox conversation, including after the job closes.

## Add curated vacancies

Each object in `jobs.json` needs the fields below. Insert confirmed open jobs at the top and remove vacancies when they close. Use a public application URL or a contact the employer has approved for publication. Changes are picked up at the next search.

```json
{
  "title": "Sotuvchi",
  "employer": "Example employer",
  "district": "Chilonzor",
  "salary": 3500000,
  "shift": "kechki",
  "hours": "16:00–22:00",
  "contact": "https://example.com/apply"
}
```

Supported shifts are `kunduz`, `kechki`, and `tungi`. Use a monthly salary in whole so‘m.

Use `/districts` to see the supported districts in the Telegram chat. Job searches accept district names in any of the three languages. Curated and previously posted vacancies appear in public search when their district matches a supported Tashkent city district.
