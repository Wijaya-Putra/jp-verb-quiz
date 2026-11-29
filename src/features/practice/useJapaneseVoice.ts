import { useEffect, useState } from 'react'

/** The first Japanese voice of the Web Speech API, or null when the browser has none. Browsers load voices late, so the hook listens for "voiceschanged". */
export function useJapaneseVoice(): SpeechSynthesisVoice | null {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null)

  useEffect(() => {
    const synth = globalThis.speechSynthesis
    if (!synth) return
    const find = () => setVoice(synth.getVoices().find((v) => v.lang.replace('_', '-').startsWith('ja')) ?? null)
    find()
    synth.addEventListener('voiceschanged', find)
    return () => synth.removeEventListener('voiceschanged', find)
  }, [])

  return voice
}

/** Speaks Japanese text with the given voice of the Web Speech API. */
export function speak(text: string, voice: SpeechSynthesisVoice) {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.voice = voice
  utterance.lang = voice.lang
  speechSynthesis.cancel?.()
  speechSynthesis.speak(utterance)
}
