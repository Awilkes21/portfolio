export function QueueResults() {
  return (
    <figure className="queue-results">
      <table>
        <caption>Queue search results in two simulations</caption>
        <thead>
          <tr>
            <th scope="col">Queue</th>
            <th scope="col">First 100</th>
            <th scope="col">Rotating search</th>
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
        All players joined at once. I ran 120 checks, one per simulated second, with the same
        starting queue for each search. The smaller queue used random ratings from 800 to 2,400.
        Wait times cover matched players only and exclude the ready check.
      </figcaption>
    </figure>
  );
}
