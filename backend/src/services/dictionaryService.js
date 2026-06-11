const axios = require('axios');

const DICTIONARY_API_BASE = 'https://api.dictionaryapi.dev/api/v2/entries/en';

/**
 * Fetches word data from the Free Dictionary API.
 * Returns enriched word data: definition, example, partOfSpeech, phonetic.
 */
const fetchWordDefinition = async (word) => {
  const url = `${DICTIONARY_API_BASE}/${encodeURIComponent(word.toLowerCase())}`;

  const response = await axios.get(url, { timeout: 8000 });
  const entries = response.data;

  if (!entries || entries.length === 0) {
    throw new Error(`No definition found for "${word}"`);
  }

  const entry = entries[0];
  const phonetic = entry.phonetic || entry.phonetics?.find((p) => p.text)?.text || '';

  // Extract best definition and example from meanings
  let definition = '';
  let example = '';
  let partOfSpeech = '';

  for (const meaning of entry.meanings || []) {
    const defObj = meaning.definitions?.[0];
    if (!defObj) continue;

    if (!definition && defObj.definition) {
      definition = defObj.definition;
      partOfSpeech = meaning.partOfSpeech || '';
    }
    if (!example && defObj.example) {
      example = defObj.example;
    }

    if (definition && example) break;
  }

  if (!definition) {
    throw new Error(`No definition found for "${word}"`);
  }

  return {
    word: entry.word || word,
    phonetic,
    partOfSpeech,
    definition,
    example,
  };
};

module.exports = { fetchWordDefinition };
