const SUPPORTED_LANGUAGES = new Set(["en", "ar", "bn", "hi"]);
const MAX_TEXTS = 5;
const MAX_TEXT_LENGTH = 160;
const TRANSLATION_ENDPOINT = "https://api.mymemory.translated.net/get";

function sourceLanguage(text) {
  if (/[\u0980-\u09ff]/u.test(text)) return "bn";
  if (/[\u0600-\u06ff]/u.test(text)) return "ar";
  if (/[\u0900-\u097f]/u.test(text)) return "hi";
  return "en";
}

function decodeHtmlEntities(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity, code) => {
    if (code[0] === "#") {
      const number = code[1].toLowerCase() === "x"
        ? Number.parseInt(code.slice(2), 16)
        : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(number) ? String.fromCodePoint(number) : entity;
    }
    return {
      amp: "&",
      lt: "<",
      gt: ">",
      quot: '"',
      apos: "'"
    }[code.toLowerCase()] || entity;
  });
}

async function translateOne(text, target) {
  const source = sourceLanguage(text);
  if (source === target) return text;

  const url = new URL(TRANSLATION_ENDPOINT);
  url.searchParams.set("q", text);
  url.searchParams.set("langpair", `${source}|${target}`);
  const response = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (!response.ok) throw new Error(`Translation provider returned ${response.status}`);
  const payload = await response.json();
  const translated = payload?.responseData?.translatedText;
  if (Number(payload?.responseStatus) !== 200 || typeof translated !== "string" || !translated.trim()) {
    throw new Error("Translation provider returned no translation");
  }
  return decodeHtmlEntities(translated);
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON body" });
    }
  }
  const { target, targets, texts } = body || {};
  const requestedTargets = Array.isArray(targets) ? targets : [target];
  if (!requestedTargets.length || requestedTargets.length > SUPPORTED_LANGUAGES.size ||
      new Set(requestedTargets).size !== requestedTargets.length ||
      requestedTargets.some(language => !SUPPORTED_LANGUAGES.has(language)) ||
      !Array.isArray(texts) || texts.length < 1 || texts.length > MAX_TEXTS ||
      texts.some(text => typeof text !== "string" || !text.trim() || text.length > MAX_TEXT_LENGTH)) {
    return res.status(400).json({ error: "Invalid target language or text list" });
  }

  try {
    const translationsByTarget = Object.fromEntries(await Promise.all(requestedTargets.map(async language => [
      language,
      await Promise.all(texts.map(text => translateOne(text.trim(), language)))
    ])));
    if (Array.isArray(targets)) return res.status(200).json({ translationsByTarget });
    return res.status(200).json({ translations: translationsByTarget[target] });
  } catch (error) {
    console.error("Translation provider request failed:", error);
    return res.status(502).json({ error: "Translation service is unavailable or rate-limited" });
  }
};
