# Data Quality and Source Policy

- Every important data record must have provenance: source name, URL, access date and applicable game version/scope.
- Distinguish facts from editorial recommendations.
- Allowed verification states: `verified`, `needs_review`, `conflicting`, `unverified`, `sample`.
- Never silently resolve conflicting sources. Record the conflict and block publication of the disputed value until reviewed.
- Do not scrape websites or use unofficial endpoints in violation of terms, copyright or access restrictions.
- Prefer official sources or community sources whose reuse terms and attribution requirements are understood.
- Keep raw imported data separate from normalized published data when import automation is added.
- Validate schemas, unique IDs, required fields, URLs and cross-references before build.
- Show last-verified date and game version in relevant UI.
- If information is unavailable, show “not available” or omit the field; do not fabricate a value.
