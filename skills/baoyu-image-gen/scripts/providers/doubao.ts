import { readFile } from "node:fs/promises";
import path from "node:path";
import type { CliArgs } from "../types";

export function getDefaultModel(): string {
  return process.env.ARK_IMAGE_MODEL || "doubao-seedream-5-0-260128";
}

function getApiKey(): string | null {
  return process.env.ARK_API_KEY || null;
}

function getBaseUrl(): string {
  const base = process.env.ARK_BASE_URL || "https://ark.cn-beijing.volces.com/api/v3";
  return base.replace(/\/+$/g, "");
}

type DoubaoImageResponse = { data: Array<{ url?: string; b64_json?: string }> };

const SIZE_2K: Record<string, string> = {
  "1:1": "2048x2048",
  "4:3": "2304x1728",
  "3:4": "1728x2304",
  "16:9": "2560x1440",
  "9:16": "1440x2560",
  "3:2": "2496x1664",
  "2:3": "1664x2496",
  "21:9": "3024x1296",
};

const SIZE_1K: Record<string, string> = {
  "1:1": "1024x1024",
  "4:3": "1152x864",
  "3:4": "864x1152",
  "16:9": "1280x720",
  "9:16": "720x1280",
  "3:2": "1248x832",
  "2:3": "832x1248",
  "21:9": "1512x648",
};

function getSizeForAspectRatio(ar: string | null, quality: CliArgs["quality"]): string {
  const table = quality === "2k" ? SIZE_2K : SIZE_1K;
  if (!ar) return table["1:1"]!;

  if (table[ar]) return table[ar]!;

  const match = ar.match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/);
  if (!match) return table["1:1"]!;

  const ratio = parseFloat(match[1]!) / parseFloat(match[2]!);
  let best = "1:1";
  let bestDiff = Infinity;

  for (const key of Object.keys(table)) {
    const [w, h] = key.split(":").map(Number);
    const diff = Math.abs(w! / h! - ratio);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = key;
    }
  }

  return table[best]!;
}

function resolveSize(args: CliArgs): string {
  if (args.size) return args.size;
  if (args.imageSize) return args.imageSize;
  return getSizeForAspectRatio(args.aspectRatio, args.quality);
}

async function buildRefImageArray(referenceImages: string[]): Promise<Array<{ url: string } | { b64: string }>> {
  const images: Array<{ url: string } | { b64: string }> = [];
  for (const ref of referenceImages) {
    if (ref.startsWith("http://") || ref.startsWith("https://")) {
      images.push({ url: ref });
    } else {
      const buf = await readFile(path.resolve(ref));
      images.push({ b64: Buffer.from(buf).toString("base64") });
    }
  }
  return images;
}

function supportsRefImages(model: string): boolean {
  const m = model.toLowerCase();
  return m.includes("seedream-4.5") || m.includes("seedream-4-5")
    || m.includes("seedream-4.0") || m.includes("seedream-4-0")
    || m.includes("seedream-5");
}

export async function generateImage(
  prompt: string,
  model: string,
  args: CliArgs
): Promise<Uint8Array> {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("ARK_API_KEY is required");

  if (args.referenceImages.length > 0 && !supportsRefImages(model)) {
    throw new Error(
      `Reference images are only supported with Seedream 4.5/4.0 models. Current: ${model}`
    );
  }

  const size = resolveSize(args);
  const url = `${getBaseUrl()}/images/generations`;

  const body: Record<string, unknown> = {
    model,
    prompt,
    size,
    response_format: "url",
    sequential_image_generation: "disabled",
    watermark: false,
    stream: false,
  };

  if (args.referenceImages.length > 0) {
    body.image = await buildRefImageArray(args.referenceImages);
  }

  console.log(`Generating image with Doubao (${model})...`, { size });

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Doubao API error (${res.status}): ${err}`);
  }

  const result = (await res.json()) as DoubaoImageResponse;
  const img = result.data?.[0];

  if (img?.b64_json) {
    return Uint8Array.from(Buffer.from(img.b64_json, "base64"));
  }

  if (img?.url) {
    const imgRes = await fetch(img.url);
    if (!imgRes.ok) throw new Error("Failed to download image from Doubao");
    const buf = await imgRes.arrayBuffer();
    return new Uint8Array(buf);
  }

  console.error("Response:", JSON.stringify(result, null, 2));
  throw new Error("No image in Doubao response");
}
