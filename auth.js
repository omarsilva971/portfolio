// Client-side gate for the admin panel (static site: this keeps casual visitors out, it is not server security).
// To change the password: run in the browser console  AUTH.hash('admin:YOUR_NEW_PASSWORD').then(console.log)  and paste the result into H below.
var AUTH = {
  H: '1264a076f5be8b1b595fa28ae941a00e2b0fce19dc2b17ff099e37b39b865ec7',
  TTL: 4 * 3600 * 1000,
  hash: async function (s) {
    var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  },
  lockedFor: function () {
    var t = parseInt(localStorage.getItem('authLockUntil') || '0', 10);
    return Math.max(0, Math.ceil((t - Date.now()) / 1000));
  },
  login: async function (user, pass) {
    if (this.lockedFor() > 0) return 'locked';
    var ok = (await this.hash(user.trim().toLowerCase() + ':' + pass)) === this.H;
    if (!ok) {
      var n = parseInt(localStorage.getItem('authFails') || '0', 10) + 1;
      localStorage.setItem('authFails', n);
      if (n >= 5) { localStorage.setItem('authLockUntil', Date.now() + 60000); localStorage.setItem('authFails', 0); }
      return 'bad';
    }
    localStorage.removeItem('authFails');
    var until = Date.now() + this.TTL;
    sessionStorage.setItem('authUntil', until);
    sessionStorage.setItem('authSig', await this.hash(this.H + ':' + until));
    return 'ok';
  },
  check: async function () {
    try {
      var until = parseInt(sessionStorage.getItem('authUntil') || '0', 10);
      if (!until || until < Date.now()) return false;
      return (await this.hash(this.H + ':' + until)) === sessionStorage.getItem('authSig');
    } catch (e) { return false; }
  },
  logout: function () { sessionStorage.removeItem('authUntil'); sessionStorage.removeItem('authSig'); localStorage.removeItem('isLoggedIn'); }
};
