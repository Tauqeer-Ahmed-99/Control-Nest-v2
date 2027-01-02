import type { Metadata } from "next";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What Control Nest knows about you, who sees it, how long it stays, and how to have it corrected or deleted.",
};

const contents = [
  ["in-short", "In short"],
  ["who-we-are", "Who we are"],
  ["what-we-keep", "What we keep"],
  ["your-house", "Who sees it in your house"],
  ["phone-and-controller", "Your phone and controller"],
  ["who-works-for-us", "Who works for us"],
  ["cookies", "Cookies"],
  ["your-rights", "Your rights"],
];

const kept = [
  [
    "Your name and your email address. When you signed in, and from which device",
    "To know who you are",
    "Until your account is deleted",
  ],
  [
    "Your houses with their members, rooms, devices and schedules",
    "To run your home",
    "Until you remove them",
  ],
  [
    "Who switched which device, and when",
    "To show your house what happened, and to estimate the energy it used",
    "Until the device is removed",
  ],
  [
    "Each request of your app and your controller: when it came, what it asked, what we answered, the IP address, the place that roughly belongs to it, and the kind of device",
    "To find errors, and to show you your own under Settings > Request history",
    "One year. Then we delete it",
  ],
  [
    "The name of each controller, its version, the address of its tunnel and a fingerprint of its key",
    "To connect you with it",
    "Until you remove it",
  ],
];

export default function Privacy() {
  const email = <a href={`mailto:${company.email}`}>{company.email}</a>;
  return (
    <main id="main-content">
      <div className="guide-hero wrap">
        <span className="eyebrow">Last updated: 2 January 2027</span>
        <h1>Privacy policy.</h1>
        <p>
          What Control Nest knows about you, who sees it, and how to have it
          corrected or deleted.
        </p>
      </div>
      <div className="guide-layout wrap">
        <aside className="guide-toc">
          <p>On this page</p>
          <nav aria-label="Privacy policy contents">
            {contents.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <div className="guide-article">
          <section id="in-short">
            <h2>In short.</h2>
            <ul>
              <li>
                We keep what Control Nest needs to switch your devices and to
                show your house who did it.
              </li>
              <li>There are no ads, and we don&apos;t sell data.</li>
              <li>
                Everybody in your house sees your name, your email address and
                what you switch.
              </li>
              <li>
                Write to us, and we show you your data, correct it or delete it.
              </li>
            </ul>
          </section>
          <section id="who-we-are">
            <h2>Who we are.</h2>
            <p>
              {company.legalName}, {company.address}, runs Control Nest. In this
              text, &quot;we&quot; means this company. The policy is for this
              website, the app and the service behind them.
            </p>
            <p>
              If you run the server from our source code yourself, you decide
              what happens with the data there.
            </p>
          </section>
          <section id="what-we-keep">
            <h2>What we keep.</h2>
            <div
              className="table-scroll"
              role="region"
              aria-label="What we keep"
              tabIndex={0}
            >
              <table className="guide-table">
                <thead>
                  <tr>
                    <th scope="col">What</th>
                    <th scope="col">Why</th>
                    <th scope="col">How long</th>
                  </tr>
                </thead>
                <tbody>
                  {kept.map(([what, why, howLong]) => (
                    <tr key={what}>
                      <td>{what}</td>
                      <td>{why}</td>
                      <td>{howLong}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              We never see your password, because Clerk keeps and checks it for
              us. We take passwords, keys and tokens out of a request before we
              save it. Connections over the internet are encrypted.
            </p>
          </section>
          <section id="your-house">
            <h2>Who sees it in your house.</h2>
            <p>
              Everybody in a house sees its members with their names and email
              addresses, its devices, and who switched what and when. They also
              see the requests to its controllers, with the IP address that each
              came from.
            </p>
            <p>
              Whoever has a house can add you to it when they know your whole
              email address. They then see your name.
            </p>
          </section>
          <section id="phone-and-controller">
            <h2>Your phone and controller.</h2>
            <ul>
              <li>
                When you pair a controller, the app looks for it in your
                network. The app keeps your sign-in and a few settings on your
                phone.
              </li>
              <li>
                When the app starts, it asks Expo for updates. Expo gets your IP
                address and the version that you have.
              </li>
              <li>
                For the weather in the app, a weather service gets your IP
                address. It finds out from it roughly where you are.
              </li>
              <li>
                Your Raspberry Pi keeps its keys, its settings and a list of
                requests in its own storage.
              </li>
            </ul>
          </section>
          <section id="who-works-for-us">
            <h2>Who works for us.</h2>
            <p>
              Clerk runs the accounts, Vercel this website and the service, and
              Cloudflare the connection to your controller. Expo delivers
              updates of the app, GitHub the downloads, and Microsoft our email.
              Two more run our database and the weather. Each of them only gets
              what its part needs. Most of them are in the United States.
            </p>
            <p>
              Nobody else gets your data, except a court or an authority when
              the law makes us.
            </p>
          </section>
          <section id="cookies">
            <h2>Cookies.</h2>
            <p>
              Clerk sets cookies on this website from your first visit. They
              keep you signed in, and they keep out programs that pretend to be
              people. They stay for up to a year. There are no others.
            </p>
          </section>
          <section id="your-rights">
            <h2>Your rights.</h2>
            <p>
              Write to {email} from the email address of your account. We show
              you what we have about you, correct it, or delete your account
              with everything that belongs to it. You can also take back a yes
              that you gave us. Our grievance officer,{" "}
              {company.officer.name}, {company.officer.role}, takes care of it
              within one month.
            </p>
            <p>
              If the law of your country gives you more rights, you have these
              too. You can also complain to the authority for data protection
              there.
            </p>
            <p>
              Accounts are for adults. If a child has one without the yes of its
              parents, write to us, and we delete it.
            </p>
            <p>
              When this text changes, we write the new date at the top of it.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
