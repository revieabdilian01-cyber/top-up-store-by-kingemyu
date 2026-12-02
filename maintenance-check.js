// Dimuat paling atas di <head> agar pengalihan ke maintenance.html terjadi sebelum halaman dirender (tanpa kedip)
(function () {
  if (typeof MAINTENANCE !== 'undefined' && MAINTENANCE && !/maintenance\.html$/i.test(location.pathname)) {
    location.replace('maintenance.html');
  }
})();
