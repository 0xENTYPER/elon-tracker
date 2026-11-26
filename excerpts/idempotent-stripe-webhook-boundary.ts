// Sanitized, representative excerpt. The production repository is private.
// Context: "2. Idempotent Stripe webhook boundary" in README.md

export async function handleStripeWebhook(rawBody: string, signature: string) {
  const event = stripe.webhooks.constructEvent(
    rawBody,
    signature,
    env.STRIPE_WEBHOOK_SECRET,
  );

  await database.transaction(async (tx) => {
    if (await tx.processedEvents.exists(event.id)) return;

    const update = mapStripeEventToEntitlement(event);
    if (update) await tx.entitlements.upsert(update);

    await tx.processedEvents.insert({
      id: event.id,
      processedAt: new Date(),
    });
  });
}
