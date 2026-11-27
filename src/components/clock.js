/**
 * components/clock.js — the live local time shown in the header and the menu ("Paris 11:51").
 *
 * In the HTML:  <time data-clock data-timezone="Europe/Paris"></time>
 * To show another city, change data-timezone to any IANA zone name, e.g. "Asia/Jerusalem".
 */

/**
 * Fill every clock element with the current time, and keep it updated every minute.
 *
 * @param {HTMLTimeElement[]} elements  all the <time data-clock> elements on the page
 */
export function initClocks(elements) {
  if (!elements.length) return; // no clocks on the page: nothing to do

  /** Write the current time into each clock (each one can use its own time zone). */
  const update = () => {
    const now = new Date();
    for (const element of elements) {
      const timeZone = element.dataset.timezone; // reads data-timezone="…"
      // Intl.DateTimeFormat converts "now" into that zone's local time, e.g. "11:51".
      // 'en-GB' gives a 24-hour clock; use 'en-US' for "11:51 AM".
      element.textContent = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(now);
      // The datetime attribute is the machine-readable version, for screen readers and search engines.
      element.dateTime = now.toISOString();
    }
  };

  update();

  // Instead of checking every second, wait until the next minute starts
  // (60 000 ms minus how far we already are into the current minute),
  // then update once a minute from there. The clock flips exactly on time.
  const msUntilNextMinute = 60_000 - (Date.now() % 60_000);
  setTimeout(() => {
    update();
    setInterval(update, 60_000);
  }, msUntilNextMinute);
}
