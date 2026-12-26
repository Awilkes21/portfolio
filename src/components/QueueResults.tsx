export function QueueResults() {
  return (
    <figure className="queue-results">
      <table>
        <caption>Two ways to check the waiting list</caption>
        <thead>
          <tr>
            <th scope="col">Queue</th>
            <th scope="col">First 100 only</th>
            <th scope="col">Rotating group</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1,000 players <span>Players matched</span></th>
            <td>0</td>
            <td>900</td>
          </tr>
          <tr>
            <th scope="row">100 players <span>Wait time at the 95th percentile</span></th>
            <td>12 s</td>
            <td>39 s</td>
          </tr>
        </tbody>
      </table>
      <figcaption>
        All players joined at once. The larger queue had 900 players with the same rating.
        The smaller queue used randomly generated ratings from 800 to 2,400. Each simulation allowed 120 checks,
        one per second. Wait times include only players who found a match. All runs used seed 424242.
      </figcaption>
    </figure>
  );
}
