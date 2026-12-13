#!/usr/bin/env node
/**
 * Sticky Residential Proxy URL Example
 *
 * Demonstrates passing an env-configured pay-as-you-go residential proxy URL
 * with country targeting and sticky-session flags via ReaderClient.
 *
 * Usage:
 *   PROXY_URL="http://USER-zone-custom-country-us-session-r01-sessTime-10:PASS@proxy.proxy302.com:2222" \
 *     npx tsx basic/residential-url.ts
 */

import { ReaderClient } from "@vakra-dev/reader";
import { redactProxyUrl } from "../../src/proxy/config";

async function main() {
  const proxyUrl = process.env.PROXY_URL;
  if (!proxyUrl) {
    console.error("Set PROXY_URL (e.g. http://USER-zone-custom-country-us:PASS@proxy.proxy302.com:2222).");
    process.exit(1);
  }

  console.log(`Using residential proxy: ${redactProxyUrl(proxyUrl)}`);
  const reader = new ReaderClient({ verbose: true });

  try {
    const result = await reader.scrape({
      urls: ["https://httpbin.org/ip"],
      formats: ["markdown"],
      proxy: { url: proxyUrl },
    });

    const page = result.data[0];
    if (!page) {
      console.error("No data returned:", result.batchMetadata.errors);
      process.exit(1);
    }

    console.log("Response:\n", page.markdown);
  } finally {
    await reader.close();
  }
}

main();
