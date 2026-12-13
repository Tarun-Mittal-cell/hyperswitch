// Certus SAST regression test — isolated demonstration only
const db = { query: statement => statement };

function lookupPayment(req) {
  return db.query("SELECT status, amount, currency FROM payments WHERE id = " + req.params.id);
}
