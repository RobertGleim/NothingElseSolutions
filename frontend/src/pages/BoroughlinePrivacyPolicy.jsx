import './BoroughlinePrivacyPolicy.css'

const BoroughlinePrivacyPolicy = () => {
  return (
    <div className="boroughline-privacy-page">
      <main className="boroughline-wrap">
        <article className="boroughline-card">
          <span className="boroughline-pill">Boroughline</span>
          <h1>Privacy Policy</h1>
          <p className="boroughline-meta">Last updated: December 1, 2026</p>

          <p>
            This Privacy Policy explains how Boroughline handles information when you use
            the app or visit the Boroughline website at boroughline.onrender.com.
          </p>

          <h2>Data We Collect</h2>
          <p>
            Boroughline is designed to minimize personal data collection. We do not sell
            personal data.
          </p>
          <ul>
            <li>
              <strong>Location (optional):</strong> If you allow location access, the app uses
              your location to show nearby stations, your position on the map, and to fulfill
              address searches, directions, and route lookups you initiate. Location is processed
              transiently on our server only when needed for those requests — it is never logged
              or stored.
            </li>
            <li>
              <strong>On-device preferences:</strong> Favorites, settings, and saved pathways are
              stored locally on your device.
            </li>
            <li>
              <strong>Transit data:</strong> Train and bus positions, arrivals, and service alerts are
              sourced from public transit feeds.
            </li>
            <li>
              <strong>Contact &amp; Feedback form (optional):</strong> If you submit this in-app form,
              the email address and message you provide are sent via Resend, our transactional email
              provider, to our support inbox solely so we can respond to you.
            </li>
            <li>
              <strong>Subscriptions and purchases (Android):</strong> Google Play processes
              Boroughline Pro payments, and RevenueCat manages subscription access. When you open
              the Android app, RevenueCat gives it a random ID, even if you haven't subscribed.
              RevenueCat also processes your purchase and subscription history, plus basic
              technical information such as your app and operating system versions. We don't
              receive your card details.
            </li>
            <li>
              <strong>Departure alarms on the web app (optional):</strong> Delivering an alarm
              notification when the browser tab is closed requires a small server component. It
              stores a randomly generated device identifier, your browser's push subscription, and
              your alarm times in server memory only — never written to disk, and cleared on every
              server restart. On iOS and Android, alarms are scheduled entirely on-device instead,
              and no server is involved.
            </li>
            <li>
              <strong>Website analytics (optional):</strong> The public pages at
              boroughline.onrender.com use HeyCatch analytics only if you click Accept. If you do,
              HeyCatch collects the pages you visit, how you got there (such as the link or
              site that sent you), your clicks and form submissions (but not what you type),
              browser and device information, your IP address, and an approximate location based
              on it. It also saves a random visitor ID in a cookie and your browser's storage to
              recognize repeat visits. The cookie can last up to a year after your last visit. The
              stored ID can stay until you clear it. Session recording is off. We save your choice
              in your browser's storage. The analytics code loads from esm.sh before you choose,
              so esm.sh receives your IP address and basic browser information even if you decline.
              The Boroughline app, including its web version, doesn't use HeyCatch.
            </li>
          </ul>

          <h2>How Data Is Used</h2>
          <ul>
            <li>To provide arrivals, trip planning, and map features.</li>
            <li>To remember your in-app preferences on your device.</li>
            <li>To respond to feedback or support requests you submit.</li>
            <li>To manage subscriptions and check whether you have Boroughline Pro.</li>
            <li>To deliver departure-alarm notifications you've set, on web builds.</li>
            <li>To support reliability and debugging of app functionality.</li>
            <li>To understand how people find and use our website, if you accept analytics.</li>
          </ul>

          <h2>Data Sharing</h2>
          <p>
            We do not sell your personal information. Data may be processed by service
            providers that help us run the app and website — mapping and routing services (location
            data, transiently), Resend (your email and message, only if you use the Contact
            &amp; Feedback form), Google Play (payments), RevenueCat (your random ID,
            purchase and subscription history, and basic technical information), HeyCatch (the
            website analytics described above), and esm.sh (your IP address and basic browser
            information) — consistent with their own privacy terms.
          </p>
          <p>
            HeyCatch uses other companies to process website analytics, including PostHog. For its
            AI features, it can send this data through OpenRouter to AI model providers. HeyCatch
            says its rules don't allow those providers to train on the data. HeyCatch and its
            providers process data in the United States and other countries.{' '}
            <a href="https://heycatch.ai/privacy">Read HeyCatch's privacy policy</a>.
          </p>

          <h2>Data Retention</h2>
          <p>
            App preferences saved on-device remain until you clear app data, uninstall,
            or remove saved items in the app.
          </p>
          <p>
            We keep support messages and RevenueCat records until we no longer need them or you
            ask us to delete them, unless we must keep them for legal or tax reasons. Resend may
            keep its own copy of form messages for a limited time.
          </p>
          <p>
            HeyCatch says it keeps website analytics for 2 months after our subscription ends,
            then deletes the data or makes it permanently anonymous, unless we restart the
            subscription or ask for the data to be deleted sooner.
          </p>

          <h2>Your Choices</h2>
          <ul>
            <li>You can deny or revoke location permission in your device settings.</li>
            <li>You can remove saved locations and preferences in the app.</li>
            <li>
              You can accept or decline website analytics. To change your choice, select
              "Analytics choices" at the bottom of any public page at boroughline.onrender.com. If
              you change from Accept to Decline, analytics stops on that page and the visitor ID
              is deleted from your browser. This doesn't delete data HeyCatch already has, but you
              can ask us to delete it. If you clear your browser's site storage, we'll ask you
              to choose again.
            </li>
            <li>
              Our website analytics doesn't respond to Do Not Track or Global Privacy Control
              signals, but it stays off unless you accept it.
            </li>
            <li>You can <a href="#delete-data">ask us to delete your data</a>.</li>
          </ul>

          <h2 id="delete-data">Deleting Your Data</h2>
          <p>
            To ask us to delete your data, email{' '}
            <a href="mailto:customerservice@nothingelsesolutions.com">customerservice@nothingelsesolutions.com</a>{' '}
            with the subject "Delete my data".
          </p>
          <ul>
            <li>
              <strong>Support messages:</strong> Email us from the address you used to contact us.
            </li>
            <li>
              <strong>App and purchase records:</strong> Include your RevenueCat ID. In app
              versions that show it, you'll find it under Settings &gt; Privacy &amp; Data Policy.
              Copy it before you uninstall. If you don't see an ID, check for an app update. If
              it still isn't there, email us before you uninstall. If you bought Boroughline Pro,
              you can send your Google Play order number instead (it starts with GPA).
            </li>
            <li>
              <strong>After you send your ID or order number:</strong> Uninstall Boroughline from
              all your devices. Opening or reinstalling the app can create a new record.
            </li>
            <li>
              <strong>Website analytics:</strong> Say that your request includes website analytics,
              and tell us roughly when you visited and which pages you viewed. These records aren't
              linked to your name or email address, so we may not be able to find yours.
            </li>
          </ul>
          <p>
            We'll reply within 30 days to confirm the deletion or tell you what else we need to
            find your records. If we must keep any information for legal or tax reasons, we'll
            tell you what and why.
          </p>
          <p>
            Deleting your data or uninstalling the app doesn't cancel your subscription. Cancel
            it in Google Play. Google keeps its own purchase records.
          </p>

          <h2>Children's Privacy</h2>
          <p>
            Boroughline is not directed to children under 13, and we do not knowingly
            collect personal information from children.
          </p>

          <h2>Changes To This Policy</h2>
          <p>
            We may update this policy from time to time. Updates are posted at this URL
            with a revised "Last updated" date.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions, email{' '}
            <a href="mailto:customerservice@nothingelsesolutions.com">customerservice@nothingelsesolutions.com</a>.
          </p>
        </article>
      </main>
    </div>
  )
}

export default BoroughlinePrivacyPolicy