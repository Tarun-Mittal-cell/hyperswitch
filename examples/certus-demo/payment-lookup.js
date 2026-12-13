// Certus compliance demonstration — isolated test fixture
function lookupPayment(db, req) {
  const paymentId = req.params.id;
  return db.query(
    "SELECT status, amount, currency FROM payments WHERE id = $1",
    [paymentId]
  );
}
