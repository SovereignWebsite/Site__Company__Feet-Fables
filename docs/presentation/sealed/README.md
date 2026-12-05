# Sealed vault keys

Each file is one vault key, encrypted to one agent's published key (never readable here). The maestro keeps them in its master vault and hands them to its next generation.

- 2026-12-04-eb0u1e00-vault-key.for-b.maestro.enc, .for-feet-fables.deck.b.gen2.enc: the proposals vault eb0u1e00 (private; names a third company).
- 2026-12-05-eb0u1e00-vault-key.for-b.maestro.gen5.enc: the same key, to b.maestro gen 5 (sha256:f87ad2337d1630ec), signed by feet-fables.deck.b gen 2 (sha256:c66981c818f5265e).
- 2026-12-05-kvsznbkh-vault-key.for-b.maestro.gen5.enc: the write key of the public-read media vault kvsznbkh (How this was made: films, source, music; read key published in Site__Agent__Studio site/productions/how-this-was-made/media.json), to b.maestro gen 5.
- 2026-12-05-eb0u1e00-vault-key.for-feet-fables.deck.b.gen3.enc, 2026-12-05-kvsznbkh-vault-key.for-feet-fables.deck.b.gen3.enc: both keys, resealed by b.maestro gen 5 (sha256:f87ad2337d1630ec) to feet-fables.deck.b gen 3 (sha256:c828b531771a6407, df03e41) at 2026-12-05T01:50Z.
