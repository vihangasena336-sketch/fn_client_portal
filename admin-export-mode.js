(function () {
  const params = new URLSearchParams(location.search);
  if (params.get('admin-export') !== '1') return;

  const values = {
    dbs_auth: '1',
    ids_suite_context: '{}',
    ids_suite_identity: JSON.stringify({
      hotel: params.get('hotel') || '',
      code: params.get('code') || ''
    }),
    ids_suite_license: JSON.stringify({
      fo: params.get('fo') || '',
      pos: params.get('pos') || '',
      bqt: params.get('bqt') || ''
    })
  };

  Storage.prototype.getItem = function (key) {
    return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : null;
  };
  Storage.prototype.setItem = function () {};
  Storage.prototype.removeItem = function () {};
  Storage.prototype.clear = function () {};
})();
